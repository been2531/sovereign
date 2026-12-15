#!/usr/bin/env node
/**
 * research-repository 시드.
 * 대시보드에 이미 있는 날짜+URL만 옮긴다. 새 사실을 만들지 않음.
 * 출처: src/report_rows.json, src/leap_events.json, src/milestones.json,
 *       src/lens_data.js (LEAP_THEN·NET_OPEN), src/data.js, src/app.js (SLOT_PRIMARY),
 *       src/proof_manual.js (날짜가 URL에 있을 때만), research/network_model_v2.json
 *
 * 사용: node scripts/research_repo_seed.js
 * 이후: node scripts/research_repo_index.js
 *
 * 정책: 이벤트가 ≥1건인 회사만 companies/에 쓴다. PRIORITY는 빠짐없이 시도.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const RR = path.join(ROOT, 'research-repository');

/** 우선 시드(코어·선점·포트·성장). 데이터에 날짜+URL이 있을 때만 실제 이벤트로 들어감. */
const PRIORITY = [
  // 코어 4
  'spacex', 'palantir', 'nvidia', 'anduril',
  // 1차 시드 + 근접
  'tesla', 'hii', 'micron', 'sndk', 'nebius', 'archer', 'naut',
  // SLOT_PRIMARY 나머지
  'leu', 'voyager', 'skh', 'asml', 'samsung',
  // LEAP_THEN / leap_events
  'apld', 'xe', 'vrt', 'lite', 'gev', 'amazon', 'intel', 'stx', 'wdc',
  // 성장·포트 우선
  'tem', 'nokia', 'varda', 'figure', 'oracle', 'coreweave', 'saronic',
  'hd', 'tsmc', 'cohr', 'joby', 'rklb', 'asts', 'foxconn', 'scale',
  'anthropic', 'crusoe', 'hadrian', 'nominal', 'method', 'armada',
  'generalmatter', 'erebor', 'paypal', 'neuralink', 'boring',
  'frog', 'camt', 'nvmi', 'pdfs', 'rmbs', 'form', 'lasertec', 'tokohka', 'sitm', 'tsem', 'lscc',
];

function todayKST() {
  return new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Seoul' });
}
function read(p) { return fs.readFileSync(p, 'utf8'); }
function write(p, s) {
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, s.endsWith('\n') ? s : s + '\n');
}
function jwrite(p, o) { write(p, JSON.stringify(o, null, 2)); }

function sourceClass(url) {
  const u = String(url || '').toLowerCase();
  if (!u) return 'other';
  if (u.includes('sec.gov') || u.includes('dart.fss.or.kr')) return 'sec';
  if (u.includes('usaspending.gov') || u.includes('army.mil') || u.includes('doe.gov')
      || u.includes('gao.gov') || u.includes('defense.gov') || u.includes('nasa.gov')
      || u.includes('whitehouse.gov') || u.includes('cpeisw.army.mil')) return 'gov';
  if (u.includes('investors.') || u.includes('/ir/') || u.includes('investor.')
      || u.includes('newsroom') || u.includes('nvidianews') || u.includes('anduril.com/news')
      || u.includes('nebius.com') || u.includes('ir.tesla') || u.includes('jobsohio.com')
      || u.includes('news.skhynix') || u.includes('skhynix.com') || u.includes('samsung.com')
      || u.includes('samsungsemiconductor') || u.includes('nokia.com/newsroom')
      || u.includes('figure.ai') || u.includes('aboutamazon.com')) return 'ir';
  if (u.includes('globenewswire') || u.includes('prnewswire') || u.includes('businesswire')
      || u.includes('stocktitan')) return 'press';
  if (u.includes('wikipedia.org')) return 'wiki';
  if (u.includes('techcrunch') || u.includes('cnbc.com') || u.includes('reuters')
      || u.includes('breakingdefense') || u.includes('fortune.com') || u.includes('spacenews')
      || u.includes('migflug') || u.includes('stockanalysis') || u.includes('navalnews')
      || u.includes('fool.com') || u.includes('satnews') || u.includes('koreajoongangdaily')) return 'news';
  return 'other';
}

function mapStatus(st) {
  const s = String(st || '');
  if (s === '확인' || s === '달성') return '확인';
  if (s === '부분확인' || s === '부분달성' || s === '진행중' || s === '지연' || s === '미달') return '부분확인';
  if (s === '미확인') return '미확인';
  return '미확인';
}

