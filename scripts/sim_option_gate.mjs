#!/usr/bin/env node
/**
 * 옵션 게이트 시뮬: 라이브 pfOptionAdmit vs 제안 게이트(라이브 app.js 변경 없음).
 * Usage: node scripts/sim_option_gate.mjs [--md]
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import vm from 'vm';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { loadApp, root } = require('./lib/app_vm.js');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const wantMd = process.argv.includes('--md');
const AS_OF = new Date('2026-10-08T12:00:00Z');
const CATALYST_HORIZON_MS = 18 * 30.44 * 24 * 3600 * 1000; /* ~18 months */

const EXP = [
  'CO', 'nid', 'evInfo', 'finalScore', 'proofScore', 'proofGateOf', 'pfOptionAdmit', 'pfBookIntentOf',
  'pfOptionCharacter', 'pfOptionBottleneckExclude', 'pfOptionPickScore', 'pfWhyOut', 'oppOf', 'isUsMarketCo',
  'pfListedBookCo', 'secretMeta', 'leapGate', 'leapTrack', 'pfParaK', 'pfMatureDefensePrime',
  'pfGrowthCapacityBottleneck', 'pfGrowthDcNetLeap', 'techProofOf', 'commercialProofOf', 'finAxis', 'confNum',
  'dispName', 'govInfo', 'HIDDEN_PREP', 'HP_KEYS', 'byName', 'buildPortfolioEngine', 'pfBookOf',
].join(',');

const COMM_PROOF_STAGES = new Set(['award', 'por', 'ind']);
const TECH_PROOF_STAGES = new Set(['proto', 'cost', 'chips', 'line', 'risk']);

const { T, ctx } = loadApp(EXP);
const simPath = path.join(root, 'src/option_gate_data.js');
if (fs.existsSync(simPath)) {
  const simJs = fs
    .readFileSync(simPath, 'utf8')
    .replace(/const OPTION_GATE_AS_OF/g, 'globalThis.OPTION_GATE_AS_OF')
    .replace(/const OPTION_RUNWAY/g, 'globalThis.OPTION_RUNWAY')
    .replace(/const OPTION_CATALYST/g, 'globalThis.OPTION_CATALYST')
    .replace(/const OPTION_AI_LEVERAGE/g, 'globalThis.OPTION_AI_LEVERAGE');
  vm.runInContext(simJs, ctx, { filename: 'option_sim_data.js' });
}
const RUNWAY = ctx.OPTION_RUNWAY || {};
const CATALYST = ctx.OPTION_CATALYST || {};
const SIM_AS_OF = ctx.OPTION_GATE_AS_OF || '2026-10-08';

function nm(o) {
  return T.dispName(o);
}

function hpUniqueness(id) {
  const H = T.HIDDEN_PREP && T.HIDDEN_PREP[id];
  if (!H) return null;
  const keys = T.HP_KEYS && T.HP_KEYS.length ? T.HP_KEYS : ['fund', 'repeat', 'std', 'next'];
  for (const k of keys) {
    const st = H[k] && H[k].st;
    if (st === '확인' || st === '부분확인') return { ok: true, text: `HIDDEN_PREP·${k} ${st}` };
  }
  return null;
}

function simUniqueness(o) {
  if (T.pfParaK(o) === 'late') return { ok: false, text: 'late 패러다임' };
  if (T.pfMatureDefensePrime(o)) return { ok: false, text: '성숙 방산 프라임' };
  if (T.pfGrowthCapacityBottleneck(o)) return { ok: false, text: 'commodity capacity/bottleneck' };
  if (T.pfOptionBottleneckExclude(o)) return { ok: false, text: '확정가 enrichment award(병목)' };
  const sm = T.secretMeta(o.id);
  if (T.pfGrowthDcNetLeap(o) && T.leapTrack(o) === 'net') {
    if (!(sm.claim === '확인' || sm.claim === '부분확인')) {
      return { ok: false, text: 'net leap·L1/DC 인프라(비밀 claim 없음)' };
    }
  }
  if (sm.claim === '확인' || sm.claim === '부분확인') return { ok: true, text: `secretMeta ${sm.claim}` };
  const hp = hpUniqueness(o.id);
  if (hp) return hp;
  if (T.leapGate(o)) return { ok: true, text: 'leapGate' };
  return { ok: false, text: '유일성 신호 없음' };
}

