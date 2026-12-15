#!/usr/bin/env node
/** Portfolio $2k before (main 8ff54b6 app) vs after (current) — same prices/data snapshot */
import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';

const require = createRequire(import.meta.url);
const { loadApp, root } = require('./lib/app_vm.js');
const __dirname = path.dirname(fileURLToPath(import.meta.url));

function snap(label, appPath) {
  const EXP = 'buildPortfolio,pfState,pfHydrate,CO,pfSharePriceUsd,PF_BOOK';
  const { T } = loadApp(EXP, appPath ? { appPath } : undefined);
  T.pfState.budget = 2000;
  T.pfHydrate();
  const p = T.buildPortfolio();
  return {
    label,
    invested: p.used,
    leftover: p.leftoverCash,
    rows: p.picks.map(x => ({
      id: x.o.id,
      tk: x.o.tk,
      tier: T.PF_BOOK[x.bucket]?.lab || x.bucket,
      price: T.pfSharePriceUsd(x.o),
      shares: x.shares,
      actual: x.dollars,
      weight: x.pctTotal,
    })),
  };
}

const oldApp = path.join(root, '.tmp-app-8ff54b6.js');
try {
  const raw = execSync('git show 8ff54b6:src/app.js', { cwd: root, encoding: 'utf8' });
  fs.mkdirSync(path.dirname(oldApp), { recursive: true });
  fs.writeFileSync(oldApp, raw);
} catch (e) {
  console.error('Could not extract 8ff54b6 app.js', e.message);
  process.exit(1);
}

const before = snap('before (main 8ff54b6 logic · current data)', oldApp);
const after = snap('after (PR #93)', null);

const md = path.join(root, 'research/portfolio_2k_before_after_2026-10-10.md');
const fmt = s =>
  `| ${s.tk} | ${s.tier} | $${s.price != null ? s.price.toFixed(2) : '—'} | ${s.shares} | $${s.actual.toFixed(2)} | ${(s.weight * 100).toFixed(1)}% |`;

const lines = [
  '# Portfolio @ $2,000 — before → after',
  '',
  'Before = `8ff54b6` `app.js` on **current** `data.js`/prices (six hunt names included). After = PR branch logic.',
  '',
  `## Before — invested $${before.invested.toFixed(2)} · leftover $${before.leftover.toFixed(2)}`,
  '',
  '| Name | Tier | Price | Shares | Actual $ | Weight |',
  '|---|---|---:|---:|---:|---:|',
  ...before.rows.map(fmt),
  '',
  `## After — invested $${after.invested.toFixed(2)} · leftover $${after.leftover.toFixed(2)}`,
  '',
  '| Name | Tier | Price | Shares | Actual $ | Weight |',
  '|---|---|---:|---:|---:|---:|',
  ...after.rows.map(fmt),
  '',
  '## Delta',
  '',
];
const bMap = new Map(before.rows.map(r => [r.id, r]));
const aMap = new Map(after.rows.map(r => [r.id, r]));
const ids = new Set([...bMap.keys(), ...aMap.keys()]);
for (const id of [...ids].sort()) {
  const b = bMap.get(id);
  const a = aMap.get(id);
  if (!b) lines.push(`- **+${id}** added (${a.tier})`);
  else if (!a) lines.push(`- **−${id}** removed (was ${b.tier})`);
  else if (Math.abs(b.actual - a.actual) > 0.01 || b.shares !== a.shares)
    lines.push(`- **${id}**: $${b.actual.toFixed(2)}→$${a.actual.toFixed(2)} · ${b.shares}→${a.shares} sh`);
}
fs.writeFileSync(md, lines.join('\n') + '\n');
console.log('Wrote', md);
console.log(JSON.stringify({ before: before.rows, after: after.rows }, null, 2));
