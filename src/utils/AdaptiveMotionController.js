/**
 * Adaptive scroll-to-animation motion controller.
 * Separates raw scroll progress, target progress (with completion buffer),
 * and displayed progress with delta-time easing, scroll velocity measurement,
 * adaptive acceleration/deceleration, and rapid direction reversal support.
 */
export class AdaptiveMotionController {
  constructor({ baseSmoothing = 0.1, finishAt = 0.92, minVel = 0.55, maxVel = 1.6 } = {}) {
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

    // Instantaneous scroll velocity smoothed lightly to avoid noisy spikes.
    const instantVel = Math.abs(rawDelta) / dtSec;
    this.scrollVelocity = this.scrollVelocity * 0.65 + instantVel * 0.35;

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

    // Decay scroll velocity when user stops scrolling.
    if (performance.now() - this.lastScrollEventMs > 60) {
      this.scrollVelocity *= Math.exp(-8 * dtSec);
    }

    const diff = this.targetProgress - this.displayedProgress;
    const absDiff = Math.abs(diff);

    if (absDiff < 0.0006) {
      this.displayedProgress = this.targetProgress;
      return this.displayedProgress;
    }

    // Adaptive smoothing: slightly tighter when gap is large or user reversed direction,
    // gentle deceleration as displayed approaches target.
    const adaptiveFactor = Math.min(2.2, 1 + absDiff * 2.5);
    const alpha = 1 - Math.exp(-this.baseSmoothing * 60 * adaptiveFactor * dtSec);
    const desiredDelta = diff * alpha;

    // Velocity-scaled limit prevents abrupt jumps on flicks while keeping catch-up smooth.
    const dynamicCap = Math.min(
      this.maxVel,
      Math.max(this.minVel, this.minVel + this.scrollVelocity * 0.65)
    );
    const maxStep = dynamicCap * dtSec;
    const clampedDelta = Math.max(-maxStep, Math.min(maxStep, desiredDelta));

    const next = this.displayedProgress + clampedDelta;
    this.displayedProgress = Math.abs(this.targetProgress - next) < 0.0006 ? this.targetProgress : next;
    return this.displayedProgress;
  }
}
