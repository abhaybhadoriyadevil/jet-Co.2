import { useEffect, useState } from 'react';
import { globalFrameCache } from '../utils/GlobalFrameCacheManager';
import { performanceMonitor } from '../utils/PerformanceMonitor';
import { getDeviceProfile } from '../utils/deviceTier';

export default function PerformanceDebugOverlay() {
  const [enabled] = useState(() => {
    if (!import.meta.env.DEV || typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('debug') === 'performance';
  });

  const [snapshot, setSnapshot] = useState(null);

  useEffect(() => {
    if (!enabled) return undefined;
    const id = window.setInterval(() => {
      const device = getDeviceProfile();
      setSnapshot({
        perf: performanceMonitor.getSnapshot(),
        cache: globalFrameCache.getStats(),
        device,
        quality: performanceMonitor.getQualityModifiers(device),
      });
    }, 200);
    return () => window.clearInterval(id);
  }, [enabled]);

  if (!enabled || !snapshot) return null;

  const { perf, cache, device, quality } = snapshot;
  const sec = perf.section;

  return (
    <aside
      aria-label="Performance Debug Overlay"
      className="fixed bottom-3 left-3 z-[9999] w-80 sm:w-96 bg-primary/92 text-on-primary border border-pure-white/20 rounded-xs p-3 font-mono text-[10px] leading-relaxed shadow-xl backdrop-blur-md pointer-events-none select-none"
    >
      <div className="flex items-center justify-between border-b border-pure-white/15 pb-1.5 mb-1.5">
        <span className="font-bold uppercase tracking-wider text-secondary">
          Phase 3 Telemetry
        </span>
        <span className="text-[10px] text-on-primary/85">
          {device.tier.toUpperCase()} · {quality.label} · {sec.backend}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-0.5">
        <div>Src FPS: <strong>{sec.sourceFps}</strong></div>
        <div>Est Ref: <strong>{perf.estRefreshHz} Hz</strong></div>
        <div>rAF Hz: <strong>{perf.rafHz}</strong></div>
        <div>Draw FPS: <strong>{perf.uniqueSourceFps}</strong></div>
        <div>Med/P95: <strong>{perf.medianIntervalMs}/{perf.p95IntervalMs}ms</strong></div>
        <div>P99 Int: <strong>{perf.p99IntervalMs}ms</strong></div>
        <div>CPU/GPU Up: <strong>{perf.cpuRenderMs}/{perf.textureUploadMs}ms</strong></div>
        <div>Decode: <strong>{cache.avgDecodeMs}ms</strong></div>
        <div>Repeat%: <strong>{perf.repeatedPct}%</strong></div>
        <div>Missed/Drop: <strong>{perf.missedIntervals}/{perf.droppedFrames}</strong></div>
        <div>Section: <strong>{sec.id}</strong></div>
        <div>Variant: <strong>{sec.variant}</strong></div>
        <div>Velocity: <strong>{sec.scrollVelocity.toFixed(2)}/s</strong></div>
        <div>Res: <strong>{sec.resolution}</strong></div>
        <div>Raw/Tgt: <strong>{(sec.rawProgress * 100).toFixed(0)}%/{(sec.targetProgress * 100).toFixed(0)}%</strong></div>
        <div>Disp: <strong>{(sec.displayedProgress * 100).toFixed(1)}%</strong></div>
        <div>Frame: <strong>{sec.currentFrame}/{sec.requestedFrame}</strong></div>
        <div>Scroll Lat: <strong>{perf.scrollToRenderLatencyMs}ms</strong></div>
        <div>RAM Cache: <strong>{cache.totalCachedMB}/{cache.budgetMB}MB ({cache.cachedFrames}f)</strong></div>
        <div>GPU Tex: <strong>{sec.gpuMemoryMB}MB ({sec.gpuTextures}t)</strong></div>
        <div>Hit Rate: <strong>{cache.hitRatePct}%</strong></div>
        <div>InFlight/Net: <strong>{cache.inFlight}/{cache.networkRequests}</strong></div>
        <div>Long Fr: <strong>{perf.longFrames}</strong></div>
        <div>Worker: <strong>{cache.workerEnabled ? 'ON' : 'OFF'}</strong></div>
      </div>
    </aside>
  );
}
