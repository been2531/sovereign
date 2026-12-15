#!/usr/bin/env node
/**
 * research-repository 인덱스 재생성 + 가벼운 스키마 검사.
 * 사용: node scripts/research_repo_index.js
 * 종료코드: 검사 실패 시 1.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const RR = path.join(ROOT, 'research-repository');
const SLOTS = new Set(['mono', 'sos', 'para', 'net', 'gov', 'fin', 'lead', 'secret', 'other']);
const STATUSES = new Set(['확인', '부분확인', '미확인']);
const SOURCE_CLASSES = new Set(['sec', 'gov', 'ir', 'press', 'news', 'wiki', 'other']);

function readJson(p) { return JSON.parse(fs.readFileSync(p, 'utf8')); }
function writeJson(p, o) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, JSON.stringify(o, null, 2) + '\n');
}

function loadSchemaKeys(name) {
  const sch = readJson(path.join(RR, 'schema', name));
  return {
    required: sch.required || [],
    props: Object.keys(sch.properties || {}),
  };
}

function validateEvent(ev, file, line, errors) {
  const loc = `${file}:${line}`;
  for (const k of ['id', 'company_id', 'date', 'slot', 'claim', 'status', 'source_class', 'url', 'as_of_ok']) {
    if (!(k in ev)) errors.push(`${loc}: missing ${k}`);
  }
  if (ev.date && !/^\d{4}-\d{2}-\d{2}$/.test(ev.date)) errors.push(`${loc}: bad date ${ev.date}`);
  if (ev.slot && !SLOTS.has(ev.slot)) errors.push(`${loc}: bad slot ${ev.slot}`);
  if (ev.status && !STATUSES.has(ev.status)) errors.push(`${loc}: bad status ${ev.status}`);
  if (ev.source_class && !SOURCE_CLASSES.has(ev.source_class)) errors.push(`${loc}: bad source_class ${ev.source_class}`);
  if (typeof ev.as_of_ok !== 'boolean') errors.push(`${loc}: as_of_ok must be bool`);
  if (ev.url != null && ev.url !== '' && !/^https?:\/\//i.test(ev.url)) {
    errors.push(`${loc}: url must be http(s) or empty`);
  }
  if (ev.claim != null && String(ev.claim).length > 280) errors.push(`${loc}: claim too long`);
}

function main() {
  const errors = [];
  const companyDirs = fs.readdirSync(path.join(RR, 'companies'), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  const byDate = {};
  const bySlot = {};
  const companies = [];
  let eventCount = 0;
  const seenIds = new Set();

  for (const id of companyDirs) {
    const dir = path.join(RR, 'companies', id);
    const metaPath = path.join(dir, 'meta.json');
    const tlPath = path.join(dir, 'timeline.jsonl');
    if (!fs.existsSync(metaPath)) { errors.push(`${id}: missing meta.json`); continue; }
    if (!fs.existsSync(tlPath)) { errors.push(`${id}: missing timeline.jsonl`); continue; }
    const meta = readJson(metaPath);
    if (meta.id !== id) errors.push(`${id}: meta.id mismatch (${meta.id})`);
    if (!meta.name || !('ticker' in meta)) errors.push(`${id}: meta needs name+ticker`);

    const lines = fs.readFileSync(tlPath, 'utf8').split(/\n/).filter((l) => l.trim());
    const events = [];
    let prevDate = '';
    lines.forEach((line, i) => {
      let ev;
      try { ev = JSON.parse(line); }
      catch (e) { errors.push(`${id}/timeline.jsonl:${i + 1}: JSON parse`); return; }
      validateEvent(ev, `${id}/timeline.jsonl`, i + 1, errors);
      if (ev.company_id && ev.company_id !== id) {
        errors.push(`${id}/timeline.jsonl:${i + 1}: company_id ${ev.company_id} != folder`);
      }
      if (ev.id) {
        if (seenIds.has(ev.id)) errors.push(`duplicate event id ${ev.id}`);
        seenIds.add(ev.id);
      }
      if (prevDate && ev.date && ev.date < prevDate) {
        errors.push(`${id}/timeline.jsonl:${i + 1}: not sorted by date (${ev.date} < ${prevDate})`);
      }
      if (ev.date) prevDate = ev.date;
      events.push(ev);
      eventCount++;
      if (ev.date) {
        if (!byDate[ev.date]) byDate[ev.date] = [];
        byDate[ev.date].push({ id: ev.id, company_id: id, slot: ev.slot });
      }
      if (ev.slot) {
        if (!bySlot[ev.slot]) bySlot[ev.slot] = [];
        bySlot[ev.slot].push({ id: ev.id, company_id: id, date: ev.date });
      }
    });
    companies.push({ id, name: meta.name, ticker: meta.ticker, events: events.length });
  }

  // network light check
  let peopleCount = 0, edgeCount = 0;
  const peoplePath = path.join(RR, 'network/people.json');
  const edgesPath = path.join(RR, 'network/edges.json');
  if (fs.existsSync(peoplePath)) {
    const p = readJson(peoplePath);
    peopleCount = (p.people || []).length;
  } else errors.push('missing network/people.json');
  if (fs.existsSync(edgesPath)) {
    const e = readJson(edgesPath);
    edgeCount = (e.edges || []).length;
    for (const edge of e.edges || []) {
      if (!edge.id || !edge.source || !edge.target || !edge.type || !edge.confidence) {
        errors.push(`edge missing fields: ${JSON.stringify(edge).slice(0, 120)}`);
      }
    }
  } else errors.push('missing network/edges.json');

  // schema files present
  for (const sch of ['company-meta.schema.json', 'evidence-event.schema.json', 'edge.schema.json', 'manifest.schema.json']) {
    if (!fs.existsSync(path.join(RR, 'schema', sch))) errors.push(`missing schema/${sch}`);
    else loadSchemaKeys(sch);
  }

  const datesSorted = Object.keys(byDate).sort();
  writeJson(path.join(RR, 'indexes/by-date.json'), {
    version: 1,
    generated: new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Seoul'}),
    date_count: datesSorted.length,
    dates: Object.fromEntries(datesSorted.map((d) => [d, byDate[d]])),
  });
  const slotsSorted = [...SLOTS].filter((s) => bySlot[s]);
  writeJson(path.join(RR, 'indexes/by-slot.json'), {
    version: 1,
    generated: new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Seoul'}),
    slots: Object.fromEntries(slotsSorted.map((s) => [s, bySlot[s]])),
  });

  let prev = {};
  try { prev = readJson(path.join(RR, 'manifest.json')); } catch (e) {}
  const manifest = {
    version: 1,
    generated: new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Seoul'}),
    as_of: prev.as_of || new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Seoul'}),
    description: 'Dated per-company evidence repository. Indexes rebuilt by scripts/research_repo_index.js.',
    companies: companyDirs,
    event_count: eventCount,
    people_count: peopleCount,
    edge_count: edgeCount,
    priority_seeded: prev.priority_seeded,
    priority_missing_dated_url: prev.priority_missing_dated_url,
    paths: {
      companies: 'companies/{id}/',
      evidence: 'evidence/{id}/',
      network: 'network/',
      indexes: 'indexes/',
      schema: 'schema/',
    },
    seed_policy: prev.seed_policy || 'Only events with real dates+URLs already present in dashboard data. Do not invent facts.',
  };
  writeJson(path.join(RR, 'manifest.json'), manifest);

  console.log(`companies=${companyDirs.length} events=${eventCount} people=${peopleCount} edges=${edgeCount}`);
  console.log(`indexes: dates=${datesSorted.length} slots=${slotsSorted.join(',')}`);
  if (errors.length) {
    console.error(`\n${errors.length} validation issue(s):`);
    errors.slice(0, 40).forEach((e) => console.error(' -', e));
    if (errors.length > 40) console.error(` ... +${errors.length - 40} more`);
    process.exit(1);
  }
  console.log('validation: ok');
}

main();
