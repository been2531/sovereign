#!/usr/bin/env node
/** Board-flip hunt names + X-Energy option diagnosis */
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { loadApp } = require('./lib/app_vm.js');

const IDS = ['kratos', 'pony', 'fly', 'xe'];
const EXP = [
  'CO', 'finalScore', 'evInfo', 'proofGateOf', 'finAxis', 'pfBookIntentOf', 'pfBookOf',
  'pfOptionAdmit', 'pfOptionWhyNot', 'pfOptionRunwayOk', 'pfOptionDilutionOk', 'pfOptionCatalystOk',
  'pfOptionProofOk', 'pfOptionUniquenessOk', 'pfOptionBaseOk', 'pfGrowthCharacter',
  'pfSharePriceUsd', 'pfOptionAiLeverageOf', 'pfOptionBoardFlipOf',
  'optionRunwayLabel', 'optionRunwayRec', 'pfOptionPickScore', 'pfOptionBottleneckExclude',
  'pfGrowthCapacityBottleneck', 'buildPortfolioEngine', 'dispName',
].join(',');

const { T } = loadApp(EXP);
const byId = (id) => T.CO.find((o) => o.id === id);

function oneLine(o) {
  if (!o) return 'MISSING';
  const why = T.pfOptionWhyNot(o);
  if (!T.pfOptionAdmit(o)) {
    const cells = [];
    if (!T.pfOptionBaseOk(o)) cells.push('base');
    if (!T.pfOptionUniquenessOk(o)) cells.push('유일성');
    if (!T.pfOptionRunwayOk(o.id)) cells.push('버틸힘');
    if (!T.pfOptionDilutionOk(o)) cells.push('희석');
    if (!T.pfOptionCatalystOk(o)) cells.push('촉매');
    if (!T.pfOptionProofOk(o)) cells.push('증명');
    return `FAIL ${why || cells.join('+')}`;
  }
  const x = { o, sc: T.finalScore(o).v };
  return `admit · pick=${T.pfOptionPickScore(x).toFixed(1)} · ${T.pfOptionBoardFlipOf(o).line.slice(0, 70)}…`;
}

for (const id of IDS) {
  const o = byId(id);
  const f = T.finalScore(o);
  const g = T.proofGateOf(o);
  console.log(
    `\n${o?.tk || id} | Final ${f ? Math.round(f.v) : '—'} ${g?.id || ''} | fin ${T.finAxis(o)?.v} | $${T.pfSharePriceUsd(o)?.toFixed(2) ?? '—'} | book ${T.pfBookOf(o) || '—'} | ${oneLine(o)}`,
  );
}

if (byId('xe')) {
  const o = byId('xe');
  console.log('\n## XE diagnosis');
  console.log('pfGrowthCapacityBottleneck', T.pfGrowthCapacityBottleneck(o));
  console.log('pfOptionBottleneckExclude', T.pfOptionBottleneckExclude(o));
  console.log('pfOptionUniquenessOk', T.pfOptionUniquenessOk(o));
  const pool = T.CO.filter((x) => T.pfOptionAdmit(x))
    .map((x) => ({ id: x.id, pick: T.pfOptionPickScore({ o: x, sc: T.finalScore(x).v }) }))
    .sort((a, b) => b.pick - a.pick);
  const rank = pool.findIndex((x) => x.id === 'xe') + 1;
  console.log('option pick rank (admit all)', rank, 'of', pool.length);
  console.log('top 8', pool.slice(0, 8).map((x) => `${x.id}:${x.pick.toFixed(1)}`).join(', '));
  console.log('picks', T.buildPortfolioEngine().picks.map((p) => p.o.id).join(','));
}
