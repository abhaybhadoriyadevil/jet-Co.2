/**
 * Phase 3 Runtime Performance Monitor with percentile frame interval stats,
 * active-motion unique source FPS, and 5-step hysteresis quality cascade.
 */
function percentile(sorted, p) {
  if (!sorted.length) return 0;
  const idx = Math.min(sorted.length - 1, Math.floor((sorted.length - 1) * p));
  return sorted[idx];
}

class PerformanceMonitor {
  constructor() {
    this.rafHz = 60;
    this.estRefreshHz = 60;
    this.uniqueSourceFps = 0;
    this.repeatedPct = 0;
    this.missedIntervals = 0;
    this.droppedFrames = 0;
    this.longFrames = 0;

    this.medianIntervalMs = 16.67;
    this.p95IntervalMs = 16.67;
    this.p99IntervalMs = 16.67;

    this.cpuRenderMs = 0;
    this.textureUploadMs = 0;
    this.scrollToRenderLatencyMs = 0;

    // Quality cascade: 0 (highest) -> 4 (most conservative)
    // 0: full DPR, full res, 60fps
    // 1: capped DPR (1.25), full res, 60fps
    // 2: DPR 1.0, 0.85x res scale, 60fps
    // 3: DPR 1.0, 0.75x res scale, medium smoothing, 45fps
    // 4: DPR 1.0, 0.75x res scale, 30fps
    this.qualityStep = 0;
    this.slowStreak = 0;
    this.healthyStreak = 0;
    this.lastQualitySwitchAt = 0;

    this.intervals = [];
    this.activeDrawTimestamps = [];
    this.activeMotionSamples = []; // booleans: true = repeated during active motion

    this.activeSection = {
      id: 'home',
      variant: 'desktop',
      sourceFps: 60,
      backend: 'WebGL2',
      scrollVelocity: 0,
      rawProgress: 0,
      targetProgress: 0,
      displayedProgress: 0,
      currentFrame: 0,
      requestedFrame: 0,
      resolution: '0x0',
      gpuTextures: 0,
      gpuMemoryMB: 0,
    };
  }

  recordTick({ deltaMs, renderMs = 0, uploadMs = 0, isMoving = false, isUniqueDraw = false, scrollLatencyMs = 0 }) {
    const now = performance.now();

    if (deltaMs > 0 && deltaMs < 250) {
      this.intervals.push(deltaMs);
      if (this.intervals.length > 120) this.intervals.shift();

      const sorted = [...this.intervals].sort((a, b) => a - b);
      this.medianIntervalMs = Number(percentile(sorted, 0.5).toFixed(2));
      this.p95IntervalMs = Number(percentile(sorted, 0.95).toFixed(2));
      this.p99IntervalMs = Number(percentile(sorted, 0.99).toFixed(2));

      if (this.medianIntervalMs > 0) {
        this.rafHz = Math.round(1000 / this.medianIntervalMs);
        // Snap estimated refresh rate to standard display rates.
        const rawHz = 1000 / this.medianIntervalMs;
        if (rawHz >= 110) this.estRefreshHz = 120;
        else if (rawHz >= 82) this.estRefreshHz = 90;
        else this.estRefreshHz = 60;
      }

      const expectedMs = 1000 / this.estRefreshHz;
      if (deltaMs > expectedMs * 1.55) {
        this.missedIntervals += 1;
      }
      if (deltaMs > 34) {
        this.droppedFrames += 1;
      }
    }

    if (renderMs > 0) {
      this.cpuRenderMs = Number(renderMs.toFixed(2));
    }
    if (uploadMs > 0) {
      this.textureUploadMs = Number(uploadMs.toFixed(2));
    }
    if (renderMs + uploadMs > 20) {
      this.longFrames += 1;
    }
    if (scrollLatencyMs >= 0) {
      this.scrollToRenderLatencyMs = Number(scrollLatencyMs.toFixed(1));
    }

    if (isMoving) {
      if (isUniqueDraw) {
        this.activeDrawTimestamps.push(now);
      }
      this.activeMotionSamples.push(!isUniqueDraw);
      if (this.activeMotionSamples.length > 60) this.activeMotionSamples.shift();

      const cutoff = now - 1000;
      while (this.activeDrawTimestamps.length && this.activeDrawTimestamps[0] < cutoff) {
        this.activeDrawTimestamps.shift();
      }
      this.uniqueSourceFps = this.activeDrawTimestamps.length;

      const repCount = this.activeMotionSamples.filter(Boolean).length;
      this.repeatedPct = Number(((repCount / this.activeMotionSamples.length) * 100).toFixed(1));
    }

    this.evaluateHysteresis();
  }

  evaluateHysteresis() {
    const now = performance.now();
    if (now - this.lastQualitySwitchAt < 3500) return;

    const frameCostMs = this.cpuRenderMs + this.textureUploadMs;
    const isSlow = this.p95IntervalMs > 28 || frameCostMs > 14;
    const isHealthy = this.p95IntervalMs < 20 && frameCostMs < 7;

    if (isSlow) {
      this.slowStreak += 1;
      this.healthyStreak = 0;
      if (this.slowStreak >= 24 && this.qualityStep < 4) {
        this.qualityStep += 1;
        this.slowStreak = 0;
        this.lastQualitySwitchAt = now;
      }
    } else if (isHealthy) {
      this.healthyStreak += 1;
      this.slowStreak = 0;
      if (this.healthyStreak >= 90 && this.qualityStep > 0) {
        this.qualityStep -= 1;
        this.healthyStreak = 0;
        this.lastQualitySwitchAt = now;
      }
    }
  }

  updateSectionState(partial) {
    Object.assign(this.activeSection, partial);
  }

  getQualityModifiers(baseProfile) {
    const step = baseProfile.tier === 'low' ? Math.max(2, this.qualityStep) : this.qualityStep;
    switch (step) {
      case 0:
        return { dpr: baseProfile.maxDpr, resScale: 1, targetFps: 60, smoothingQuality: 'high', label: 'Q0-ULTRA' };
      case 1:
        return { dpr: Math.min(baseProfile.maxDpr, 1.25), resScale: 1, targetFps: 60, smoothingQuality: 'high', label: 'Q1-HIGH' };
      case 2:
        return { dpr: 1, resScale: 0.85, targetFps: 60, smoothingQuality: 'medium', label: 'Q2-BAL' };
      case 3:
        return { dpr: 1, resScale: 0.75, targetFps: 45, smoothingQuality: 'medium', label: 'Q3-MED' };
      default:
        return { dpr: 1, resScale: 0.75, targetFps: 30, smoothingQuality: 'low', label: 'Q4-LOW' };
    }
  }

  getSnapshot() {
    return {
      rafHz: this.rafHz,
      estRefreshHz: this.estRefreshHz,
      uniqueSourceFps: this.uniqueSourceFps,
      repeatedPct: this.repeatedPct,
      missedIntervals: this.missedIntervals,
      droppedFrames: this.droppedFrames,
      longFrames: this.longFrames,
      medianIntervalMs: this.medianIntervalMs,
      p95IntervalMs: this.p95IntervalMs,
      p99IntervalMs: this.p99IntervalMs,
      cpuRenderMs: this.cpuRenderMs,
      textureUploadMs: this.textureUploadMs,
      scrollToRenderLatencyMs: this.scrollToRenderLatencyMs,
      qualityStep: this.qualityStep,
      section: { ...this.activeSection },
    };
  }
}

export const performanceMonitor = new PerformanceMonitor();
