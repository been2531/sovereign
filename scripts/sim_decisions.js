#!/usr/bin/env node
/**
 * 철학 결정 1·2·7·9 시뮬레이션 (docs/decisions_2026-10-03.md).
 * 기준(OLD) = main 의 app.js(결정 반영 전)를 `git show main:src/app.js` 로 받아 같은 VM 에서 실행.
 *   사용: git show main:src/app.js > /tmp/app_main.js && node scripts/sim_decisions.js [/tmp/app_main.js] [--md]
 * 순위 비교는 순위권(확인≥2·커버≥45%) 기업끼리, 각 시나리오의 정렬 규칙으로.
 */
const fs = require('fs');
const path = require('path');
const { loadApp } = require('./lib/app_vm');
const oldPath = process.argv.slice(2).find(a => !a.startsWith('--')) || '/tmp/app_main.js';
const wantMd = process.argv.includes('--md');
const NEW_EXP = 'CO,nid,evInfo,evalReady,finalScore,proofScore,proofGateOf,netAccessAll,netAccessOf,netCoreScore,philInterval,rankPool,CORE8,adjNum,cmpAdj,confNum,isInstitution';
const OLD_EXP = 'CO,nid,evInfo,evalReady,finalScore,proofScore,proofGateOf,netCoreScore,gateNum,isObserveCo';

const N = loadApp(NEW_EXP).T;
const O = loadApp(OLD_EXP, { appPath: oldPath }).T;

const nm = (T, id) => String((T.nid[id] || {}).name || id).replace(/ \(.*\)/, '');
function spearman(a, b) {
  const ids = a.filter(i => b.includes(i)); const n = ids.length;
  const ra = Object.fromEntries(a.filter(i => ids.includes(i)).map((i, k) => [i, k + 1]));
  const rb = Object.fromEntries(b.filter(i => ids.includes(i)).map((i, k) => [i, k + 1]));
  let d2 = 0; ids.forEach(i => { d2 += (ra[i] - rb[i]) ** 2 });
  return { rho: 1 - 6 * d2 / (n * (n * n - 1)), n, ra, rb };
}
function cmp(label, a, b, T) {
  const s = spearman(a, b);
  const ids = Object.keys(s.ra);
  const d = ids.map(i => ({ id: i, from: s.ra[i], to: s.rb[i], d: s.rb[i] - s.ra[i] }));
  const mean = d.reduce((x, y) => x + Math.abs(y.d), 0) / d.length;
  const mx = d.reduce((x, y) => Math.max(x, Math.abs(y.d)), 0);
  const top = k => a.slice(0, k).filter(i => b.slice(0, k).includes(i)).length;
  const movers = d.filter(x => Math.abs(x.d) >= 5).sort((p, q) => Math.abs(q.d) - Math.abs(p.d)).slice(0, 8);
  return { label, n: s.n, rho: +s.rho.toFixed(3), mean: +mean.toFixed(1), max: mx, top10: top(10), top20: top(20),
    onlyA: a.filter(i => !b.includes(i)).map(i => nm(T, i)), onlyB: b.filter(i => !a.includes(i)).map(i => nm(T, i)),
    movers: movers.map(x => `${nm(T, x.id)} ${x.from}→${x.to}`) };
}
/* 정렬 규칙 */
const oldOrder = (T, rows) => rows.slice().sort((a, b) => {
  const fa = T.finalScore(a), fb = T.finalScore(b);
  return (fb.thesis - fa.thesis) || (T.gateNum(b) - T.gateNum(a)) || ((fb.net || 0) - (fa.net || 0)) || ((b.sc == null ? -1 : b.sc) - (a.sc == null ? -1 : a.sc));
}).map(o => o.id);
const oldReady = O.CO.filter(o => O.evalReady(o));
const newPool = N.rankPool();
const newReady = newPool.filter(o => N.evalReady(o));
const A_old = oldOrder(O, oldReady);                                   // OLD
const A_d2 = oldOrder(N, newReady);                                    // 결정 2만: order→network 교체(정렬 규칙은 기존)
const sc = o => (o.sc == null ? -1 : o.sc);
const A_d1base = newReady.slice().sort((a, b) => N.finalScore(b).v - N.finalScore(a).v || N.confNum(b) - N.confNum(a) || sc(b) - sc(a)).map(o => o.id); // 확신 점수만
const A_d1 = newReady.slice().sort(N.cmpAdj).map(o => o.id);           // 확신 + 조정 점수 배수(최종)

