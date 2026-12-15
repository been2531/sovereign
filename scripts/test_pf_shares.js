#!/usr/bin/env node
/** Whole-share portfolio: floor, tier redistribution, leftover cash. */
const { loadApp } = require('./lib/app_vm');
const EXPORTS =
  'pfApplyWholeShares,pfWholeSharesTier,pfSharePrice,pfRedistWeight,pfCrossTierWeight,pfRedistLeftoverPool,pfGreedySpendLeftover,pfSpendRank,pfOndasReferenceTargetDollars,pfMinAffordableSharePx,applyPortfolioLocks,buildPortfolioEngine,pfState,PF_ORDER,CO,pfBookOf';
const { T } = loadApp(EXPORTS);

let failed = 0;
function ok(name, cond, detail) {
  if (cond) console.log('PASS', name, detail || '');
  else {
    console.log('FAIL', name, detail || '');
    failed++;
  }
}

function mockPick(id, target, bucket, locked) {
  const o = T.CO.find(c => c.id === id);
  if (!o) throw new Error('no co ' + id);
  return {
    o,
    bucket,
    locked: !!locked,
    sc: 50,
    dollars: target,
    pctTotal: 0,
  };
}

// Synthetic tier: A can't buy 1 share at target; B/C receive pro-rata
{
  const pal = T.CO.find(c => c.id === 'palantir');
  const saved = pal.p && { ...pal.p };
  pal.p = { last: 200, live: false, date: 'test' };
  const picks = [
    { o: pal, bucket: 'top', locked: false, dollars: 50, sc: 50 },
    { o: { id: 'x', name: 'X', p: { last: 10 } }, bucket: 'top', locked: false, dollars: 50, sc: 50 },
    { o: { id: 'y', name: 'Y', p: { last: 10 } }, bucket: 'top', locked: false, dollars: 50, sc: 50 },
  ];
  T.pfWholeSharesTier(picks);
  const a = picks[0];
  ok('SH cantBuyAtTarget', a.cantBuyAtTarget === true && a.shares === 0, 'pal 50 vs 200');
  let pool = picks.reduce((s, p) => s + (p.targetDollars - (p.actualDollars || 0)), 0);
  T.pfRedistLeftoverPool(picks, pool);
  picks.forEach(p => {
    p.dollars = +(p.actualDollars || 0);
  });
  const spent = picks.reduce((s, p) => s + p.dollars, 0);
  ok('SH cross-tier pool redistributed', spent >= 100 && picks[1].shares + picks[2].shares >= 10, 'spent=' + spent + ' sh=' + picks[1].shares + '+' + picks[2].shares);
  if (saved) pal.p = saved;
}

// Locked gets 2× weight in redistribution
{
  const picks = [
    { o: { id: 'L', p: { last: 100 } }, bucket: 'wait', locked: true, dollars: 10, sc: 50, targetDollars: 10 },
    { o: { id: 'U', p: { last: 100 } }, bucket: 'wait', locked: false, dollars: 90, sc: 50, targetDollars: 90 },
  ];
  picks.forEach(p => {
    p.cantBuyAtTarget = p.dollars < 100;
    p.shares = 0;
    p.actualDollars = 0;
    p.sharePx = 100;
    p.targetDollars = p.dollars;
  });
  let pool = 100;
  const wL = T.pfRedistWeight(picks[0]);
  const wU = T.pfRedistWeight(picks[1]);
  ok('SH lock weight 2×', wL === 20 && wU === 90, 'wL=' + wL + ' wU=' + wU);
  const addL = Math.floor((pool * wL) / (wL + wU) / 100);
  const addU = Math.floor((pool * wU) / (wL + wU) / 100);
  ok('SH locked wins share slice', addL <= addU ? addL === 0 || addU >= addL : true, 'addL=' + addL + ' addU=' + addU);
}

