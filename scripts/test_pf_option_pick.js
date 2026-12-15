#!/usr/bin/env node
/** Option pick rank: platform/board-flip/tech/AI weighted; revenue/growth tie-break only */
const { loadApp } = require('./lib/app_vm');
const EXPORTS =
  'pfOptionPickScore,pfOptionPickBreakdown,pfOptionAdmit,pfOptionAiLeverageOf,pfOptionBoardFlipOf,pfOptionBottleneckExclude,pfGrowthDcNetLeap,buildPortfolioEngine,finalScore,CO,PF_OPT_PICK,PF_AI_LEVERAGE_W,ECO_TAG';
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

function legacyPickScore(x) {
  let s = x.sc;
  if (T.pfOptionBottleneckExclude(x.o)) s -= 16;
  const tag = typeof T.ECO_TAG !== 'undefined' && T.ECO_TAG[x.o.id];
  if (tag && tag.l === 'dc' && T.pfGrowthDcNetLeap(x.o)) s -= 8;
  const ai = T.pfOptionAiLeverageOf(x.o);
  if (ai.score != null && ai.score > 0) s += ai.score * T.PF_AI_LEVERAGE_W;
  return s;
}

const fO = o => ({ o, sc: Math.round(T.finalScore(o).v) });

const voyager = byId('voyager');
const hawkeye = byId('hawkeye360');
const vX = fO(voyager);
const hX = fO(hawkeye);
ok(
  'high final alone does not dominate pick (voyager vs hawkeye360)',
  T.pfOptionPickScore(vX) < T.pfOptionPickScore(hX),
  `new ${T.pfOptionPickScore(vX).toFixed(1)} vs ${T.pfOptionPickScore(hX).toFixed(1)} · legacy ${legacyPickScore(vX)} vs ${legacyPickScore(hX)}`,
);

const bd = T.pfOptionPickBreakdown(hX);
ok(
  'driver weights: uniq+board+tech+ai >> commTie+finalTie',
  bd.uniq + bd.board + bd.tech + bd.ai > bd.commTie + bd.finalTie + 10,
  JSON.stringify(bd),
);

ok('PF weights documented caps', T.PF_OPT_PICK.uniqMax === 14 && T.PF_OPT_PICK.boardMax === 12 && T.PF_OPT_PICK.commTieMax === 4);

ok('board-flip line for hawkeye360', /RF|GEOINT|collect-once/i.test(T.pfOptionBoardFlipOf(hawkeye).line));

const admit = T.CO.filter(o => T.pfOptionAdmit(o)).map(o => {
  const x = fO(o);
  return {
    id: o.id,
    sc: x.sc,
    new: T.pfOptionPickScore(x),
    old: legacyPickScore(x),
    bd: T.pfOptionPickBreakdown(x),
  };
});
admit.sort((a, b) => b.new - a.new || b.sc - a.sc);
const oldOrder = admit.slice().sort((a, b) => b.old - a.old || b.sc - a.sc).map(r => r.id);
const newOrder = admit.map(r => r.id);
const moved = admit.filter(r => oldOrder.indexOf(r.id) !== newOrder.indexOf(r.id));
ok('option admit pool non-empty', admit.length >= 5, 'n=' + admit.length);

const wait = T.buildPortfolioEngine().picks.filter(p => p.bucket === 'wait').map(p => p.o.id);
ok('book wait×3 includes ondas', wait.length === 3 && wait.includes('ondas'), wait.join(','));

if (moved.length) {
  console.log('\nOption rank moves (legacy final+AI → platform-weighted):');
  moved.slice(0, 12).forEach(r => {
    const reason = [];
    const b = r.bd;
    if (b.board >= 8) reason.push('판뒤집기');
    if (b.tech >= 6) reason.push('기술증명');
    if (b.uniq >= 6) reason.push('유일성');
    if (b.ai >= 8) reason.push('AI접목');
    if (b.commTie + b.finalTie > b.board + b.tech) reason.push('매출·철학 tie-down');
    console.log(
      ' ',
      r.id,
      'old#' + (oldOrder.indexOf(r.id) + 1),
      '→ new#' + (newOrder.indexOf(r.id) + 1),
      reason.join('/') || 'mix',
    );
  });
}

console.log(failed ? '\n' + failed + ' failed' : '\nall pf option pick tests passed');
process.exit(failed ? 1 : 0);