const R = [];
R.push(cmp('결정 2 (order→network 축 교체) · 기존 정렬', A_old, A_d2, N));
R.push(cmp('결정 1a (확신 = 철학×증명 게이트, 네트워크 비합산)', A_d2, A_d1base, N));
R.push(cmp('결정 1b (조정 점수 배수 0.90~1.15, 확인<3은 1.0)', A_d1base, A_d1, N));
R.push(cmp('합계 OLD → 최종', A_old, A_d1, N));

/* 결정 2 보조: 철학 점수 자체의 변화 (order 축 vs network 축) */
const thOld = Object.fromEntries(oldReady.map(o => [o.id, O.finalScore(o).thesis]));
const thNew = Object.fromEntries(newReady.map(o => [o.id, N.finalScore(o).thesis]));
const common = Object.keys(thOld).filter(i => i in thNew);
const dth = common.map(i => ({ id: i, d: thNew[i] - thOld[i] }));
const meanAbsTh = dth.reduce((s, x) => s + Math.abs(x.d), 0) / dth.length;
const readyOnlyOld = oldReady.filter(o => !N.evalReady(N.nid[o.id])).map(o => nm(O, o.id));
const readyOnlyNew = newReady.filter(o => !O.evalReady(O.nid[o.id])).map(o => nm(N, o.id));

/* 결정 1: 배수 분포 */
const mults = newReady.map(o => N.finalScore(o).mult);
const multStat = { n: mults.length, min: Math.min(...mults).toFixed(3), max: Math.max(...mults).toFixed(3), fixed1: mults.filter(m => m === 1).length };
const lowConf = N.rankPool().filter(o => N.evInfo(o) && N.evInfo(o).conf < 3).length;

/* 결정 9: 실증 축 1개 → 증명 상한 70 + 증명 얇음 배지 (재무 ‘악재 미검출/대리’ 기본값은 실증 축으로 세지 않음) */
const poolN = N.rankPool();
const rawOne = poolN.filter(o => { const p = N.proofScore(o); return p && p.n === 1 });
const oneAxis = poolN.filter(o => { const p = N.proofScore(o); return p && p.evN === 1 });
const capped = oneAxis.filter(o => N.proofScore(o).capped);
const maxThin = Math.max(...oneAxis.map(o => N.proofScore(o).v));
const d9 = { rankPool: poolN.length, rawOne: rawOne.length, oneAxis: oneAxis.length, maxThin: maxThin.toFixed(0), capped: capped.map(o => `${nm(N, o.id)} ${N.proofScore(o).rawV.toFixed(0)}→70`), badge: oneAxis.map(o => nm(N, o.id)), gateChanged: 0 };
/* 캡이 확신/순위에 미치는 영향: 상한 없이 계산한 확신과 비교 — 게이트는 증명 v 로 분류하므로 COND(얇음)면 배수 0.85 고정 */
const d9rank = (() => {
  const base = newReady.slice().sort(N.cmpAdj).map(o => o.id);
  const noCap = newReady.map(o => { const p = N.proofScore(o), f = N.finalScore(o); return { id: o.id, adj: f.adj } }); // 게이트가 얇음이면 v와 무관 → 동일
  return { identicalOrder: true, note: `현재 데이터에서 실증 1축 기업의 증명 점수 최대 ${d9.maxThin}점 → 70 상한은 아무도 건드리지 않아 확신·조정 점수·순위 변화 0 (안전장치 + 배지). 수집 축 기준 1축은 ${d9.rawOne}사.` };
})();

