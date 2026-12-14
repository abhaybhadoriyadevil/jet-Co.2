const SUPPORTS_IMAGE_BITMAP = typeof createImageBitmap === 'function';

/**
 * Memory-budgeted LRU frame loader & decoder for WebP image sequences.
 * - Uses fetch + createImageBitmap where supported (off-main-thread decode)
 *   and falls back to HTMLImageElement on older browsers.
 * - Enforces a strict byte budget and calls ImageBitmap.close() on eviction.
 * - Always pins frame 0 so the initial frame is never evicted or blank.
 */
export class FrameSequenceManager {
  constructor({
    baseUrl,
    frameCount,
    frameWidth,
    frameHeight,
    cacheBudgetBytes = 48 * 1024 * 1024,
    maxInFlight = 4,
    onFirstFrameReady,
    onFrameDecoded,
  }) {
    this.baseUrl = baseUrl.replace(/\/$/, '');
    this.frameCount = frameCount;
    this.frameWidth = frameWidth;
    this.frameHeight = frameHeight;
    this.bytesPerFrame = Math.max(1, frameWidth * frameHeight * 4);
    this.cacheBudgetBytes = cacheBudgetBytes;
    this.maxInFlight = maxInFlight;
    this.onFirstFrameReady = onFirstFrameReady;
    this.onFrameDecoded = onFrameDecoded;

    // Map preserves insertion order for O(1) LRU updates via delete + set.
    this.cache = new Map();
    this.totalCachedBytes = 0;

    this.inFlight = new Map(); // index -> { controller, priority }
    this.pendingQueue = new Map(); // index -> priority (lower = higher priority)
    this.failedFrames = new Set();
    this.destroyed = false;
  }

  getFrameUrl(index) {
    const padded = String(index + 1).padStart(4, '0');
    return `${this.baseUrl}/frame_${padded}.webp`;
  }

  updateConfig({ cacheBudgetBytes, maxInFlight }) {
    if (typeof cacheBudgetBytes === 'number') {
      this.cacheBudgetBytes = cacheBudgetBytes;
      this.evictIfNeeded();
    }
    if (typeof maxInFlight === 'number') {
      this.maxInFlight = maxInFlight;
      this.pumpQueue();
    }
  }

  hasFrame(index) {
    return this.cache.has(index);
  }

  /**
   * Returns exact frame if cached (updating LRU), otherwise nearest cached frame
   * so the canvas never renders a blank frame during fast scrolling.
   */
  getBestFrame(targetIndex) {
    if (this.cache.has(targetIndex)) {
      const entry = this.cache.get(targetIndex);
      this.touch(targetIndex, entry);
      return { index: targetIndex, bitmap: entry.bitmap, exact: true };
    }

    let bestIndex = -1;
    let bestDist = Infinity;
    for (const idx of this.cache.keys()) {
      const dist = Math.abs(idx - targetIndex);
      if (dist < bestDist) {
        bestDist = dist;
        bestIndex = idx;
      }
    }

    if (bestIndex !== -1) {
      const entry = this.cache.get(bestIndex);
      return { index: bestIndex, bitmap: entry.bitmap, exact: false };
    }

    return null;
  }

  touch(index, entry) {
    this.cache.delete(index);
    this.cache.set(index, entry);
  }

  storeFrame(index, bitmap, w, h) {
    if (this.destroyed) {
      if (bitmap && typeof bitmap.close === 'function') bitmap.close();
      return;
    }

    const byteSize = Math.max(1, (w || this.frameWidth) * (h || this.frameHeight) * 4);
    if (this.cache.has(index)) {
      const old = this.cache.get(index);
      this.totalCachedBytes -= old.byteSize;
      if (old.bitmap && typeof old.bitmap.close === 'function') {
        old.bitmap.close();
      }
      this.cache.delete(index);
    }

    this.cache.set(index, { bitmap, byteSize });
    this.totalCachedBytes += byteSize;
    this.evictIfNeeded(index);

    if (index === 0 && this.onFirstFrameReady) {
      this.onFirstFrameReady(index);
    }
    if (this.onFrameDecoded) {
      this.onFrameDecoded(index);
    }
  }

  evictIfNeeded(protectedIndex = -1) {
    if (this.totalCachedBytes <= this.cacheBudgetBytes) return;

    for (const [idx, entry] of this.cache.entries()) {
      if (this.totalCachedBytes <= this.cacheBudgetBytes) break;
      // Never evict frame 0 or the just-inserted frame.
      if (idx === 0 || idx === protectedIndex) continue;

      this.cache.delete(idx);
      this.totalCachedBytes -= entry.byteSize;
      if (entry.bitmap && typeof entry.bitmap.close === 'function') {
        entry.bitmap.close();
      }
    }
  }

