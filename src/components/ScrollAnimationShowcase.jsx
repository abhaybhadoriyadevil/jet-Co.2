import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { globalFrameCache } from '../utils/GlobalFrameCacheManager';
import { performanceMonitor } from '../utils/PerformanceMonitor';
import { AdaptiveMotionController } from '../utils/AdaptiveMotionController';
import { WebGLFrameRenderer } from '../utils/WebGLFrameRenderer';
import { getDeviceProfile } from '../utils/deviceTier';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

function drawCanvas2D(ctx, source, canvasW, canvasH, mode = 'cover', alignTop = false) {
  const srcW = source.width || source.naturalWidth || 1280;
  const srcH = source.height || source.naturalHeight || 720;
  if (!srcW || !srcH || !canvasW || !canvasH) return;

  ctx.clearRect(0, 0, canvasW, canvasH);

  const scale =
    mode === 'contain'
      ? Math.min(canvasW / srcW, canvasH / srcH)
      : Math.max(canvasW / srcW, canvasH / srcH);

  const drawW = srcW * scale;
  const drawH = srcH * scale;
  const dx = (canvasW - drawW) * 0.5;
  const dy = alignTop ? 0 : (canvasH - drawH) * 0.5;

  ctx.drawImage(source, dx, dy, drawW, drawH);
}

function getChapterIndex(chapters, progress) {
  if (!chapters || chapters.length === 0) return -1;
  const idx = chapters.findIndex((c) => progress >= c.range[0] && progress < c.range[1]);
  return idx === -1 ? chapters.length - 1 : idx;
}