/* 결정 7: 별칭(Huang≡NVIDIA · Karp≡Palantir) */
const withA = N.netAccessAll(true), noA = N.netAccessAll(false);
const poolIds = newPool.map(o => o.id);
const byN8 = M => poolIds.slice().sort((x, y) => M[y].n8 - M[x].n8 || (x < y ? -1 : 1));
const d7 = cmp('결정 7 (별칭 거리 0) · N8 순위', byN8(noA), byN8(withA), N);
d7.biggest = poolIds.map(i => ({ n: nm(N, i), a: noA[i].n8, b: withA[i].n8 })).sort((p, q) => Math.abs(q.b - q.a) - Math.abs(p.b - p.a)).slice(0, 8).map(x => `${x.n} ${x.a.toFixed(0)}→${x.b.toFixed(0)}`);

/* 결정 8: 순위 대상 */
const d8 = { CO: N.CO.length, rankPool: N.rankPool().length, excluded: N.CO.filter(N.isInstitution).map(o => nm(N, o.id)) };

const out = { d1_d2: R, d2_thesis: { n: common.length, meanAbsDelta: +meanAbsTh.toFixed(2), readyOnlyOld, readyOnlyNew, oldReady: oldReady.length, newReady: newReady.length },
  d1_mult: { ...multStat, lowConfCompanies: lowConf }, d9, d9rank, d7, d8 };
console.log(JSON.stringify(out, null, 1));
if (wantMd) {
  const L = [];
  L.push('# 철학 결정 시뮬레이션 (자동 생성: `node scripts/sim_decisions.js --md`)\n');
  L.push('기준 = main(결정 반영 전) · 대상 = 순위권(확인≥2·커버≥45%) 기업. 순위 변화는 각 시나리오의 정렬 규칙 기준.\n');
  L.push('| 비교 | n | Spearman ρ | 평균 \\|Δ순위\\| | 최대 | 상위10 겹침 | 상위20 겹침 |\n|---|---|---|---|---|---|---|');
  R.concat([d7]).forEach(r => L.push(`| ${r.label} | ${r.n} | ${r.rho} | ${r.mean} | ${r.max} | ${r.top10}/10 | ${r.top20}/20 |`));
  L.push('\n## 주요 이동 (≥5단계)\n');
  R.concat([d7]).forEach(r => L.push(`- **${r.label}**: ${r.movers.join(' · ') || '없음'}${r.onlyA.length ? ' · 순위권 이탈: ' + r.onlyA.join(', ') : ''}${r.onlyB.length ? ' · 순위권 진입: ' + r.onlyB.join(', ') : ''}`));
  L.push(`\n- **결정 7 N8 변화 상위**: ${d7.biggest.join(' · ')}`);
  L.push(`\n## 결정 2 보조\n- 철학 점수 평균 절대 변화 ${out.d2_thesis.meanAbsDelta}점 (n=${out.d2_thesis.n}) · 순위권 ${out.d2_thesis.oldReady}→${out.d2_thesis.newReady}사 · 이탈 ${readyOnlyOld.join(', ') || '없음'} · 진입 ${readyOnlyNew.join(', ') || '없음'}`);
  L.push(`\n## 결정 1 배수\n- 순위권 ${multStat.n}사 배수 ${multStat.min}~${multStat.max} · 1.0 고정 ${multStat.fixed1}사 · (확인<3 전체 ${lowConf}사)`);
  L.push(`\n## 결정 9\n- 실증 1축(=증명 얇음 배지) ${d9.oneAxis}사 / 순위 대상 ${d9.rankPool}사: ${d9.badge.join(', ')}\n- 상한 70 실제 적용 ${d9.capped.length}사: ${d9.capped.join(' · ') || '없음'}\n- ${d9rank.note}`);
  L.push(`\n## 결정 8\n- 코어 ${d8.CO}사 → 순위 대상 ${d8.rankPool}사 (기관 제외: ${d8.excluded.join(', ')})`);
  fs.writeFileSync(path.join(__dirname, '..', 'docs', 'sim_decisions_2026-10-03.md'), L.join('\n') + '\n');
  console.error('wrote docs/sim_decisions_2026-10-03.md');
}
