#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { loadApp, root } = require('./lib/app_vm.js');

const EXP =
  'buildPortfolio,pfState,pfHydrate,CO,pfSharePriceUsd,PF_BOOK';
const { T } = loadApp(EXP);

T.pfState.budget = 2000;
T.pfHydrate();
const applied = T.buildPortfolio();
const budget = 2000;
const rows = applied.picks.map(p => ({
  id: p.o.id,
  tk: p.o.tk,
  tier: p.bucket,
  tierLab: T.PF_BOOK[p.bucket]?.lab || p.bucket,
  price: T.pfSharePriceUsd(p.o),
  shares: p.shares,
  actual: p.dollars,
  weight: p.pctTotal,
}));
const out = {
  budget,
  invested: applied.used,
  leftover: applied.leftoverCash,
  rows,
};
const mdPath = path.join(root, 'research/portfolio_2k_2026-10-10.md');
const lines = [
  '# Portfolio @ $2,000 (whole shares, Palantir locked)',
  '',
  `Invested: $${out.invested.toFixed(2)} · Leftover: $${out.leftover.toFixed(2)}`,
  '',
  '| Name | Tier | Price | Shares | Actual $ | Weight |',
  '|---|---|---:|---:|---:|---:|',
];
for (const r of rows) {
  lines.push(
    `| ${r.tk} ${r.id} | ${r.tierLab} | $${r.price != null ? r.price.toFixed(2) : '—'} | ${r.shares} | $${r.actual.toFixed(2)} | ${(r.weight * 100).toFixed(1)}% |`,
  );
}
fs.writeFileSync(mdPath, lines.join('\n') + '\n');
console.log(JSON.stringify(out, null, 2));
console.log('Wrote', mdPath);