export default function ScrollAnimationShowcase({
  id,
  ariaLabel,
  sequenceId,
  sequenceMeta,
  sequenceRoot = 'sequences-60fps',
  padLength = 6,
  orderIndex = 0,
  chapters,
  showScrollPrompt = false,
  fitBelowNavbar = false,
  trackHeightClass = 'h-[320vh]',
  smoothing = 0.12,
  finishAt = 0.94,
  mobileContain = false,
  mobileBgClass = '',
  mobileEdgeColor = '',
  blurWatermark = false,
  eager = false,
  onReady,
}) {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const progressBarRef = useRef(null);
  const scrollPromptRef = useRef(null);

  const profileRef = useRef(getDeviceProfile());
  const [variant, setVariant] = useState(() => profileRef.current.sequenceVariant);

  const variantMeta = sequenceMeta?.[variant] || sequenceMeta?.desktop || {
    frameCount: 240,
    width: 1280,
    height: 720,
    fps: 60,
  };

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onViewportChange = () => {
      const next = getDeviceProfile();
      profileRef.current = next;
      setVariant(next.sequenceVariant);
      globalFrameCache.setGlobalBudget({
        cacheBudgetBytes: next.cacheBudgetBytes,
        maxInFlight: next.maxInFlight,
      });
    };
    mq.addEventListener('change', onViewportChange);
    return () => mq.removeEventListener('change', onViewportChange);
  }, []);

  const baseUrl = useMemo(() => {
    const base = import.meta.env.BASE_URL || '/';
    const cleanBase = base.endsWith('/') ? base : `${base}/`;
    return `${cleanBase}${sequenceRoot}/${sequenceId}/${variant}`;
  }, [sequenceRoot, sequenceId, variant]);

  const firstFrameUrl = `${baseUrl}/frame_${'1'.padStart(padLength, '0')}.webp`;

  const motionRef = useRef(
    new AdaptiveMotionController({ baseSmoothing: smoothing, finishAt })
  );
  const drawnFrameRef = useRef(-1);
  const lastRequestedFrameRef = useRef(-1);
  const needsRedrawRef = useRef(true);
  const isInViewRef = useRef(false);
  const lastDrawTimeRef = useRef(0);
  const preloadedNextRef = useRef(false);
  const hasPaintedCanvasRef = useRef(false);
  const activeChapterIdxRef = useRef(chapters && chapters.length > 0 ? 0 : -1);

  const [activeChapterIdx, setActiveChapterIdx] = useState(
    chapters && chapters.length > 0 ? 0 : -1
  );
  const [hasFirstFrame, setHasFirstFrame] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!container || !stage || !canvas) return undefined;

    let backend = 'WebGL2';
    let glRenderer = new WebGLFrameRenderer(canvas, {
      gpuBudgetBytes: profileRef.current.isMobile ? 32 * 1024 * 1024 : 64 * 1024 * 1024,
      onContextLost: () => {
        backend = 'Canvas2D';
        needsRedrawRef.current = true;
      },
    });
    let ctx2d = null;
    if (!glRenderer.isReady()) {
      glRenderer.destroy();
      glRenderer = null;
      backend = 'Canvas2D';
      ctx2d = canvas.getContext('2d', { alpha: false, desynchronized: true });
      if (!ctx2d) return undefined;
    }

    const profile = getDeviceProfile();
    profileRef.current = profile;
    globalFrameCache.setGlobalBudget({
      cacheBudgetBytes: profile.cacheBudgetBytes,
      maxInFlight: profile.maxInFlight,
    });

    motionRef.current = new AdaptiveMotionController({
      baseSmoothing: smoothing,
      finishAt,
    });
    drawnFrameRef.current = -1;
    lastRequestedFrameRef.current = -1;
    preloadedNextRef.current = false;

    globalFrameCache.registerSection(id, {
      orderIndex,
      variant,
      baseUrl,
      padLength,
      frameCount: variantMeta.frameCount,
      frameWidth: variantMeta.width,
      frameHeight: variantMeta.height,
      onFirstFrameReady: () => {
        needsRedrawRef.current = true;
        if (onReady) onReady();
      },
      onFrameDecoded: (decodedIdx) => {
        const wanted = Math.round(
          motionRef.current.displayedProgress * (variantMeta.frameCount - 1)
        );
        if (Math.abs(decodedIdx - wanted) <= 2 || drawnFrameRef.current === -1) {
          needsRedrawRef.current = true;
        }
      },
    });

    // Immediately load frame 0 (plus ahead buffer when eager) so first frame is never blank.
    lastRequestedFrameRef.current = 0;
    globalFrameCache.requestWindow(id, 0, 1, eager ? profile.prefetchAhead : 2, 0);

    const syncCanvasSize = () => {
      const rect = stage.getBoundingClientRect();
      const qualityMods = performanceMonitor.getQualityModifiers(profileRef.current);
      const scale = qualityMods.dpr * qualityMods.resScale;
      const nextW = Math.max(1, Math.round(rect.width * scale));
      const nextH = Math.max(1, Math.round(rect.height * scale));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
        needsRedrawRef.current = true;
      }
      if (ctx2d) {
        ctx2d.imageSmoothingEnabled = true;
        ctx2d.imageSmoothingQuality = qualityMods.smoothingQuality;
      }
    };

    syncCanvasSize();
    const resizeObserver = new ResizeObserver(syncCanvasSize);
    resizeObserver.observe(stage);

    let lastWindowWidth = window.innerWidth;
    let refreshTimer = 0;
    const handleViewportResize = () => {
      if (Math.abs(window.innerWidth - lastWindowWidth) <= 2) return;
      lastWindowWidth = window.innerWidth;
      profileRef.current = getDeviceProfile();
      syncCanvasSize();
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
    };

    const handleOrientationChange = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        profileRef.current = getDeviceProfile();
        syncCanvasSize();
        ScrollTrigger.refresh();
      }, 220);
    };

    window.addEventListener('resize', handleViewportResize, { passive: true });
    window.addEventListener('orientationchange', handleOrientationChange, { passive: true });

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isInViewRef.current = entry.isIntersecting;
        globalFrameCache.setSectionVisibility(id, entry.isIntersecting);

        if (entry.isIntersecting) {
          needsRedrawRef.current = true;
          const idx = Math.round(
            motionRef.current.displayedProgress * (variantMeta.frameCount - 1)
          );
          globalFrameCache.requestWindow(
            id,
            idx,
            motionRef.current.direction,
            profileRef.current.prefetchAhead,
            profileRef.current.prefetchBehind
          );
        }
      },
      { rootMargin: '600px 0px' }
    );
    intersectionObserver.observe(container);

    const gsapCtx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          motionRef.current.onScrollUpdate(self.progress, self.direction);
        },
      });
    }, container);

    const tick = (timeSec, deltaMs) => {
      if (!isInViewRef.current && !needsRedrawRef.current) return;

      const curProfile = profileRef.current;
      const qualityMods = performanceMonitor.getQualityModifiers(curProfile);
      const dtSec = Math.min(0.05, Math.max(0.001, (deltaMs || 16.67) / 1000));
      const motion = motionRef.current;
      const prevDisplayed = motion.displayedProgress;
      const displayed = motion.step(dtSec, curProfile.prefersReducedMotion);
      const isMoving = Math.abs(motion.targetProgress - prevDisplayed) > 0.0008 || motion.scrollVelocity > 0.01;

      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${Math.round(displayed * 100)}%`;
      }
      if (scrollPromptRef.current) {
        scrollPromptRef.current.style.opacity = displayed < 0.06 ? '0.8' : '0';
      }

      if (chapters && chapters.length > 0) {
        const nextChapIdx = getChapterIndex(chapters, displayed);
        if (nextChapIdx !== activeChapterIdxRef.current) {
          activeChapterIdxRef.current = nextChapIdx;
          setActiveChapterIdx(nextChapIdx);
        }
      }

      const frameCount = variantMeta.frameCount;
      const rawWanted = Math.min(
        frameCount - 1,
        Math.max(0, Math.round(displayed * (frameCount - 1)))
      );
      // On mobile, stride by 2 (30 unique frames/sec) to halve HTTP fetches & GPU uploads during swipes.
      const wantedFrame =
        curProfile.isMobile && frameCount > 120
          ? Math.min(frameCount - 1, Math.round(rawWanted / 2) * 2)
          : rawWanted;

      if (isInViewRef.current && wantedFrame !== lastRequestedFrameRef.current) {
        lastRequestedFrameRef.current = wantedFrame;
        globalFrameCache.requestWindow(
          id,
          wantedFrame,
          motion.direction,
          curProfile.prefetchAhead,
          curProfile.prefetchBehind
        );

        if (displayed >= 0.72 && motion.direction >= 0 && !preloadedNextRef.current) {
          preloadedNextRef.current = true;
          globalFrameCache.preloadNextSection(orderIndex, 6);
        } else if (displayed < 0.5) {
          preloadedNextRef.current = false;
        }
      }

      const minIntervalMs = qualityMods.targetFps <= 30 ? 32 : qualityMods.targetFps <= 45 ? 21 : 0;
      const nowMs = timeSec * 1000;
      if (minIntervalMs > 0 && nowMs - lastDrawTimeRef.current < minIntervalMs) {
        return;
      }

      const best = globalFrameCache.getBestFrame(
        id,
        variant,
        wantedFrame,
        motion.direction,
        drawnFrameRef.current
      );
      const isUniqueDraw = Boolean(best && best.index !== drawnFrameRef.current);
      const shouldDraw = Boolean(best && (isUniqueDraw || needsRedrawRef.current));

      let renderMs = 0;
      let uploadMs = 0;
      if (shouldDraw) {
        const fitMode = mobileContain && curProfile.isMobile ? 'contain' : 'cover';

        if (glRenderer && glRenderer.isReady()) {
          const glRes = glRenderer.draw(
            best.key,
            best.bitmap,
            canvas.width,
            canvas.height,
            fitMode,
            fitBelowNavbar
          );
          if (glRes) {
            uploadMs = glRes.uploadMs;
            renderMs = glRes.drawMs;
          }
        } else {
          if (!ctx2d) {
            ctx2d = canvas.getContext('2d', { alpha: false, desynchronized: true });
          }
          if (ctx2d) {
            const t0 = performance.now();
            drawCanvas2D(ctx2d, best.bitmap, canvas.width, canvas.height, fitMode, fitBelowNavbar);
            renderMs = performance.now() - t0;
          }
        }

        drawnFrameRef.current = best.index;
        needsRedrawRef.current = false;
        lastDrawTimeRef.current = nowMs;
        if (!hasPaintedCanvasRef.current) {
          hasPaintedCanvasRef.current = true;
          setHasFirstFrame(true);
        }
      }

      if (isInViewRef.current) {
        const scrollLatencyMs =
          motion.lastScrollEventMs > 0 ? Math.max(0, performance.now() - motion.lastScrollEventMs) : 0;
        const gpuStats = glRenderer ? glRenderer.getTextureStats() : { gpuTextures: 0, gpuMemoryMB: 0 };

        performanceMonitor.recordTick({
          deltaMs: deltaMs || 16.67,
          renderMs,
          uploadMs,
          isMoving,
          isUniqueDraw,
          scrollLatencyMs,
        });

        performanceMonitor.updateSectionState({
          id,
          variant,
          sourceFps: variantMeta.fps || 60,
          backend,
          scrollVelocity: motion.scrollVelocity,
          rawProgress: motion.rawProgress,
          targetProgress: motion.targetProgress,
          displayedProgress: displayed,
          currentFrame: best ? best.index : drawnFrameRef.current,
          requestedFrame: wantedFrame,
          resolution: `${canvas.width}x${canvas.height}`,
          gpuTextures: gpuStats.gpuTextures,
          gpuMemoryMB: gpuStats.gpuMemoryMB,
        });
      }
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      gsapCtx.revert();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleViewportResize);
      window.removeEventListener('orientationchange', handleOrientationChange);
      window.clearTimeout(refreshTimer);
      if (glRenderer) glRenderer.destroy();
      globalFrameCache.unregisterSection(id);
    };
  }, [
    baseUrl,
    chapters,
    eager,
    finishAt,
    fitBelowNavbar,
    id,
    mobileContain,
    onReady,
    orderIndex,
    padLength,
    smoothing,
    variant,
    variantMeta.fps,
    variantMeta.frameCount,
    variantMeta.height,
    variantMeta.width,
  ]);

  const activeChapter =
    chapters && activeChapterIdx >= 0 ? chapters[activeChapterIdx] || chapters[0] : null;

  return (
    <section
      id={id}
      ref={containerRef}
      aria-label={ariaLabel}
      className={`relative ${trackHeightClass} bg-surface border-b border-outline-variant ${
        fitBelowNavbar ? 'scroll-mt-20' : ''
      }`}
    >
      <div
        ref={stageRef}
        className={`sticky w-full overflow-hidden flex items-center justify-center ${
          mobileBgClass
            ? `${mobileBgClass} md:bg-primary`
            : mobileContain
              ? 'bg-[#C9CBBC] md:bg-primary'
              : 'bg-primary'
        } ${
          fitBelowNavbar ? 'top-20 h-[calc(100dvh-5rem)]' : 'top-0 h-[100dvh] min-h-[100svh]'
        }`}
      >
        <img
          src={firstFrameUrl}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full pointer-events-none select-none ${
            mobileContain ? 'object-contain md:object-cover' : 'object-cover'
          } ${fitBelowNavbar ? 'object-top' : 'object-center'} ${
            hasFirstFrame ? 'opacity-0' : 'opacity-100'
          }`}
        />

        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block z-[1]"
          aria-hidden="true"
        />

        {blurWatermark && (
          <div
            className="pointer-events-none absolute bottom-0 right-0 w-44 h-28 sm:w-64 sm:h-32 z-[2]"
            style={{
              backdropFilter: 'blur(48px) brightness(0.82)',
              WebkitBackdropFilter: 'blur(48px) brightness(0.82)',
              WebkitMaskImage:
                'radial-gradient(ellipse 75% 75% at 70% 65%, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 95%)',
              maskImage:
                'radial-gradient(ellipse 75% 75% at 70% 65%, rgba(0,0,0,1) 45%, rgba(0,0,0,0) 95%)',
            }}
            aria-hidden="true"
          />
        )}

        {mobileEdgeColor && (
          <>
            <div
              className="pointer-events-none md:hidden absolute inset-x-0 top-0 h-16 z-[2]"
              style={{
                background: `linear-gradient(to bottom, ${mobileEdgeColor} 75%, transparent 100%)`,
              }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none md:hidden absolute inset-x-0 bottom-0 h-10 z-[2]"
              style={{
                background: `linear-gradient(to top, ${mobileEdgeColor} 55%, transparent 100%)`,
              }}
              aria-hidden="true"
            />
          </>
        )}

        {activeChapter && (
          <>
            <div
              className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-primary/70 via-primary/15 to-primary/40"
              aria-hidden="true"
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] max-w-7xl mx-auto px-4 sm:px-page-margin pb-8 sm:pb-16 flex flex-col items-start gap-4 sm:gap-6">
              <div
                key={activeChapter.title}
                className="flex flex-col gap-2 sm:gap-3 w-full min-w-0 max-w-xl text-on-primary"
              >
                {activeChapter.eyebrow && (
                  <div className="chapter-eyebrow-enter flex items-center gap-2.5">
                    <span className="w-6 h-px bg-tertiary" aria-hidden="true" />
                    <span className="font-label text-[11px] sm:text-label-sm uppercase tracking-widest text-on-primary/85">
                      {activeChapter.eyebrow}
                    </span>
                  </div>
                )}

                <h2 className="chapter-title-enter font-display text-[26px] leading-[32px] sm:text-display-lg-mobile lg:text-display-lg uppercase text-on-primary text-balance break-words">
                  {activeChapter.title}
                </h2>

                <p className="chapter-subtitle-enter font-body text-sm sm:text-body-lg text-on-primary/85 max-w-md text-pretty">
                  {activeChapter.subtitle}
                </p>

                <div className="md:hidden mt-1 w-28 h-[2px] bg-pure-white/20 overflow-hidden rounded-full">
                  <div
                    ref={progressBarRef}
                    className="h-full bg-pure-white transition-[width] duration-75"
                    style={{ width: '0%' }}
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {showScrollPrompt && (
          <div
            ref={scrollPromptRef}
            className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-[3] hidden md:flex flex-col items-center gap-1.5 text-on-primary/80 animate-pulse transition-opacity duration-300"
          >
            <span className="font-label text-label-sm uppercase tracking-widest">
              Scroll Down
            </span>
            <span className="material-symbols-outlined text-title-md">keyboard_arrow_down</span>
          </div>
        )}
      </div>
    </section>
  );
}
