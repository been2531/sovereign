#!/usr/bin/env node
/** AI 접목 in option pick breakdown + drawer data (not a hard gate) */
const { loadApp } = require('./lib/app_vm');
const EXPORTS =
  'pfOptionPickScore,pfOptionPickBreakdown,pfOptionAiLeverageOf,pfOptionAdmit,buildPortfolioEngine,finalScore,CO,pfBookOf,pfSharePriceUsd,PF_AI_LEVERAGE_W,PF_OPT_PICK';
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

const ondas = byId('ondas');
const abcl = byId('abcl');
const ibrx = byId('ibrx');
const fO = x => ({ o: x, sc: Math.round(T.finalScore(x).v) });
const sO = x => T.pfOptionPickScore(fO(x));
const bd = x => T.pfOptionPickBreakdown(fO(x));

ok('ondas AI 3/3', T.pfOptionAiLeverageOf(ondas).score === 3);
ok('abcl AI ranks above ibrx with leverage', sO(abcl) > sO(ibrx), sO(abcl) + ' vs ' + sO(ibrx));
ok('leverage adds aiMul×score in breakdown', bd(abcl).ai === 3 * T.PF_OPT_PICK.aiMul, 'ai=' + bd(abcl).ai);

const wait = T.buildPortfolioEngine().picks.filter(p => p.bucket === 'wait').map(p => p.o.id);
/* 2026-10-12 R1로 Caris 성장 복귀 · AbCellera 공모 감점(−2) 뒤에도 Tempus·AbCellera가 옵션 자동 2종 */
/* 2026-10-16: Tempus COMPETITOR → 옵션 자동 = fly+unity */
/* 2026-12-10: 미확인 평균 제외로 Aehr(38→60)·Tempus(40→47) 최종 점수 상승 → 옵션 자동 2종이 aehr+tem으로 교체. fly·unity는 여전히 CONTENDER-관찰 */
ok('book wait picks @2k (ondas locked + top2 auto)', wait.slice().sort().join(',') === 'aehr,ondas,tem', wait.join(','));

/* 2026-12-10: PDFS는 얇은 근거(확인 1/9)라 COMPETITOR가 아니라 CONTENDER-관찰 → 옵션 wait로 담음 */
ok('pdfs option admit · CONTENDER-관찰 → book wait', (() => {
  const p = byId('pdfs');
  return T.pfOptionAdmit(p) && T.pfBookOf(p) === 'wait' && T.pfSharePriceUsd(p) > 50;
})());

/* 2026-10-16: 주당 매출(+1069%) > 조달 희석(+53%) → 희석 감점 없음 → 옵션 후보 */
ok('rcat AI leverage 3 · 주당 매출 예외로 admit', (() => {
  const r = byId('rcat');
  return T.pfOptionAiLeverageOf(r).score === 3 && T.pfOptionAdmit(r);
})());

console.log(failed ? '\n' + failed + ' failed' : '\nall pf ai leverage tests passed');
process.exit(failed ? 1 : 0);
