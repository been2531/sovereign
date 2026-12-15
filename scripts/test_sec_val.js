#!/usr/bin/env node
/** SEC 계산값(시총·EV/S·버틸힘)·빈 값 중립·품질 표시. 자료: src/sec_val.js */
const { loadApp } = require('./lib/app_vm');
const { T } = loadApp('SV,PX0,QA,CO,byId,mcapInfo,valuationOf,pfMcapUsd,optionRunwayRec,pfOptionRunwayOk,pfOptionWhyNot,qaFinFlag,qaPxFlags,mcapCell,pxCell,SEC_MCAP_TRUST');
let failed = 0;
const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n, d == null ? '' : d); if (!c) failed++; };
const co = id => T.CO.find(o => o.id === id);

const nv = co('nvidia'), sv = T.SV.by.NVDA;
const mi = T.mcapInfo(nv);
ok('NVIDIA 시총 = SEC 주식 수 × 시세', mi.src === 'sec' && Math.abs(mi.v - sv.sh * nv.p.last) < 1, mi.v);
const va = T.valuationOf(nv);
ok('EV/S = (시총+차입−현금·투자)/TTM 매출', va.src === 'sec' && Math.abs(va.evs - (mi.v + (sv.debt || 0) - (sv.cash + sv.sti + sv.lti)) / sv.rev) < 1e-6, va.evs && va.evs.toFixed(1));

const pl = co('palantir'), pm = T.mcapInfo(pl);
ok('Palantir 다중 클래스 → SEC 유지(수동 표), 경고 없음', pm.src === 'sec' && pm.flags.length === 0 && !!T.SEC_MCAP_TRUST.PLTR, pm.diff && pm.diff.toFixed(1));

// 10% 넘는 차이 + 오래된 주식 수 → Yahoo 로, 표시
const tw = co('twst'); const orig = { ...T.SV.by.TWST };
T.SV.by.TWST.sh = orig.sh * 1.5; T.SV.by.TWST.shEnd = new Date(Date.now() - 150 * 864e5).toISOString().slice(0, 10);
let m2 = T.mcapInfo(tw);
ok('차이 >10% · 주식 수 오래됨 → Yahoo + 표시', m2.src === 'yahoo' && m2.flags.length === 1 && /시총 출처 차이/.test(m2.flags[0]), m2.flags[0]);
ok('시총 칸에 표시', /qa/.test(T.mcapCell(tw).html) && /시총 출처 차이/.test(T.mcapCell(tw).tip));
T.SV.by.TWST = orig;

// 빈 값 = 중립: JFrog·Camtek·Nova·Rambus 는 OCF+ 라 버틸힘 통과
for (const id of ['frog', 'camt', 'nvmi', 'rmbs']) {
  const r = T.optionRunwayRec(id);
  ok(`${id} 버틸힘 OCF+ (SEC)`, r && r.fcfPositive && T.pfOptionRunwayOk(id) && T.pfOptionWhyNot(co(id)) !== '버틸힘', r && r.kind);
}
ok('자료 없음 → 중립(탈락 아님)', T.pfOptionRunwayOk('__none__') === true);
// SEC 가 신선하면 우선, 버틸힘 2년 미만은 그대로 탈락 (ImmunityBio: 현금+투자 357M ÷ 소진 281M/년)
const ib = T.optionRunwayRec('ibrx');
ok('ImmunityBio SEC 버틸힘 <2y → 탈락', ib && ib.kind === 'SEC' && ib.years < 2 && !T.pfOptionRunwayOk('ibrx'), ib && ib.years.toFixed(2));
// SEC 가 지난 값이면 수동/스냅샷(OPTION_RUNWAY) 우선 (Red Cat)
const rc = T.optionRunwayRec('rcat');
ok('Red Cat SEC 지난 값 → 수동 기록 사용', rc && rc.kind !== 'SEC', rc && rc.kind);

// 재무 지난 값 (135일, 20-F 는 +90일)
const nb = co('nebius'); const sb = { ...T.SV.by.NBIS };
T.SV.by.NBIS.end = '2025-01-31'; T.SV.by.NBIS.form = '10-Q'; delete T.SV.by.NBIS.ifrs;
ok('재무 135일 넘음 → 표시', /재무 지난 값/.test(T.qaFinFlag(nb) || ''), T.qaFinFlag(nb));
T.SV.by.NBIS = sb;

// 시세: 두 번째 출처 1.5% 넘게 차이, 지난 시세
const tsla = co('tesla');
T.SV.px2.TSLA = T.PX0.TSLA * 1.03;
ok('시세 출처 차이 >1.5% → 표시', T.qaPxFlags(tsla).some(f => /시세 출처 차이/.test(f)) && /qa/.test(T.pxCell(tsla).html));
T.SV.px2.TSLA = T.PX0.TSLA * 1.01;
ok('1% 차이는 표시 안 함', !T.qaPxFlags(tsla).some(f => /시세 출처 차이/.test(f)));
const d0 = tsla.p.date; tsla.p.date = '2026-01-02';
ok('지난 시세 → 표시', T.qaPxFlags(tsla).some(f => /시세 지난 값/.test(f)));
tsla.p.date = d0;

console.log(failed ? `\n${failed} failed` : '\nall sec_val tests passed');
process.exit(failed ? 1 : 0);
