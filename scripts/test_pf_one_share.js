#!/usr/bin/env node
/** 0주 종목에 1주 넣기: 다른 종목을 줄여(고정 아닌 것·같은 구간 먼저·옵션 맨 끝, 1주 밑 금지) 1주를 맞춘다. 못 맞추면 0주 + 이유. RULES.md `0주 종목 1주` */
const { loadApp } = require('./lib/app_vm');
const { T } = loadApp('CO,buildPortfolio,pfState,pfHydrate,pfFitOneShare,PF_OPT_CAP,PF_CAP,PF_ZERO_WHY');
let failed = 0;
const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n, d == null ? '' : d); if (!c) failed++; };

// 1) 실제 데이터 · 예산 $1,000~$10,000
for (const budget of [1000, 1500, 2000, 3000, 5000, 7500, 10000]) {
  T.pfState.budget = budget; T.pfHydrate(); T.pfState.budget = budget;
  const a = T.buildPortfolio(), P = a.picks;
  const pal = P.find(p => p.o.id === 'palantir');
  const zeros = P.filter(p => !(p.shares > 0));
  const core = P.filter(p => p.bucket === 'top').reduce((s, p) => s + p.dollars, 0);
  const growth = P.filter(p => p.bucket === 'more').reduce((s, p) => s + p.dollars, 0);
  const tag = `$${budget}`;
  ok(`${tag} 0주는 이유가 있음`, zeros.every(p => p.zeroWhy && T.PF_ZERO_WHY[p.zeroWhy]), zeros.map(p => p.o.id + ':' + p.zeroWhy).join(' ') || '0주 없음');
  ok(`${tag} 이유 맞음(Palantir보다 큼·한도·예산)`, zeros.every(p => p.zeroWhy !== 'pal' || p.sharePx >= pal.dollars - 1e-9) && zeros.every(p => p.zeroWhy !== 'cap' || p.sharePx > budget * (p.bucket === 'wait' ? T.PF_OPT_CAP : T.PF_CAP)));
  ok(`${tag} Palantir $ 1위`, P.every(p => p === pal || p.dollars < pal.dollars), P.slice(0, 3).map(p => p.o.id + ':' + p.dollars.toFixed(0)).join(' '));
  ok(`${tag} 옵션 한 종목 ≤12% · 전체 ≤28%`, P.every(p => p.dollars / budget <= (p.bucket === 'wait' ? T.PF_OPT_CAP : T.PF_CAP) + 1e-9));
  ok(`${tag} 코어 ≥ 성장 · 예산 안`, core + 1e-6 >= growth && a.used <= budget + 1e-6, `core ${core.toFixed(0)} growth ${growth.toFixed(0)} used ${a.used.toFixed(0)}`);
}
T.pfState.budget = 2000; T.pfHydrate(); T.pfState.budget = 2000;
{
  const a = T.buildPortfolio();
  /* 2026-10-16: Tempus COMPETITOR 제외 · 옵션 fly+unity+ondas · 0주 없음 */
  ok('$2000 0주 종목 없음', a.picks.every(p => p.shares >= 1), a.picks.map(p => p.o.id + ':' + p.shares).join(' '));
  const sh = id => (a.picks.find(p => p.o.id === id) || {}).shares;
  ok('$2000 옵션(Firefly 12 · Unity 5 · Ondas 35)', sh('fly') === 12 && sh('unity') === 5 && sh('ondas') === 35, `fly=${sh('fly')} unity=${sh('unity')} ondas=${sh('ondas')}`);
  ok('$2000 성장(Caris 4 · NET 1)', sh('caris') === 4 && sh('net') === 1, `caris=${sh('caris')} net=${sh('net')}`);
}

// 2) 합성: 같은 구간 먼저 → 다른 구간(성장→코어) → 옵션 맨 끝 · 1주 밑 금지 · 고정은 마지막
const mk = (id, bucket, px, sh, locked) => ({ o: { id }, bucket, sharePx: px, shares: sh, actualDollars: px * sh, sc: 50, locked: !!locked });
{
  const P = [mk('palantir', 'top', 200, 2), mk('z', 'more', 150, 0), mk('w1', 'wait', 10, 10), mk('w2', 'wait', 10, 6, true), mk('g', 'more', 20, 3), mk('c', 'top', 50, 4)];
  const spent = T.pfFitOneShare(P, 20, 1000);
  const by = id => P.find(p => p.o.id === id);
  ok('합성: 0주 종목 1주', by('z').shares === 1, spent);
  ok('합성: 같은 구간(성장) 먼저 · 1주 밑 금지', by('g').shares === 1, `g=${by('g').shares}`);
  ok('합성: 그다음 코어 · 옵션·고정은 안 건드림', by('c').shares === 2 && by('w1').shares === 10 && by('w2').shares === 6, `c=${by('c').shares} w1=${by('w1').shares} w2=${by('w2').shares}`);
}
{
  const P = [mk('palantir', 'top', 200, 2), mk('z', 'more', 150, 0), mk('w', 'wait', 10, 12), mk('g', 'more', 20, 2), mk('c', 'top', 50, 2)];
  T.pfFitOneShare(P, 10, 1000);
  const by = id => P.find(p => p.o.id === id);
  ok('합성: 성장·코어로 모자라면 옵션은 맨 끝에 줄임', by('z').shares === 1 && by('g').shares === 1 && by('c').shares === 1 && by('w').shares === 5, `g=${by('g').shares} c=${by('c').shares} w=${by('w').shares}`);
}
{
  const P = [mk('palantir', 'top', 200, 2), mk('z', 'more', 150, 0), mk('w1', 'wait', 10, 30), mk('g', 'more', 20, 9, true)];
  T.pfFitOneShare(P, 0, 1000);
  ok('합성: 고정은 같은 구간이어도 마지막', P[1].shares === 1 && P[3].shares === 9 && P[2].shares === 15, `w1=${P[2].shares} g=${P[3].shares}`);
}
{
  const P = [mk('palantir', 'top', 200, 2), mk('z', 'more', 150, 0), mk('g', 'more', 20, 3), mk('c', 'top', 50, 4)];
  const by = id => P.find(p => p.o.id === id);
  T.pfFitOneShare(P, 20, 1000);
ok('합성: Palantir 안 줄임', by('palantir').shares === 2);
}
{
  const P = [mk('palantir', 'top', 200, 1), mk('z', 'more', 250, 0), mk('w', 'wait', 10, 5)];
  T.pfFitOneShare(P, 0, 1000);
  ok('합성: 1주가 Palantir 이상이면 0주 · 이유 pal', P[1].shares === 0 && P[1].zeroWhy === 'pal');
}
{
  const P = [mk('palantir', 'top', 200, 2), mk('z', 'more', 150, 0), mk('w', 'wait', 10, 3), mk('c', 'top', 50, 1)];
  T.pfFitOneShare(P, 10, 1000);
  ok('합성: 줄여도 모자라면 되돌리고 이유 cash', P[1].shares === 0 && P[1].zeroWhy === 'cash' && P[2].shares === 3 && P[3].shares === 1);
}
{
  const P = [mk('palantir', 'top', 400, 1), mk('z', 'wait', 150, 0), mk('w', 'wait', 10, 30)];
  T.pfFitOneShare(P, 0, 1000);
  ok('합성: 옵션 1주가 12% 넘으면 0주 · 이유 cap', P[1].shares === 0 && P[1].zeroWhy === 'cap');
}
if (failed) { console.error(failed + ' failed'); process.exit(1); }
console.log('\nall one-share tests passed');
