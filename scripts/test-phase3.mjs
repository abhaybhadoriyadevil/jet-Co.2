import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { AdaptiveMotionController } from '../src/utils/AdaptiveMotionController.js';
import { GlobalFrameCacheManager } from '../src/utils/GlobalFrameCacheManager.js';

const ROOT = process.cwd();

test('AdaptiveMotionController: timeline normalization, forward/reverse, and direction reversal', () => {
  const ctrl = new AdaptiveMotionController({ baseSmoothing: 0.12, finishAt: 0.9 });

  ctrl.onScrollUpdate(0.45, 1);
  assert.equal(ctrl.rawProgress, 0.45);
  assert.equal(ctrl.targetProgress, 0.5);
  assert.equal(ctrl.direction, 1);

  // Step forward with 16.67ms delta
  const p1 = ctrl.step(0.01667, false);
  assert.ok(p1 > 0 && p1 <= 0.5, `Expected p1 in (0, 0.5], got ${p1}`);

  // Immediate direction reversal
  ctrl.onScrollUpdate(0.18, -1);
  assert.equal(ctrl.direction, -1);
  assert.ok(Math.abs(ctrl.targetProgress - 0.2) < 1e-6);

  // End-of-section completion buffer clamps targetProgress to 1.0
  ctrl.onScrollUpdate(0.95, 1);
  assert.equal(ctrl.targetProgress, 1);
});

test('AdaptiveMotionController: reduced-motion snaps immediately without interpolation', () => {
  const ctrl = new AdaptiveMotionController({ baseSmoothing: 0.1, finishAt: 1.0 });
  ctrl.onScrollUpdate(0.75, 1);
  const p = ctrl.step(0.01667, true);
  assert.equal(p, 0.75);
});

test('AdaptiveMotionController: rapid scroll velocity clamping prevents abrupt single-frame jumps', () => {
  const ctrl = new AdaptiveMotionController({
    baseSmoothing: 0.12,
    finishAt: 0.9,
    minVel: 0.55,
    maxVel: 1.6,
  });
  ctrl.onScrollUpdate(0.9, 1);
  const p = ctrl.step(0.01667, false);
  // Even at maxVel=1.6, 16.67ms step cannot exceed ~0.027
  assert.ok(p <= 1.6 * 0.01667 + 1e-6, `Expected clamped step, got ${p}`);
});

test('GlobalFrameCacheManager: memory budget, offscreen-first eviction, pinned frame 0, and cleanup', () => {
  const cache = new GlobalFrameCacheManager();
  let closedCount = 0;
  const makeBitmap = (w = 1280, h = 720) => ({
    width: w,
    height: h,
    close: () => {
      closedCount += 1;
    },
  });

  // ~3.52 MB per 1280x720 frame; budget 10 MB holds 2 frames + pinned frame 0
  cache.setGlobalBudget({ cacheBudgetBytes: 10 * 1024 * 1024, maxInFlight: 2 });
  cache.registerSection('home', {
    orderIndex: 0,
    variant: 'desktop',
    baseUrl: '/sequences-60fps/home/desktop',
    frameCount: 900,
    frameWidth: 1280,
    frameHeight: 720,
    padLength: 6,
  });
  cache.registerSection('collection-3d', {
    orderIndex: 1,
    variant: 'desktop',
    baseUrl: '/sequences-60fps/collection-3d/desktop',
    frameCount: 480,
    frameWidth: 1280,
    frameHeight: 720,
    padLength: 6,
  });

  cache.setSectionVisibility('home', false);
  cache.setSectionVisibility('collection-3d', true);

  cache.storeFrame({ sectionId: 'home', variant: 'desktop', index: 0, bitmap: makeBitmap(), width: 1280, height: 720 });
  cache.storeFrame({ sectionId: 'home', variant: 'desktop', index: 10, bitmap: makeBitmap(), width: 1280, height: 720 });
  cache.storeFrame({ sectionId: 'collection-3d', variant: 'desktop', index: 0, bitmap: makeBitmap(), width: 1280, height: 720 });
  cache.storeFrame({ sectionId: 'collection-3d', variant: 'desktop', index: 5, bitmap: makeBitmap(), width: 1280, height: 720 });

  // Offscreen home:10 should be evicted before visible collection-3d:5, and frame 0s stay pinned
  assert.ok(closedCount >= 1, 'Expected ImageBitmap.close() on eviction');
  assert.ok(cache.cache.has('home:desktop:0'), 'Frame 0 must stay pinned');
  assert.ok(!cache.cache.has('home:desktop:10'), 'Offscreen frame 10 should evict first');

  cache.unregisterSection('home');
  cache.unregisterSection('collection-3d');
  assert.equal(cache.cache.size, 0);
});