/** 상업 매출 필수 아님. 계약/award/PoR/양산·데모·정부 실증 모두 인정(상업 단계에서 유도된 proof 포함). */
function simProofGate(o) {
  const g = T.proofGateOf(o);
  if (!g || g.id === 'FAIL' || g.id === 'NONE') return { ok: false, text: g ? g.lab : '없음' };
  if (g.id !== 'PASS' && g.id !== 'WEAK') return { ok: false, text: g.lab };
  const cp = T.commercialProofOf(o);
  const tp = T.techProofOf(o);
  if (cp && cp.v != null && COMM_PROOF_STAGES.has(cp.stage)) {
    return {
      ok: true,
      text: `${g.id} · 상업 ${cp.stage}${cp.src ? '' : '(출처 미확인)'}`,
      detail: (cp.why || '').slice(0, 90),
    };
  }
  if (tp && tp.v != null) {
    const stage = tp.stage || 'tech';
    const tag = tp.derived ? `상업·${stage}(유도)` : stage;
    if (TECH_PROOF_STAGES.has(stage) || COMM_PROOF_STAGES.has(stage) || tp.derived) {
      return { ok: true, text: `${g.id} · ${tag}`, detail: (tp.why || '').slice(0, 90) };
    }
  }
  return { ok: false, text: `${g.id} but 증명 축 없음` };
}

function dilutionCell(o) {
  const fin = T.finAxis(o);
  const pr = T.proofScore(o);
  const fv = (pr && pr.axes && pr.axes.fin && pr.axes.fin.v) ?? (fin && fin.v);
  const why = (fin && fin.why) || (pr && pr.axes && pr.axes.fin && pr.axes.fin.why) || '미확인';
  const kinds = (fin && fin.riskKinds) || [];
  const atm = kinds.includes('ATM') || /ATM|424B5|warrant|워런트/i.test(why);
  const moderate = fv != null && fv >= 2 && !kinds.includes('going_concern') && !kinds.includes('ATM');
  const atmLab = atm ? 'ATM/조달 감시' : 'ATM 없음·완만';
  return {
    finV: fv,
    why,
    moderate,
    atm,
    text: fv != null ? `fin=${fv} · ${atmLab}` : `미확인 · ${atmLab}`,
    detail: why.slice(0, 120),
  };
}

function runwayYears(r) {
  if (!r || r.fcfPositive) return null;
  const burn = r.annualBurn;
  if (!(burn > 0)) return r.years != null ? r.years : null;
  const liq = r.liquidity != null ? r.liquidity : (r.cash || 0) + (r.sti || 0) + (r.lti || 0);
  if (liq > 0) return liq / burn;
  return r.years != null ? r.years : null;
}

function runwayCell(id) {
  const r = RUNWAY[id];
  if (!r) return { ok: false, years: null, text: '미확인 (SEC snapshot 없음)' };
  if (r.fcfPositive) {
    return {
      ok: true,
      years: null,
      text: `${r.label || 'OCF≥0'} · end ${r.end || '—'} (${r.kind || 'FACT'})`,
      src: r.src,
    };
  }
  const years = runwayYears(r);
  if (years != null) {
    return {
      ok: years >= 2,
      years,
      text: `~${years.toFixed(1)}y · (cash+STI)/burn (${r.kind || 'FACT'}) end ${r.end || '—'}`,
      src: r.src,
    };
  }
  return { ok: false, years: null, text: r.label || r.why || '미확인', src: r.src };
}

function catalystCell(id, o) {
  let c = CATALYST[id];
  if (!c) {
    const gi = T.govInfo(o);
    if (gi && /202[6-8]-/.test(String(gi.txt || ''))) {
      const m = String(gi.txt).match(/(202[6-8]-\d{2}(-\d{2})?)/);
      if (m) {
        c = {
          date: m[1].length === 7 ? `${m[1]}-28` : m[1],
          event: gi.stageTxt || gi.txt.slice(0, 80),
          kind: 'INFERENCE',
          src: gi.src,
        };
      }
    }
  }
  if (!c || !c.date) return { ok: false, text: '미확인', date: null };
  const d = new Date(`${c.date}T12:00:00Z`);
  const ok = d.getTime() <= AS_OF.getTime() + CATALYST_HORIZON_MS;
  return {
    ok,
    date: c.date,
    text: `${c.date} · ${c.event} (${c.kind || 'FACT'})`,
    src: c.src,
  };
}

