#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const RECIPES = ['title', 'kinetic-type', 'cards', 'metrics', 'code', 'diagram', 'spotlight', 'closing'];
const TRANSITIONS = ['cut', 'fade', 'wipe'];
const requireValue = (condition, message) => { if (!condition) throw new Error(message); };
const finite = value => typeof value === 'number' && Number.isFinite(value);
const plain = value => value && typeof value === 'object' && !Array.isArray(value);
function text(value, name, maximum, empty = false) {
  requireValue(typeof value === 'string' && (empty || value.trim().length > 0) && value.length <= maximum, name + ' must be ' + (empty ? 'a string' : 'nonempty text') + ' of at most ' + maximum + ' characters');
}
function validatePlan(plan) {
  requireValue(plain(plan) && plan.version === 1, 'Expected a motion plan with version: 1');
  text(plan.title, 'title', 240);
  const canvas = plan.canvas;
  requireValue(plain(canvas), 'canvas is required');
  for (const key of ['width', 'height']) requireValue(Number.isInteger(canvas[key]) && canvas[key] >= 128 && canvas[key] <= 4096 && canvas[key] % 2 === 0, 'canvas.' + key + ' must be an even integer from 128 to 4096');
  requireValue(canvas.width * canvas.height <= 16777216, 'Canvas exceeds the pixel budget');
  requireValue(finite(canvas.fps) && canvas.fps >= 1 && canvas.fps <= 120, 'canvas.fps must be from 1 to 120');
  requireValue(finite(canvas.durationMs) && canvas.durationMs >= 1000 && canvas.durationMs <= 600000, 'canvas.durationMs must be from 1000 to 600000');
  requireValue(Number.isInteger(plan.seed) && plan.seed >= 0 && plan.seed <= 4294967295, 'seed must be an unsigned 32-bit integer');
  const direction = plan.direction;
  requireValue(plain(direction), 'direction is required');
  text(direction.preset, 'direction.preset', 80);
  text(direction.fontFamily, 'direction.fontFamily', 240);
  for (const key of ['background', 'foreground', 'accent', 'muted']) requireValue(typeof direction[key] === 'string' && /^#[0-9a-f]{6}$/i.test(direction[key]), 'direction.' + key + ' must be a six-digit hex color');
  requireValue(['calm', 'balanced', 'bold'].includes(direction.energy), 'direction.energy must be calm, balanced, or bold');
  requireValue(['low', 'medium', 'high'].includes(direction.density), 'direction.density must be low, medium, or high');
  requireValue(Array.isArray(plan.scenes) && plan.scenes.length >= 1 && plan.scenes.length <= 32, 'scenes must contain 1 to 32 entries');
  const ids = new Set(), warnings = [];
  let end = 0;
  for (const scene of plan.scenes) {
    requireValue(plain(scene), 'Each scene must be an object');
    requireValue(typeof scene.id === 'string' && /^[a-z][a-z0-9-]{0,63}$/.test(scene.id) && !ids.has(scene.id), 'Each scene needs a unique lowercase id');
    ids.add(scene.id);
    requireValue(finite(scene.startMs) && finite(scene.endMs) && Math.abs(scene.startMs - end) < 0.001 && scene.endMs > scene.startMs && scene.endMs <= canvas.durationMs + 0.001, 'Scenes must cover the timeline in order without gaps or overlaps: ' + scene.id);
    requireValue(RECIPES.includes(scene.recipe), 'Unknown recipe in scene ' + scene.id);
    requireValue(TRANSITIONS.includes(scene.transition), 'Unknown transition in scene ' + scene.id);
    text(scene.title, scene.id + '.title', 240);
    text(scene.body, scene.id + '.body', 1600, true);
    requireValue(finite(scene.holdMs) && scene.holdMs >= 0 && scene.holdMs <= scene.endMs - scene.startMs, 'holdMs must fit inside scene ' + scene.id);
    if (scene.title.length + scene.body.length > 120 && scene.endMs - scene.startMs < 3000) warnings.push('Check reading time at the delivery size for scene ' + scene.id);
    end = scene.endMs;
  }
  requireValue(Math.abs(end - canvas.durationMs) < 0.001, 'The final scene must end at canvas.durationMs');
  return { valid: true, scenes: ids.size, frames: Math.ceil(canvas.durationMs * canvas.fps / 1000), warnings };
}

function readCatalog() {
  const catalog = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'motion-presets.json'), 'utf8'));
  requireValue(catalog.version === 1 && Array.isArray(catalog.presets), 'Invalid motion preset catalog');
  const ids = new Set();
  for (const preset of catalog.presets) {
    requireValue(typeof preset.id === 'string' && !ids.has(preset.id), 'Preset ids must be unique');
    requireValue(Array.isArray(preset.recipes) && preset.recipes.length >= 2 && preset.recipes.every(recipe => RECIPES.includes(recipe)), 'Invalid recipes for preset ' + preset.id);
    ids.add(preset.id);
  }
  return catalog.presets;
}
function sizeOf(value) {
  const sizes = { landscape: '1920x1080', portrait: '1080x1920', square: '1080x1080' };
  const match = String(sizes[value] || value).match(/^(\d+)x(\d+)$/i);
  requireValue(match, '--size must be landscape, portrait, square, or WIDTHxHEIGHT');
  return { width: Number(match[1]), height: Number(match[2]) };
}
function createPlan(options) {
  const preset = readCatalog().find(item => item.id === (options.preset || 'precision-grid'));
  requireValue(preset, 'Unknown preset; use the list command to inspect available directions');
  text(options.title, '--title', 240);
  if (options.subtitle != null) text(options.subtitle, '--subtitle', 1600, true);
  const durationMs = Number(options.duration ?? 12) * 1000, fps = Number(options.fps ?? 30);
  requireValue(finite(durationMs) && durationMs >= 1000 && durationMs <= 600000, '--duration must be from 1 to 600 seconds');
  requireValue(finite(fps) && fps >= 1 && fps <= 120, '--fps must be from 1 to 120');
  const frames = Math.ceil(durationMs * fps / 1000), count = Math.min(frames, durationMs < 4000 ? 2 : durationMs < 8000 ? 3 : 4);
  const names = count === 1 ? ['message'] : count === 2 ? ['opening', 'ending'] : count === 3 ? ['opening', 'development', 'ending'] : ['opening', 'development', 'evidence', 'ending'];
  const scenes = names.map((id, index) => {
    const startMs = index === 0 ? 0 : Math.round(index * frames / count) * 1000 / fps;
    const endMs = index === count - 1 ? durationMs : Math.round((index + 1) * frames / count) * 1000 / fps;
    const ending = index === count - 1 && count > 1;
    return {
      id, startMs, endMs, recipe: ending ? 'closing' : preset.recipes[index % preset.recipes.length],
      title: index === 0 || ending ? options.title : index === 1 ? 'Make the structure visible' : 'Give the evidence room',
      body: index === 0 || ending ? options.subtitle || '' : index === 1 ? 'Replace this demonstration with your verified product story.' : 'Use real results, footage, or project details here.',
      transition: index === 0 ? 'fade' : preset.energy === 'bold' ? 'cut' : 'fade',
      holdMs: Math.min(1000, (endMs - startMs) * 0.35),
    };
  });
  const { id, background, foreground, accent, muted, fontFamily, energy, density } = preset;
  const plan = { version: 1, title: options.title, canvas: { ...sizeOf(options.size || 'landscape'), fps, durationMs }, seed: Number(options.seed ?? 42), direction: { preset: id, background, foreground, accent, muted, fontFamily, energy, density }, scenes };
  validatePlan(plan);
  return plan;
}
function htmlForPlan(plan) {
  validatePlan(plan);
  const template = fs.readFileSync(path.join(ROOT, 'assets', 'templates', 'video-starter.html'), 'utf8');
  requireValue(template.includes('</head>'), 'The starter template is missing its head element');
  const json = JSON.stringify(plan).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  return template.replace('</head>', '<script>window.__ACHERNAR_MOTION_PLAN__=' + json + ';</script>\n</head>');
}
function writeDelivery(plan, filename) {
  requireValue(typeof filename === 'string' && /\.html$/i.test(filename), '--out must name a new .html file');
  const output = path.resolve(filename), sidecar = output.replace(/\.html$/i, '.motion.json');
  for (const file of [output, sidecar]) {
    let exists = false;
    try { fs.lstatSync(file); exists = true; } catch (error) { if (error.code !== 'ENOENT') throw error; }
    requireValue(!exists, 'Refusing to replace an existing file: ' + file);
  }
  const html = htmlForPlan(plan), created = [];
  fs.mkdirSync(path.dirname(output), { recursive: true });
  try {
    fs.writeFileSync(output, html, { flag: 'wx' }); created.push(output);
    fs.writeFileSync(sidecar, JSON.stringify(plan, null, 2) + '\n', { flag: 'wx' }); created.push(sidecar);
  } catch (error) {
    for (const file of created.reverse()) fs.rmSync(file, { force: true });
    throw error;
  }
  return { html: output, plan: sidecar, ...validatePlan(plan) };
}
function optionsFor(args, allowed) {
  const options = {};
  for (let i = 0; i < args.length; i += 2) {
    const flag = args[i];
    requireValue(flag.startsWith('--') && allowed.includes(flag.slice(2)), 'Unknown option: ' + flag);
    const key = flag.slice(2), value = args[i + 1];
    requireValue(value != null && !value.startsWith('--') && !Object.hasOwn(options, key), 'Expected one value for ' + flag);
    options[key] = value;
  }
  return options;
}
const HELP = 'Achernar motion plans\n' +
  '  list [--query text]\n' +
  '  create --title text --out new.html [--preset id] [--subtitle text] [--duration seconds] [--fps number] [--size landscape|portrait|square|WIDTHxHEIGHT] [--seed integer]\n' +
  '  build --plan edited.motion.json --out revised.html\n' +
  '  validate plan.motion.json\n' +
  'Create/build write a new HTML file and a sibling .motion.json. Existing files are never replaced.\n';