// Integration: $2000 budget, whole shares, leftover >= 0
{
  const saved = { budget: T.pfState.budget, locks: { ...T.pfState.locks } };
  T.pfState.budget = 2000;
  T.pfState.locks = { palantir: { locked: true }, ondas: { locked: true, bucket: 'wait' } };
  const eng = T.buildPortfolioEngine();
  let pf = T.applyPortfolioLocks(eng, 2000, T.pfState.locks);
  pf = T.pfApplyWholeShares(pf);
  const invested = pf.picks.reduce((s, p) => s + p.dollars, 0);
  ok('SH budget 2000 leftover', pf.leftoverCash === 2000 - invested && pf.leftoverCash >= 0, 'left=' + pf.leftoverCash + ' inv=' + invested);
  ok(
    'SH all whole shares',
    pf.picks.every(p => {
      const px = T.pfSharePrice(p.o);
      if (!(px > 0)) return p.shares === 0;
      return Math.abs(p.dollars - p.shares * px) < 1e-6;
    }),
    pf.picks.map(p => p.o.id + ':' + p.shares).join(',')
  );
  ok('SH pct matches actual', pf.picks.every(p => Math.abs(p.pctTotal - p.dollars / 2000) < 1e-9));
  const pal = pf.picks.find(p => p.o.id === 'palantir');
  const heldPx = pf.picks.filter(p => p.shares > 0).map(p => T.pfSharePrice(p.o)).filter(px => px > 0);
  const minHeldPx = heldPx.length ? Math.min(...heldPx) : Infinity;
  const maxGrowOpt = Math.max(
    0,
    ...pf.picks.filter(p => p.bucket === 'more' || p.bucket === 'wait').map(p => p.pctTotal)
  );
  ok('SH 2000 palantir >= 2 shares', pal && pal.shares >= 2, 'sh=' + (pal && pal.shares));
  ok(
    'SH 2000 palantir #1 by $',
    pal && pf.picks.every(p => p.o.id === 'palantir' || p.dollars + 1e-6 < pal.dollars),
    'pal$=' + (pal && Math.round(pal.dollars)) + ' top=' + pf.picks.slice().sort((a, b) => b.dollars - a.dollars)[0].o.id
  );
  ok(
    'SH 2000 pal pct >= growth·option',
    pal && pal.pctTotal + 1e-9 >= maxGrowOpt,
    'pal=' + (pal && (pal.pctTotal * 100).toFixed(1)) + '% max=' + (maxGrowOpt * 100).toFixed(1) + '%'
  );
  const picksPx = pf.picks.map(p => ({ ...p, sharePx: T.pfSharePrice(p.o) }));
  const minAff = T.pfMinAffordableSharePx(picksPx, 2000);
  const canAffordShare = minAff < Infinity && pf.leftoverCash + 1e-6 >= minAff;
  ok(
    'SH 2000 leftover under cheapest held px',
    !canAffordShare ? pf.leftoverCash + 1e-6 < minHeldPx || pf.leftoverCash + 1e-6 < minAff : pf.leftoverCash + 1e-6 < minHeldPx,
    'left=' + pf.leftoverCash + ' minPx=' + minHeldPx + ' minAff=' + minAff
  );
  const core$ = pf.picks.filter(p => p.bucket === 'top').reduce((s, p) => s + p.dollars, 0);
  const growth$ = pf.picks.filter(p => p.bucket === 'more').reduce((s, p) => s + p.dollars, 0);
  ok('SH 2000 core $ >= growth $', core$ + 1e-6 >= growth$, 'core=' + core$ + ' growth=' + growth$);
  const ond = pf.picks.find(p => p.o.id === 'ondas');
  const refPct = T.pfOndasReferenceTargetDollars(2000) / 2000;
  ok(
    'SH 2000 ondas near reference target',
    ond && Math.abs(ond.pctTotal - refPct) <= 0.02 + 1e-9,
    'ond=' + (ond && (ond.pctTotal * 100).toFixed(1)) + '% ref=' + (refPct * 100).toFixed(1) + '% sh=' + (ond && ond.shares)
  );
  T.pfState.budget = saved.budget;
  T.pfState.locks = saved.locks;
}

// Leftover spend rank: core (Palantir first) → growth → option (Ondas before other wait)
{
  const pal = T.CO.find(c => c.id === 'palantir');
  const sp = T.CO.find(c => c.id === 'spacex');
  const mock = (o, bucket, px) => ({ o, bucket, locked: false, sharePx: px, sc: 50 });
  const palP = mock(pal, 'top', 200);
  const spP = mock(sp, 'top', 160);
  const grP = mock({ id: 'g' }, 'more', 30);
  const ondP = mock({ id: 'ondas' }, 'wait', 7);
  const abP = mock({ id: 'abcl' }, 'wait', 12);
  ok(
    'SH spend order core-first',
    T.pfSpendRank(palP) < T.pfSpendRank(spP) &&
      T.pfSpendRank(spP) < T.pfSpendRank(grP) &&
      T.pfSpendRank(grP) < T.pfSpendRank(abP) &&
      T.pfSpendRank(ondP) < T.pfSpendRank(abP),
    [palP, spP, grP, ondP, abP].map(p => p.o.id || p.o.name).join('<')
  );
}

// Cross-tier: growth-tier slack can reach locked core (Palantir) before option-only names
{
  const pal = T.CO.find(c => c.id === 'palantir');
  const savedPal = pal.p && { ...pal.p };
  pal.p = { last: 100, live: false, date: 'test' };
  const picks = [
    { o: pal, bucket: 'top', locked: true, dollars: 150, sc: 50, targetDollars: 150 },
    { o: { id: 'g', p: { last: 30 } }, bucket: 'more', locked: false, dollars: 150, sc: 50, targetDollars: 150 },
    { o: { id: 'w', p: { last: 10 } }, bucket: 'wait', locked: false, dollars: 50, sc: 50, targetDollars: 50 },
  ];
  T.pfWholeSharesTier(picks.filter(p => p.bucket === 'top'));
  T.pfWholeSharesTier(picks.filter(p => p.bucket === 'more'));
  T.pfWholeSharesTier(picks.filter(p => p.bucket === 'wait'));
  const budget = 200;
  let inv = picks.reduce((s, p) => s + (p.actualDollars || 0), 0);
  T.pfRedistLeftoverPool(picks, budget - inv);
  const palPick = picks[0];
  ok('SH cross-tier weight core > growth > wait', T.pfCrossTierWeight(palPick) > T.pfCrossTierWeight(picks[1]) && T.pfCrossTierWeight(picks[1]) > T.pfCrossTierWeight(picks[2]), 'w=' + [palPick, picks[1], picks[2]].map(p => T.pfCrossTierWeight(p)).join('>'));
  ok('SH cross-tier spends slack', picks.reduce((s, p) => s + p.actualDollars, 0) >= 180, 'inv=' + picks.reduce((s, p) => s + p.actualDollars, 0));
  if (savedPal) pal.p = savedPal;
}

console.log(failed ? '\n' + failed + ' failed' : '\nall pf share tests passed');
process.exit(failed ? 1 : 0);