function baseEligible(o) {
  if (!o || o.isHub || !T.isUsMarketCo(o) || !T.pfListedBookCo(o)) return false;
  if (T.oppOf(o)) return false;
  const sm = T.secretMeta(o.id);
  if (sm.kind === 'critique' || sm.claim === '불리') return false;
  const e = T.evInfo(o);
  const f = T.finalScore(o);
  if (!e || !f) return false;
  const sc = Math.round(f.v);
  if (sc < 30 || e.conf < 1) return false;
  return true;
}

function simRunwayOk(id) {
  const r = RUNWAY[id];
  if (!r) return false;
  if (r.fcfPositive) return true;
  const y = runwayYears(r);
  return y != null && y >= 2;
}

function proposedAdmit(o) {
  if (!baseEligible(o)) return { ok: false, why: 'base' };
  const u = simUniqueness(o);
  if (!u.ok) return { ok: false, why: u.text };
  const rw = runwayCell(o.id);
  const dil = dilutionCell(o);
  if (!simRunwayOk(o.id)) {
    if (rw.years != null && rw.years < 2) return { ok: false, why: 'runway<2y' };
    return { ok: false, why: 'runway 미확인' };
  }
  if (!dil.moderate) return { ok: false, why: '희석 과대/미확인' };
  const cat = catalystCell(o.id, o);
  if (!cat.ok) return { ok: false, why: '촉매 없음/18mo 밖' };
  const pg = simProofGate(o);
  if (!pg.ok) return { ok: false, why: pg.text };
  return { ok: true, why: 'pass' };
}

function rowFor(o) {
  const f = T.finalScore(o);
  const g = T.proofGateOf(o);
  return {
    id: o.id,
    name: nm(o),
    sc: f ? Math.round(f.v) : null,
    u: simUniqueness(o),
    rw: runwayCell(o.id),
    dil: dilutionCell(o),
    cat: catalystCell(o.id, o),
    proof: simProofGate(o),
    live: T.pfOptionAdmit(o),
    intent: T.pfBookIntentOf(o) === 'wait',
  };
}

/** 옵션 묶음(wait) 후보만 — 성장(more)/코어(top)는 enter·leave에서 제외 */
function isOptionTrack(o) {
  return T.pfBookIntentOf(o) === 'wait';
}

const pool = T.CO.filter(baseEligible);
const currentAll = pool.filter(o => T.pfOptionAdmit(o)).map(o => o.id);
const current = pool.filter(o => T.pfOptionAdmit(o) && isOptionTrack(o)).map(o => o.id);
const currentGrowthAdmit = pool.filter(o => T.pfOptionAdmit(o) && !isOptionTrack(o)).map(o => o.id);
const proposedRows = pool
  .map(o => ({ o, admit: proposedAdmit(o), row: rowFor(o) }))
  .filter(x => x.admit.ok);
proposedRows.sort(
  (a, b) =>
    T.pfOptionPickScore({ o: b.o, sc: T.finalScore(b.o).v }) -
      T.pfOptionPickScore({ o: a.o, sc: T.finalScore(a.o).sc }) ||
    T.finalScore(b.o).v - T.finalScore(a.o).v ||
    T.byName(a.o, b.o),
);
const proposedAll = proposedRows.map(x => x.o.id);
const proposed = proposedRows.filter(x => isOptionTrack(x.o)).map(x => x.o.id);
const proposedTop2 = proposed.slice(0, 2);

const enter = proposed.filter(id => !current.includes(id));
const leave = current.filter(id => !proposed.includes(id));

const eng = T.buildPortfolioEngine();
const livePicks = (eng.pools.wait || []).map(x => x.o.id);

function fmtCells(r) {
  const yrs =
    r.rw.years != null ? `${r.rw.years}y` : r.rw.ok && r.rw.years == null ? 'OCF+' : '—';
  return {
    u: r.u.ok ? r.u.text : `✗ ${r.u.text}`,
    bt: `${yrs} · ${r.dil.text}${r.dil.detail ? ` (${r.dil.detail.slice(0, 60)}…)` : ''}`,
    cat: r.cat.ok ? `${r.cat.date || '—'} · ${r.cat.text.split(' · ').slice(1).join(' · ') || r.cat.text}` : `✗ ${r.cat.text}`,
    pr: r.proof.ok ? r.proof.text : `✗ ${r.proof.text}`,
  };
}

function detailBlock(ids, title) {
  const out = [`### ${title}`, ''];
  for (const id of ids) {
    const o = T.CO.find(c => c.id === id);
    if (!o) continue;
    const r = rowFor(o);
    const c = fmtCells(r);
    out.push(`**${r.name}** (\`${id}\`)`);
    out.push(`- **유일성:** ${c.u}`);
    out.push(`- **버틸힘:** ${c.bt}`);
    out.push(`- **촉매:** ${c.cat}`);
    out.push(`- **증명:** ${c.pr}`);
    out.push('');
  }
  return out;
}

