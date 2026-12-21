const SUPPORTS_IMAGE_BITMAP = typeof createImageBitmap === 'function';
const SUPPORTS_WORKER = typeof Worker === 'function' && SUPPORTS_IMAGE_BITMAP;

/**
 * Shared singleton frame cache & prioritized loader across all scroll sections.
 * - Enforces a single global decoded-memory budget across all 4 animations.
 * - Evicts distant offscreen sections before touching the active section.
 * - Pins frame 0 of each registered section for instant non-blank display.
 * - Prevents backward visual jumps during forward scrolling.
 * - Uses a dedicated Web Worker for off-main-thread fetch + createImageBitmap
 *   with automatic fallback to main-thread decoding.
 */
export class GlobalFrameCacheManager {
  constructor() {
    this.sections = new Map(); // sectionId -> config
    this.cache = new Map(); // key ("sectionId:variant:index") -> entry
    this.totalCachedBytes = 0;
    this.cacheBudgetBytes = 160 * 1024 * 1024;
    this.maxInFlight = 6;

    this.inFlight = new Map(); // key -> { sectionId, index, priority, abortFn }
    this.pendingQueue = new Map(); // key -> { sectionId, variant, index, url, priority }
    this.failedKeys = new Set();

    // Telemetry
    this.cacheHits = 0;
    this.cacheMisses = 0;
    this.networkRequests = 0;
    this.evictions = 0;
    this.decodeSamples = [];
    this.avgDecodeMs = 0;
    this.lastDecodeMs = 0;

    // Optional Web Worker
    this.worker = null;
    this.workerCallbacks = new Map();
    if (SUPPORTS_WORKER) {
      try {
        this.worker = new Worker(
          new URL('../workers/frameDecoderWorker.js', import.meta.url),
          { type: 'module' }
        );
        this.worker.onmessage = (e) => this.handleWorkerMessage(e);
        this.worker.onerror = () => {
          this.worker?.terminate();
          this.worker = null;
        };
      } catch {
        this.worker = null;
      }
    }
  }

  handleWorkerMessage(event) {
    const { type, id, bitmap, width, height, decodeMs, message } = event.data || {};
    const cb = this.workerCallbacks.get(id);
    if (!cb) {
      if (bitmap && typeof bitmap.close === 'function') bitmap.close();
      return;
    }
    this.workerCallbacks.delete(id);
    if (type === 'decoded' && bitmap) {
      cb.resolve({ bitmap, width, height, decodeMs });
    } else {
      cb.reject(new Error(message || 'Worker decode failed'));
    }
  }

  makeKey(sectionId, variant, index) {
    return `${sectionId}:${variant}:${index}`;
  }

  getFrameUrl(baseUrl, index, padLength = 6, cacheVersion = '') {
    const padded = String(index + 1).padStart(padLength, '0');
    return cacheVersion
      ? `${baseUrl}/frame_${padded}.webp?v=${cacheVersion}`
      : `${baseUrl}/frame_${padded}.webp`;
  }

  setGlobalBudget({ cacheBudgetBytes, maxInFlight }) {
    if (typeof cacheBudgetBytes === 'number') {
      this.cacheBudgetBytes = cacheBudgetBytes;
      this.evictIfNeeded();
    }
    if (typeof maxInFlight === 'number') {
      this.maxInFlight = maxInFlight;
      this.pumpQueue();
    }
  }

  registerSection(sectionId, config) {
    const existing = this.sections.get(sectionId);
    this.sections.set(sectionId, {
      orderIndex: 0,
      isVisible: false,
      lastFrame: 0,
      padLength: 6,
      ...existing,
      ...config,
      sectionId,
    });
  }

  unregisterSection(sectionId) {
    this.sections.delete(sectionId);

    for (const [key, job] of this.inFlight.entries()) {
      if (key.startsWith(`${sectionId}:`)) {
        job.abortFn();
        this.inFlight.delete(key);
      }
    }
    for (const key of this.pendingQueue.keys()) {
      if (key.startsWith(`${sectionId}:`)) {
        this.pendingQueue.delete(key);
      }
    }
    for (const [key, entry] of this.cache.entries()) {
      if (entry.sectionId === sectionId) {
        this.cache.delete(key);
        this.totalCachedBytes -= entry.byteSize;
        if (entry.bitmap && typeof entry.bitmap.close === 'function') {
          entry.bitmap.close();
        }
      }
    }
  }

