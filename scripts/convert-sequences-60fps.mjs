import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import ffmpegPath from 'ffmpeg-static';

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, 'assets');
const OUT_DIR = path.join(ROOT, 'public', 'sequences-60fps');
const TMP_ROOT = path.join(ROOT, '.tmp-rife');
const RIFE_DIR = path.join(ROOT, '.tools', 'rife-ncnn-vulkan-20221029-windows');
const RIFE_EXE = path.join(RIFE_DIR, 'rife-ncnn-vulkan.exe');
const RIFE_MODEL = path.join(RIFE_DIR, 'rife-v4.6');

const VIDEOS = [
  { id: 'home', file: '1.mp4', sourceFps: 24, durationSec: 10.0, targetFrames: 600 },
  { id: 'collection-3d', file: '3.mp4', sourceFps: 24, durationSec: 8.0, targetFrames: 480 },
  { id: 'showcase-3d', file: '2.mp4', sourceFps: 24, durationSec: 4.0, targetFrames: 240 },
  { id: 'atmosphere-3d', file: '6.mp4', sourceFps: 24, durationSec: 8.0, targetFrames: 480 },
];

const TIERS = {
  desktop: { width: 1280, quality: 78 },
  mobile: { width: 768, quality: 73 },
  low: { width: 640, quality: 68 },
};

function cleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function getWebpStats(dir) {
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.webp'))
    .sort();
  let totalBytes = 0;
  for (const f of files) {
    totalBytes += fs.statSync(path.join(dir, f)).size;
  }
  return {
    frameCount: files.length,
    totalBytes,
    avgFrameBytes: files.length > 0 ? Math.round(totalBytes / files.length) : 0,
  };
}

function processVideo(video) {
  const inputPath = path.join(ASSETS_DIR, video.file);
  if (!fs.existsSync(inputPath)) {
    throw new Error(`Missing source video: ${inputPath}`);
  }

  const tmpVideo = path.join(TMP_ROOT, video.id);
  const srcDir = path.join(tmpVideo, 'src');
  const interpDir = path.join(tmpVideo, 'interp');
  cleanDir(srcDir);
  cleanDir(interpDir);

  const tStart = Date.now();
  console.log(`\n[${video.id}] Extracting ${video.file} frames @ 1280x720...`);
  execFileSync(
    ffmpegPath,
    [
      '-y',
      '-i',
      inputPath,
      '-vf',
      'scale=1280:-2:flags=lanczos',
      '-an',
      path.join(srcDir, 'frame_%06d.png'),
    ],
    { stdio: 'pipe' }
  );

  const srcCount = fs.readdirSync(srcDir).filter((f) => f.endsWith('.png')).length;
  console.log(
    `[${video.id}] Extracted ${srcCount} source frames. Running RIFE v4.6 GPU -> ${video.targetFrames} frames (60 FPS)...`
  );

  const tRife = Date.now();
  execFileSync(
    RIFE_EXE,
    [
      '-i',
      srcDir,
      '-o',
      interpDir,
      '-n',
      String(video.targetFrames),
      '-m',
      RIFE_MODEL,
      '-g',
      '0',
      '-j',
      '2:2:2',
      '-f',
      'frame_%06d.png',
    ],
    { stdio: 'pipe' }
  );
  const rifeSec = ((Date.now() - tRife) / 1000).toFixed(1);
  const interpFiles = fs.readdirSync(interpDir).filter((f) => f.endsWith('.png'));
  console.log(`[${video.id}] RIFE generated ${interpFiles.length} frames in ${rifeSec}s.`);

  const variantsMeta = {};
  for (const [tierName, cfg] of Object.entries(TIERS)) {
    const outTierDir = path.join(OUT_DIR, video.id, tierName);
    cleanDir(outTierDir);

    const scaleFilter = cfg.width === 1280 ? 'null' : `scale=${cfg.width}:-2:flags=lanczos`;
    console.log(`[${video.id}] Encoding ${tierName} (${cfg.width}px, q=${cfg.quality})...`);

    execFileSync(
      ffmpegPath,
      [
        '-y',
        '-framerate',
        '60',
        '-i',
        path.join(interpDir, 'frame_%06d.png'),
        '-vf',
        scaleFilter,
        '-vcodec',
        'libwebp',
        '-lossless',
        '0',
        '-compression_level',
        '4',
        '-q:v',
        String(cfg.quality),
        '-preset',
        'picture',
        path.join(outTierDir, 'frame_%06d.webp'),
      ],
      { stdio: 'pipe' }
    );

    const stats = getWebpStats(outTierDir);
    const height = Math.round((cfg.width * 9) / 16 / 2) * 2;
    variantsMeta[tierName] = {
      width: cfg.width,
      height,
      fps: 60,
      quality: cfg.quality,
      frameCount: stats.frameCount,
      totalBytes: stats.totalBytes,
      avgFrameBytes: stats.avgFrameBytes,
      pattern: 'frame_%06d.webp',
      firstFrame: 'frame_000001.webp',
    };
    console.log(
      `  -> ${tierName}: ${stats.frameCount} frames, ${(stats.totalBytes / 1024 / 1024).toFixed(2)} MB (avg ${(stats.avgFrameBytes / 1024).toFixed(1)} KB/f)`
    );
  }

  // Clean temp frames for this video immediately to keep disk usage minimal.
  fs.rmSync(tmpVideo, { recursive: true, force: true });
  console.log(`[${video.id}] Finished in ${((Date.now() - tStart) / 1000).toFixed(1)}s.`);

  return {
    sequenceId: video.id,
    sourceFile: video.file,
    sourceBytes: fs.statSync(inputPath).size,
    sourceFps: video.sourceFps,
    interpolatedFps: 60,
    durationSec: video.durationSec,
    interpolationMethod: 'rife-ncnn-vulkan (rife-v4.6, GPU RTX 3050)',
    sceneCuts: 0,
    availableVariants: ['desktop', 'mobile', 'low'],
    ...variantsMeta,
  };
}

function main() {
  if (!fs.existsSync(RIFE_EXE)) {
    throw new Error(`RIFE binary not found at ${RIFE_EXE}`);
  }
  if (!ffmpegPath || !fs.existsSync(ffmpegPath)) {
    throw new Error('ffmpeg-static binary not found.');
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.mkdirSync(TMP_ROOT, { recursive: true });

  const onlyArg = process.argv.find((a) => a.startsWith('--only='));
  const onlyIds = onlyArg
    ? new Set(onlyArg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean))
    : null;
  const manifestPath = path.join(ROOT, 'src', 'data', 'sequenceManifest60.json');
  const manifest = onlyIds && fs.existsSync(manifestPath)
    ? JSON.parse(fs.readFileSync(manifestPath, 'utf8'))
    : {};

  for (const video of VIDEOS) {
    if (onlyIds && !onlyIds.has(video.id)) continue;
    manifest[video.id] = processVideo(video);
  }

  fs.rmSync(TMP_ROOT, { recursive: true, force: true });

  const json = JSON.stringify(manifest, null, 2);
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), json, 'utf8');
  fs.writeFileSync(path.join(ROOT, 'src', 'data', 'sequenceManifest60.json'), json, 'utf8');
  console.log('\nAll 60 FPS sequences & manifests generated successfully!');
}

main();
