#!/usr/bin/env node
/** Emit markdown: option admit rank legacy vs pfOptionPickScore */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { loadApp, root } = require('./lib/app_vm.js');
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const EXP =
  'CO,pfOptionAdmit,pfOptionPickScore,pfOptionPickBreakdown,pfOptionAiLeverageOf,pfOptionBoardFlipOf,pfOptionBottleneckExclude,pfGrowthDcNetLeap,finalScore,buildPortfolioEngine,PF_OPT_PICK,PF_AI_LEVERAGE_W,ECO_TAG,dispName';
const { T } = loadApp(EXP);

function legacy(x) {
  let s = x.sc;
  if (T.pfOptionBottleneckExclude(x.o)) s -= 16;
  const tag = T.ECO_TAG && T.ECO_TAG[x.o.id];
  if (tag && tag.l === 'dc' && T.pfGrowthDcNetLeap(x.o)) s -= 8;
  const ai = T.pfOptionAiLeverageOf(x.o);
  if (ai.score != null && ai.score > 0) s += ai.score * T.PF_AI_LEVERAGE_W;
  return s;
}

const fO = o => ({ o, sc: Math.round(T.finalScore(o).v) });
const rows = T.CO.filter(o => T.pfOptionAdmit(o)).map(o => {
  const x = fO(o);
  const bd = T.pfOptionPickBreakdown(x);
  const bf = T.pfOptionBoardFlipOf(o);
  return {
    id: o.id,
    name: T.dispName(o),
    sc: x.sc,
    old: legacy(x),
    new: T.pfOptionPickScore(x),
    bf: bf.line,
    bd,
  };
});
rows.sort((a, b) => b.new - a.new || b.sc - a.sc);
const oldOrd = rows.slice().sort((a, b) => b.old - a.old || b.sc - a.sc);

function moveReason(r, oldIdx, newIdx) {
  const parts = [];
  const b = r.bd;
  if (newIdx < oldIdx) {
    if (b.board >= 8) parts.push('판뒤집기 포인트');
    if (b.tech >= 6) parts.push('기술·정부 증명');
    if (b.uniq >= 6) parts.push('유일성/숨은 플랫폼');
    if (b.ai >= 8) parts.push('AI 접목');
  } else {
    if (r.sc > b.uniq + b.board + b.tech + b.ai + 15) parts.push('높은 철학 점수만으로는 순위 하락');
    if (b.commTie + b.finalTie < 3) parts.push('상업·성장 tie 약함');
    if (b.board === 0 && b.tech < 6) parts.push('판뒤집기·기술 근거 부족');
  }
  return parts.length ? parts.join(' · ') : 'tie-break·패널티 mix';
}

const lines = [];
lines.push('# Option pick rank — before → after (`pfOptionPickScore`)');
lines.push('');
lines.push(`As-of: ${new Date().toISOString().slice(0, 10)} · gates unchanged · weights \`PF_OPT_PICK\` in RULES.md`);
lines.push('');
lines.push('## Portfolio option picks @ $2,000');
const wait = T.buildPortfolioEngine().picks.filter(p => p.bucket === 'wait').map(p => p.o.id);
lines.push('`' + wait.join('`, `') + '`');
lines.push('');
lines.push('## Rank table (all `pfOptionAdmit`)');
lines.push('');
lines.push('| #new | #old | id | final | old pick | new pick | 판 뒤집기 | move reason |');
lines.push('|---:|---:|---|---:|---:|---:|---|---|');
rows.forEach((r, i) => {
  const oldIdx = oldOrd.findIndex(x => x.id === r.id);
  const reason = oldIdx === i ? '—' : moveReason(r, oldIdx, i);
  lines.push(
    `| ${i + 1} | ${oldIdx + 1} | ${r.id} | ${r.sc} | ${r.old.toFixed(1)} | ${r.new.toFixed(1)} | ${r.bf.slice(0, 48)}${r.bf.length > 48 ? '…' : ''} | ${reason} |`,
  );
});

const out = path.join(root, 'research/option_pick_rank_2026-10-10.md');
fs.writeFileSync(out, lines.join('\n') + '\n');
console.log('Wrote', out);