  setSectionVisibility(sectionId, isVisible) {
    const sec = this.sections.get(sectionId);
    if (sec) {
      sec.isVisible = isVisible;
    }
  }

  /**
   * Returns exact cached frame if available. If missing, searches nearest cached frame
   * while preventing backward visual jumps during forward scrolling (keeps currentDrawnIndex
   * if the only fallback is behind it).
   */
  getBestFrame(sectionId, variant, targetIndex, direction = 1, currentDrawnIndex = -1) {
    const exactKey = this.makeKey(sectionId, variant, targetIndex);
    if (this.cache.has(exactKey)) {
      this.cacheHits += 1;
      const entry = this.cache.get(exactKey);
      this.touch(exactKey, entry);
      return { index: targetIndex, bitmap: entry.bitmap, exact: true, key: exactKey };
    }

    this.cacheMisses += 1;
    let bestEntry = null;
    let bestKey = '';
    let bestDist = Infinity;

    for (const [key, entry] of this.cache.entries()) {
      if (entry.sectionId === sectionId && entry.variant === variant) {
        // Avoid backward visual jumps when scrolling forward if currentDrawnIndex is valid.
        if (
          currentDrawnIndex >= 0 &&
          direction > 0 &&
          entry.index < currentDrawnIndex &&
          targetIndex >= currentDrawnIndex
        ) {
          continue;
        }
        if (
          currentDrawnIndex >= 0 &&
          direction < 0 &&
          entry.index > currentDrawnIndex &&
          targetIndex <= currentDrawnIndex
        ) {
          continue;
        }
        const dist = Math.abs(entry.index - targetIndex);
        if (dist < bestDist) {
          bestDist = dist;
          bestEntry = entry;
          bestKey = key;
        }
      }
    }

    if (bestEntry) {
      return { index: bestEntry.index, bitmap: bestEntry.bitmap, exact: false, key: bestKey };
    }

    // Fallback to currentDrawnIndex if cached, or frame 0.
    if (currentDrawnIndex >= 0) {
      const curKey = this.makeKey(sectionId, variant, currentDrawnIndex);
      if (this.cache.has(curKey)) {
        return {
          index: currentDrawnIndex,
          bitmap: this.cache.get(curKey).bitmap,
          exact: false,
          key: curKey,
        };
      }
    }
    const zeroKey = this.makeKey(sectionId, variant, 0);
    if (this.cache.has(zeroKey)) {
      return { index: 0, bitmap: this.cache.get(zeroKey).bitmap, exact: false, key: zeroKey };
    }

    return null;
  }

  touch(key, entry) {
    this.cache.delete(key);
    this.cache.set(key, entry);
  }

  storeFrame({ sectionId, variant, index, bitmap, width, height, decodeMs }) {
    const sec = this.sections.get(sectionId);
    if (!sec) {
      if (bitmap && typeof bitmap.close === 'function') bitmap.close();
      return;
    }

    const key = this.makeKey(sectionId, variant, index);
    const w = width || sec.frameWidth || 1280;
    const h = height || sec.frameHeight || 720;
    const byteSize = Math.max(1, w * h * 4);

    if (this.cache.has(key)) {
      const old = this.cache.get(key);
      this.totalCachedBytes -= old.byteSize;
      if (old.bitmap && typeof old.bitmap.close === 'function') old.bitmap.close();
      this.cache.delete(key);
    }

    this.cache.set(key, { sectionId, variant, index, bitmap, byteSize });
    this.totalCachedBytes += byteSize;

    if (typeof decodeMs === 'number' && Number.isFinite(decodeMs)) {
      this.lastDecodeMs = decodeMs;
      this.decodeSamples.push(decodeMs);
      if (this.decodeSamples.length > 30) this.decodeSamples.shift();
      this.avgDecodeMs =
        this.decodeSamples.reduce((s, v) => s + v, 0) / this.decodeSamples.length;
    }

    this.evictIfNeeded(key);

    if (index === 0 && sec.onFirstFrameReady) {
      sec.onFirstFrameReady(index);
    }
    if (sec.onFrameDecoded) {
      sec.onFrameDecoded(index);
    }
  }

