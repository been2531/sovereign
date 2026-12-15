#!/usr/bin/env node
/** Master table + XE/FLY/BFLY narrative + $2k book for board-flip hunt */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { loadApp } = require('./lib/app_vm.js');

const IDS = [
  'twst', 'umac', 'bloom', 'sdgr', 'aehr', 'nvts', 'sym', 'aur', 'crcl', 'qnt',
  'kratos', 'pony', 'fly', 'xe', 'tem', 'asts', 'leu', 'bfly', 'ondas', 'abcl',
];

const EXP = [
  'CO', 'PRICES', 'finalScore', 'proofGateOf', 'pfBookOf', 'pfBookIntentOf',
  'pfGrowthBookEligible', 'pfOptionAdmit', 'pfOptionWhyNot', 'pfWhyOut',
  'pfSharePriceUsd', 'pfOptionPickScore', 'buildPortfolioEngine', 'buildPortfolio',
  'pfGrowthCapacityBottleneck', 'pfOptionBoardFlipOf', 'pfOptionAiLeverageOf',
  'optionRunwayLabel', 'optionRunwayRec', 'dispName', 'pfState', 'pfHydrate',
  'pfMcapUsd', 'fmtMcapUsd', 'secretMeta', 'PF_BOOK', 'PF_CORE_BOOK_BLOCK',
].join(',');

const { T } = loadApp(EXP);

function fmtB(n) {
  if (n == null || !isFinite(n) || n <= 0) return '—';
  return T.fmtMcapUsd(n);
}

function mcapUsd(o) {
  return T.pfMcapUsd(o);
}

function evsOrPs(o) {
  const p = o.p;
  if (!p) return { label: '—', val: null };
  if (p.evrev != null && p.evrev > 0) return { label: 'EV/S', val: p.evrev };
  if (p.ps != null && p.ps > 0) return { label: 'P/S', val: p.ps };
  return { label: '—', val: null };
}

function slotFit(o) {
  const b = T.pfBookOf(o);
  if (b === 'core') return 'core';
  if (b === 'growth') return 'growth';
  if (b === 'wait' && T.pfOptionAdmit(o)) return 'option';
  if (T.pfGrowthBookEligible(o)) return 'growth-candidate';
  return 'none';
}

function exactBlocker(o) {
  const b = T.pfBookOf(o);
  if (b) return 'in book tier ' + b;
  if (T.pfOptionAdmit(o)) {
    const pool = T.CO.filter((x) => T.pfOptionAdmit(x))
      .map((x) => ({ id: x.id, pick: T.pfOptionPickScore({ o: x, sc: T.finalScore(x).v }) }))
      .sort((a, b) => b.pick - a.pick);
    const rank = pool.findIndex((x) => x.id === o.id) + 1;
    if (rank > 3) return `option pick rank ${rank}/${pool.length} (top-3 slots: ondas locked + 2 auto)`;
    return '—';
  }
  if (T.pfGrowthCapacityBottleneck(o)) return 'Centrus-class enrichment bottleneck (option excluded)';
  return T.pfOptionWhyNot(o) || T.pfWhyOut(o) || 'gates';
}

const rows = [];
for (const id of IDS) {
  const o = T.CO.find((x) => x.id === id);
  if (!o) {
    rows.push({ id, missing: true });
    continue;
  }
  const f = T.finalScore(o);
  const g = T.proofGateOf(o);
  const px = T.pfSharePriceUsd(o);
  const pick = T.pfOptionAdmit(o) ? T.pfOptionPickScore({ o, sc: f.v }) : null;
  const ratio = evsOrPs(o);
  rows.push({
    id,
    tk: o.tk,
    name: T.dispName(o),
    price: px,
    mcap: mcapUsd(o),
    ratioLabel: ratio.label,
    ratioVal: ratio.val,
    final: f ? Math.round(f.v) : null,
    gate: g.id,
    slot: slotFit(o),
    blocker: exactBlocker(o),
    pick: pick != null ? +pick.toFixed(1) : null,
    secret: T.secretMeta(o.id).claim,
  });
}

T.pfState.budget = 2000;
T.pfHydrate();
const eng = T.buildPortfolioEngine();
const applied = T.buildPortfolio();

const pool = T.CO.filter((x) => T.pfOptionAdmit(x))
  .map((x) => ({ id: x.id, pick: T.pfOptionPickScore({ o: x, sc: T.finalScore(x).v }) }))
  .sort((a, b) => b.pick - a.pick);

const xeRank = pool.findIndex((x) => x.id === 'xe') + 1;
const flyRank = pool.findIndex((x) => x.id === 'fly') + 1;
const bflyRank = pool.findIndex((x) => x.id === 'bfly') + 1;
const temRank = pool.findIndex((x) => x.id === 'tem') + 1;
const fly = T.CO.find((x) => x.id === 'fly');
const bfly = T.CO.find((x) => x.id === 'bfly');
const tem = T.CO.find((x) => x.id === 'tem');

const asof = (typeof PRICES !== 'undefined' && PRICES.PLTR && PRICES.PLTR.date) || '2026-10-10';