function main(argv = process.argv.slice(2)) {
  const [command, ...args] = argv;
  if (!command || command === '--help' || command === 'help') return process.stdout.write(HELP);
  let result;
  if (command === 'list') {
    const options = optionsFor(args, ['query']), query = String(options.query || '').toLowerCase();
    result = readCatalog().filter(item => JSON.stringify(item).toLowerCase().includes(query));
  } else if (command === 'validate') {
    requireValue(args.length === 1 && !args[0].startsWith('--'), 'validate needs one motion plan path');
    result = validatePlan(JSON.parse(fs.readFileSync(args[0], 'utf8')));
  } else if (command === 'create') {
    const options = optionsFor(args, ['preset', 'title', 'subtitle', 'duration', 'fps', 'size', 'seed', 'out']);
    result = writeDelivery(createPlan(options), options.out);
  } else if (command === 'build') {
    const options = optionsFor(args, ['plan', 'out']);
    requireValue(options.plan, 'build needs --plan');
    result = writeDelivery(JSON.parse(fs.readFileSync(options.plan, 'utf8')), options.out);
  } else throw new Error('Unknown command; use --help');
  process.stdout.write(JSON.stringify(result, null, 2) + '\n');
}
module.exports = { RECIPES, TRANSITIONS, readCatalog, validatePlan, createPlan, htmlForPlan, writeDelivery, main };
if (require.main === module) {
  try { main(); } catch (error) { process.stderr.write(error.message + '\n'); process.exitCode = 1; }
}
