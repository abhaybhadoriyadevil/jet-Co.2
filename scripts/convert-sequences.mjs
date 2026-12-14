import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import ffmpegPath from 'ffmpeg-static';

const ROOT = process.cwd();
const ASSETS_DIR = path.join(ROOT, 'assets');
const OUT_DIR = path.join(ROOT, 'public', 'sequences');

const VIDEOS = [
  {
    id: 'home',
    file: '1.mp4',
    desktop: { width: 1280, fps: 30, quality: 75 },
    mobile: { width: 768, fps: 24, quality: 72 },
    low: { width: 640, fps: 16, quality: 68 },
  },
  {
    id: 'collection-3d',
    file: '3.mp4',
    desktop: { width: 1280, fps: 30, quality: 75 },
    mobile: { width: 768, fps: 24, quality: 72 },
    low: { width: 640, fps: 16, quality: 68 },
  },
  {
    id: 'showcase-3d',
    file: '2.mp4',
    desktop: { width: 1280, fps: 30, quality: 75 },
    mobile: { width: 768, fps: 24, quality: 72 },
    low: { width: 640, fps: 16, quality: 68 },
  },
  {
    id: 'atmosphere-3d',
    file: '6.mp4',
    desktop: { width: 1280, fps: 30, quality: 75 },
    mobile: { width: 768, fps: 24, quality: 72 },
    low: { width: 640, fps: 16, quality: 68 },
  },
];

function ensureCleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function getDirStats(dir) {
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.webp'))
    .sort();
  let totalBytes = 0;
  for (const file of files) {
    totalBytes += fs.statSync(path.join(dir, file)).size;
  }
  return { frameCount: files.length, totalBytes };
}

function convertVariant(inputPath, outDir, { width, fps, quality }) {
  ensureCleanDir(outDir);
  const pattern = path.join(outDir, 'frame_%04d.webp');
  const args = [
    '-y',
    '-i',
    inputPath,
    '-vf',
    `fps=${fps},scale=${width}:-2:flags=lanczos`,
    '-vcodec',
    'libwebp',
    '-lossless',
    '0',
    '-compression_level',
    '4',
    '-q:v',
    String(quality),
    '-preset',
    'picture',
    '-an',
    pattern,
  ];

  execFileSync(ffmpegPath, args, { stdio: 'pipe' });
  const stats = getDirStats(outDir);
  const height = Math.round((width * 9) / 16 / 2) * 2;
  return {
    width,
    height,
    fps,
    quality,
    frameCount: stats.frameCount,
    totalBytes: stats.totalBytes,
  };
}

function main() {
  if (!ffmpegPath || !fs.existsSync(ffmpegPath)) {
    throw new Error('ffmpeg-static binary not found.');
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const manifest = {};

  for (const video of VIDEOS) {
    const inputPath = path.join(ASSETS_DIR, video.file);
    if (!fs.existsSync(inputPath)) {
      throw new Error(`Missing source video: ${inputPath}`);
    }
    const sourceBytes = fs.statSync(inputPath).size;
    console.log(`Converting ${video.file} (${(sourceBytes / 1024 / 1024).toFixed(2)} MB)...`);

    const desktopStats = convertVariant(
      inputPath,
      path.join(OUT_DIR, video.id, 'desktop'),
      video.desktop
    );
    const mobileStats = convertVariant(
      inputPath,
      path.join(OUT_DIR, video.id, 'mobile'),
      video.mobile
    );
    const lowStats = convertVariant(
      inputPath,
      path.join(OUT_DIR, video.id, 'low'),
      video.low
    );

    manifest[video.id] = {
      sourceFile: video.file,
      sourceBytes,
      desktop: desktopStats,
      mobile: mobileStats,
      low: lowStats,
    };

    console.log(
      `  -> ${video.id}: desktop ${desktopStats.frameCount}f (${(desktopStats.totalBytes / 1024 / 1024).toFixed(2)} MB), mobile ${mobileStats.frameCount}f (${(mobileStats.totalBytes / 1024 / 1024).toFixed(2)} MB), low ${lowStats.frameCount}f (${(lowStats.totalBytes / 1024 / 1024).toFixed(2)} MB)`
    );
  }

  const manifestJson = JSON.stringify(manifest, null, 2);
  fs.writeFileSync(path.join(OUT_DIR, 'manifest.json'), manifestJson, 'utf8');
  fs.writeFileSync(
    path.join(ROOT, 'src', 'data', 'sequenceManifest.json'),
    manifestJson,
    'utf8'
  );
  console.log('Done! Manifest written to public/sequences/manifest.json and src/data/sequenceManifest.json');
}

main();
