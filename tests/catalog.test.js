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

const installed = ctx.filterItems(scan.available, true, 'installed', '', t);
assert.strictEqual(installed.length, 2);
const available = ctx.filterItems(scan.available, true, 'available', '', t);
assert.strictEqual(available.length, ctx.ALL_ITEMS.length - 2, 'every item is on exactly one tab');
assert.strictEqual(ctx.filterItems({}, false, 'installed', '', t).length, 0, 'nothing is listed before the first scan');

const bySection = ctx.filterItems({}, true, 'available', 'file managers', t);
assert.ok(bySection.length > 4 && bySection.every((i) => i.sectionLabel === 'File Managers'), 'section label matches');

const byCommand = ctx.filterItems({}, true, 'available', 'btm', t);
assert.strictEqual(byCommand.length, 1);
assert.strictEqual(byCommand[0].id, 'bottom');

// 4. 2D grid navigation
assert.strictEqual(ctx.moveGridIndex(0, 1, 0, 10, 4), 1);
assert.strictEqual(ctx.moveGridIndex(0, 0, 1, 10, 4), 4);
assert.strictEqual(ctx.moveGridIndex(7, 0, 1, 10, 4), 9, 'down from row 1 col 3 lands on last item of partial row 2');
assert.strictEqual(ctx.moveGridIndex(9, 0, -1, 10, 4), 5);
assert.strictEqual(ctx.moveGridIndex(0, -1, 0, 10, 4), 0);

// 5. Command preview
assert.strictEqual(ctx.commandPreview({ command: 'powertop', needsRoot: true }), 'sudo powertop');
assert.strictEqual(ctx.commandPreview({ command: 'btop', needsRoot: false }), 'btop');

assert.strictEqual(ctx.commandPreview({ command: 'trip', args: ['1.1.1.1'] }), 'trip 1.1.1.1');

// 6. Catalog integrity
const en = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'i18n', 'en.json'), 'utf8'));
assert.strictEqual(new Set(ctx.ALL_ITEMS.map((i) => i.id)).size, ctx.ALL_ITEMS.length, 'ids are unique');
for (const i of ctx.ALL_ITEMS) {
  assert.ok(['repo', 'aur'].includes(i.source) && /^[a-z0-9@._+-]+$/i.test(i.pkg), i.id + ' has a package');
  assert.ok(i.glyph && en[i.subtitleKey] && en[i.sectionLabelKey], i.id + ' has a glyph and strings');
}

// 7. Favorites
const plain = (v) => JSON.parse(JSON.stringify(v));
assert.deepStrictEqual(plain(ctx.parseFavorites('["yazi","btop","yazi","<b>x</b>",5]')), ['yazi', 'btop'], 'known ids, once, in order');
assert.deepStrictEqual(plain(ctx.parseFavorites('not json')), []);
assert.deepStrictEqual(plain(ctx.parseFavorites('{}')), []);
let favs = ctx.toggleFavorite(ctx.toggleFavorite([], 'yazi'), 'htop');
assert.deepStrictEqual(plain(favs), ['yazi', 'htop'], 'later favorites go after earlier ones');
const order = (f) => plain(ctx.favoritesFirst([{ id: 'btop' }, { id: 'htop' }, { id: 'yazi' }], f).map((i) => i.id));
assert.deepStrictEqual(order(favs), ['yazi', 'htop', 'btop']);
assert.deepStrictEqual(order(ctx.toggleFavorite(favs, 'yazi')), ['htop', 'btop', 'yazi'], 'unpinned goes back to its place');

console.log('Catalog.js tests passed (' + ctx.ALL_ITEMS.length + ' catalog entries verified).');
