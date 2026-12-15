#!/usr/bin/env node
/**
 * Score meta regression — Cases A–H + top20 legacy stability.
 * Loads data + app.js in a stubbed VM (same pattern as audit_phil.py).
 */
const path = require('path');
const { loadApp } = require('./lib/app_vm');
const EXPORTS = 'oppOf,isDefenseCo,pfWhyOut,pfOptionWhyNot,pfSharePriceUsd,pfTierPriceOk,pfGrowthBookEligible,pfAtmFundedGrowth,candidate5,REPORT,pxKeyOf,srcKind,gateConfirm,SLOT_PRIMARY,slotSrc,CO,nid,score8,evOf,evInfo,proofScore,netCoreScore,finalScore,discoveryScore,scoreLane,secretMeta,SECRET,sosRole,growthAxis,finAxis,valAxis,AX,W0,WT,wMode,WPRESETS,NET_SOS,LINK_NET,evalReady,proofGateOf,philInterval,convictionOf,verdictOf,leapGate,leapScore,leapPool,leapTrack,leapLayerGate,leapThen,leapLeadOk,leapGrowthOk,netOpenOk,netOpenAt,leapMarketOk,isListedCo,isUsMarketCo,gateNum,netAccessAll,netAccessOf,isObserveCo,bandOf,bandGroups,rankBands,BAND,BAND_LAB,dispName,rankPool,rankOrder,rangeTxt,CORE8,CORE_GRADE,CORE_ALIAS,CORE_LINEAGE,CORE_COALITION,isInstitution,THIN_PROOF_CAP,PROOF_MANUAL,LIN,evalReady,investWatch,askedCo,inCoreNet,investPool,ASKED_IDS,pfBookOf,pfBookIntentOf,buildPortfolio,buildPortfolioEngine,applyPortfolioLocks,pfState,PF_BOOK,PF_ORDER';
const { T, ctx } = loadApp(EXPORTS);

const byId = id => T.CO.find(o => o.id === id);
const byName = n => T.CO.find(o => o.name && o.name.includes(n));
/* 점수 구간 하한(확신 기준): 철학 구간 하한 × 증명 배수. 구간 판정(코어/궤도)은 이 값으로 한다. */
const scLo = o => { const iv = T.philInterval(o), g = T.proofGateOf(o); return iv ? Math.round(iv.mn * (g ? g.mult : 1)) : Math.round(T.finalScore(o).v); };
let failed = 0;
function ok(name, cond, detail) {
  if (cond) console.log('PASS', name, detail || '');
  else { console.log('FAIL', name, detail || ''); failed++; }
}

const ranked = T.CO.filter(o => !o.isHub && o.st !== 'none').map(o => {
  const f = T.finalScore(o);
  return f ? { o, f } : null;
}).filter(Boolean).sort((a, b) => b.f.v - a.f.v);

console.log('\n=== TOP20 (legacy Final) ===');
ranked.slice(0, 20).forEach((r, i) => {
  const e = T.evInfo(r.o), d = T.discoveryScore(r.o), L = T.scoreLane(r.o);
  console.log(String(i + 1).padStart(2), r.o.name.slice(0, 26).padEnd(26),
    'F=' + Math.round(r.f.v), 'N=' + (r.f.normalized == null ? '미수집' : Math.round(r.f.normalized)),
    'phil=' + Math.round(r.f.phil), 'pr=' + (r.f.proof == null ? '—' : Math.round(r.f.proof)),
    'net=' + Math.round(r.f.net),
    'cov=' + (e ? Math.round(e.philosophyCoverage * 100) + '%' : '—'),
    L.lab, 'Disc=' + d.band);
});

// Case A: high phil + no/thin proof + high net → Discovery candidate
const A = byId('armada') || byName('Armada') || byId('openai');
{
  const f = T.finalScore(A), d = T.discoveryScore(A), L = T.scoreLane(A);
  ok('A Discovery/EMERGING-ish', d.band === 'HIGH' || d.band === 'MED' || L.id === 'emerging' || L.id === 'watch',
    A.name + ' disc=' + d.band + ' lane=' + L.id + '/' + L.lab + ' pr=' + f.proof);
}

// Case B: high all → CORE
const B = byId('palantir');
{
  const f = T.finalScore(B), L = T.scoreLane(B), e = T.evInfo(B);
  ok('B CORE', L.id === 'core' && f.proof != null && f.proof >= 50 && !e.thin,
    B.name + ' lane=' + L.id + '/' + L.lab + ' F=' + Math.round(f.v) + ' pr=' + Math.round(f.proof));
}

// Case C: growth-only should not dominate cores — pick high growth low phil if any
{
  const skh = byId('skh');
  const pltr = byId('palantir');
  const fs = T.finalScore(skh), fp = T.finalScore(pltr);
  const g = T.proofScore(skh);
  ok('C growth≠outrank core', fs.v < fp.v && g.axes.growth && g.axes.growth.v >= 7,
    'skh F=' + Math.round(fs.v) + ' pltr F=' + Math.round(fp.v) + ' skh growth=' + g.axes.growth.v);
}

// Case D: HBM supplier below integrators on network
{
  const skh = byId('skh'), sam = byId('samsung'), and = byId('anduril');
  const ns = T.netCoreScore(skh), na = T.netCoreScore(and);
  ok('D supplier net < integrator', ns.v < na.v && ns.role === 'comp' && ns.link === 'load',
    'skh net=' + Math.round(ns.v) + ' role=' + ns.role + ' link=' + ns.link + ' anduril=' + Math.round(na.v));
}

// Case E: unknown ≠ unfavorable — coverage separates
{
  const thin = ranked.map(r => r.o).find(o => {
    const e = T.evInfo(o);
    return e && e.unknownAxisCount >= 3 && e.unfavorableAxisCount === 0;
  });
  if (!thin) ok('E info-gap exists', true, '(no sample; skip soft)');
  else {
    const e = T.evInfo(thin);
    ok('E unknown≠unfavorable', e.unknownAxisCount > 0 && e.bad === e.unfavorableAxisCount,
      thin.name + ' unk=' + e.unknownAxisCount + ' bad=' + e.unfavorableAxisCount + ' cov=' + Math.round(e.philosophyCoverage * 100) + '%');
  }
}

// Case F: severe dilution / going concern cap
{
  const veri = byId('veri');
  const pr = T.proofScore(veri);
  ok('F dilution cap', pr && pr.v != null && pr.v <= 35 && pr.axes.fin && pr.axes.fin.v <= 1,
    'veri proof=' + (pr && Math.round(pr.v)) + ' fin=' + (pr && pr.axes.fin && pr.axes.fin.v));
}

// Case G: tech vs commercial split
{
  const hii = byId('hii');
  const pr = T.proofScore(hii);
  ok('G tech/commercial fields', pr.technologyProof != null || pr.commercialProof != null,
    'hii tech=' + JSON.stringify(pr.technologyProof && { v: pr.technologyProof.v, stage: pr.technologyProof.stage }) +
    ' comm=' + JSON.stringify(pr.commercialProof && { v: pr.commercialProof.v, stage: pr.commercialProof.stage }));
  const xe = byId('xe') || byName('X-Energy');
  if (xe) {
    const px = T.proofScore(xe);
    ok('G tech stage distinct', px.technologyProof || px.commercialProof,
      xe.name + ' techStage=' + (px.technologyProof && px.technologyProof.stage) +
      ' commStage=' + (px.commercialProof && px.commercialProof.stage));
  }
}