  /**
   * Prioritizes loading the target frame, immediate neighbors, and a
   * direction-aware prefetch window while aborting stale far-away requests.
   */
  requestWindow(centerIndex, direction = 1, ahead = 12, behind = 4) {
    if (this.destroyed || this.frameCount <= 0) return;

    const clampedCenter = Math.max(0, Math.min(this.frameCount - 1, centerIndex));
    const minKeep = Math.max(0, clampedCenter - (direction >= 0 ? behind : ahead) - 4);
    const maxKeep = Math.min(
      this.frameCount - 1,
      clampedCenter + (direction >= 0 ? ahead : behind) + 4
    );

    // Cancel in-flight requests outside the active window (except frame 0).
    for (const [idx, job] of this.inFlight.entries()) {
      if (idx !== 0 && (idx < minKeep || idx > maxKeep)) {
        job.controller.abort();
        this.inFlight.delete(idx);
      }
    }

    // Clear stale queued items outside the active window.
    for (const idx of this.pendingQueue.keys()) {
      if (idx !== 0 && (idx < minKeep || idx > maxKeep)) {
        this.pendingQueue.delete(idx);
      }
    }

    // Always ensure frame 0 is queued with high priority if missing.
    if (!this.cache.has(0) && !this.failedFrames.has(0)) {
      this.enqueue(0, 0);
    }

    // Enqueue center frame first, then expand outward biased by scroll direction.
    this.enqueue(clampedCenter, 0);

    const maxOffset = Math.max(ahead, behind);
    for (let step = 1; step <= maxOffset; step += 1) {
      const forwardIdx = clampedCenter + (direction >= 0 ? step : -step);
      const backwardIdx = clampedCenter + (direction >= 0 ? -step : step);

      if (step <= ahead && forwardIdx >= 0 && forwardIdx < this.frameCount) {
        this.enqueue(forwardIdx, step);
      }
      if (step <= behind && backwardIdx >= 0 && backwardIdx < this.frameCount) {
        this.enqueue(backwardIdx, step + ahead);
      }
    }

    this.pumpQueue();
  }

  enqueue(index, priority) {
    if (
      this.destroyed ||
      index < 0 ||
      index >= this.frameCount ||
      this.cache.has(index) ||
      this.inFlight.has(index) ||
      this.failedFrames.has(index)
    ) {
      return;
    }

    const existing = this.pendingQueue.get(index);
    if (existing === undefined || priority < existing) {
      this.pendingQueue.set(index, priority);
    }
  }

  pumpQueue() {
    if (this.destroyed) return;

    while (this.inFlight.size < this.maxInFlight && this.pendingQueue.size > 0) {
      let bestIdx = -1;
      let bestPriority = Infinity;
      for (const [idx, prio] of this.pendingQueue.entries()) {
        if (prio < bestPriority) {
          bestPriority = prio;
          bestIdx = idx;
        }
      }
      if (bestIdx === -1) break;

      this.pendingQueue.delete(bestIdx);
      this.fetchAndDecode(bestIdx, bestPriority);
    }
  }

  async fetchAndDecode(index, priority) {
    if (this.destroyed) return;
    const controller = new AbortController();
    this.inFlight.set(index, { controller, priority });
    const url = this.getFrameUrl(index);

    try {
      if (SUPPORTS_IMAGE_BITMAP) {
        const res = await fetch(url, { signal: controller.signal, cache: 'force-cache' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        if (controller.signal.aborted || this.destroyed) return;
        const bitmap = await createImageBitmap(blob);
        if (controller.signal.aborted || this.destroyed) {
          bitmap.close();
          return;
        }
        this.storeFrame(index, bitmap, bitmap.width, bitmap.height);
      } else {
        const img = await new Promise((resolve, reject) => {
          const image = new Image();
          image.decoding = 'async';
          const onAbort = () => {
            image.src = '';
            reject(new DOMException('Aborted', 'AbortError'));
          };
          controller.signal.addEventListener('abort', onAbort, { once: true });
          image.onload = () => {
            controller.signal.removeEventListener('abort', onAbort);
            resolve(image);
          };
          image.onerror = () => {
            controller.signal.removeEventListener('abort', onAbort);
            reject(new Error(`Failed to load ${url}`));
          };
          image.src = url;
        });
        if (!controller.signal.aborted && !this.destroyed) {
          this.storeFrame(index, img, img.naturalWidth, img.naturalHeight);
        }
      }
    } catch (err) {
      if (err?.name !== 'AbortError') {
        this.failedFrames.add(index);
      }
    } finally {
      this.inFlight.delete(index);
      if (!this.destroyed) {
        this.pumpQueue();
      }
    }
  }

  getStats() {
    return {
      cachedFrames: this.cache.size,
      totalCachedMB: Number((this.totalCachedBytes / (1024 * 1024)).toFixed(2)),
      inFlight: this.inFlight.size,
      queued: this.pendingQueue.size,
    };
  }

  destroy() {
    this.destroyed = true;
    for (const job of this.inFlight.values()) {
      job.controller.abort();
    }
    this.inFlight.clear();
    this.pendingQueue.clear();

    for (const entry of this.cache.values()) {
      if (entry.bitmap && typeof entry.bitmap.close === 'function') {
        entry.bitmap.close();
      }
    }
    this.cache.clear();
    this.totalCachedBytes = 0;
  }
}
