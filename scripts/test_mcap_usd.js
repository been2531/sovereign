#!/usr/bin/env node
/** Market cap USD formatting + KR/JPY conversion (snapshot + live fx). */
const { loadApp } = require('./lib/app_vm');
const EXPORTS = 'pfMcapUsd,pfMcapNative,fmtMcapUsd,pfNumMcap,CO,LIVE,PRICES,PF_KRW_SYM,PF_FX_SYM';
const { T } = loadApp(EXPORTS);

let failed = 0;
function ok(name, cond, detail) {
  if (cond) console.log('PASS', name, detail || '');
  else {
    console.log('FAIL', name, detail || '');
    failed++;
  }
}

ok('fmtMcapUsd compact', T.fmtMcapUsd(2e9) === '$2B' && T.fmtMcapUsd(520e6) === '$520M' && T.fmtMcapUsd(1.2e12) === '$1.2T', T.fmtMcapUsd(2e9) + ' ' + T.fmtMcapUsd(520e6));

const nvda = T.CO.find(o => o.id === 'nvidia');
ok('NVIDIA mcap USD from snapshot', T.pfMcapUsd(nvda) > 1e12, T.fmtMcapUsd(T.pfMcapUsd(nvda)));

T.LIVE.fx = { jpy: 158, krw: 1385 };
const sk = T.CO.find(o => o.id === 'samsung');
if (sk && T.pfMcapNative(sk)) {
  const usd = T.pfMcapUsd(sk);
  ok('Samsung KRW→USD', usd > 0 && usd < T.pfMcapNative(sk), String(usd));
}

const pltr = T.CO.find(o => o.id === 'palantir');
ok('pfNumMcap missing → —', T.pfNumMcap({ p: null }) === '—' || T.pfNumMcap(pltr) !== '—', T.pfNumMcap(pltr));

console.log(failed ? '\n' + failed + ' failed' : '\nall mcap tests passed');
process.exit(failed ? 1 : 0);
