#!/usr/bin/env node
/**
 * Deterministic score refresh: re-run app.js scoring (evOf → score8 → proof → band/pf/leap)
 * after snapshot files (sec_auto, clinical, kr_proof, milestones meta) update.
 * Does not call LLMs. Philosophy axis text in data.js/lens_data stays as-is until human/research-repo edits.
 */
const fs = require('fs');
const path = require('path');
const { loadApp, root } = require('./lib/app_vm');

const OUT = path.join(root, 'src/scores_snapshot.json');
const EXPORTS = [
  'CO', 'evOf', 'evInfo', 'score8', 'finalScore', 'proofScore', 'proofGateOf',
  'bandOf', 'BAND_LAB', 'verdictOf', 'pfBookOf', 'pfBookIntentOf', 'PF_BOOK', 'leapGate', 'leapScore',
  'netAccessOf', 'buildPortfolioEngine', 'investWatch', 'isUsMarketCo',
].join(',');

function readJsonSafe(rel) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) return null;
  try {
    return JSON.parse(fs.readFileSync(p, 'utf8'));
  } catch {
    return null;
  }
}

function asOfFromJs(rel, key) {
  const p = path.join(root, rel);
  if (!fs.existsSync(p)) return null;
  const m = fs.readFileSync(p, 'utf8').match(new RegExp(key + '\\s*[:=]\\s*["\']([^"\']+)'));
  return m ? m[1] : null;
}

function main() {
  const { T } = loadApp(EXPORTS);
  const asOf = new Date().toISOString().slice(0, 10);
  const sources = {
    sec_auto: asOfFromJs('src/sec_auto.js', 'as_of'),
    clinical_auto: asOfFromJs('src/clinical_auto.js', 'as_of'),
    kr_proof: asOfFromJs('src/kr_proof.js', 'as_of'),
    prices: readJsonSafe('src/prices.js') ? asOfFromJs('src/prices.js', 'ui') : null,
    milestones: (readJsonSafe('src/milestones.json') || {}).meta || {},
  };

  const frozen = {
    note: '철학 9축 상태·근거 문장은 data.js / lens_data.js / proof_manual.js 에 고정. 자동 갱신은 숫자·증명·구간·선점·포트만.',
    philosophy_axes: 'manual_or_research_repo',
  };

  const companies = {};
  const bandCounts = { top: 0, more: 0, wait: 0 };
  const pfIntentCounts = { top: 0, more: 0, wait: 0, null: 0 };

  T.CO.filter(o => !o.isHub).forEach(o => {
    const f = T.finalScore(o);
    const b = T.bandOf(o);
    const g = T.proofGateOf(o);
    const pi = T.pfBookIntentOf(o);
    const pb = T.pfBookOf(o);
    if (b && bandCounts[b.id] != null) bandCounts[b.id]++;
    const pk = pi == null ? 'null' : pi;
    pfIntentCounts[pk] = (pfIntentCounts[pk] || 0) + 1;
    companies[o.id] = {
      name: o.name,
      final: f ? Math.round(f.v * 10) / 10 : null,
      phil: f ? Math.round(f.phil) : null,
      proof: f && f.proof != null ? Math.round(f.proof) : null,
      band: b ? b.id : null,
      bandLab: b ? b.lab : null,
      proofGate: g ? g.id : null,
      verdict: T.verdictOf(o) ? T.verdictOf(o).lab : null,
      pfIntent: pi,
      pfIntentLab: pi ? T.PF_BOOK[pi].lab : null,
      pfBook: pb,
      leap: T.leapGate(o),
      leapScore: T.leapGate(o) ? Math.round(T.leapScore(o)) : null,
      n8: T.netAccessOf(o) ? Math.round(T.netAccessOf(o).n8) : null,
    };
  });

  const eng = T.buildPortfolioEngine();
  const snapshot = {
    as_of: asOf,
    generated_at: new Date().toISOString(),
    sources,
    frozen,
    bandCounts,
    pfIntentCounts,
    portfolioPicks: eng.picks.map(p => ({
      id: p.o.id,
      bucket: p.bucket,
      sc: Math.round(p.sc * 10) / 10,
    })),
    companies,
  };

  fs.writeFileSync(OUT, JSON.stringify(snapshot, null, 2) + '\n');
  console.log('wrote', path.relative(root, OUT), 'cos=', Object.keys(companies).length,
    'bands=', JSON.stringify(bandCounts), 'pfIntent=', JSON.stringify(pfIntentCounts));
}

main();