const outPath = path.join(root, 'research/board_flip_hunt_results_2026-10-10.md');
const lines = [
  '# Board-flip hunt — scored results (US book) · 2026-10-10',
  '',
  `Prices/mcap/EV·S: \`src/prices.js\` (Yahoo ${asof}). Scores: current branch engine. $2k book uses **Palantir + Ondas locked** (default \`PF_DEFAULT_LOCKS\`).`,
  '',
  '## Master table',
  '',
  '| ID | TK | Price | Mcap | EV/S or P/S | Final | Gate | Slot | Pick | Blocker |',
  '|---|---|---:|---:|---:|---:|---|---|---:|---|',
];
for (const r of rows) {
  if (r.missing) {
    lines.push(`| ${r.id} | — | — | — | — | — | — | missing | — | — |`);
    continue;
  }
  const ratio =
    r.ratioVal != null ? `${r.ratioLabel} ${r.ratioVal.toFixed(1)}` : '—';
  lines.push(
    `| ${r.id} | ${r.tk} | $${r.price != null ? r.price.toFixed(2) : '—'} | ${fmtB(r.mcap)} | ${ratio} | ${r.final} | ${r.gate} | ${r.slot} | ${r.pick ?? '—'} | ${r.blocker} |`,
  );
}

lines.push('', '## Tempus (TEM) — option book slot #3', '');
lines.push(
  `- **Final ${Math.round(T.finalScore(tem).v)} · Gate PASS · option admit:** yes.`,
  `- **Pick score ~${T.pfOptionPickScore({ o: tem, sc: T.finalScore(tem).v }).toFixed(1)} · rank #${temRank}** among option-admit names (platform-weighted; Ondas locked uses a slot).`,
  `- **Uniqueness (was the prior blocker):** \`SECRET[tem]\` claim **${T.secretMeta('tem').claim}** — 860만+ de-identified patients / 1.6B+ clinical documents for LLM training ([10-K FY2025](https://www.sec.gov/Archives/edgar/data/1717115/000119312526066961/tem-20251231.htm)). \`pfOptionUniquenessOk\` accepts **확인/부분확인** SECRET claims; TEM is **부분확인**, so it no longer fails on 유일성.`,
  `- **Runway/catalyst (option gates):** ~3.7y cash runway + Nov 2026 earnings catalyst in \`OPTION_RUNWAY\` / \`OPTION_CATALYST\` tables ([2Q26 PR](https://www.tempus.com/news/pr/tempus-reports-second-quarter-2026-results/)).`,
  `- **AI pick lever:** AI leverage score 3 (multimodal clinical/genomic data + AZ foundation model) in \`pfOptionPickScore\`.`,
  '',
  '## X-Energy — exact blocker (not a logic bug)', '',
  `- **Option admit:** yes (ARDP cost-share does not trigger \`pfOptionBottleneckExclude\`; uniqueness OK).`,
  `- **Pick rank:** ${xeRank}/${pool.length} · pick score ~${pool.find((x) => x.id === 'xe')?.pick.toFixed(1)}.`,
  `- **Blocker:** **not in top-3 option slots** behind locked ONDS + auto TEM/ABCL on \`pfOptionPickScore\`.`,
  `- **Growth:** \`pfGrowthCapacityBottleneck\` (power/cost-share) — growth tier N/A.`,
  '',
  '## Firefly in vs Butterfly out (option book)', '',
  `- **FLY pick:** ${T.pfOptionPickScore({ o: fly, sc: T.finalScore(fly).v }).toFixed(1)} · rank **#${flyRank}** · Final ${Math.round(T.finalScore(fly).v)} PASS.`,
  `- **BFLY pick:** ${T.pfOptionPickScore({ o: bfly, sc: T.finalScore(bfly).v }).toFixed(1)} · rank **#${bflyRank}**.`,
  `- **Why FLY > BFLY:** Golden Dome / SciTec board-flip line + higher proof/growth axis; BFLY still **option-admit** but loses on pick score.`,
  `- **Current $2k option slots (engine):** ${eng.picks.filter((p) => p.bucket === 'wait').map((p) => p.o.id).join(', ')}.`,
  '',
  '## HII not in core book', '',
  `- **\`PF_CORE_BOOK_BLOCK\`:** HII (with LMT/GD/RTX) is demoted to **궤도/more**, not 코어/top picks — mature prime defense.`,
  '',
  '## $2,000 book (whole shares · Palantir + Ondas locked)', '',
  `Applied invested: **$${applied.used.toFixed(2)}** · leftover **$${applied.leftoverCash.toFixed(2)}** · budget **$${T.pfState.budget}**`,
  '',
  '| TK | Tier | Price | Shares | $ | Weight |',
  '|---|---|---:|---:|---:|---:|',
);
for (const p of applied.picks) {
  const dollars = p.shares > 0 ? p.dollars : 0;
  lines.push(
    `| ${p.o.tk} | ${p.bucket} | $${T.pfSharePriceUsd(p.o)?.toFixed(2) ?? '—'} | ${p.shares} | $${dollars.toFixed(2)} | ${(p.pctTotal * 100).toFixed(1)}% |`,
  );
}

fs.writeFileSync(outPath, lines.join('\n') + '\n');
console.log('Wrote', outPath);
console.log(
  JSON.stringify(
    {
      xeRank,
      flyRank,
      temRank,
      used: applied.used,
      leftover: applied.leftoverCash,
      picks: eng.picks.map((p) => p.o.id),
      locks: T.pfState.locks,
    },
    null,
    2,
  ),
);