test('GlobalFrameCacheManager: prevents backward visual jumps during forward scroll', () => {
  const cache = new GlobalFrameCacheManager();
  const makeBitmap = () => ({ width: 1280, height: 720, close: () => {} });
  cache.setGlobalBudget({ cacheBudgetBytes: 50 * 1024 * 1024, maxInFlight: 2 });
  cache.registerSection('home', {
    orderIndex: 0,
    variant: 'desktop',
    baseUrl: '/sequences-60fps/home/desktop',
    frameCount: 900,
    frameWidth: 1280,
    frameHeight: 720,
    padLength: 6,
  });

  cache.storeFrame({ sectionId: 'home', variant: 'desktop', index: 10, bitmap: makeBitmap(), width: 1280, height: 720 });
  cache.storeFrame({ sectionId: 'home', variant: 'desktop', index: 20, bitmap: makeBitmap(), width: 1280, height: 720 });

  // Currently showing frame 20, scrolling forward toward frame 25 (not decoded yet)
  // Must NOT jump backward to frame 10!
  const best = cache.getBestFrame('home', 'desktop', 25, 1, 20);
  assert.equal(best.index, 20);
  cache.unregisterSection('home');
});

test('GlobalFrameCacheManager: duplicate request prevention & frame URL formatting', () => {
  const cache = new GlobalFrameCacheManager();
  assert.equal(
    cache.getFrameUrl('/sequences-60fps/home/desktop', 0, 6),
    '/sequences-60fps/home/desktop/frame_000001.webp'
  );
  assert.equal(
    cache.getFrameUrl('/sequences/home/desktop', 0, 4),
    '/sequences/home/desktop/frame_0001.webp'
  );

  cache.registerSection('home', {
    orderIndex: 0,
    variant: 'desktop',
    baseUrl: '/sequences-60fps/home/desktop',
    frameCount: 900,
    frameWidth: 1280,
    frameHeight: 720,
    padLength: 6,
  });

  cache.enqueue('home', 'desktop', '/sequences-60fps/home/desktop', 5, 1, 6);
  cache.enqueue('home', 'desktop', '/sequences-60fps/home/desktop', 5, 2, 6);
  assert.equal(cache.pendingQueue.size, 1);
  cache.unregisterSection('home');
});

test('60 FPS manifest & generated WebP frames validation (when generated)', () => {
  const manifestPath = path.join(ROOT, 'src', 'data', 'sequenceManifest60.json');
  if (!fs.existsSync(manifestPath)) {
    return; // Will be validated after conversion completes
  }
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const expectedIds = ['home', 'collection-3d', 'showcase-3d', 'atmosphere-3d'];
  for (const id of expectedIds) {
    assert.ok(manifest[id], `Missing manifest entry for ${id}`);
    for (const tier of ['desktop', 'mobile', 'low']) {
      const meta = manifest[id][tier];
      assert.equal(meta.fps, 60);
      assert.ok(meta.frameCount > 0);
      const dir = path.join(ROOT, 'public', 'sequences-60fps', id, tier);
      assert.ok(fs.existsSync(dir), `Missing dir ${dir}`);
      const firstFile = path.join(dir, 'frame_000001.webp');
      const lastFile = path.join(dir, `frame_${String(meta.frameCount).padStart(6, '0')}.webp`);
      assert.ok(fs.existsSync(firstFile) && fs.statSync(firstFile).size > 100);
      assert.ok(fs.existsSync(lastFile) && fs.statSync(lastFile).size > 100);
    }
  }
});
