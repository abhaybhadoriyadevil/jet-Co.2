import { useEffect, useMemo, useRef, useState } from 'react';
import alsamaBloomGif from '../../assets/images/alsama_scent_bloom.gif';
import alsamaStackedGif from '../../assets/images/alsama_scent_stacked.gif';

export default function ScrollVideoShowcase({
  id,
  ariaLabel,
  videoSrc,
  segments,
  chapters,
  showScrollPrompt = false,
  fitBelowNavbar = false,
  trackHeightClass = 'h-[220vh]',
  smoothing = 0.16,
  finishAt = 0.88,
  mobileContain = false,
  mobileBgClass = '',
  mobileEdgeColor = '',
  blurWatermark = false,
  eager = false,
  posterSrc = '',
  onReady,
}) {
  const normalizedSegments = useMemo(
    () =>
      segments && segments.length > 0
        ? segments.map((seg) => ({ startTime: 0, ...seg }))
        : [{ src: videoSrc, startTime: 0 }],
    [segments, videoSrc]
  );

  const containerRef = useRef(null);
  const videoRefs = useRef([]);
  const durationsRef = useRef([]);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);

  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [shouldPreload, setShouldPreload] = useState(eager);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (eager || shouldPreload) return undefined;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldPreload(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldPreload(true);
          observer.disconnect();
        }
      },
      { rootMargin: '1200px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager, shouldPreload]);

  useEffect(() => {
    durationsRef.current = normalizedSegments.map(() => 0);

    const cleanups = normalizedSegments.map((seg, idx) => {
      const video = videoRefs.current[idx];
      if (!video) return () => {};

      const handleLoadedMetadata = () => {
        if (Number.isFinite(video.duration) && video.duration > 0) {
          const end = seg.endTime ? Math.min(seg.endTime, video.duration) : video.duration;
          durationsRef.current[idx] = Math.max(0, end - seg.startTime);
        }
      };

      const handleLoadedData = () => {
        const initialTime = seg.startTime + 0.001;
        if (Math.abs(video.currentTime - initialTime) > 0.05) {
          video.currentTime = initialTime;
        }
        if (idx === 0) {
          setVideoReady(true);
          if (onReady) onReady();
        }
      };

      video.addEventListener('loadedmetadata', handleLoadedMetadata);
      video.addEventListener('loadeddata', handleLoadedData);

      if (video.readyState >= 1) {
        handleLoadedMetadata();
      }
      if (video.readyState >= 2) {
        handleLoadedData();
      }

      return () => {
        video.removeEventListener('loadedmetadata', handleLoadedMetadata);
        video.removeEventListener('loadeddata', handleLoadedData);
      };
    });

    return () => cleanups.forEach((fn) => fn());
  }, [normalizedSegments]);

  useEffect(() => {
    const updateTargetFromScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const navOffset = fitBelowNavbar ? 80 : 0;
      const rect = container.getBoundingClientRect();
      const stickyHeight = window.innerHeight - navOffset;
      const scrollable = rect.height - stickyHeight;
      if (scrollable <= 0) return;

      const raw = (navOffset - rect.top) / scrollable;
      const mapped = finishAt > 0 ? raw / finishAt : raw;
      targetProgressRef.current = Math.min(1, Math.max(0, mapped));
    };

    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    window.addEventListener('resize', updateTargetFromScroll, { passive: true });
    updateTargetFromScroll();

    let rafId = 0;

    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const next = current + (target - current) * smoothing;
      currentProgressRef.current =
        Math.abs(target - next) < 0.002 ? target : next;

      setProgress(currentProgressRef.current);

      const playableDurations = durationsRef.current;
      const totalPlayable = playableDurations.reduce((sum, d) => sum + d, 0);

      if (totalPlayable > 0) {
        const globalTime = currentProgressRef.current * totalPlayable;
        let accumulated = 0;
        let nextActiveIdx = playableDurations.length - 1;
        let localOffset = 0;

        for (let i = 0; i < playableDurations.length; i += 1) {
          const segDur = playableDurations[i];
          if (globalTime <= accumulated + segDur || i === playableDurations.length - 1) {
            nextActiveIdx = i;
            localOffset = globalTime - accumulated;
            break;
          }
          accumulated += segDur;
        }

        setActiveIndex((prev) => (prev !== nextActiveIdx ? nextActiveIdx : prev));

        const seg = normalizedSegments[nextActiveIdx];
        const video = videoRefs.current[nextActiveIdx];
        if (video && seg && Number.isFinite(video.duration) && !video.seeking) {
          const maxTime = seg.endTime ? Math.min(seg.endTime, video.duration) : video.duration;
          const safeEnd = Math.max(seg.startTime, maxTime - 0.05);
          const nextTime = Math.min(safeEnd, Math.max(seg.startTime, seg.startTime + localOffset));
          if (Math.abs(video.currentTime - nextTime) > 0.008) {
            video.currentTime = nextTime;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', updateTargetFromScroll);
    };
  }, [fitBelowNavbar, normalizedSegments, smoothing, finishAt]);

  const activeChapter =
    chapters && chapters.length > 0
      ? chapters.find((c) => progress >= c.range[0] && progress < c.range[1]) ||
        chapters[chapters.length - 1]
      : null;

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
        className={`sticky w-full overflow-hidden flex items-center justify-center ${
          mobileBgClass
            ? `${mobileBgClass} md:bg-primary`
            : mobileContain
              ? 'bg-[#C9CBBC] md:bg-primary'
              : 'bg-primary'
        } ${
          fitBelowNavbar ? 'top-20 h-[calc(100vh-5rem)]' : 'top-0 h-screen'
        }`}
      >
        {!videoReady && (
          <div className="absolute inset-0 z-[1] flex items-center justify-center bg-[#000C2C] px-4 overflow-hidden">
            {posterSrc ? (
              <img
                src={posterSrc}
                alt=""
                aria-hidden="true"
                className="w-full h-full object-cover opacity-80"
              />
            ) : (
              <>
                <img
                  src={alsamaStackedGif}
                  alt="ALSAMA Scent"
                  className="md:hidden w-[72vw] max-w-[280px] h-auto object-contain select-none"
                />
                <img
                  src={alsamaBloomGif}
                  alt="ALSAMA Scent"
                  className="hidden md:block w-[84vw] max-w-[460px] lg:max-w-[520px] h-auto object-contain select-none"
                />
              </>
            )}
          </div>
        )}

        {normalizedSegments.map((seg, idx) => (
          <video
            key={seg.src}
            ref={(el) => {
              videoRefs.current[idx] = el;
            }}
            src={seg.src}
            poster={posterSrc || undefined}
            muted
            playsInline
            preload={shouldPreload ? 'auto' : 'metadata'}
            className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
              mobileContain ? 'object-contain md:object-cover' : 'object-cover'
            } transform-gpu ${
              fitBelowNavbar ? 'object-top' : 'object-center'
            } ${idx === activeIndex && videoReady ? 'opacity-100 z-[1]' : 'opacity-0 z-0'}`}
          />
        ))}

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
                    <span className="font-label text-[10px] sm:text-label-sm uppercase tracking-widest text-on-primary/85">
                      {activeChapter.eyebrow}
                    </span>
                  </div>
                )}

                <h2 className="chapter-title-enter font-display text-[22px] leading-[28px] sm:text-display-lg-mobile lg:text-display-lg uppercase text-on-primary text-balance break-words">
                  {activeChapter.title}
                </h2>

                {activeChapter.subtitle && (
                  <p className="chapter-subtitle-enter font-body text-xs sm:text-body-lg text-on-primary/85 max-w-md text-pretty">
                    {activeChapter.subtitle}
                  </p>
                )}

                <div className="mt-1 w-28 sm:w-36 h-[2px] bg-pure-white/20 overflow-hidden rounded-full">
                  <div
                    className="h-full bg-pure-white transition-[width] duration-75"
                    style={{ width: `${Math.round(progress * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {showScrollPrompt && progress < 0.06 && (
          <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-[3] hidden md:flex flex-col items-center gap-1.5 text-on-primary/80 animate-pulse">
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
