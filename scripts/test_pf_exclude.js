#!/usr/bin/env node
/** PF_EXCLUDE regression (no per-share price cap) */
const { loadApp } = require('./lib/app_vm');
const EXPORTS =
  'pfBookOf,pfBookIntentOf,pfSharePriceUsd,buildPortfolioEngine,CO';
const { T } = loadApp(EXPORTS);
const byId = id => T.CO.find(o => o.id === id);

let failed = 0;
function ok(name, cond, detail) {
  if (cond) console.log('PASS', name, detail || '');
  else {
    console.log('FAIL', name, detail || '');
    failed++;
  }
}

for (const id of ['voyager', 'archer', 'rklb']) {
  const o = byId(id);
  ok('EXCLUDE ' + id + ' pfBook null', T.pfBookOf(o) == null, 'intent=' + T.pfBookIntentOf(o));
}

ok('EXCLUDE excluded not in wait picks', (() => {
  const w = T.buildPortfolioEngine().picks.filter(p => p.bucket === 'wait').map(p => p.o.id);
  return !w.includes('voyager') && !w.includes('archer') && !w.includes('rklb');
})(), T.buildPortfolioEngine().picks.filter(p => p.bucket === 'wait').map(p => p.o.id).join(','));

ok('RKLB PF_EXCLUDE not price cap', (() => {
  const o = byId('rklb');
  return T.pfBookIntentOf(o) === 'wait' && T.pfBookOf(o) == null && T.pfSharePriceUsd(o) > 50;
})());

console.log(failed ? '\n' + failed + ' failed' : '\nall pf exclude tests passed');
process.exit(failed ? 1 : 0);
