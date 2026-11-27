'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { importDefaultProfile, installerId } = require('../cli/profile-upgrade');

function temporary(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'aelunae-profile-test-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  return root;
}

test('desktop upgrade preserves sessions and encrypted storage together, and keeps the source and an existing destination intact', t => {
  const root = temporary(t), source = path.join(root, 'FixtureProduct'), target = path.join(root, 'Aelunae');
  fs.mkdirSync(source);
  for (const [name, text] of [['fixtureproduct-state.json', '{"sessions":[{"id":"first"}]}'], ['Local State', 'key material fixture'], ['provider-keys.json', '{"model":"ciphertext"}'], ['SingletonLock', 'old pid']]) fs.writeFileSync(path.join(source, name), text);
  assert.equal(importDefaultProfile(target, 'desktop'), target);
  assert.equal(fs.existsSync(target), false, 'unrelated applications are ignored');
  const family = installerId('FixtureProduct');
  importDefaultProfile(target, 'desktop', family);
  assert.deepEqual(JSON.parse(fs.readFileSync(path.join(target, 'aelunae-state.json'))).sessions, [{ id: 'first' }]);
  for (const name of ['Local State', 'provider-keys.json']) assert.deepEqual(fs.readFileSync(path.join(target, name)), fs.readFileSync(path.join(source, name)));
  assert.ok(fs.existsSync(path.join(source, 'fixtureproduct-state.json')));
  assert.equal(fs.existsSync(path.join(target, 'SingletonLock')), false);
  fs.writeFileSync(path.join(target, 'aelunae-state.json'), 'new data');
  importDefaultProfile(target, 'desktop', family);
  assert.equal(fs.readFileSync(path.join(target, 'aelunae-state.json'), 'utf8'), 'new data');
});

test('CLI migration preserves session files and excludes stale locks and linked directories', t => {
  const root = temporary(t), source = path.join(root, '.fixtureproduct-cli'), target = path.join(root, '.aelunae-cli');
  const sessions = path.join(source, 'sessions'); fs.mkdirSync(sessions, {recursive:true});
  fs.writeFileSync(path.join(sessions, '1.json'), '{"title":"previous session"}');
  fs.writeFileSync(path.join(sessions, '1.json.lock'), 'old pid');
  const outside = path.join(root, 'outside'); fs.mkdirSync(outside);
  fs.symlinkSync(outside, path.join(sessions, 'outside'), process.platform === 'win32' ? 'junction' : 'dir');
  importDefaultProfile(target, 'cli', installerId('FixtureProduct'));
  assert.deepEqual(fs.readdirSync(path.join(target, 'sessions')), ['1.json']);
  assert.deepEqual(fs.readFileSync(path.join(target, 'sessions', '1.json')), fs.readFileSync(path.join(sessions, '1.json')));
});
