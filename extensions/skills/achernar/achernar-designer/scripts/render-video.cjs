#!/usr/bin/env node
'use strict';
// Original Achernar frame renderer. Copy this file into your project's scripts/.
// Requires Node.js and playwright-core in the project; never installs packages.
const fs = require('node:fs'), path = require('node:path');
const { pathToFileURL, fileURLToPath } = require('node:url');
const { spawn, spawnSync } = require('node:child_process');

const HELP = 'Usage: node scripts/render-video.cjs --input scene.html --out NEW_FRAME_DIR [--fps 30] [--from 0] [--to milliseconds] [--width 1920 --height 1080] [--video new.mp4] [--audio local.wav] [--browser-path executable] [--no-grain]';
function localPath(value, label) {
  if (!value || typeof value !== 'string') throw new Error(label + ' must be a local file path');
  if (/^[a-z][a-z0-9+.-]*:/i.test(value) && !path.win32.isAbsolute(value)) {
    if (!/^file:/i.test(value)) throw new Error(label + ' must be a local file path; remote and data URLs are not accepted');
    try { return fileURLToPath(value); } catch { throw new Error(label + ' must be a local file path'); }
  }
  return path.resolve(value);
}
function dimension(value, label) {
  if (!Number.isInteger(value) || value < 128 || value > 4096 || value % 2) throw new Error(label + ' must be an even integer from 128 to 4096');
  return value;
}
function parseArgs(argv) {
  const options = {}, names = new Map([['input', 'input'], ['out', 'out'], ['fps', 'fps'], ['from', 'from'], ['to', 'to'], ['width', 'width'], ['height', 'height'], ['video', 'video'], ['audio', 'audio'], ['browser-path', 'browserPath']]);
  for (let i = 0; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--help' || token === '-h') { options.help = true; continue; }
    if (token === '--no-grain') { options.noGrain = true; continue; }
    const match = /^--([^=]+)(?:=(.*))?$/.exec(token), key = match && names.get(match[1]);
    if (!key) throw new Error('Unknown option: ' + token + '\n' + HELP);
    if (options[key] !== undefined) throw new Error('Duplicate option: --' + match[1]);
    const value = match[2] === undefined ? argv[++i] : match[2];
    if (!value || value.startsWith('--')) throw new Error('Missing value for --' + match[1]);
    options[key] = ['fps', 'from', 'to', 'width', 'height'].includes(key) ? Number(value) : value;
  }
  if (options.help) return options;
  options.input = localPath(options.input, '--input'); options.out = localPath(options.out, '--out');
  for (const key of ['video', 'audio', 'browserPath']) if (options[key] !== undefined) options[key] = localPath(options[key], '--' + key);
  if (options.audio && !options.video) throw new Error('--audio requires --video');
  if (options.fps !== undefined && (!Number.isFinite(options.fps) || options.fps < 1 || options.fps > 120)) throw new Error('--fps must be from 1 to 120');
  options.from ??= 0;
  if (!Number.isFinite(options.from) || options.from < 0 || options.to !== undefined && (!Number.isFinite(options.to) || options.to <= options.from)) throw new Error('Invalid time range: --from is inclusive, --to is exclusive and must be greater');
  if ((options.width === undefined) !== (options.height === undefined)) throw new Error('--width and --height must be supplied together');
  if (options.width !== undefined) { dimension(options.width, '--width'); dimension(options.height, '--height'); }
  if (options.video && path.extname(options.video).toLowerCase() !== '.mp4') throw new Error('--video must name a new .mp4 file');
  return options;
}
function frameTimes(from, to, fps) {
  if (![from, to, fps].every(Number.isFinite) || from < 0 || to <= from || fps < 1 || fps > 120 || to - from > 600000) throw new Error('Invalid frame range or frame rate');
  const count = Math.ceil((to - from) * fps / 1000);
  if (count > 72000) throw new Error('Frame range exceeds the 72,000-frame budget');
  return Array.from({ length: count }, (_, index) => from + index * 1000 / fps);
}
function resolvePlaywright() {
  try { return require(require.resolve('playwright-core', { paths: [process.cwd(), path.resolve(__dirname, '..')] })); }
  catch { throw new Error('playwright-core was not found in the current project or the script project. Run npm install --save-dev playwright-core in your project, then use an installed Chrome/Edge or --browser-path. Nothing was installed automatically.'); }
}
async function launch(chromium, executablePath) {
  if (executablePath) return chromium.launch({ executablePath, headless: true });
  const failures = [];
  for (const channel of ['chrome', 'msedge']) {
    try { return await chromium.launch({ channel, headless: true }); } catch (error) { failures.push(channel + ': ' + error.message.split('\n')[0]); }
  }
  try { return await chromium.launch({ headless: true }); } catch { throw new Error('No usable browser was found. Install Chrome/Edge, provide --browser-path, or install a matching Playwright Chromium explicitly. ' + failures.join('; ')); }
}
function assertNew(target, label) { if (fs.existsSync(target)) throw new Error(label + ' already exists; choose a new output path: ' + target); }
function assertFile(target, label) { if (!fs.statSync(target).isFile()) throw new Error(label + ' must be a regular local file'); }
function run(program, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(program, args, { stdio: ['ignore', 'ignore', 'pipe'], windowsHide: true }); let stderr = '';
    child.stderr.on('data', chunk => { stderr = (stderr + chunk).slice(-12000); });
    child.on('error', reject); child.on('exit', code => code === 0 ? resolve() : reject(new Error(program + ' failed (' + code + '): ' + stderr.trim())));
  });
}
async function main(argv = process.argv.slice(2)) {
  const options = parseArgs(argv); if (options.help) { console.log(HELP); return; }
  assertNew(options.out, 'Frame directory'); assertFile(options.input, '--input');
  if (options.video) { assertNew(options.video, 'Video'); if (!fs.existsSync(path.dirname(options.video))) throw new Error('The video output parent directory must already exist'); }
  if (options.audio) assertFile(options.audio, '--audio');
  if (options.browserPath) assertFile(options.browserPath, '--browser-path');
  if (options.video && spawnSync('ffmpeg', ['-version'], { windowsHide: true, stdio: 'ignore' }).status !== 0) throw new Error('FFmpeg is required only for --video and was not found on PATH. Install it explicitly, or omit --video to render PNG frames and a manifest.');
  const { chromium } = resolvePlaywright(), browser = await launch(chromium, options.browserPath);
  let manifest, outputCreated = false;
  try {
    const context = await browser.newContext({ viewport: { width: options.width || 1920, height: options.height || 1080 }, deviceScaleFactor: 1, reducedMotion: 'reduce', serviceWorkers: 'block' });
    const errors = [], blocked = [];
    await context.route('**/*', route => {
      if (/^(?:https?|wss?|ftp):/i.test(route.request().url())) { blocked.push(route.request().url()); return route.abort('blockedbyclient'); }
      return route.continue();
    });
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message)); page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    const failOnPageErrors = () => { if (errors.length || blocked.length) throw new Error('Animation export failed: ' + errors.concat(blocked.map(url => 'Network resource blocked: ' + url)).join('\n')); };
    const url = pathToFileURL(options.input); url.searchParams.set('export', '');
    await page.goto(url.href, { waitUntil: 'load', timeout: 30000 }); failOnPageErrors();
    await page.waitForFunction(() => window.designerAnimation && typeof window.designerAnimation.render === 'function', null, { timeout: 15000 });
    await page.evaluate(async () => {
      let timer;
      try {
        await Promise.race([(async () => {
          await Promise.all([document.fonts.ready, Promise.resolve(window.designerAnimation.ready)]);
          await Promise.all([...document.images].map(async image => {
            if (!image.complete) await new Promise((resolve, reject) => { image.addEventListener('load', resolve, { once: true }); image.addEventListener('error', () => reject(new Error('Image failed to load: ' + image.currentSrc)), { once: true }); });
            if (!image.naturalWidth) throw new Error('Image failed to load: ' + image.currentSrc);
            if (image.decode) await image.decode();
          }));
        })(), new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('Animation fonts, images, or ready promise did not settle within 30 seconds')), 30000); })]);
      } finally { clearTimeout(timer); }
    });
    failOnPageErrors();
    const metadata = await page.evaluate(() => ({ duration: designerAnimation.duration, width: designerAnimation.width, height: designerAnimation.height, fps: designerAnimation.fps }));
    dimension(metadata.width, 'Animation width'); dimension(metadata.height, 'Animation height');
    if (!Number.isFinite(metadata.duration) || metadata.duration < 1000 || metadata.duration > 600000) throw new Error('Animation duration must be from 1000 to 600000 milliseconds');
    const fps = options.fps ?? metadata.fps ?? 30, to = options.to ?? metadata.duration;
    if (to > metadata.duration || options.from >= metadata.duration) throw new Error('Requested time range lies outside the animation duration');
    const times = frameTimes(options.from, to, fps), width = options.width ?? metadata.width, height = options.height ?? metadata.height;
    if (Math.abs(width / height - metadata.width / metadata.height) > 1e-6) throw new Error('Output dimensions must preserve the animation aspect ratio; change canvas dimensions in the motion plan for a different composition');
    await page.setViewportSize({ width, height });
    if (options.noGrain) await page.evaluate(() => { if (typeof designerAnimation.setGrain === 'function') designerAnimation.setGrain(false); });
    // Nonrecursive creation of the leaf refuses an existing directory, including races.
    await fs.promises.mkdir(path.dirname(options.out), { recursive: true }); await fs.promises.mkdir(options.out); outputCreated = true;
    manifest = { version: 1, input: options.input, width, height, fps, durationMs: metadata.duration, range: { fromMs: options.from, toMs: to, toExclusive: true }, frameCount: 0, expectedFrameCount: times.length, encodedDurationMs: times.length * 1000 / fps, frames: [], status: 'rendering' };
    for (const [index, timeMs] of times.entries()) {
      await page.evaluate(async timeMs => { if (typeof designerAnimation.setPlaying === 'function') designerAnimation.setPlaying(false); await designerAnimation.render(timeMs); }, timeMs);
      failOnPageErrors();
      const file = 'frame-' + String(index).padStart(6, '0') + '.png';
      await page.screenshot({ path: path.join(options.out, file), animations: 'disabled' }); failOnPageErrors();
      manifest.frames.push({ index, file, timeMs }); manifest.frameCount++;
    }
    manifest.status = 'frames-complete';
    if (options.video) {
      const args = ['-n', '-framerate', String(fps), '-i', path.join(options.out, 'frame-%06d.png')];
      if (options.audio) args.push('-i', options.audio, '-map', '0:v:0', '-map', '1:a:0', '-c:a', 'aac', '-af', 'apad');
      args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-r', String(fps), '-frames:v', String(manifest.frameCount), '-t', String(manifest.frameCount / fps));
      if (options.audio) args.push('-shortest');
      args.push(options.video); await run('ffmpeg', args);
      manifest.video = { path: options.video, audio: options.audio || null, status: 'encoded' }; manifest.status = 'complete';
    }
    await fs.promises.writeFile(path.join(options.out, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n');
    console.log(JSON.stringify({ frameCount: manifest.frameCount, width, height, fps, manifest: path.join(options.out, 'manifest.json'), video: manifest.video?.path || null }));
    return manifest;
  } catch (error) {
    if (outputCreated && manifest) await fs.promises.writeFile(path.join(options.out, 'manifest.json'), JSON.stringify({ ...manifest, status: 'failed', error: error.message }, null, 2) + '\n').catch(() => {});
    throw error;
  } finally { await browser.close(); }
}
module.exports = { parseArgs, frameTimes, resolvePlaywright, main };
if (require.main === module) main().catch(error => { console.error(error.message); process.exitCode = 1; });
