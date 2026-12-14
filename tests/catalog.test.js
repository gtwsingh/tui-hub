#!/usr/bin/env node
'use strict';

const fs = require('fs');
const vm = require('vm');
const assert = require('assert');
const path = require('path');

const catalogPath = path.join(__dirname, '..', 'Catalog.js');
const raw = fs.readFileSync(catalogPath, 'utf8').replace(/^\s*\.pragma library\s*\n?/, '');
const ctx = {};
vm.createContext(ctx);
vm.runInContext(raw, ctx, { filename: 'Catalog.js' });

// 1. Markup neutralization for shared tooltip/notification sinks
const payload = '<img src="https://example.invalid/tracker"> & <b>bold</b>\x00\x07';
const safe = ctx.neutralizeMarkup(payload, 160);
assert.strictEqual(safe.includes('<'), false, 'must neutralize <');
assert.strictEqual(safe.includes('>'), false, 'must neutralize >');
assert.strictEqual(safe.includes('&'), false, 'must neutralize &');
assert.strictEqual(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/.test(safe), false, 'must strip control chars');
assert.strictEqual(ctx.neutralizeMarkup('a'.repeat(500), 20).length, 20, 'must bound length');

// 2. Scan JSON parsing & bounds validation
assert.strictEqual(ctx.parseScanOutput(''), null);
assert.strictEqual(ctx.parseScanOutput('not json'), null);
assert.strictEqual(ctx.parseScanOutput('[]'), null);
assert.strictEqual(ctx.parseScanOutput('x'.repeat(20000)), null, 'must reject oversized scan output');

const scan = ctx.parseScanOutput(JSON.stringify({
  detectedTerminal: 'alacritty; rm -rf /',
  omarchyTerminal: '<img src=x>ghostty',
  available: { btop: true, powertop: true, fake: true, yazi: 'yes' }
}));
assert.strictEqual(scan.installedCount, 2, 'only boolean true catalog entries count');
assert.strictEqual(scan.available.btop, true);
assert.strictEqual(scan.available.powertop, true);
assert.strictEqual(scan.available.yazi, false, 'non-boolean truthy must be rejected');
assert.strictEqual(scan.available.fake, undefined, 'unknown ids must not enter available map');
assert.strictEqual(scan.detectedTerminal, 'alacrittyrm-rf', 'terminal id must be sanitized');
assert.strictEqual(scan.omarchyTerminal, 'imgsrcxghostty', 'omarchy terminal must be sanitized');

// 3. Filtering (availability + search query)
const t = (k) => ({
  'section.monitors': 'System Monitors',
  'tui.btop': 'Resource monitor',
  'tui.powertop': 'Power consumption',
  'section.files': 'File Managers',
  'tui.yazi': 'Fast async terminal file manager'
}[k] || k);

const installedOnly = ctx.filterItems(scan.available, true, false, '', t);
assert.strictEqual(installedOnly.length, 2);

const withUnavailable = ctx.filterItems(scan.available, true, true, '', t);
assert.strictEqual(withUnavailable.length, ctx.ALL_ITEMS.length);

const filteredBySection = ctx.filterItems(scan.available, true, true, 'file managers', t);
assert.strictEqual(filteredBySection.length, 4, 'all 4 file managers match section label');

const filteredByCommand = ctx.filterItems(scan.available, true, true, 'btm', t);
assert.strictEqual(filteredByCommand.length, 1);
assert.strictEqual(filteredByCommand[0].id, 'bottom');

// 4. 2D grid navigation
assert.strictEqual(ctx.moveGridIndex(0, 1, 0, 10, 4), 1);
assert.strictEqual(ctx.moveGridIndex(0, 0, 1, 10, 4), 4);
assert.strictEqual(ctx.moveGridIndex(7, 0, 1, 10, 4), 9, 'down from row 1 col 3 lands on last item of partial row 2');
assert.strictEqual(ctx.moveGridIndex(9, 0, -1, 10, 4), 5);
assert.strictEqual(ctx.moveGridIndex(0, -1, 0, 10, 4), 0);

// 5. Command preview
assert.strictEqual(ctx.commandPreview({ command: 'powertop', needsRoot: true }), 'sudo powertop');
assert.strictEqual(ctx.commandPreview({ command: 'btop', needsRoot: false }), 'btop');

console.log('Catalog.js tests passed (' + ctx.ALL_ITEMS.length + ' catalog entries verified).');
