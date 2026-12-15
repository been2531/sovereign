#!/usr/bin/env node
/** Default portfolio locks: Palantir + Ondas survive empty/stale tn-pf-v1 unless user released. */
const { loadApp } = require('./lib/app_vm');

const EXPORTS =
  'pfHydrate,pfState,pfLockReleased,pfMarkLockReleased,pfApplyDefaultLocks,buildPortfolioEngine,CO';

function memStorage(seed = {}) {
  const m = { ...seed };
  return {
    getItem(k) {
      return Object.prototype.hasOwnProperty.call(m, k) ? m[k] : null;
    },
    setItem(k, v) {
      m[k] = String(v);
    },
    removeItem(k) {
      delete m[k];
    },
    _m: m,
  };
}

let failed = 0;
function ok(name, cond, detail) {
  if (cond) console.log('PASS', name, detail || '');
  else {
    console.log('FAIL', name, detail || '');
    failed++;
  }
}

{
  const ls = memStorage();
  const { T } = loadApp(EXPORTS, { localStorage: ls });
  T.pfHydrate();
  ok(
    'fresh state locks palantir+ondas',
    T.pfState.locks.palantir && T.pfState.locks.palantir.locked &&
      T.pfState.locks.ondas && T.pfState.locks.ondas.locked && T.pfState.locks.ondas.bucket === 'wait',
    JSON.stringify(T.pfState.locks),
  );
}

{
  const ls = memStorage({
    'tn-pf-v1': JSON.stringify({ budget: 2000, size: 'mid', locks: {} }),
    'tn-pf-v1-boot': '1',
    'tn-pf-v1-boot-ondas': '1',
  });
  const { T } = loadApp(EXPORTS, { localStorage: ls });
  T.pfHydrate();
  ok(
    'stale empty locks restored',
    T.pfState.locks.palantir && T.pfState.locks.palantir.locked &&
      T.pfState.locks.ondas && T.pfState.locks.ondas.locked,
    JSON.stringify(T.pfState.locks),
  );
}

{
  const ls = memStorage({
    'tn-pf-v1': JSON.stringify({ budget: 2000, size: 'mid', locks: {} }),
    'tn-pf-v1-rel-palantir': '1',
    'tn-pf-v1-rel-ondas': '1',
  });
  const { T } = loadApp(EXPORTS, { localStorage: ls });
  T.pfHydrate();
  ok(
    'user-released locks stay off',
    !T.pfState.locks.palantir && !T.pfState.locks.ondas,
    JSON.stringify(T.pfState.locks),
  );
}

{
  const ls = memStorage();
  const { T } = loadApp(EXPORTS + ',buildPortfolio', { localStorage: ls });
  T.pfState.budget = 2000;
  T.pfHydrate();
  const eng = T.buildPortfolioEngine();
  const locked = eng.picks.filter((p) => p.o.id === 'palantir' || p.o.id === 'ondas');
  ok('engine keeps 2 default locks in picks', locked.length >= 2, locked.map((p) => p.o.id).join(','));
}

console.log(failed ? `\n${failed} failed` : '\nall pf default lock tests passed');
process.exit(failed ? 1 : 0);