const watchIds = new Set([
  'ionq', 'vrt', 'voyager', 'xe', 'tem', 'leu', 'rgti', 'qbts', 'oklo', 'ondas', 'apld', 'nebius', 'archer', 'joby', 'rklb', 'rcat',
  ...current,
  ...proposedTop2,
  ...enter,
  ...leave,
]);

const lines = [];
lines.push(`# Option gate simulation (${SIM_AS_OF})`);
lines.push('');
lines.push('라이브 `pfOptionAdmit`: proofGate PASS + fin≥3 + pfOptionCharacter + bottleneck exclude.');
lines.push('제안(시뮬 only): 유일성 + runway≥~2y 또는 OCF+ + 희석 moderate(fin≥2) + 18mo 촉매 + proof WEAK/PASS + (데모·정부실증 **또는** 계약/award/PoR·상업증명 — 매출 필수 아님).');
lines.push('');
lines.push('## Current options — wait track only (`pfBookIntentOf===wait` + live admit)');
lines.push(current.map(id => `- ${nm(T.CO.find(c => c.id === id))} (\`${id}\`)`).join('\n') || '- (none)');
if (currentGrowthAdmit.length) {
  lines.push('');
  lines.push('## Live admit but growth/core (옵션 enter·leave 제외)');
  lines.push(
    currentGrowthAdmit.map(id => `- ${nm(T.CO.find(c => c.id === id))} (\`${id}\`, book=${T.pfBookOf(T.CO.find(c => c.id === id))})`).join('\n'),
  );
}
lines.push('');
lines.push(`## Live portfolio picks (wait×2): ${livePicks.join(', ') || '—'}`);
lines.push('');
lines.push('## Proposed options — wait track (ranked, all gates)');
lines.push(
  proposedRows
    .filter(x => isOptionTrack(x.o))
    .map((x, i) => `${i + 1}. **${nm(x.o)}** (\`${x.o.id}\`) sc=${Math.round(T.finalScore(x.o).v)}`)
    .join('\n') || '- (none)',
);
lines.push('');
lines.push(`## Target ~2 (no force-fill): ${proposedTop2.map(id => nm(T.CO.find(c => c.id === id))).join(', ') || '—'}`);
lines.push('');
lines.push('## Enter / Leave (옵션 묶음만)');
lines.push('| | Names |');
lines.push('|---|-------|');
lines.push(`| **Enter** | ${enter.map(id => nm(T.CO.find(c => c.id === id))).join(', ') || '—'} |`);
lines.push(`| **Leave** | ${leave.map(id => nm(T.CO.find(c => c.id === id))).join(', ') || '—'} |`);
lines.push('');
if (enter.length) lines.push(...detailBlock(enter, 'Enter — 4 cells'));
if (leave.length) lines.push(...detailBlock(leave, 'Leave — 4 cells'));
lines.push('## Detail (watch list + movers)');
lines.push('| Name | 유일성 | 버틸힘 (runway · dilution) | 촉매 | 증명 | Live | Prop |');
lines.push('|------|--------|---------------------------|------|------|------|------|');
for (const id of [...watchIds].sort()) {
  const o = T.CO.find(c => c.id === id);
  if (!o || !baseEligible(o)) {
    if (['rgti', 'qbts', 'oklo'].includes(id)) {
      lines.push(`| ${id} | — | — | — | — | — | **데이터 없음** |`);
    }
    continue;
  }
  const r = rowFor(o);
  const c = fmtCells(r);
  const prop = proposedAdmit(o).ok ? 'PASS' : 'fail';
  const track = isOptionTrack(o) ? 'wait' : T.pfBookIntentOf(o) || '—';
  lines.push(`| ${r.name} (${track}) | ${c.u} | ${c.bt} | ${c.cat} | ${c.pr} | ${r.live ? 'Y' : 'n'} | ${prop} |`);
}

const outText = lines.join('\n');
if (wantMd) {
  process.stdout.write(outText);
} else {
  console.log(outText);
  console.log('\n--- JSON ---');
  console.log(
    JSON.stringify(
      {
        current,
        currentAll,
        currentGrowthAdmit,
        proposed,
        proposedAll,
        proposedTop2,
        enter,
        leave,
        livePicks,
        as_of: SIM_AS_OF,
      },
      null,
      2,
    ),
  );
}