// Case H: diversity metadata not multiplied into net
{
  const o = byId('palantir');
  const n = T.netCoreScore(o);
  const sos = T.NET_SOS[n.role];
  const link = T.LINK_NET[n.link];
  const nsc = n.nsc;
  const expect = nsc != null ? sos * 0.6 + link * 0.25 + (nsc / 5 * 100) * 0.15 : sos * 0.7 + link * 0.3;
  ok('H diversity not in score', Math.abs(n.v - expect) < 0.01 && n.networkDiversity && n.networkDiversity.nTypes >= 1,
    'v=' + n.v + ' expect=' + expect + ' types=' + n.networkDiversity.types.join(','));
}

// Normalized: missing proof → null, not 0
{
  const miss = ranked.find(r => r.f.proof == null);
  if (miss) ok('Norm null when proof missing', miss.f.normalized == null && miss.f.legacy != null,
    miss.o.name + ' legacy=' + Math.round(miss.f.legacy) + ' norm=' + miss.f.normalized);
  else ok('Norm null when proof missing', true, '(all have proof)');
}

// Legacy weights unchanged
// 2026-10-16 통일 규칙: 내구성 15 추가
ok('W0 weights', T.W0.mono === 20 && T.W0.dur === 15 && T.W0.secret === 15 && T.W0.sos === 15 && T.W0.network === 5 && T.W0.gov === 5 && T.W0.para === 5, JSON.stringify(T.W0));

// Conviction ladder: eval gate + parallel axes (not blended label)
{
  const pltr = byId('palantir'), arm = byId('armada') || byName('Armada');
  ok('I evalReady core', T.evalReady(pltr) === true, 'palantir ready=' + T.evalReady(pltr));
  const band = T.philInterval(pltr);
  ok('I phil interval', band && band.mn <= band.mx && band.mx <= 100, 'mn=' + Math.round(band.mn) + ' mx=' + Math.round(band.mx));
  const g = T.proofGateOf(pltr);
  ok('I proof gate PASS-ish', g && (g.id === 'PASS' || g.id === 'WEAK'), 'palantir gate=' + g.id);
  const cv = T.convictionOf(pltr);
  ok('I conviction anchor/ready', cv && (cv.id === 'anchor' || cv.id === 'ready' || cv.id === 'fit'), 'palantir cv=' + cv.id);
  if (arm) {
    const ca = T.convictionOf(arm);
    /* 2026-12-10: Armada 철학 60.7(하한 49) → 궤도. ready는 band 기준 */
    ok('I Armada ready = band 기준(얇은 증명≠0점)', T.evalReady(arm) === (T.bandOf(arm).id !== 'wait'), arm.name + ' cv=' + ca.id + ' conf=' + T.evInfo(arm).conf + ' ready=' + T.evalReady(arm));
  }
  const readyN = T.CO.filter(o => !o.isHub && T.evalReady(o)).length;
  ok('I ready subset', readyN >= 5 && readyN < T.CO.filter(o => !o.isHub).length, 'ready=' + readyN);
}

