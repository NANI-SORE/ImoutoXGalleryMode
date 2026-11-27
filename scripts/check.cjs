#!/usr/bin/env node
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const root = path.resolve(__dirname, '..');
function run(args) {
  const result = spawnSync(process.execPath, args, { cwd: root, stdio: 'inherit' });
  if (result.error) { console.error(result.error.message); process.exit(1); }
  if (result.status !== 0) process.exit(result.status || 1);
}
for (const file of ['x-gallery-mode.user.js', 'x-gallery-local-check.user.js']) run(['--check', file]);
// Explicit filenames work on Windows and Node 22, without shell wildcard expansion.
const tests = fs.readdirSync(path.join(root, 'tests')).filter(name => name.endsWith('.test.js')).sort();
if (!tests.length) throw new Error('No tests found');
run(['--test', ...tests.map(name => path.join('tests', name))]);
