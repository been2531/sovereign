#!/usr/bin/env node
/** PRICES snapshot: 적정(tgt) must not mirror trailing P/E (tpe). */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const text = fs.readFileSync(path.join(ROOT, 'src', 'prices.js'), 'utf8');
const m = text.match(/const PRICES=(\{[\s\S]*\});\s*$/);
if (!m) {
  console.log('FAIL prices.js parse', 'PRICES blob missing');
  process.exit(1);
}
const prices = JSON.parse(m[1]);
const refresh = fs.readFileSync(path.join(ROOT, 'scripts', 'refresh_prices_snapshot.py'), 'utf8');
if (/rec\["tpe"\]\s*=\s*q\["tgt"\]/.test(refresh) || /v\["tpe"\]\s*=\s*v\["tgt"\]/.test(refresh)) {
  console.log('FAIL refresh_prices_snapshot.py', 'must not copy tgt into tpe');
  process.exit(1);
}

let failed = 0;
const eq = [];
for (const [sym, v] of Object.entries(prices)) {
  const tgt = v.tgt != null ? +v.tgt : null;
  const tpe = v.tpe != null ? +v.tpe : null;
  if (tgt != null && tpe != null && isFinite(tgt) && isFinite(tpe) && tgt > 0 && tpe > 0 && Math.abs(tgt - tpe) < 1e-4) {
    eq.push(sym);
  }
}
const mustHave = ['VOYG', 'VRT'];
for (const sym of mustHave) {
  if (!prices[sym]) {
    console.log('FAIL prices snapshot', sym + ' missing from PRICES');
    failed++;
  }
}
if (eq.length) {
  console.log('FAIL tgt equals tpe', eq.join(', '));
  failed++;
} else {
  console.log('PASS tgt≠tpe', Object.keys(prices).length + ' symbols');
}
process.exit(failed ? 1 : 0);