// ---------- 결정 1~9 (2026-10-03) ----------
console.log('\n=== Decisions 2026-10-03 ===');
{
  // 2) order 축 → network 축, 8축 유지
  const keys = T.AX.map(a => a.k);
  ok('D2 AX 9축(내구성 추가 · 가중 5 정부 포함)', T.AX.length === 9 && keys.includes('dur'), keys.join(','));
  ok('D2 network 있고 order 없음', keys.includes('network') && !keys.includes('order'));
  ok('D2 가중치 network=5, order 없음', T.W0.network === 5 && !('order' in T.W0), JSON.stringify(T.W0));
  const sum = Object.values(T.W0).reduce((s, v) => s + v, 0);
  ok('D2 가중치 합 유지', sum === 100 || sum === 99 || sum === 101, 'sum=' + sum);

  // 8) 랭킹 풀 = 핵심 기업만, 기관(NASA) 제외
  const pool = T.rankPool();
  ok('D8 NASA 랭킹 제외', !pool.some(o => o.id === 'nasa') && T.isInstitution(byId('nasa')));
  ok('D8 풀에 hub/위성 없음', pool.every(o => !o.isHub && !o.sat && !o.pl), 'n=' + pool.length);

  // 1) 네트워크 접근권 N8: 0~100, 계보/동맹 분리, 총점에 비합산
  const all = T.netAccessAll(true), noAlias = T.netAccessAll(false);
  const ids = pool.map(o => o.id);
  ok('D1 N8 0~100 & 계보/동맹 부분', ids.every(id => { const a = all[id]; return a && a.n8 >= 0 && a.n8 <= 100 && a.lineage >= 0 && a.coalition >= 0 && a.lineage <= 100 && a.coalition <= 100; }));
  const hi = pool.map(o => all[o.id].n8).sort((a, b) => b - a);
  ok('D1 N8 분산', hi[0] > hi[hi.length - 1] + 30, 'max=' + Math.round(hi[0]) + ' min=' + Math.round(hi[hi.length - 1]));
  const spx = byId('spacex');
  const f0 = T.finalScore(spx);
  ok('D1 확신 = round(철학×게이트배수,1)', Math.abs(f0.v - Math.round(f0.thesis * f0.gate.mult * 10) / 10) < 1e-9, 'v=' + f0.v + ' thesis=' + f0.thesis + ' ×' + f0.gate.mult);
  ok('철학 점수 = score8 (정렬 키)', Math.abs(f0.philosophy - f0.thesis) < 1e-9 && Math.abs(f0.philosophy - T.score8(spx).v) < 1e-9, 'phil=' + f0.philosophy);
  // 네트워크를 흔들어도 확신(v)은 변하지 않는다. 정렬 값(adj)은 화면 점수(v)와 같다
  const savedAll = all[spx.id].n8;
  const before = { v: f0.v, adj: f0.adj };
  spx._fs = null; all[spx.id].n8 = Math.max(0, savedAll - 40);
  const f1 = T.finalScore(spx);
  ok('D1 확신은 네트워크와 무관', f1.v === before.v, 'v=' + f1.v);
  all[spx.id].n8 = savedAll; spx._fs = null;
  // 정렬 값 = 화면 점수(숨은 접근권 배수 없음) · 확인 N/7
  let sameOk = true, rangeOk = true, confOk = true;
  pool.forEach(o => {
    const e = T.evInfo(o), f = T.finalScore(o);
    if (f && (f.adj !== f.v || f.mult !== 1)) sameOk = false;
    const b = T.philInterval(o);
    if (!b || !(b.mn <= b.mx) || !/^\d+~\d+$/.test(T.rangeTxt(o))) rangeOk = false;
    if (typeof e.conf !== 'number' || e.conf < 0 || e.conf > 9) confOk = false;
  });
  ok('D1 정렬 값 = 화면 점수(접근권 배수 없음)', sameOk);
  ok('D3 모든 기업 확인 N/9(9축 전부) + 범위(min≤max)', rangeOk && confOk);

  // 4) 코어 8 · C1/C2 표시 전용
  ok('D4 코어 8노드', T.CORE8.length === 8 && ['musk','huang','karp','thiel','ff','e8vc','a16z','baillie'].every(x => T.CORE8.includes(x)), T.CORE8.join(','));
  const c1 = Object.keys(T.CORE_GRADE).filter(k => T.CORE_GRADE[k] === 'C1').sort().join(',');
  const c2 = Object.keys(T.CORE_GRADE).filter(k => T.CORE_GRADE[k] === 'C2').sort().join(',');
  ok('D4 C1=계보', c1 === ['e8vc','ff','karp','musk','thiel'].sort().join(','), c1);
  ok('D4 C2=동맹', c2 === ['a16z','baillie','huang'].sort().join(','), c2);

  // 6) a16z/Baillie 할인 없음: 계보 코어와 같은 엣지 강도면 같은 근접도 (등급이 점수에 들어가지 않음)
  const srcTxt = require('fs').readFileSync(path.join(__dirname, '..', 'src', 'app.js'), 'utf8');
  const body = nm => { const i = srcTxt.indexOf('function ' + nm + '('); const j = srcTxt.indexOf('\n}\n', i); return srcTxt.slice(i, j); };
  ok('D6 등급(C1/C2)은 점수·배수·N8 식에 쓰이지 않음(표시 전용)', ['netAccessAll', 'finalScore', 'proofScore', 'score8'].every(n => { const b = body(n); return b.length > 20 && !/CORE_GRADE|GRADE_LAB/.test(b); }));

  // 7) 별칭 Huang≡NVIDIA, Karp≡Palantir: 거리 0
  ok('D7 별칭 정의', T.CORE_ALIAS.huang === 'nvidia' && T.CORE_ALIAS.karp === 'palantir');
  const nv = all.nvidia, pl = all.palantir;
  ok('D7 NVIDIA→Huang 근접 1.0 (별칭, hops 0)', nv && nv.prox.huang && nv.prox.huang.p === 1 && nv.prox.huang.hops === 0, JSON.stringify(nv && nv.prox.huang));
  ok('D7 Palantir→Karp 근접 1.0 (별칭, hops 0)', pl && pl.prox.karp && pl.prox.karp.p === 1 && pl.prox.karp.hops === 0, JSON.stringify(pl && pl.prox.karp));
  ok('D7 별칭 경유 표시 대상 존재', pool.some(o => all[o.id].aliasCores.length > 0), pool.filter(o => all[o.id].aliasCores.length).length + '사');
  ok('D7 별칭 끄면 N8이 달라짐', pool.some(o => Math.abs(all[o.id].n8 - noAlias[o.id].n8) > 0.5));

  // 9) 실증 축 1개 → 상한 70 + 증명 얇음 (재무 기본값 ‘악재 미검출’은 근거로 세지 않음)
  const zz = { id: 'zz-thin', name: 'ZZ Thin', tk: '비상장', cat: 'thiel', sos: '해당 없음', sc: 3, st: 'total', c: { m: 3, n: 3, s: 3, a: 3 } };
  T.PROOF_MANUAL['zz-thin'] = { growth: { v: 9.5, why: '합성 테스트', src: 'test' } };
  const pz = T.proofScore(zz);
  /* 2026-10-16: 성장 비중 20%로 낮춰 재무 기본값 5와 섞이면 70을 안 넘을 수 있음 → 상한 지킴만 확인 */
  ok('D9 실증 1축(성장)+재무 기본값 → 상한 70', pz.evN === 1 && pz.v <= T.THIN_PROOF_CAP, 'evN=' + pz.evN + ' v=' + pz.v + ' raw=' + pz.rawV);
  ok('D9 증명 얇음 배지', pz.badge === true && pz.thinEv === true);
  T.PROOF_MANUAL['zz-thin'].fin = { v: 9, why: '합성 테스트 실제 재무', src: 'test' }; zz._pr = null;
  const pz2 = T.proofScore(zz);
  ok('D9 실증 2축이면 캡 해제', pz2.evN === 2 && !pz2.capped && pz2.v > T.THIN_PROOF_CAP && !pz2.badge, 'evN=' + pz2.evN + ' v=' + pz2.v);
  delete T.PROOF_MANUAL['zz-thin'];
  const thinPool = pool.filter(o => { const p = T.proofScore(o); return p && p.badge; });
  ok('D9 실제 데이터: 얇음 배지 기업 모두 증명≤상한 또는 자료 없음', thinPool.every(o => { const p = T.proofScore(o); return p.v == null || p.v <= T.THIN_PROOF_CAP; }), thinPool.length + '사');

  // 구간(확실한 상위 / 근거 더 필요 / 평가 대기)
  const { ready, wait } = T.rankOrder(pool);
  ok('B 점수 매겨진 곳+대기 = 풀 전체', ready.length + wait.length === pool.length, ready.length + '+' + wait.length);
  let readySorted = true;
  for (let i = 1; i < ready.length; i++) if (T.finalScore(ready[i - 1]).v < T.finalScore(ready[i]).v - 1e-9) readySorted = false;
  ok('B 정렬 = 화면 점수(철학×증명 단계) 내림차순', readySorted);
  const B = T.rankBands(pool);
  ok('B 세 구간 합 = 풀 전체', B.top.length + B.more.length + B.wait.length === pool.length, B.top.length + '/' + B.more.length + '/' + B.wait.length);
  ok('랭킹 구간 이름(증거 성숙도)', T.BAND_LAB.top==='코어' && T.BAND_LAB.more==='궤도' && T.BAND_LAB.wait==='관찰', JSON.stringify(T.BAND_LAB));
  ok('B BAND.S = 80', T.BAND.S === 80, 'S=' + T.BAND.S);
  ok('B BAND.O = 55 (궤도 최소 점수)', T.BAND.O === 55, 'O=' + T.BAND.O);
  ok('B BAND.M = 2 (궤도·순위권 최소 확인)', T.BAND.M === 2, 'M=' + T.BAND.M);
  ok('B 코어 = 확인≥2(9칸) · 점수 구간 하한(반올림)≥80 · 범위≥45%', B.top.every(o => { const e = T.evInfo(o), f = T.finalScore(o); const lo = scLo(o); return e.conf >= 2 && lo >= 80 && e.philosophyCoverage >= .45; }));
  ok('B 궤도 = 범위≥45% · 확인≥2 · 55≤점수 구간 하한<80', B.more.every(o => { const e = T.evInfo(o); const lo = scLo(o); return e.conf >= 2 && e.philosophyCoverage >= .45 && lo >= 55 && lo < 80; }));
  ok('B 관찰 = 관찰이거나 대립 관계이거나 범위<45%/확인<2/점수 구간 하한<55', B.wait.every(o => { if (T.isObserveCo && T.isObserveCo(o)) return true; if (T.bandOf(o).opp) return true; const e = T.evInfo(o), f = T.finalScore(o); return !e || e.philosophyCoverage < .45 || e.conf < 2 || !f || scLo(o) < 55; }));
  ok('B 관찰 why ≠ 점수 없음(점수 있을 때)', B.wait.every(o => { const f = T.finalScore(o), b = T.bandOf(o); return !f || !/점수 없음/.test(b.why); }), B.wait.map(o => T.dispName(o) + ':' + T.bandOf(o).why).join(' | '));
  /* 2026-12-10: Armada 철학 60.7(하한 49) → 궤도 */
  ok('G1 Armada 가중 확인≥2·점수<55→관찰( Palantir DC 파트너 IR )', (() => { const o = T.CO.find(x => x.id === 'armada'), e = T.evInfo(o), b = T.bandOf(o); return e.conf >= 2 && b.id === 'wait' && T.evOf(o).ai.st === '확인' && T.evOf(o).sos.st === '확인'; })(), (() => { const o = T.CO.find(x => x.id === 'armada'); return 'conf=' + T.evInfo(o).conf + ' band=' + T.bandOf(o).id + ' ai=' + T.evOf(o).ai.st + ' sos=' + T.evOf(o).sos.st; })());
  const coreIds = B.top.map(o => o.id);
  // 1단계: 재무 축이 숫자로 바뀌어 Tesla 주식 수 1년 +22%(SEC 표지 주식 수)가 반영 → 증명 약함(×0.9) → 71.7 → 성장
  /* 2026-12-10: Anduril 철학 96.4(하한 79) → 궤도 */
  ok('B 코어 3곳', coreIds.length === 3 && ['spacex','palantir','nvidia'].every(id => coreIds.includes(id)), coreIds.join(','));
  /* 2026-12-10: 매출 감소 → 증명 FAIL ×0.6 · 철학 73.5(정부 가중 5·패러다임 5 반영) → 44.1 관찰 */
  ok('B Tesla 44 → 관찰(매출 감소로 증명 미달)', (() => { const o = T.CO.find(o => o.id === 'tesla'); return T.bandOf(o).id === 'wait' && Math.round(T.finalScore(o).v) === 44 && T.proofGateOf(o).id === 'FAIL'; })(), T.finalScore(T.CO.find(o => o.id === 'tesla')).v);
  /* 2026-12-10: 미확인 평균 제외 + 정부 가중 5 → HII 철학 71.4(하한 58) · 궤도 유지 */
  ok('B HII 71 → 궤도', T.bandOf(T.CO.find(o => o.id === 'hii')).id === 'more' && Math.round(T.finalScore(T.CO.find(o => o.id === 'hii')).v) === 71);
  ok('G1 Anduril 리더 확인(Luckey)', T.evOf(byId('anduril')).lead.st === '확인', T.evOf(byId('anduril')).lead.why.slice(0, 80));
  ok('G1 Ondas 리더≠확인(Brock)', T.evOf(byId('ondas')).lead.st !== '확인', T.evOf(byId('ondas')).lead.st);
  ok('G1 Ondas 리더 감점에 M&A 주식 문구 없음', !/주식 수 \+50%|GATE|Bron|인수.*희석/.test(String(T.evOf(byId('ondas')).lead.pen || '')), T.evOf(byId('ondas')).lead.pen);
  ok('G1 Ondas 증명 미달≠M&A 주식만', T.proofGateOf(byId('ondas')).id !== 'FAIL', T.proofGateOf(byId('ondas')).id + ' fin=' + T.finAxis(byId('ondas')).v);
  ok('G1 Ondas 비밀 비판≠M&A 희석 단독', T.secretMeta('ondas').critique !== '확인' && !/희석 비판 유효/.test(T.SECRET.ondas.why), T.secretMeta('ondas').critique);
  ok('G1 Oracle 리더 0점(일반 창업 CEO)', T.evOf(byId('oracle')).lead.zero === true && T.evOf(byId('oracle')).lead.st !== '확인');
  ok('G1 Ondas 패러다임 조립→부분확인', T.evOf(byId('ondas')).para.st === '부분확인');
  ok('G1 NVIDIA·Palantir 패러다임 확인 유지', ['nvidia', 'palantir'].every(id => T.evOf(byId(id)).para.st === '확인'));
  ok('G1 Ondas 얇은 확인→관찰(점 추정 55지만 하한 54로 궤도 문턱 미달)', (() => { const o = byId('ondas'), e = T.evInfo(o), b = T.bandOf(o); const g = T.proofGateOf(o); return e.conf >= 2 && b.id === 'wait' && Math.round(T.finalScore(o).v) === 55 && scLo(o) === 54 && g.id === 'PASS'; })(), (() => { const o = byId('ondas'); return 'conf=' + T.evInfo(o).conf + ' band=' + T.bandOf(o).id + ' sc=' + Math.round(T.finalScore(o).v) + ' lo=' + scLo(o) + ' why=' + T.bandOf(o).why; })());
  ok('G1 Ondas network 부분확인(n8≪NET_OK·PR≠확인)', (() => { const o = byId('ondas'), e = T.evOf(o), A = T.netAccessOf(o); return e.network.st === '부분확인' && A && A.n8 < 75 && A.n8 > 0; })(), (() => { const o = byId('ondas'), A = T.netAccessOf(o); return 'st=' + T.evOf(o).network.st + ' n8=' + (A && A.n8); })());
  ok('B evalReady = 상위+근거 더 필요', ready.length === B.top.length + B.more.length && ready.every(o => T.evalReady(o)));
  const grpOk = [B.topG, B.moreG].every(G => G.every((g, i) => g.rows.length && g.top - g.bottom <= T.BAND.G + 1e-9 && (i === 0 || G[i - 1].bottom - g.top > T.BAND.G - 1e-9 || G[i - 1].top - g.top > T.BAND.G)));
  ok('B 묶음: 같은 묶음 점수 차 ≤5, 묶음 첫 점수는 앞 묶음 첫 점수보다 5 넘게 낮음', grpOk && B.topG.reduce((n, g) => n + g.rows.length, 0) === B.top.length);
  ok('B 묶음 안 순서 = 화면 점수 내림차순(이름순 아님)', [B.topG, B.moreG].every(G => G.every(g => g.rows.every((o, i) => i === 0 || T.finalScore(g.rows[i - 1]).v >= T.finalScore(o).v - 1e-9))));
  // 모르는 칸: 미확인=평균에서 제외(2026-12-10). 비밀 축 보류·스크린 밖은 둘 다 평균에서 제외(화면 문구와 같음). 리더 0점은 근거를 본 0점이라 평균에 포함
  const holdCo = pool.find(o => { const m = T.evOf(o).secret.meta; return m && m.screen === 'hold'; });
  const outCo = pool.find(o => { const m = T.evOf(o).secret.meta; return m && m.screen === 'out'; });
  // 손으로 다시 계산: 스크린 밖·보류는 빼고, 미확인은 분모에서 뺀다. 리더 0점은 0점으로 평균에 넣는다
  const manual = o => {
    const E = T.evOf(o); let tw = 0, sum = 0;
    T.AX.forEach(a => {
      const w = T.W0[a.k]; if (!w) return;
      let st = E[a.k].st;
      if (a.k === 'secret') { const m = E.secret.meta || T.secretMeta(o.id); if (m.screen === 'out' || m.screen === 'hold') return; st = m.claim || st; }
      if (a.k === 'network' && E.network.val == null) return;
      if (a.k === 'lead' && E.lead && E.lead.zero) { tw += w; return; }
      if ({ '확인': 1, '부분확인': .5, '불리': 0 }[st] == null) return;
      tw += w;
      sum += w * ({ '확인': 1, '부분확인': .5, '불리': 0 }[st]);
    });
    return tw ? sum / tw * 100 : 0;
  };
  [holdCo, outCo].filter(Boolean).forEach(o => ok('R1 철학 점수 = 손계산(' + (T.evOf(o).secret.meta.screen === 'hold' ? '보류 제외' : '스크린 밖 제외') + ') ' + o.id, Math.abs(T.score8(o).v - manual(o)) < 1e-6, T.score8(o).v.toFixed(1) + ' vs ' + manual(o).toFixed(1)));
  ok('R1 확인 N/9: 9축 전부 센다(정부·산업 검증 포함)', pool.every(o => { const e = T.evInfo(o); return e.conf + e.part + e.unk + e.bad <= 9; }));
  // 이름 표시: 괄호·별칭 없음
  ok('B 랭킹 표시 이름에 괄호 없음', pool.every(o => !/[()（）]/.test(T.dispName(o).replace(/\s*\/.*$/, ''))));

  // 5) 계보 트리: 병렬, 출처 없는 엣지는 미확인
  const L = T.LIN;
  const LA = [L.gen0, ...L.people, ...L.gen1, ...L.gen2];
  const lids = new Set(LA.map(c => c.id));
  const g1 = new Set(L.gen1.map(c => c.id));
  ok('D5 Gen1에 SpaceX·Tesla·Palantir·FF 병렬 포함', ['spacex', 'tesla', 'palantir', 'ff'].every(i => g1.has(i)));
  ok('D5 Gen1끼리 엣지 없음(사슬 아님)', !L.edges.some(([f, t]) => g1.has(f) && g1.has(t)));
  ok('D5 모든 엣지 끝점이 존재', L.edges.every(([f, t]) => lids.has(f) && lids.has(t)));
  ok('D5 모든 엣지에 근거 수준(s/p)', L.edges.every(e => e[2] === 's' || e[2] === 'p'));
  ok('D5 모든 항목에 상태·출처 URL(미확인은 넣지 않음)', LA.every(c => ['확인', '부분확인'].includes(c.st) && c.src && c.src.length && c.src.every(([, u]) => /^https:\/\//.test(u))));
  ok('D5 대시보드 연결 id는 실제 노드', LA.filter(c => c.node).every(c => T.nid ? !!T.nid[c.node] : true));
  ok('D5 Anduril 근거 링크(a16z)', JSON.stringify(L.gen2.find(c => c.id === 'anduril').src).includes('a16z.com/announcement/anduril'));
  ok('D5 실선 엣지의 도착 항목은 확인(1차 출처)', L.edges.filter(e => e[2] === 's').every(([, t]) => LA.find(c => c.id === t).st === '확인'));
}

// Discovery list
console.log('\n=== Discovery HIGH (not investment advice) ===');
ranked.filter(r => T.discoveryScore(r.o).band === 'HIGH').slice(0, 15).forEach(r => {
  const d = T.discoveryScore(r.o);
  console.log('-', r.o.name, 'disc=' + Math.round(d.v), d.why);
});

console.log('\n=== Lane counts ===');
const counts = {};
ranked.forEach(r => { const L = T.scoreLane(r.o); counts[L.lab] = (counts[L.lab] || 0) + 1; });
console.log(counts);

{
  const want = {mono:20,dur:15,secret:15,sos:15,lead:15,para:5,network:5,ai:5,gov:5};
  ok('철학 가중 = 틸', T.wMode==='thiel'
    && Object.keys(T.WPRESETS).join(',')==='thiel'
    && Object.keys(want).every(k => T.W0[k]===want[k] && T.WT[k]===want[k]),
    'mode='+T.wMode+' WT='+JSON.stringify(T.WT)+' presets='+Object.keys(T.WPRESETS).join(','));
}

{
  const ids = ['nebius', 'micron', 'sndk'];
  const pool = T.leapPool();
  const grownOut = ['micron', 'sndk'];
  /* LIVE: 선행 뒤 성장 확인되면 층 선점에서 내림. 네비우스는 연결 트랙으로 남음. */
  grownOut.forEach(id => {
    const o = byId(id);
    ok('성장 확인 LIVE 제외 ' + id, !T.leapGate(o) && !T.leapLayerGate(o), id + ' track=' + T.leapTrack(o) + ' growth=' + JSON.stringify(T.leapGrowthOk(o)));
    ok('성장 확인 풀 밖 ' + id, !pool.some(x => x.o.id === id), pool.map(x => x.o.id).join(','));
    ok('성장 확인이어도 선행 기록 ' + id, !!T.leapLeadOk(o), JSON.stringify(T.leapLeadOk(o)));
  });
  {
    const o = byId('nebius');
    /* 리더 0점 규칙 뒤 최종 48 → 연결 트랙 기준 밖. 선행 기록은 남음 */
    ok('nebius 선점 층 밖(리더 0점 뒤 점수 하락)', !T.leapGate(o) && !T.leapLayerGate(o), 'track=' + T.leapTrack(o) + ' sc=' + Math.round(T.leapScore(o)));
    ok('선점 층 점수 nebius', T.leapScore(o) > 0, String(Math.round(T.leapScore(o))));
    ok('선점 선행 nebius', !!T.leapLeadOk(o), JSON.stringify(T.leapLeadOk(o)));
  }
  ok('샌디스크는 그래프 밖이어도 요청 처리', T.askedCo(byId('sndk')) && (T.netAccessOf(byId('sndk')) || {}).outside && T.investWatch(byId('sndk')),
    'outside=' + (T.netAccessOf(byId('sndk')) || {}).outside + ' leap=' + T.leapGate(byId('sndk')));
  ok('요청 아닌 밖은 선점 아님', !T.investWatch(byId('wdc')) && !T.leapGate(byId('wdc')), 'wdc watch=' + T.investWatch(byId('wdc')));
  /* 좌석 하드코드 제거: 풀은 점수순 상위. 게이트·점수는 유지, 풀 포함은 강제하지 않음(잘려 나갈 수 있음). */
  ok('선점 풀 길이≤14', pool.length <= 14, 'n=' + pool.length);
  ok('선점 풀은 게이트만', pool.every(x => T.leapGate(x.o)), pool.map(x => x.o.id).join(','));
  const layerIds = ['asml', 'apld', 'leu', 'xe', 'vrt'];
  layerIds.forEach(id => {
    const o = byId(id);
    if (!o) return;
    ok('선점 확장 선행 ' + id, !!T.leapLeadOk(o), JSON.stringify(T.leapLeadOk(o)));
  });
  ok('성장만으로는 층 아님', !T.leapLayerGate(byId('amazon')), 'amazon lead=' + JSON.stringify(T.leapLeadOk(byId('amazon'))) + ' growth=' + JSON.stringify(T.leapGrowthOk(byId('amazon'))));
  const thenAt = { micron: '2025-01-15', sndk: '2025-06-01', nebius: '2025-10-15' };
  ids.forEach(id => {
    const o = byId(id);
    ok('예전 ' + id, T.leapThen(o, thenAt[id]), id + ' asOf=' + thenAt[id] + ' lead=' + JSON.stringify(T.leapLeadOk(o, thenAt[id])) + ' growth=' + JSON.stringify(T.leapGrowthOk(o, thenAt[id])));
    ok('예전 ' + id + '는 매출 공시 전', !T.leapGrowthOk(o, thenAt[id]) && !!T.leapLeadOk(o, thenAt[id]), 'lead ' + (T.leapLeadOk(o, thenAt[id]) || {}).when);
    ok('예전 ' + id + ' 층 asOf', T.leapLayerGate(o, thenAt[id]), 'layerAsOf');
  });
  ok('너무 이른 샌디스크는 아직 없음', !T.leapThen(byId('sndk'), '2025-01-01'), JSON.stringify(T.leapLeadOk(byId('sndk'), '2025-01-01')));
  const leapEvPath = require('path').join(__dirname, '..', 'src', 'leap_events.json');
  const leapEv = JSON.parse(require('fs').readFileSync(leapEvPath, 'utf8'));
  ok('선점 검증 사건≥20', (leapEv.events || []).length >= 20, 'n=' + (leapEv.events || []).length);
  ok('선점 검증 URL', (leapEv.events || []).every(e => String(e.src || '').startsWith('http')), 'missing src');
  ok('선점 in-sample≥3', (leapEv.events || []).filter(e => e.sample === 'in').length >= 3,
    'in=' + (leapEv.events || []).filter(e => e.sample === 'in').length);
  ok('선점 miss·control 있음', (leapEv.events || []).some(e => e.label === 'miss') && (leapEv.events || []).some(e => e.label === 'control'), 'labels');

  const thiel05 = T.netOpenAt('thiel', '2005-01-01');
  const musk05 = T.netOpenAt('musk', '2005-01-01');
  const huang05 = T.netOpenAt('huang', '2005-01-01');
  const huang07 = T.netOpenAt('huang', '2007-01-01');
  ok('틸 2005에 팔란티어', thiel05.includes('palantir'), thiel05.join(','));
  ok('틸 2005에 테슬라 없음', !thiel05.includes('tesla'), thiel05.join(','));
  ok('틸 2008에 엔비디아 없음', !T.netOpenAt('thiel', '2008-12-31').includes('nvidia'), T.netOpenAt('thiel', '2008-12-31').join(','));
  ok('머스크 2005에 테슬라', musk05.includes('tesla'), musk05.join(','));
  ok('황 2005에 엔비디아(창업)', huang05.includes('nvidia'), JSON.stringify(T.netOpenOk(byId('nvidia'), 'huang', '2005-01-01')));
  ok('황 2007에 엔비디아', huang07.includes('nvidia'), huang07.join(','));
  const armada = byId('armada'), tesla = byId('tesla'), intel = byId('intel');
  ok('비상장 미약 선점', T.leapGate(armada) && !T.isListedCo(armada), 'armada listed=' + T.isListedCo(armada) + ' gate=' + T.leapGate(armada));
  ok('비상장 미약 풀', pool.some(x => x.o.id === 'armada'), '풀 ' + pool.map(x => x.o.id).join(','));
  /* 2026-12-10: Tesla 44.1 관찰(증명 FAIL) */
  ok('테슬라는 선점 아님(관찰)', !T.leapGate(tesla) && !T.evalReady(tesla), 'band=' + (T.bandOf(tesla) || {}).id);
  ok('엔비디아는 선점 아님 랭킹', !T.leapGate(byId('nvidia')) && T.evalReady(byId('nvidia')), (T.convictionOf(byId('nvidia')) || {}).id);
  ok('팔란티어는 선점 아님 랭킹', !T.leapGate(byId('palantir')) && T.evalReady(byId('palantir')), (T.bandOf(byId('palantir')) || {}).id);
  ok('인텔은 확인 1칸→관찰(궤도 문턱 2칸)', !T.evalReady(intel) && T.bandOf(intel).id === 'wait' && !T.leapGate(intel), 'band=' + T.bandOf(intel).id + ' conf=' + T.evInfo(intel).conf);
  ok('핵심 기반 비상장은 선점 아님', !T.leapGate(byId('anduril')) && T.evalReady(byId('anduril')), (T.convictionOf(byId('anduril')) || {}).id);
  const asked = ['tesla', 'nvidia', 'palantir', 'intel', 'sndk', 'micron', 'nebius'];
  ok('요청 7곳은 워치', asked.every(id => T.investWatch(byId(id))), asked.map(id => id + '=' + T.investWatch(byId(id))).join(','));
  const watch = T.investPool().map(o => o.id);
  ok('워치 풀에 요청 7곳', asked.every(id => watch.includes(id)), 'n=' + watch.length);
  ok('워치 풀에 밖 제외', !watch.includes('wdc') && !watch.includes('amat'), watch.filter(id => ['wdc', 'amat', 'sndk'].includes(id)).join(','));
  ok('엔비디아·팔란티어는 워치 랭킹(테슬라는 2026-10-16부터 관찰)', ['nvidia', 'palantir'].every(id => T.investWatch(byId(id)) && T.evalReady(byId(id)) && !T.leapGate(byId(id))));
  ok('탭 순서 1–5', (() => {
    const fs = require('fs');
    const app = fs.readFileSync(require('path').join(__dirname, '..', 'src', 'app.js'), 'utf8');
    const m = app.match(/const VIEWS=\[([^\]]+)\]/);
    return m && m[1].replace(/\s/g, '') === "'network','ranking','darkhorse','portfolio','f13'";
  })(), 'VIEWS network→ranking→darkhorse→portfolio→f13');
  ok('포트폴리오 묶음 ≠ 랭킹 라벨', T.PF_ORDER.join() === 'top,more,wait' && T.PF_BOOK.top.lab === '코어' && T.PF_BOOK.more.lab === '성장' && T.PF_BOOK.wait.lab === '옵션' && T.BAND_LAB.more === '궤도' && T.BAND_LAB.wait === '관찰', JSON.stringify({ pf: T.PF_BOOK, band: T.BAND_LAB }));
  const pf = T.buildPortfolio();
  ok('포트 picks = pfBookOf', pf.picks.every(p => T.pfBookOf(p.o) === p.bucket), pf.picks.map(p => p.o.id + '=' + p.bucket).join(','));
  ok('팔란티어 랭킹 코어 + 포트 코어 + 기본 고정', (() => { const o = byId('palantir'); return T.bandOf(o).id === 'top' && T.pfBookOf(o) === 'top'; })() && pf.picks.some(p => p.o.id === 'palantir' && p.bucket === 'top'), pf.picks.filter(p => p.bucket === 'top').map(p => p.o.id).join(','));
  ok('Ondas 랭킹 관찰 · 게이트 통과 pfBook · 기본 고정으로 picks 포함 · quota 밖', (() => {
    const o = byId('ondas');
    const eng = T.buildPortfolioEngine();
    const inPicks = eng.picks.some(p => p.o.id === 'ondas' && p.bucket === 'wait');
    const auto2 = eng.picks.filter(p => p.bucket === 'wait' && p.o.id !== 'ondas').map(p => p.o.id);
    const banned = new Set(['voyager', 'archer', 'rklb']);
    return T.bandOf(o).id === 'wait' && T.pfBookIntentOf(o) === 'wait' && T.pfBookOf(o) === 'wait' && inPicks && T.pfWhyOut(o) == null /* 2026-10-16 주당 매출 > 조달 희석 → 희석 감점 없음 */
      && auto2.length === 2 && auto2.every(id => !banned.has(id));
  })(), 'band=' + T.bandOf(byId('ondas')).lab + ' auto=' + T.buildPortfolioEngine().picks.filter(p => p.bucket === 'wait' && p.o.id !== 'ondas').map(p => p.o.id).join(','));
  ok('테슬라 관찰·포트 성장 의도 아님', (() => { const o = byId('tesla'); return T.bandOf(o).id === 'wait' && T.pfBookIntentOf(o) !== 'more' && T.pfBookOf(o) == null; })(), T.pfWhyOut(byId('tesla')));
  ok('S1 성숙 방산·거대주는 옵션 아님', ['lmt', 'gd', 'rtx', 'gev', 'paypal'].every(id => T.pfBookOf(byId(id)) !== 'wait' && T.pfBookIntentOf(byId(id)) !== 'wait'), ['lmt', 'gd', 'rtx', 'gev', 'paypal'].map(id => id + ':' + T.pfBookIntentOf(byId(id))).join(','));
  ok('S1 late 거대 플랫폼은 성장 아님', ['amazon', 'nokia', 'asml'].every(id => T.pfBookOf(byId(id)) !== 'more' && T.pfBookIntentOf(byId(id)) !== 'more'), ['amazon', 'nokia', 'asml'].map(id => id + ':' + T.pfBookIntentOf(byId(id))).join(','));
  ok('S1 DC·냉각 임대(vrt/apld)는 성장 아님', ['vrt', 'apld'].every(id => T.pfBookOf(byId(id)) !== 'more' && T.pfBookIntentOf(byId(id)) !== 'more'), ['vrt', 'apld'].map(id => id + ':' + T.pfBookIntentOf(byId(id))).join(','));
  ok('S1 nebius ATM 후 성장 슬롯 제외 · PF_EXCLUDE는 book null · voyager 5/5는 intent more · ondas 옵션 · rklb exclude · ionq picks 제외 · leu growth 아님', T.pfBookIntentOf(byId('nebius')) !== 'more' && T.pfBookOf(byId('nebius')) == null && T.pfBookOf(byId('voyager')) == null && T.pfBookIntentOf(byId('voyager')) === 'wait' /* 2026-10-16 내구성 미수집 50 */ && T.pfBookOf(byId('rklb')) == null && T.pfBookIntentOf(byId('rklb')) === 'wait' && T.pfBookOf(byId('archer')) == null && T.pfBookIntentOf(byId('archer')) === 'wait' && T.pfBookOf(byId('ondas')) === 'wait' && T.pfBookOf(byId('ionq')) == null && T.pfBookIntentOf(byId('ionq')) === 'wait' && T.pfOptionWhyNot(byId('ionq')) === '희석' && !T.buildPortfolioEngine().picks.some(p => p.o.id === 'ionq') && !T.buildPortfolioEngine().picks.some(p => p.o.id === 'rklb') && !T.buildPortfolioEngine().picks.some(p => p.o.id === 'voyager') && !T.buildPortfolioEngine().picks.some(p => p.o.id === 'archer') && T.pfBookOf(byId('leu')) !== 'more' && T.pfBookIntentOf(byId('leu')) == null && T.pfBookOf(byId('leu')) == null, 'nebius intent=' + T.pfBookIntentOf(byId('nebius')) + ' voyager=' + T.pfBookIntentOf(byId('voyager')));
  ok('S1 코어 3종 유지', ['spacex', 'palantir', 'nvidia'].every(id => T.pfBookOf(byId(id)) === 'top'), ['spacex', 'palantir', 'nvidia'].map(id => id + ':' + T.pfBookOf(byId(id))).join(','));
  ok('S1 mid 옵션 picks 3종 · ondas+auto 2 · PF_EXCLUDE · ionq·leu·apld·vrt 제외', (() => {
    const eng = T.buildPortfolioEngine();
    const w = eng.picks.filter(p => p.bucket === 'wait').map(p => p.o.id);
    const banned = new Set(['voyager', 'archer', 'rklb', 'ionq', 'leu', 'apld', 'vrt']);
    return w.length === 3 && w.includes('ondas') && w.every(id => !banned.has(id));
  })(), T.buildPortfolioEngine().picks.filter(p => p.bucket === 'wait').map(p => p.o.id).join(','));
  ok('S1 옵션 quota=3 · 고정 없으면 점수 상위 3종(exclude 제외)', (() => {
    const saved = { ...T.pfState.locks };
    T.pfState.locks = {};
    const eng = T.buildPortfolioEngine();
    T.pfState.locks = saved;
    const w = eng.picks.filter(p => p.bucket === 'wait').map(p => p.o.id);
    const banned = new Set(['voyager', 'archer', 'rklb']);
    return w.length === 3 && w.includes('ondas') && w.every(id => !banned.has(id));
  })(), 'wait×3');
  ok('S1 옵션 PF_EXCLUDE · RKLB 의도 wait·book null', T.pfBookOf(byId('rklb')) == null && T.pfBookIntentOf(byId('rklb')) === 'wait');
  ok('S1 주당 시세 상한 없음 · tier price ok', T.pfTierPriceOk(byId('nebius'), 'more') && T.pfTierPriceOk(byId('coreweave'), 'more') && T.pfTierPriceOk(byId('pdfs'), 'wait'));
  ok('S1 PDFS 얇은 근거 → CONTENDER-관찰(불리가 아니라 미확인) · 옵션 wait로만 담음', T.verdictOf(byId('pdfs')).id === 'CONTENDER' && T.verdictOf(byId('pdfs')).tier === 'wait' && T.pfBookOf(byId('pdfs')) === 'wait' && T.pfSharePriceUsd(byId('pdfs')) > 50);
  ok('S1 코어 고정 palantir · picks 3종 유지(quota 소모 아님)', (() => {
    const eng = T.buildPortfolioEngine();
    const t = eng.picks.filter(p => p.bucket === 'top').map(p => p.o.id);
    return t.length === 3 && t.includes('spacex') && t.includes('palantir') && t.includes('nvidia');
  })(), T.buildPortfolioEngine().picks.filter(p => p.bucket === 'top').map(p => p.o.id).join(','));
  /* 2026-10-12 R1: early·선점 없음·80 미만 성장 건너뜀 삭제 → Caris(4/5·PASS·확인≥2·점수≥60)는 성장 */
  ok('S1 caris 4/5·early·선점 없음이어도 성장 의도(more) · R1', (() => {
    const o = byId('caris');
    const c5 = T.candidate5(o);
    /* 2026-10-16: 내구성 3/10 → 62.5 · 성장 의도 복귀 */
    return c5 && !c5.checks.founder.ok && !T.leapGate(o) && T.pfBookIntentOf(o) === 'more' && T.pfBookOf(o) === 'more';
  })(), 'sc=' + Math.round(T.finalScore(byId('caris')).v) + ' intent=' + T.pfBookIntentOf(byId('caris')));
  ok('S1 nebius ATM은 FIN_FLAG·pfAtmFundedGrowth', T.pfAtmFundedGrowth(byId('nebius')) === true);
  ok('S1 mid 성장 picks nebius 제외 · 3개 이하', (() => {
    const eng = T.buildPortfolioEngine();
    const m = eng.picks.filter(p => p.bucket === 'more').map(p => p.o.id);
    return !m.includes('nebius') && m.length <= 3;
  })(), T.buildPortfolioEngine().picks.filter(p => p.bucket === 'more').map(p => p.o.id).join(','));
  ok('S1 ddog US-listed·성장 의도 없음(엔진 판단)', (() => {
    const o = byId('ddog');
    return T.isUsMarketCo(o) && T.pfBookIntentOf(o) !== 'more' && T.pfBookOf(o) == null;
  })(), 'sc=' + Math.round(T.finalScore(byId('ddog')).v));
  ok('S1 ionq 의도 wait·희석 게이트로 pfBook null · picks 밖', T.pfBookIntentOf(byId('ionq')) === 'wait' && T.pfBookOf(byId('ionq')) == null && T.pfOptionWhyNot(byId('ionq')) === '희석' && !T.buildPortfolioEngine().picks.some(p => p.o.id === 'ionq'));
  ok('S1 COMPETITOR verdict는 pfBookOf·picks 모두 제외', (() => {
    const eng = T.buildPortfolioEngine();
    const inPick = eng.picks.some(p => { const v = T.verdictOf(p.o); return v && v.id === 'COMPETITOR'; });
    const held = T.CO.some(o => { const v = T.verdictOf(o); return v && v.id === 'COMPETITOR' && T.pfBookOf(o); });
    const tesla = byId('tesla');
    return !inPick && !held && T.verdictOf(tesla).id === 'COMPETITOR' && T.pfBookOf(tesla) == null;
  })(), 'wait=' + T.buildPortfolioEngine().picks.filter(p => p.bucket === 'wait').map(p => p.o.id).join(','));
  // 1단계(규칙·신뢰도) ─────────────────────────
  ok('S1 포트 배분 = 화면 점수(증명 점수 아님)', pf.picks.every(p => Math.abs(p.sc - T.finalScore(p.o).v) < 1e-9), pf.picks.map(p => p.o.id + ':' + p.sc.toFixed(1)).join(','));
  ok('S1 포트 한 종목 28% 이하', pf.picks.every(p => p.pctTotal <= .28 + 1e-9));
  ok('S1 포트에 방산 있음', pf.defense && pf.defense.length > 0 && pf.defense.every(id => T.isDefenseCo(byId(id))), (pf.defense || []).join(','));
  const eng = T.buildPortfolioEngine();
  ok('S1 HII는 성숙 방산·성장 picks 아님', (() => { const o = byId('hii'); return T.pfBookOf(o) !== 'more' && T.pfBookIntentOf(o) !== 'more' && !eng.picks.some(p => p.o.id === 'hii' && p.bucket === 'more'); })(), 'intent=' + T.pfBookIntentOf(byId('hii')));
  ok('S1 포트 엔진 = pfBookOf·점수', eng.picks.every(p => T.pfBookOf(p.o) === p.bucket), eng.picks.map(p => p.o.id + '=' + p.bucket).join(','));
  ok('S1 포트 고정 없으면 엔진과 같음', (() => {
    const m = T.applyPortfolioLocks(eng, eng.budget, {});
    return m.picks.length === eng.picks.length && m.picks.every(p => {
      const e = eng.picks.find(x => x.o.id === p.o.id);
      return e && Math.abs(p.pctTotal - e.pctTotal) < 1e-6;
    });
  })(), 'n=' + eng.picks.length);
  ok('S1 포트 고정은 비중 유지', (() => {
    const pl = eng.picks.find(p => p.o.id === 'palantir');
    if (!pl) return false;
    const pct = pl.pctTotal;
    const locks = { palantir: { locked: true, bucket: pl.bucket, pct } };
    const eng2 = T.buildPortfolioEngine();
    eng2.picks.forEach(p => { if (p.o.id !== 'palantir') p.pctTotal *= 1.05; });
    const m1 = T.applyPortfolioLocks(eng, eng.budget, locks);
    const m2 = T.applyPortfolioLocks(eng2, eng2.budget, locks);
    const a = m1.picks.find(p => p.o.id === 'palantir');
    const b = m2.picks.find(p => p.o.id === 'palantir');
    return a && b && Math.abs(a.pctTotal - pct) < 1e-6 && Math.abs(b.pctTotal - pct) < 1e-6;
  })(), 'palantir pct');
  ok('S1 포트 해제는 pfBookOf 동기', T.applyPortfolioLocks(eng, eng.budget, {}).picks.every(p => p.bucket === T.pfBookOf(p.o)), eng.picks.map(p => p.o.id).join(','));
  // 대립 제외는 출처 확인된 OpenAI만(사용자 결정 2026-10-07). Oracle·Amazon·Rocket Lab·Veritone은 해제.
  ok('S1 대립 = OpenAI만', (() => { const b = T.bandOf(byId('openai')); return b.id === 'wait' && b.opp && /대립 관계/.test(b.why) && !!T.oppOf(byId('openai')); })(), T.bandOf(byId('openai')).why);
  ok('S1 OpenAI는 포트·선점 밖', !pf.picks.some(p => p.o.id === 'openai') && /대립/.test(T.pfWhyOut(byId('openai')) || '') && !T.leapGate(byId('openai')));
  const RELEASED = ['oracle', 'amazon', 'rklb', 'veri'];
  ok('S1 해제 4곳 = 대립 아님', RELEASED.every(id => !T.oppOf(byId(id)) && !T.bandOf(byId(id)).opp && !/대립 관계/.test(T.bandOf(byId(id)).why || '')), RELEASED.map(id => id + ':' + T.bandOf(byId(id)).id + '/' + T.bandOf(byId(id)).why).join(' | '));
  ok('S1 해제 4곳 pfWhyOut ≠ 대립', RELEASED.every(id => !/대립/.test(T.pfWhyOut(byId(id)) || '')));
  ok('S1 머스크·팔란티어 쪽은 대립 아님', ['spacex', 'tesla', 'palantir', 'anduril', 'nvidia'].every(id => !T.oppOf(byId(id))));
  const fv = id => T.finAxis(byId(id)).v;
  ok('S1 재무: 방산 대형주는 회계 단어로 감점 안 함', ['lmt', 'gd', 'rtx', 'hii'].every(id => fv(id) >= 4), ['lmt', 'gd', 'rtx', 'hii'].map(id => id + ':' + fv(id)).join(','));
  ok('S1 재무: 인텔 주식 수 +15% · 순손실 → 2 이하', fv('intel') <= 2 && /주식 수 1년 \+15/.test(T.finAxis(byId('intel')).why), T.finAxis(byId('intel')).why.slice(0, 80));
  ok('S1 재무: 자사주 매입(PayPal 주식 수 감소) = 6', fv('paypal') === 6, T.finAxis(byId('paypal')).why.slice(0, 60));
  ok('S1 SpaceX 상장(SPCX · SEC 10-Q)', T.isListedCo(byId('spacex')) === true);
  ok('S1 report_rows 출처는 주소만', Object.values(T.REPORT).every(r => (r.src || []).every(x => /^https?:\/\//.test(x))));
  ok('S1 관찰 행 확신 칩 = 근거 부족(점수 없음 아님)', T.rankBands(T.investPool()).wait.filter(o => T.isObserveCo(o) && T.finalScore(o)).every(o => T.convictionOf(o).lab === '근거 부족'), T.rankBands(T.investPool()).wait.filter(o => T.isObserveCo(o)).map(o => o.id + ':' + T.convictionOf(o).lab).join(','));
  // 2단계: 슬롯별 1차 출처
  const S2=['spacex','palantir','nvidia','anduril','tesla','hii','leu','voyager','skh','asml','nebius','samsung'];
  ok('S2 SLOT_PRIMARY 12곳', S2.every(id => T.SLOT_PRIMARY.has(id)));
  ok('S2 코어·근접 mono/sos/para URL 서로 다름', S2.every(id => {
    const E=T.evOf(byId(id)); const u=[E.mono.src,E.sos.src,E.para.src];
    return u.every(x=>x&&/^https?:/.test(x)) && new Set(u).size===3;
  }), S2.map(id=>{const E=T.evOf(byId(id)); return id+':'+[E.mono.src,E.sos.src,E.para.src].map(u=>(u||'').split('/').pop()).join('|');}).join(' ; '));
  ok('S2 확인 칸은 1차 URL', S2.every(id => {
    const E=T.evOf(byId(id));
    return ['mono','sos','para'].every(k => {
      const a=E[k]; if(!a||a.st!=='확인') return true;
      const knd=T.srcKind(a.src); return !!a.src && (knd==='primary_gov'||knd==='company');
    });
  }));
  ok('S2 Samsung 출처에 Tesla DEF 없음', !JSON.stringify(T.REPORT.samsung).includes('1318605'));
  ok('S2 Tesla 출처에 TechCrunch xAI 없음', !JSON.stringify(T.REPORT.tesla).includes('techcrunch.com'));
  ok('S2 Palantir/NVIDIA 슬롯에 공유 NVIDIA PR 없음', !/Palantir-and-NVIDIA-Team-Up/.test([T.evOf(byId('palantir')),T.evOf(byId('nvidia'))].flatMap(E=>[E.mono.src,E.sos.src,E.para.src]).join(' ')));
  ok('S2 ATM·GC 표시 종목 재무 why에 sec.gov', ['veri','pdyn','naut','rxrx','satl','joby'].every(id => /sec\.gov/.test(T.proofScore(byId(id)).axes.fin.why)));

}

if (failed) {
  console.error('\n' + failed + ' FAILED');
  process.exit(1);
}
console.log('\nALL PASS');