  evictIfNeeded(protectedKey = '') {
    if (this.totalCachedBytes <= this.cacheBudgetBytes) return;

    // Pass 1: Evict non-zero frames from offscreen sections first.
    for (const [key, entry] of this.cache.entries()) {
      if (this.totalCachedBytes <= this.cacheBudgetBytes) return;
      if (key === protectedKey || entry.index === 0) continue;
      const sec = this.sections.get(entry.sectionId);
      if (!sec || !sec.isVisible) {
        this.evictEntry(key, entry);
      }
    }

    // Pass 2: Evict LRU non-zero frames from visible sections if still over budget.
    for (const [key, entry] of this.cache.entries()) {
      if (this.totalCachedBytes <= this.cacheBudgetBytes) return;
      if (key === protectedKey || entry.index === 0) continue;
      this.evictEntry(key, entry);
    }
  }

  evictEntry(key, entry) {
    this.cache.delete(key);
    this.totalCachedBytes -= entry.byteSize;
    this.evictions += 1;
    if (entry.bitmap && typeof entry.bitmap.close === 'function') {
      entry.bitmap.close();
    }
  }

  requestWindow(sectionId, centerIndex, direction = 1, ahead = 16, behind = 4) {
    const sec = this.sections.get(sectionId);
    if (!sec || sec.frameCount <= 0) return;

    sec.lastFrame = centerIndex;
    const { variant, baseUrl, frameCount, padLength } = sec;
    const clampedCenter = Math.max(0, Math.min(frameCount - 1, centerIndex));

    const minKeep = Math.max(0, clampedCenter - (direction >= 0 ? behind : ahead) - 6);
    const maxKeep = Math.min(
      frameCount - 1,
      clampedCenter + (direction >= 0 ? ahead : behind) + 6
    );

    for (const [key, job] of this.inFlight.entries()) {
      if (job.sectionId === sectionId && job.index !== 0 && (job.index < minKeep || job.index > maxKeep)) {
        job.abortFn();
        this.inFlight.delete(key);
      }
    }

    for (const [key, item] of this.pendingQueue.entries()) {
      if (item.sectionId === sectionId && item.index !== 0 && (item.index < minKeep || item.index > maxKeep)) {
        this.pendingQueue.delete(key);
      }
    }

    const basePrio = sec.isVisible ? 0 : 100;

    if (!this.cache.has(this.makeKey(sectionId, variant, 0))) {
      this.enqueue(sectionId, variant, baseUrl, 0, basePrio, padLength);
    }

    this.enqueue(sectionId, variant, baseUrl, clampedCenter, basePrio, padLength);

    const maxStep = Math.max(ahead, behind);
    // Pass A: enqueue even-stepped frames first so fast swipes get immediate coverage across the window.
    for (let step = 2; step <= ahead; step += 2) {
      const fwd = clampedCenter + (direction >= 0 ? step : -step);
      if (fwd >= 0 && fwd < frameCount) {
        this.enqueue(sectionId, variant, baseUrl, fwd, basePrio + step * 0.5, padLength);
      }
    }
    // Pass B: fill odd-stepped forward frames & behind frames.
    for (let step = 1; step <= maxStep; step += 1) {
      const fwd = clampedCenter + (direction >= 0 ? step : -step);
      const bwd = clampedCenter + (direction >= 0 ? -step : step);

      if (step <= ahead && fwd >= 0 && fwd < frameCount) {
        this.enqueue(sectionId, variant, baseUrl, fwd, basePrio + step, padLength);
      }
      if (step <= behind && bwd >= 0 && bwd < frameCount) {
        this.enqueue(sectionId, variant, baseUrl, bwd, basePrio + step + ahead, padLength);
      }
    }

    this.pumpQueue();
  }

  preloadNextSection(currentOrderIndex, count = 6) {
    for (const sec of this.sections.values()) {
      if (sec.orderIndex === currentOrderIndex + 1) {
        for (let i = 0; i < Math.min(count, sec.frameCount); i += 1) {
          this.enqueue(sec.sectionId, sec.variant, sec.baseUrl, i, 200 + i, sec.padLength);
        }
        this.pumpQueue();
        break;
      }
    }
  }

