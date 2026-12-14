/**
 * Detects device capabilities, viewport class, network conditions, and
 * reduced-motion preferences to adapt rendering resolution, cache budget,
 * and prefetch concurrency.
 */
export function getDeviceProfile() {
  if (typeof window === 'undefined') {
    return {
      isMobile: false,
      prefersReducedMotion: false,
      isSlowNetwork: false,
      tier: 'high',
      maxDpr: 2,
      cacheBudgetBytes: 64 * 1024 * 1024,
      maxInFlight: 4,
      prefetchAhead: 12,
      prefetchBehind: 4,
      targetFps: 60,
    };
  }

  const isMobile = window.matchMedia('(max-width: 767px)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const effectiveType = conn?.effectiveType || '4g';
  const saveData = Boolean(conn?.saveData);
  const isSlowNetwork = saveData || effectiveType === 'slow-2g' || effectiveType === '2g' || effectiveType === '3g';

  const cores = navigator.hardwareConcurrency || 4;
  const memoryGb = navigator.deviceMemory || 4;

  let tier = 'high';
  if (cores <= 2 || memoryGb <= 2 || isSlowNetwork) {
    tier = 'low';
  } else if (isMobile || cores <= 4 || memoryGb <= 4) {
    tier = 'mid';
  }

  const rawDpr = window.devicePixelRatio || 1;
  const maxDpr =
    tier === 'low'
      ? 1
      : isMobile
        ? Math.min(rawDpr, 1.15)
        : tier === 'mid'
          ? Math.min(rawDpr, 1.5)
          : Math.min(rawDpr, 2);

  const cacheBudgetBytes =
    tier === 'low'
      ? 48 * 1024 * 1024
      : tier === 'mid'
        ? 112 * 1024 * 1024
        : 180 * 1024 * 1024;

  const maxInFlight = isSlowNetwork ? 3 : isMobile ? 6 : 8;
  const prefetchAhead = tier === 'low' ? 14 : isMobile ? 28 : 24;
  const prefetchBehind = tier === 'low' ? 4 : isMobile ? 8 : 6;
  const targetFps = tier === 'low' ? 30 : 60;
  const sequenceVariant = tier === 'low' ? 'low' : isMobile ? 'mobile' : 'desktop';

  return {
    isMobile,
    prefersReducedMotion,
    isSlowNetwork,
    tier,
    sequenceVariant,
    maxDpr,
    cacheBudgetBytes,
    maxInFlight,
    prefetchAhead,
    prefetchBehind,
    targetFps,
  };
}
