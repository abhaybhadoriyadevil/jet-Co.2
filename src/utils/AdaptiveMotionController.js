/**
 * Adaptive scroll-to-animation motion controller.
 * Separates raw scroll progress, target progress (with completion buffer),
 * and displayed progress with tight scroll tracking and fast stop-settle
 * (eliminating 1-2 frame drift after the user stops scrolling).
 */
export class AdaptiveMotionController {
  constructor({ baseSmoothing = 0.24, finishAt = 0.94, minVel = 0.9, maxVel = 2.8 } = {}) {
    this.baseSmoothing = baseSmoothing;
    this.finishAt = finishAt;
    this.minVel = minVel;
    this.maxVel = maxVel;

    this.rawProgress = 0;
    this.targetProgress = 0;
    this.displayedProgress = 0;
    this.scrollVelocity = 0; // normalized progress units / sec
    this.direction = 1;
    this.lastScrollEventMs = 0;
    this.lastRawProgress = 0;
    this.lastRawTimeMs = 0;
  }

  onScrollUpdate(rawProgress, scrollDirection = 0) {
    const now = performance.now();
    const dtSec = this.lastRawTimeMs > 0 ? Math.max(0.004, (now - this.lastRawTimeMs) / 1000) : 0.016;
    const rawDelta = rawProgress - this.lastRawProgress;

    const instantVel = Math.abs(rawDelta) / dtSec;
    this.scrollVelocity = this.scrollVelocity * 0.55 + instantVel * 0.45;

    this.lastRawProgress = rawProgress;
    this.lastRawTimeMs = now;
    this.lastScrollEventMs = now;

    this.rawProgress = rawProgress;
    const mapped = this.finishAt > 0 ? rawProgress / this.finishAt : rawProgress;
    this.targetProgress = Math.min(1, Math.max(0, mapped));

    if (scrollDirection !== 0) {
      this.direction = scrollDirection;
    } else if (Math.abs(rawDelta) > 0.0002) {
      this.direction = rawDelta >= 0 ? 1 : -1;
    }
  }

  step(dtSec, prefersReducedMotion = false) {
    if (prefersReducedMotion) {
      this.displayedProgress = this.targetProgress;
      return this.displayedProgress;
    }

    const idleMs = this.lastScrollEventMs > 0 ? performance.now() - this.lastScrollEventMs : 999;
    const isStopped = idleMs >= 45;

    if (isStopped) {
      this.scrollVelocity *= Math.exp(-16 * dtSec);
    }

    const diff = this.targetProgress - this.displayedProgress;
    const absDiff = Math.abs(diff);

    // Snap cleanly when stopped and close to target so it doesn't drift 1-2 frames after stopping.
    if (absDiff < 0.0008 || (isStopped && absDiff < 0.0035)) {
      this.displayedProgress = this.targetProgress;
      return this.displayedProgress;
    }

    // Tight tracking during scroll; rapid settle once user stops scrolling.
    const effectiveRate = isStopped
      ? Math.max(this.baseSmoothing * 2.4, 0.42)
      : this.baseSmoothing * Math.min(1.8, 1 + absDiff * 2.0);

    const alpha = 1 - Math.exp(-effectiveRate * 60 * dtSec);
    const desiredDelta = diff * alpha;

    const dynamicCap = isStopped
      ? this.maxVel
      : Math.min(this.maxVel, Math.max(this.minVel, this.minVel + this.scrollVelocity * 0.85));
    const maxStep = dynamicCap * dtSec;
    const clampedDelta = Math.max(-maxStep, Math.min(maxStep, desiredDelta));

    const next = this.displayedProgress + clampedDelta;
    this.displayedProgress = Math.abs(this.targetProgress - next) < 0.0008 ? this.targetProgress : next;
    return this.displayedProgress;
  }
}
