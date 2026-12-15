#!/usr/bin/env node
/** Print whole-share allocation report at default $2,000 budget. */
const { loadApp } = require('./lib/app_vm');
const EXPORTS =
  'buildPortfolioEngine,applyPortfolioLocks,pfApplyWholeShares,pfState,pfSharePrice,pfSharePriceUsd,PF_BOOK';
const { T } = loadApp(EXPORTS);

T.pfState.budget = 2000;
T.pfState.locks = { palantir: { locked: true }, ondas: { locked: true, bucket: 'wait' } };
const eng = T.buildPortfolioEngine();
const pf = T.pfApplyWholeShares(T.applyPortfolioLocks(eng, 2000, T.pfState.locks));

const lines = [];
lines.push('# Portfolio whole shares @ $2,000');
lines.push('');
lines.push('| Name | Tier | Target $ | $/share | Shares | Actual $ | Weight | At-target 1sh? |');
lines.push('| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |');
const cant = [];
pf.picks
  .sort((a, b) => a.bucket.localeCompare(b.bucket) || b.targetDollars - a.targetDollars)
  .forEach(p => {
    const nm = p.o.name.replace(/ \(.*\)/, '');
    const px = T.pfSharePriceUsd(p.o);
    const at = p.cantBuyAtTarget ? 'yes' : 'no';
    if (p.cantBuyAtTarget) cant.push(nm);
    lines.push(
      `| ${nm} | ${T.PF_BOOK[p.bucket].lab} | ${Math.round(p.targetDollars)} | ${px != null ? px.toFixed(2) : '—'} | ${p.shares || 0} | ${Math.round(p.dollars)} | ${(p.pctTotal * 100).toFixed(1)}% | ${at} |`
    );
  });
lines.push('');
lines.push(`**Leftover cash:** $${Math.round(pf.leftoverCash)}`);
lines.push('');
if (cant.length) lines.push(`**Cannot buy 1 share at tier target $:** ${cant.join(', ')}`);
else lines.push('**Cannot buy 1 share at tier target $:** (none)');
lines.push('');
console.log(lines.join('\n'));