  enqueue(sectionId, variant, baseUrl, index, priority, padLength = 6) {
    const key = this.makeKey(sectionId, variant, index);
    if (this.cache.has(key) || this.inFlight.has(key) || this.failedKeys.has(key)) {
      return;
    }
    const section = this.sections.get(sectionId);
    const cacheVersion = section?.cacheVersion || '';
    const existing = this.pendingQueue.get(key);
    if (!existing || priority < existing.priority) {
      this.pendingQueue.set(key, {
        sectionId,
        variant,
        index,
        url: this.getFrameUrl(baseUrl, index, padLength, cacheVersion),
        priority,
      });
    }
  }

  pumpQueue() {
    while (this.inFlight.size < this.maxInFlight && this.pendingQueue.size > 0) {
      let bestKey = null;
      let bestItem = null;
      for (const [key, item] of this.pendingQueue.entries()) {
        if (!bestItem || item.priority < bestItem.priority) {
          bestKey = key;
          bestItem = item;
        }
      }
      if (!bestKey || !bestItem) break;

      this.pendingQueue.delete(bestKey);
      this.startLoad(bestKey, bestItem);
    }
  }

  async startLoad(key, item) {
    const { sectionId, variant, index, url, priority } = item;
    this.networkRequests += 1;

    let aborted = false;
    const controller = new AbortController();

    const abortFn = () => {
      aborted = true;
      controller.abort();
      if (this.worker) {
        this.worker.postMessage({ type: 'abort', id: key });
        this.workerCallbacks.delete(key);
      }
    };

    this.inFlight.set(key, { sectionId, index, priority, abortFn });

    try {
      let decoded;
      if (this.worker) {
        decoded = await new Promise((resolve, reject) => {
          this.workerCallbacks.set(key, { resolve, reject });
          this.worker.postMessage({ type: 'decode', id: key, url });
        });
      } else if (SUPPORTS_IMAGE_BITMAP) {
        const t0 = performance.now();
        const res = await fetch(url, { signal: controller.signal, cache: 'force-cache' });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        if (aborted) return;
        const bitmap = await createImageBitmap(blob);
        if (aborted) {
          bitmap.close();
          return;
        }
        decoded = {
          bitmap,
          width: bitmap.width,
          height: bitmap.height,
          decodeMs: performance.now() - t0,
        };
      } else {
        const t0 = performance.now();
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
            reject(new Error(`Failed ${url}`));
          };
          image.src = url;
        });
        decoded = {
          bitmap: img,
          width: img.naturalWidth,
          height: img.naturalHeight,
          decodeMs: performance.now() - t0,
        };
      }

      if (!aborted && decoded?.bitmap) {
        this.storeFrame({
          sectionId,
          variant,
          index,
          bitmap: decoded.bitmap,
          width: decoded.width,
          height: decoded.height,
          decodeMs: decoded.decodeMs,
        });
      } else if (decoded?.bitmap && typeof decoded.bitmap.close === 'function') {
        decoded.bitmap.close();
      }
    } catch (err) {
      if (err?.name !== 'AbortError') {
        this.failedKeys.add(key);
      }
    } finally {
      this.inFlight.delete(key);
      this.pumpQueue();
    }
  }

  getStats() {
    const totalLookups = this.cacheHits + this.cacheMisses;
    const hitRate = totalLookups > 0 ? (this.cacheHits / totalLookups) * 100 : 100;
    return {
      cachedFrames: this.cache.size,
      totalCachedMB: Number((this.totalCachedBytes / (1024 * 1024)).toFixed(2)),
      budgetMB: Number((this.cacheBudgetBytes / (1024 * 1024)).toFixed(1)),
      inFlight: this.inFlight.size,
      queued: this.pendingQueue.size,
      networkRequests: this.networkRequests,
      cacheHits: this.cacheHits,
      cacheMisses: this.cacheMisses,
      hitRatePct: Number(hitRate.toFixed(1)),
      avgDecodeMs: Number(this.avgDecodeMs.toFixed(2)),
      lastDecodeMs: Number(this.lastDecodeMs.toFixed(2)),
      evictions: this.evictions,
      workerEnabled: Boolean(this.worker),
    };
  }
}

export const globalFrameCache = new GlobalFrameCacheManager();