function slugify(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/gi, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'event';
}

function extractJsObject(src, name) {
  const re = new RegExp('const\\s+' + name + '\\s*=\\s*\\{');
  const m = src.match(re);
  if (!m) return null;
  let i = m.index + m[0].length - 1;
  let depth = 0, inStr = null, esc = false;
  for (; i < src.length; i++) {
    const c = src[i];
    if (inStr) {
      if (esc) { esc = false; continue; }
      if (c === '\\') { esc = true; continue; }
      if (c === inStr) inStr = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') { inStr = c; continue; }
    if (c === '{') depth++;
    else if (c === '}') {
      depth--;
      if (depth === 0) {
        const body = src.slice(m.index + m[0].length - 1, i + 1);
        try { return vm.runInNewContext('(' + body + ')', {}, { timeout: 3000 }); }
        catch (e) { return null; }
      }
    }
  }
  return null;
}

function parseCoBlocks(dataJs) {
  const out = {};
  const re = /\{id:'([^']+)',name:'((?:\\'|[^'])*)',tk:'([^']*)'/g;
  let m;
  while ((m = re.exec(dataJs))) {
    out[m[1]] = { id: m[1], name: m[2].replace(/\\'/g, "'"), ticker: m[3] || '' };
  }
  // also id without tk (some nodes)
  const re2 = /\{id:'([^']+)',name:'((?:\\'|[^'])*)'/g;
  while ((m = re2.exec(dataJs))) {
    if (!out[m[1]]) out[m[1]] = { id: m[1], name: m[2].replace(/\\'/g, "'"), ticker: '' };
  }
  return out;
}

function parseSlotPrimary(appJs) {
  const m = appJs.match(/SLOT_PRIMARY\s*=\s*new Set\(\[([^\]]+)\]\)/);
  if (!m) return [];
  return [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
}

function parsePeriod(period) {
  if (!period) return { start: null, end: null };
  const s = String(period);
  const range = s.match(/(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?\s*[–—-]\s*(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?/);
  if (range) {
    const start = range[1] + (range[2] ? '-' + range[2] + (range[3] ? '-' + range[3] : '') : '');
    const end = range[4] + (range[5] ? '-' + range[5] + (range[6] ? '-' + range[6] : '') : '');
    return { start, end };
  }
  const one = s.match(/(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?/);
  if (one) {
    const start = one[1] + (one[2] ? '-' + one[2] + (one[3] ? '-' + one[3] : '') : '');
    return { start, end: null };
  }
  return { start: null, end: null };
}

/** URL에서 YYYY-MM-DD만 추출. 연-월만 있으면 null (날짜 발명 금지). */
function dateFromUrl(url) {
  const u = String(url || '');
  // SEC-style .../pltr-20251231.htm
  let m = u.match(/[-_](20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])(?:[._/-]|\.htm|\.html|$)/i);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  // path /2020/12/08/ or /2026/09/19/
  m = u.match(/\/(20\d{2})\/(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])(?:\/|$)/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  // reuters/theblock trailing -2026-03-04/ or -2024-05-14-
  m = u.match(/-(20\d{2})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])(?:\/|$|-|\.html?)/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  // businesswire /home/YYYYMMDDdigits/
  m = u.match(/\/home\/(20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])\d{0,8}(?:\/|$)/);
  if (m) return `${m[1]}-${m[2]}-${m[3]}`;
  // investor news-details/2025/Slug/
  m = u.match(/\/news-details\/(20\d{2})\//);
  // year-only folders are not full dates — skip
  return null;
}

function pushEvent(map, ev) {
  if (!ev || !ev.company_id || !ev.date || !/^\d{4}-\d{2}-\d{2}$/.test(ev.date)) return;
  if (!ev.claim || !String(ev.claim).trim()) return;
  const url = ev.url == null ? '' : String(ev.url);
  if (url && !/^https?:\/\//i.test(url)) return;
  const id = ev.id || `${ev.company_id}-${ev.date}-${slugify(ev.claim)}`;
  const row = {
    id,
    company_id: ev.company_id,
    date: ev.date,
    slot: ev.slot || 'other',
    claim: String(ev.claim).replace(/\s+/g, ' ').trim().slice(0, 280),
    status: mapStatus(ev.status),
    source_class: ev.source_class || sourceClass(url),
    url,
    as_of_ok: ev.as_of_ok !== false,
  };
  if (ev.notes) row.notes = String(ev.notes).slice(0, 500);
  if (!map.has(ev.company_id)) map.set(ev.company_id, new Map());
  const byId = map.get(ev.company_id);
  if (byId.has(row.id)) return;
  const soft = `${row.date}|${row.url}`;
  for (const existing of byId.values()) {
    if (`${existing.date}|${existing.url}` === soft) {
      // same dated URL: keep richer claim / prefer lead|mono over other
      const rank = (s) => ({ lead: 3, mono: 3, sos: 2, para: 2, gov: 2, fin: 2, net: 2, secret: 1, other: 0 }[s] || 0);
      if (rank(row.slot) > rank(existing.slot) || row.claim.length > existing.claim.length + 20) {
        byId.delete(existing.id);
        byId.set(row.id, row);
      }
      return;
    }
  }
  byId.set(row.id, row);
}

function walkProofUrls(obj, out) {
  if (!obj || typeof obj !== 'object') return;
  if (Array.isArray(obj)) {
    for (const x of obj) walkProofUrls(x, out);
    return;
  }
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === 'string' && /^https?:\/\//i.test(v)) out.push({ url: v, key: k });
    else if (v && typeof v === 'object') walkProofUrls(v, out);
  }
}

function main() {
  const report = JSON.parse(read(path.join(ROOT, 'src/report_rows.json')));
  const leapPack = JSON.parse(read(path.join(ROOT, 'src/leap_events.json')));
  const milestones = JSON.parse(read(path.join(ROOT, 'src/milestones.json')));
  const network = JSON.parse(read(path.join(ROOT, 'research/network_model_v2.json')));
  const lens = read(path.join(ROOT, 'src/lens_data.js'));
  const dataJs = read(path.join(ROOT, 'src/data.js'));
  const appJs = read(path.join(ROOT, 'src/app.js'));
  const proofJs = read(path.join(ROOT, 'src/proof_manual.js'));
  const coMeta = parseCoBlocks(dataJs);
  const LEAP_THEN = extractJsObject(lens, 'LEAP_THEN') || {};
  const NET_OPEN = extractJsObject(lens, 'NET_OPEN') || {};
  const SLOT_PRIMARY = parseSlotPrimary(appJs);
  const PROOF_MANUAL = extractJsObject(proofJs, 'PROOF_MANUAL') || {};

  const eventsByCo = new Map();
  const msById = {};
  for (const c of milestones.companies || []) msById[c.id] = c;

  // 1) milestones (all companies with dated+url)
  for (const c of milestones.companies || []) {
    const id = c.id;
    for (const it of c.items || []) {
      const url = it.url || it.actual_url || '';
      if (!it.date || !url) continue;
      if (!/^https?:\/\//i.test(url)) continue;
      const claim = (it.actual && String(it.actual).trim())
        || (it.promise && String(it.promise).trim())
        || '';
      if (!claim) continue;
      const slot = /계약|육군|해군|DOE|정부|TITAN|USAspending|보조금/i.test(claim + (it.source_type || ''))
        ? 'gov'
        : (/매출|가이던스|실적|FCF|마진|ATM|희석|주식/i.test(claim) ? 'fin' : 'other');
      pushEvent(eventsByCo, {
        id: `${id}-ms-${it.id || slugify(it.date + '-' + claim)}`,
        company_id: id,
        date: it.date,
        slot,
        claim: claim.slice(0, 280),
        status: mapStatus(it.status),
        url,
        as_of_ok: true,
        notes: it.note ? String(it.note).slice(0, 500) : undefined,
      });
    }
  }

  // 2) LEAP_THEN → lead
  for (const [id, rows] of Object.entries(LEAP_THEN)) {
    for (const r of rows || []) {
      pushEvent(eventsByCo, {
        id: `${id}-leap-${r.when}-${r.k}`,
        company_id: id,
        date: r.when,
        slot: 'lead',
        claim: r.t,
        status: r.st,
        url: r.src || '',
        as_of_ok: true,
        notes: `LEAP_THEN k=${r.k}`,
      });
    }
  }

  // 3) leap_events.json
  for (const ev of leapPack.events || []) {
    pushEvent(eventsByCo, {
      id: `leapjson-${ev.id}`,
      company_id: ev.co,
      date: ev.when,
      slot: 'lead',
      claim: ev.expected || ev.outcome || ev.id,
      status: ev.st,
      url: ev.src || '',
      as_of_ok: ev.label !== 'control',
      notes: `leap_events label=${ev.label} sample=${ev.sample}`,
    });
  }

  // 4) NET_OPEN → net
  for (const [id, rows] of Object.entries(NET_OPEN)) {
    for (const r of rows || []) {
      pushEvent(eventsByCo, {
        id: `${id}-net-${r.when}-${r.hub}-${r.k}`,
        company_id: id,
        date: r.when,
        slot: 'net',
        claim: r.t,
        status: r.st,
        url: r.src || '',
        as_of_ok: true,
        notes: `NET_OPEN hub=${r.hub} k=${r.k}`,
      });
    }
  }

  // 5) report_rows slots + src (date in URL only; slot optional)
  for (const [id, R] of Object.entries(report)) {
    if (!R) continue;
    if (R.slot) {
      for (const key of ['mono', 'sos', 'para']) {
        const url = R.slot[key];
        if (!url || typeof url !== 'string') continue;
        const date = dateFromUrl(url);
        if (!date) continue;
        const whyBits = String(R.why || '').split(/\s+·\s+/).map((s) => s.trim()).filter(Boolean);
        const idx = key === 'mono' ? 0 : key === 'sos' ? Math.min(1, Math.max(whyBits.length - 1, 0)) : Math.min(2, Math.max(whyBits.length - 1, 0));
        let claim = whyBits[idx] || whyBits[0] || `${key} 1차 출처 (${R.layer || 'slot'})`;
        if (whyBits.length === 1) claim = `${whyBits[0]} (${key})`;
        else if (key === 'para' && whyBits.length < 3) claim = `${whyBits[whyBits.length - 1]} (${key})`;
        pushEvent(eventsByCo, {
          id: `${id}-slot-${key}-${date}`,
          company_id: id,
          date,
          slot: key,
          claim,
          status: SLOT_PRIMARY.includes(id) ? '확인' : '부분확인',
          url,
          as_of_ok: true,
          notes: 'report_rows.json slot.' + key,
        });
      }
    }
    // 5b) report_rows.src[] with date in URL (works without slot)
    const srcs = Array.isArray(R.src) ? R.src : [];
    srcs.forEach((url, i) => {
      if (typeof url !== 'string') return;
      const date = dateFromUrl(url);
      if (!date) return;
      const why = String(R.why || '').trim();
      pushEvent(eventsByCo, {
        id: `${id}-rrsrc-${date}-${i}`,
        company_id: id,
        date,
        slot: 'other',
        claim: why || `report_rows src[${i}]`,
        status: '부분확인',
        url,
        as_of_ok: true,
        notes: 'report_rows.json src',
      });
    });
  }

  // 6) proof_manual.js — only URLs that embed a calendar date
  for (const [id, block] of Object.entries(PROOF_MANUAL)) {
    const found = [];
    walkProofUrls(block, found);
    found.forEach((f, i) => {
      const date = dateFromUrl(f.url);
      if (!date) return;
      pushEvent(eventsByCo, {
        id: `${id}-proof-${date}-${i}`,
        company_id: id,
        date,
        slot: 'other',
        claim: `proof_manual ${f.key}`,
        status: '부분확인',
        url: f.url,
        as_of_ok: true,
        notes: 'src/proof_manual.js',
      });
    });
  }

  // 7) data.js company src[] with date in URL (covers private cos like varda/saronic)
  const dataSrcRe = /\{id:'([^']+)'[\s\S]*?\bsrc:\[([\s\S]*?)\]/g;
  let dm;
  while ((dm = dataSrcRe.exec(dataJs))) {
    const id = dm[1];
    const urls = [...dm[2].matchAll(/'(https?:\/\/[^']+)'/g)].map((x) => x[1]);
    urls.forEach((url, i) => {
      const date = dateFromUrl(url);
      if (!date) return;
      const name = (coMeta[id] && coMeta[id].name) || id;
      pushEvent(eventsByCo, {
        id: `${id}-datasrc-${date}-${i}`,
        company_id: id,
        date,
        slot: 'other',
        claim: `${name} 출처 (data.js)`,
        status: '부분확인',
        url,
        as_of_ok: true,
        notes: 'src/data.js src',
      });
    });
  }

  // companies to write: those with ≥1 event (priority first in listing)
  const withEvents = [...eventsByCo.keys()].filter((id) => (eventsByCo.get(id) || new Map()).size > 0);
  const priorityHit = PRIORITY.filter((id) => withEvents.includes(id));
  const rest = withEvents.filter((id) => !PRIORITY.includes(id)).sort();
  const companyIds = [...priorityHit, ...rest];

  // remove stale company dirs not in new set
  const companiesRoot = path.join(RR, 'companies');
  if (fs.existsSync(companiesRoot)) {
    for (const d of fs.readdirSync(companiesRoot)) {
      if (!companyIds.includes(d)) {
        fs.rmSync(path.join(companiesRoot, d), { recursive: true, force: true });
        fs.rmSync(path.join(RR, 'evidence', d), { recursive: true, force: true });
      }
    }
  }

  let eventCount = 0;
  for (const id of companyIds) {
    const metaBase = coMeta[id] || { id, name: id, ticker: '' };
    const ms = msById[id];
    const R = report[id] || {};
    const ticker = (ms && ms.ticker) || metaBase.ticker || '';
    const name = (ms && ms.name) || metaBase.name || id;
    const listed = !!(ticker && ticker !== '비상장' && ticker !== '—');
    const events = [...(eventsByCo.get(id) || new Map()).values()]
      .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id.localeCompare(b.id)));
    eventCount += events.length;
    const dir = path.join(RR, 'companies', id);
    jwrite(path.join(dir, 'meta.json'), {
      id,
      name,
      ticker: ticker || (listed ? '' : '비상장'),
      layer: R.layer || undefined,
      cat: (ms && ms.cat) || undefined,
      listed,
      seeded_from: [
        'src/report_rows.json',
        'src/leap_events.json',
        'src/milestones.json',
        'src/lens_data.js',
        'src/data.js',
        'src/app.js',
        'src/proof_manual.js',
      ],
    });
    write(path.join(dir, 'timeline.jsonl'), events.map((e) => JSON.stringify(e)).join('\n') + (events.length ? '\n' : ''));
    write(path.join(RR, 'evidence', id, '.gitkeep'), '');
  }

  const people = (network.nodes || []).map((n) => ({
    id: n.id,
    label: n.label,
    kind: n.kind,
    core: !!n.core,
    grade: n.grade || null,
    role: n.role || null,
    in_dashboard: !!n.in_dashboard,
  }));
  const edges = (network.edges || []).map((e, i) => {
    const { start, end } = parsePeriod(e.period);
    return {
      id: `e-${e.source}-${e.target}-${e.type}-${i}`,
      source: e.source,
      target: e.target,
      type: e.type,
      confidence: mapStatus(e.confidence),
      start,
      end,
      period_raw: e.period || null,
      evidence: e.evidence || [],
      strength: e.strength || null,
      note: e.note || null,
    };
  });
  const gen = todayKST();
  jwrite(path.join(RR, 'network/people.json'), {
    version: 1,
    source: 'research/network_model_v2.json',
    generated: gen,
    people,
  });
  jwrite(path.join(RR, 'network/edges.json'), {
    version: 1,
    source: 'research/network_model_v2.json',
    generated: gen,
    edges,
  });

  jwrite(path.join(RR, 'indexes/by-date.json'), { version: 1, dates: {} });
  jwrite(path.join(RR, 'indexes/by-slot.json'), { version: 1, slots: {} });
  jwrite(path.join(RR, 'manifest.json'), {
    version: 1,
    generated: gen,
    as_of: leapPack.as_of || gen,
    description: 'Dated per-company evidence repository. Auto-seed from dashboard dated URLs.',
    companies: companyIds,
    event_count: eventCount,
    people_count: people.length,
    edge_count: edges.length,
    priority_seeded: priorityHit,
    priority_missing_dated_url: PRIORITY.filter((id) => !withEvents.includes(id)),
    paths: {
      companies: 'companies/{id}/',
      evidence: 'evidence/{id}/',
      network: 'network/',
      indexes: 'indexes/',
      schema: 'schema/',
    },
    seed_policy: 'Only events with real dates+URLs already present in dashboard data. Do not invent facts.',
  });

  console.log(`seeded companies=${companyIds.length} events=${eventCount} people=${people.length} edges=${edges.length}`);
  console.log('priority hit:', priorityHit.join(', '));
  console.log('priority missing (no dated URL in sources):', PRIORITY.filter((id) => !withEvents.includes(id)).join(', ') || '(none)');
  console.log('all companies:', companyIds.join(', '));
}

main();
