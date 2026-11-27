'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');

// The install family is the GUID used by the original Windows installer. Both
// clients use it to identify their own earlier default profile by directory
// name. Discovery never opens another application's settings or credentials.
const installFamily = 'ca58bfa3-03d2-5d65-b688-6f82bea8a213';
const nsisNamespace = Buffer.from('50e065bc313411e69bab38c9862bdaf3', 'hex');
function installerId(product) {
  const bytes = createHash('sha1')
    .update(nsisNamespace)
    .update('com.jiuyue.' + product.toLowerCase())
    .digest()
    .subarray(0, 16);
  bytes[6] = (bytes[6] & 15) | 80;
  bytes[8] = (bytes[8] & 63) | 128;
  const hex = bytes.toString('hex');
  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20),
  ].join('-');
}

// Only user-owned application data belongs in the new profile. Chromium locks,
// code/GPU caches and in-flight temporary files continue to belong to the old instance.
const desktopFiles = new Set([
  'Local State',
  'Local Storage',
  'IndexedDB',
  'attachments',
  'workspaces',
  'turn-history',
  'file-history',
  'memory',
  'extensions',
  'ui-plugins',
  'wallpapers',
  'scheduled-tasks',
  'message-channels',
  'computer-use-memory.json',
  'provider-keys.json',
]);
function importDefaultProfile(target, kind, family = installFamily) {
  target = path.resolve(target);
  const parent = path.dirname(target);
  if (fs.existsSync(target) || !fs.existsSync(parent)) return target;
  const candidates = fs.readdirSync(parent, { withFileTypes: true }).filter((entry) => {
    if (!entry.isDirectory()) return false;
    const match = (kind === 'cli' ? /^\.([a-z][a-z0-9-]*)-cli$/i : /^([a-z][a-z0-9-]*)$/i).exec(
      entry.name,
    );
    return match && installerId(match[1]) === family;
  });
  if (candidates.length !== 1) return target;
  const source = path.join(parent, candidates[0].name);
  const oldState = candidates[0].name.toLowerCase() + '-state.json';
  const entries = fs.readdirSync(source, { withFileTypes: true });
  if (kind === 'desktop' && !entries.some((e) => e.isFile() && e.name.toLowerCase() === oldState))
    return target;
  const stage = fs.mkdtempSync(path.join(parent, '.aelunae-import-'));
  try {
    for (const entry of entries) {
      const name = entry.name;
      const isState = kind === 'desktop' && name.toLowerCase() === oldState;
      if (kind === 'desktop' && !isState && !desktopFiles.has(name)) continue;
      if (!entry.isFile() && !entry.isDirectory()) continue;
      const destination = path.join(stage, isState ? 'aelunae-state.json' : name);
      fs.cpSync(path.join(source, name), destination, {
        recursive: true,
        errorOnExist: true,
        force: false,
        filter: (file) => {
          const stat = fs.lstatSync(file);
          return (
            (stat.isFile() || stat.isDirectory()) && !/\.(?:lock|tmp)$/i.test(path.basename(file))
          );
        },
      });
    }
    // Publish only a complete snapshot. Another first launch can win the race.
    try {
      fs.renameSync(stage, target);
    } catch (err) {
      if (
        !['EEXIST', 'ENOTEMPTY', 'EPERM'].includes(err.code) ||
        !fs.statSync(target, { throwIfNoEntry: false })?.isDirectory()
      )
        throw err;
    }
  } finally {
    if (path.dirname(stage) === parent && fs.existsSync(stage))
      fs.rmSync(stage, { recursive: true });
  }
  return target;
}
module.exports = { importDefaultProfile, installerId, installFamily };
