#!/usr/bin/env node
/**
 * Listed US investWatch names outside the portfolio book — growth/option gate scan.
 * Usage: node scripts/non_book_listed_scan.mjs [--json] [--md]
 *
 * Book (CLI --book or env NON_BOOK_SCAN_BOOK): default PR #88 intent
 *   spacex,palantir,nvidia,nebius,voyager,rklb,ondas
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import vm from 'vm';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { loadApp, root } = require('./lib/app_vm.js');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const wantJson = process.argv.includes('--json');
const wantMd = process.argv.includes('--md');
const bookArg = process.argv.find(a => a.startsWith('--book='));
const DEFAULT_BOOK = 'spacex,palantir,nvidia,nebius,voyager,rklb,ondas';
const BOOK_IDS = new Set(
  (bookArg ? bookArg.slice('--book='.length) : process.env.NON_BOOK_SCAN_BOOK || DEFAULT_BOOK)
    .split(',')
    .map(s => s.trim())
    .filter(Boolean),
);

const EXP = [
  'CO', 'dispName', 'byName', 'isListedCo', 'isUsMarketCo', 'investWatch', 'bandOf', 'BAND', 'BAND_LAB',
  'finalScore', 'evInfo', 'proofGateOf', 'proofScore', 'finAxis', 'growthAxis', 'pfGrowthCharacter',
  'pfBookOf', 'pfBookIntentOf', 'pfWhyOut', 'pfOptionAdmit', 'pfOptionWhyNot', 'pfOptionUniquenessOk',
  'pfOptionRunwayOk', 'pfOptionDilutionOk', 'pfOptionCatalystOk', 'pfOptionProofOk', 'pfOptionBaseOk',
  'pfParaK', 'leapGate', 'PF_GROWTH_MIN', 'pfSharePriceUsd', 'pfGrowthBookEligible', 'pfTierPriceOk',
  'pfOptionPickScore', 'buildPortfolioEngine', 'PF_PICK_N',
  'secretMeta', 'govInfo', 'pfOptionCatalystOf', 'optionGateAsOfMs', 'pfMatureDefensePrime',
  'pfGrowthCapacityBottleneck', 'pfGrowthDcNetLeap', 'leapTrack', 'oppOf',
].join(',');

const { T, ctx } = loadApp(EXP);
const simPath = path.join(root, 'src/option_gate_data.js');
if (fs.existsSync(simPath)) {
  const simJs = fs
    .readFileSync(simPath, 'utf8')
    .replace(/const OPTION_GATE_AS_OF/g, 'globalThis.OPTION_GATE_AS_OF')
    .replace(/const OPTION_RUNWAY/g, 'globalThis.OPTION_RUNWAY')
    .replace(/const OPTION_CATALYST/g, 'globalThis.OPTION_CATALYST');
  vm.runInContext(simJs, ctx, { filename: 'non_book_option_data.js' });
}
const RUNWAY = ctx.OPTION_RUNWAY || {};
const CATALYST = ctx.OPTION_CATALYST || {};

function finCell(o) {
  const fin = T.finAxis(o);
  const pr = T.proofScore(o);
  const fv = (pr && pr.axes && pr.axes.fin && pr.axes.fin.v) ?? (fin && fin.v);
  const why = (fin && fin.why) || (pr && pr.axes && pr.axes.fin && pr.axes.fin.why) || '';
  return { v: fv, why: why.slice(0, 100) };
}

function runwayLabel(id) {
  const r = RUNWAY[id];
  if (!r) return '미확인';
  if (r.fcfPositive) return r.label || 'OCF+';
  if (r.years != null) return r.label || `~${r.years}y`;
  return r.label || r.why || '미확인';
}

function catalystLabel(id, o) {
  const c = T.pfOptionCatalystOf(id, o) || CATALYST[id];
  if (!c || !c.date) return '미확인';
  return `${c.date} · ${(c.event || '').slice(0, 70)}`;
}

function optionCells(o) {
  return {
    유일성: T.pfOptionUniquenessOk(o) ? 'PASS' : 'FAIL',
    버틸힘: T.pfOptionRunwayOk(o.id) ? runwayLabel(o.id) : `FAIL · ${runwayLabel(o.id)}`,
    희석: T.pfOptionDilutionOk(o) ? `fin≥2 · ${finCell(o).v ?? '?'}` : `FAIL · fin ${finCell(o).v ?? '?'}`,
    촉매: T.pfOptionCatalystOk(o) ? catalystLabel(o.id, o) : `FAIL · ${catalystLabel(o.id, o)}`,
    증명: T.pfOptionProofOk(o) ? (T.proofGateOf(o)?.id || 'ok') : `FAIL · ${T.proofGateOf(o)?.id || 'none'}`,
  };
}

function growthEligibility(o) {
  const e = T.evInfo(o);
  const f = T.finalScore(o);
  const g = T.proofGateOf(o);
  if (!e || !f || !g) return { ok: false, fails: ['ev/final/proof missing'] };
  const sc = Math.round(f.v);
  const cov = e.philosophyCoverage != null ? e.philosophyCoverage : 0;
  const bandOk =
    (g.id === 'PASS' && e.conf >= 2 && cov >= T.BAND.COV && sc >= T.BAND.O && sc >= T.PF_GROWTH_MIN) ||
    (g.id === 'WEAK' && e.conf >= 2 && cov >= T.BAND.COV && sc >= Math.max(65, T.PF_GROWTH_MIN));
  const fails = [];
  if (!bandOk) {
    const need = Math.max(T.PF_GROWTH_MIN, g.id === 'WEAK' ? 65 : T.PF_GROWTH_MIN);
    fails.push(`Final/conf/proof (sc=${sc}, need≥${need}, conf≥2, gate=${g.id})`);
  }
  if (bandOk && !T.pfGrowthCharacter(o)) fails.push('pfGrowthCharacter');
  if (bandOk && T.pfGrowthCharacter(o)) {
    const why = T.pfWhyOut(o);
    if (why) fails.push(why);
  }
  if (bandOk && T.pfGrowthCharacter(o) && !T.pfWhyOut(o)) {
    const usd = T.pfSharePriceUsd(o);
    if (usd == null) fails.push('share price USD unknown');
    else if (!T.pfTierPriceOk(o, 'more')) fails.push(`share price invalid ($${usd.toFixed(2)})`);
  }
  const ok = T.pfGrowthBookEligible(o);
  return { ok, fails };
}

function optionCloseness(o) {
  const order = ['base', '유일성', '버틸힘', '희석', '촉매', '증명'];
  if (!T.pfOptionBaseOk(o)) {
    const sm = T.secretMeta(o.id);
    if (T.oppOf(o)) return { score: -20, block: 'base·대립' };
    if (sm.kind === 'critique' || sm.claim === '불리') return { score: -15, block: 'base·비판' };
    const e = T.evInfo(o);
    const f = T.finalScore(o);
    if (!e || !f) return { score: -10, block: 'base·no score' };
    const sc = Math.round(f.v);
    if (sc < 30) return { score: sc - 30, block: 'base·sc<30' };
    if (e.conf < 1) return { score: sc - 25, block: 'base·conf<1' };
    return { score: 0, block: 'base' };
  }
  let passed = 0;
  let block = 'pass';
  if (T.pfOptionUniquenessOk(o)) passed++;
  else block = '유일성';
  if (T.pfOptionRunwayOk(o.id)) passed++;
  else if (block === 'pass') block = '버틸힘';
  if (T.pfOptionDilutionOk(o)) passed++;
  else if (block === 'pass') block = '희석';
  if (T.pfOptionCatalystOk(o)) passed++;
  else if (block === 'pass') block = '촉매';
  if (T.pfOptionProofOk(o)) passed++;
  else if (block === 'pass') block = '증명';
  const f = T.finalScore(o);
  const sc = f ? Math.round(f.v) : 0;
  return { score: passed * 100 + sc, block: passed === 5 ? '—' : block, passed, order };
}

function growthCloseness(o) {
  const g = growthEligibility(o);
  if (g.ok) return { score: 1000 + (T.finalScore(o)?.v || 0), block: '—' };
  const f = T.finalScore(o);
  const sc = f ? Math.round(f.v) : 0;
  let score = sc;
  if (T.pfGrowthCharacter(o)) score += 40;
  const e = T.evInfo(o);
  if (e && e.conf >= 2) score += 10;
  const pg = T.proofGateOf(o);
  if (pg && (pg.id === 'PASS' || pg.id === 'WEAK')) score += 10;
  return { score, block: g.fails[0] || 'growth' };
}

function rowFor(o) {
  const e = T.evInfo(o);
  const f = T.finalScore(o);
  const band = T.bandOf(o);
  const g = T.proofGateOf(o);
  const grow = growthEligibility(o);
  const optClose = optionCloseness(o);
  const growClose = growthCloseness(o);
  const cells = optionCells(o);
  return {
    id: o.id,
    name: T.dispName(o),
    band: band.id,
    bandLab: T.BAND_LAB[band.id],
    sc: f ? Math.round(f.v) : null,
    conf: e ? e.conf : null,
    proof: g ? g.id : null,
    fin: finCell(o),
    pfGrowthCharacter: T.pfGrowthCharacter(o),
    pfOptionAdmit: T.pfOptionAdmit(o),
    pfBookIntent: T.pfBookIntentOf(o),
    growBlock: grow.fails.join('; ') || null,
    optBlock: T.pfOptionWhyNot(o) || (T.pfOptionAdmit(o) ? 'pass' : optClose.block),
    optionCells: cells,
    closeness: Math.max(optClose.score, growClose.score),
    optCloseness: optClose,
    growCloseness: growClose,
    combinedRank: optClose.score + growClose.score * 0.35,
  };
}

const pool = T.CO.filter(
  o => o && !o.isHub && T.isListedCo(o) && T.isUsMarketCo(o) && T.investWatch(o) && !BOOK_IDS.has(o.id),
);
const rows = pool.map(rowFor).sort((a, b) => b.combinedRank - a.combinedRank || b.sc - a.sc || T.byName({ id: a.id }, { id: b.id }));

const eng = T.buildPortfolioEngine();
const optionAdmitAll = T.CO.filter(o => T.pfOptionAdmit(o) && T.pfBookIntentOf(o) === 'wait')
  .map(o => ({ id: o.id, sc: Math.round(T.finalScore(o).v), inBook: BOOK_IDS.has(o.id) }))
  .sort(
    (a, b) =>
      T.pfOptionPickScore({ o: T.CO.find(c => c.id === b.id), sc: b.sc }) -
        T.pfOptionPickScore({ o: T.CO.find(c => c.id === a.id), sc: a.sc }) || b.sc - a.sc,
  );

const payload = {
  as_of: ctx.OPTION_GATE_AS_OF || '2026-10-08',
  book: [...BOOK_IDS],
  count: rows.length,
  pf_pick_n: T.PF_PICK_N,
  option_wait_rank_all: optionAdmitAll,
  rows,
};

if (wantJson) {
  process.stdout.write(JSON.stringify(payload, null, 2));
  process.exit(0);
}

if (wantMd) {
  const lines = [];
  lines.push(`# Non-book listed scan (${payload.as_of})`);
  lines.push('');
  lines.push(`Book excluded: \`${payload.book.join('`, `')}\``);
  lines.push(`Listed investWatch outside book: **${payload.count}**`);
  lines.push('');
  lines.push('## Option wait-track rank (all admit, in-book marked)');
  optionAdmitAll.forEach((x, i) => {
    lines.push(`${i + 1}. **${x.id}** sc=${x.sc}${x.inBook ? ' *(book)*' : ''}`);
  });
  lines.push('');
  lines.push('## Full scan (ranked by closeness)');
  lines.push('| Rank | Name | Band | Final | conf | Proof | fin | growthChar | Growth block | Opt block | 유일성 | 버틸힘 | 촉매 | 증명 |');
  lines.push('|------|------|------|-------|------|-------|-----|--------------|--------------|-----------|--------|--------|------|------|');
  rows.forEach((r, i) => {
    const c = r.optionCells;
    lines.push(
      `| ${i + 1} | ${r.name} (\`${r.id}\`) | ${r.band} | ${r.sc} | ${r.conf} | ${r.proof} | ${r.fin.v ?? '—'} | ${r.pfGrowthCharacter ? 'Y' : 'n'} | ${(r.growBlock || '—').slice(0, 40)} | ${String(r.optBlock).slice(0, 24)} | ${c.유일성} | ${String(c.버틸힘).slice(0, 28)} | ${String(c.촉매).slice(0, 28)} | ${c.증명} |`,
    );
  });
  process.stdout.write(lines.join('\n'));
  process.exit(0);
}

console.log(JSON.stringify(payload, null, 2));
