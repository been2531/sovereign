#!/usr/bin/env node
/** 2026-10-12: 앞으로의 근거(증명 한 칸) · 옵션 한 종목 12% 상한 · AbCellera 공모 감점. RULES.md `앞으로의 근거` `옵션 12% 상한` `공모 감점` */
const { loadApp } = require('./lib/app_vm');
const { T } = loadApp('CO,PROOF_FORWARD,PROOF_FORWARD_META,FIN_FLAG,forwardProofOf,proofGateOf,proofScore,finAxis,invalidateScores,pfOptionPickBreakdown,pfOptionDilutionOk,finalScore,buildPortfolio,pfState,pfHydrate,PF_OPT_CAP,pfBookIntentOf');
let failed = 0;
const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n, d == null ? '' : d); if (!c) failed++; };
const co = id => T.CO.find(o => o.id === id);

// 1) 데이터: 출처는 SEC(8-K/10-Q/10-K)만 · 숫자 양수
for (const [id, r] of Object.entries(T.PROOF_FORWARD)) {
  for (const k of ['guide', 'backlog']) {
    const x = r[k]; if (!x) continue;
    ok(`${id}.${k} 출처 sec.gov · 숫자`, /^https:\/\/www\.sec\.gov\//.test(x.src) && /^https:\/\/www\.sec\.gov\//.test(x.priorSrc || '') && (x.low || x.val) > 0 && x.prior > 0 && /^\d{4}-\d{2}-\d{2}$/.test(x.date), x.src);
  }
}
ok('abcl 전망 없음 → 중립(null)', T.forwardProofOf(co('abcl')) == null);

// 2) 한 칸만: Cloudflare WEAK → PASS(전망 +31%) · Ondas WEAK → PASS · Caris(+27%)는 안 올라감
const g = id => T.proofGateOf(co(id));
ok('Cloudflare WEAK→PASS(전망 ≥+30%)', g('net').id === 'PASS' && g('net').liftedFrom === 'WEAK', g('net').why);
/* 2026-10-16: 증명 60으로 원래 PASS */
ok('Ondas PASS', g('ondas').id === 'PASS');
const fc = T.forwardProofOf(co('caris'));
ok('Caris 전망 +27% < 30 → 올림 없음', fc && !fc.lift && g('caris').liftedFrom == null, fc && fc.rows[0].pct.toFixed(1));
ok('Palantir 이미 PASS → 그대로(liftedFrom 없음)', g('palantir').id === 'PASS' && g('palantir').liftedFrom == null);
ok('Cloudflare RPO +38% < 50 → 잔고는 기준 미달', (() => { const r = T.forwardProofOf(co('net')).rows.find(x => x.k === 'backlog'); return r && !r.ok; })());
ok('증명 점수 숫자는 그대로(단계만)', Math.round(T.proofScore(co('net')).v) === 40);

// 3) FAIL→WEAK 한 칸, 재무 1 이하는 안 올림 (합성)
{
  const o = co('net'), saved = T.PROOF_FORWARD.net;
  const ax = T.proofScore(o).axes;
  const fin0 = ax.fin.v, gr0 = ax.growth.v, va0 = ax.val.v;
  ax.growth.v = 1; ax.val.v = 2; delete o._pg; // 평균 (1+3+2)/3*10 = 20 → FAIL
  o._pr.v = (ax.growth.v + ax.fin.v + ax.val.v) / 3 * 10;
  const r = T.proofGateOf(o);
  ok('합성 FAIL → WEAK(두 칸 아님)', r.id === 'WEAK' && r.liftedFrom === 'FAIL', r.id);
  ax.fin.v = 1; ax.fin.riskKinds = ['going_concern']; delete o._pg;
  /* 2026-10-16: 재무 이유 FAIL·올림 금지는 계속기업 의문일 때만 */
  ok('계속기업 의문은 올리지 않음', T.proofGateOf(o).id === 'FAIL');
  ax.fin.riskKinds = [];
  ax.fin.v = fin0; ax.growth.v = gr0; ax.val.v = va0;
  T.PROOF_FORWARD.net = { guide: { ...saved.guide, src: '' } }; T.invalidateScores();
  ok('출처 없으면 중립', T.forwardProofOf(o) == null && T.proofGateOf(o).id === 'WEAK');
  T.PROOF_FORWARD.net = { guide: { ...saved.guide, date: '2025-01-01' } }; T.invalidateScores();
  ok('오래된 전망(>maxAgeDays)은 안 씀', T.forwardProofOf(o) == null);
  T.PROOF_FORWARD.net = saved; T.invalidateScores();
}

// 4) AbCellera 2026-08 공모: 재무 2 이하 · 옵션 선정 −2 · ATM 아님(옵션 탈락 아님)
{
  const a = co('abcl'), f = T.finAxis(a);
  ok('abcl 공모 → riskKinds offering · 재무 ≤2', f.riskKinds.includes('offering') && f.v <= 2 && /유상증자/.test(f.why) && /sec\.gov/.test(f.why), f.v);
  ok('abcl ATM 아님 → 희석 게이트 통과', T.pfOptionDilutionOk(a) && !f.riskKinds.includes('ATM'));
  const bd = T.pfOptionPickBreakdown({ o: a, sc: T.finalScore(a).v });
  ok('abcl 옵션 선정 감점 2', bd.penalty === 2, bd.total.toFixed(2));
}

// 5) 포트: 옵션 한 종목 ≤12%(고정 Ondas 포함) · Palantir $ 1위 · 여러 예산
for (const budget of [1000, 2000, 3500, 5000, 10000]) {
  T.pfState.budget = budget; T.pfHydrate(); T.pfState.budget = budget;
  const a = T.buildPortfolio();
  const opt = a.picks.filter(p => p.bucket === 'wait');
  const maxOpt = Math.max(0, ...opt.map(p => p.dollars / budget));
  const pal = a.picks.find(p => p.o.id === 'palantir');
  const palLead = pal && a.picks.every(p => p === pal || p.dollars < pal.dollars);
  ok(`$${budget} 옵션 한 종목 ≤${T.PF_OPT_CAP * 100}%`, maxOpt <= T.PF_OPT_CAP + 1e-9, opt.map(p => p.o.id + ':' + (p.dollars / budget * 100).toFixed(1) + '%').join(' '));
  ok(`$${budget} Palantir $ 1위`, palLead, a.picks.slice(0, 3).map(p => p.o.id + ':' + p.dollars.toFixed(0)).join(' '));
}
T.pfState.budget = 2000;

if (failed) { console.error(failed + ' failed'); process.exit(1); }
console.log('\nall forward-proof / option-cap tests passed');
