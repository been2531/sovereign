#!/usr/bin/env node
/**
 * 네트워크 접근권 N8 스냅샷 생성기 (감사 후속 4번).
 *
 * 대시보드(src/app.js)의 netAccessAll이 계산한 N8(핵심 8노드 근접도 백분위)을
 * 티커 키로 뽑아 automation/sovereign/data/network_n8.json 으로 쓴다.
 * 파이프라인(automation/sovereign/network_n8.py)이 이 파일을 읽어
 * philosophy network 축에 연결한다. 그래프(src/data.js·hub_links.json)가
 * 바뀌면 이 스크립트를 다시 돌린다.
 *
 *   node scripts/dump_network_n8.js
 *
 * 값은 대시보드 자신의 계산을 그대로 쓴다(지어서 넣지 않는다).
 * 그래프 밖(outside)·백분위 분모 제외 종목도 그대로 둔다.
 * 검증: src/scores_snapshot.json 의 n8과 대조한다(스냅샷은 같은 계산의
 * 산출물이다. 2026-12-10 기준 129/132종이 반올림 후 일치, 3종은 0.5pt 차이).
 */
const fs = require('fs');
const path = require('path');
const { loadApp, root } = require('./lib/app_vm');

const OUT = path.join(root, 'automation', 'sovereign', 'data', 'network_n8.json');

function main() {
  const { T } = loadApp('CO,netAccessAll');
  const all = T.netAccessAll(true);
  const byTicker = {};
  const skipped = [];
  for (const o of T.CO) {
    if (!o.tk) continue;
    const access = all[o.id];
    if (!access) continue;
    for (const raw of String(o.tk).split('·')) {
      const tk = raw.trim().toUpperCase();
      if (!tk || tk === '비상장' || tk === 'SPCX') {
        if (tk) skipped.push(`${o.id}:${tk}`);
        continue;
      }
      if (byTicker[tk] && byTicker[tk].graph_id !== o.id) {
        throw new Error(`ticker collision: ${tk} -> ${byTicker[tk].graph_id} and ${o.id}`);
      }
      byTicker[tk] = {
        graph_id: o.id,
        n8: Math.round(access.n8 * 10) / 10,
        lineage: Math.round(access.lineage * 10) / 10,
        coalition: Math.round(access.coalition * 10) / 10,
        outside: !!access.outside,
        raw: Math.round(access.raw * 10000) / 10000,
      };
    }
  }
  const payload = {
    as_of: new Date().toISOString().slice(0, 10),
    generated_by: 'scripts/dump_network_n8.js (src/app.js netAccessAll, alias on)',
    source: '대시보드 네트워크 그래프(src/data.js CO/HUBS/EDGES + src/hub_links.json). N8>=75 확인, 그 미만 부분확인, outside면 not_computed(docs/philosophy.md §2).',
    note: 'SPCX는 SpaceX placeholder 티커라 제외(비상장). HD현대중공업/ HD현대(329180·267250)는 대시보드 노드 hd 하나로 묶여 같은 N8을 공유한다.',
    skipped,
    tickers: byTicker,
  };
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(payload, null, 1) + '\n', 'utf8');

  // 검증: 스냅샷 n8과 대조 (반올림 후 일치율 보고만 하고 실패로 끝내지 않는다.
  // 스냅샷 생성 이후 그래프가 바뀌면 차이가 날 수 있다.)
  const snapPath = path.join(root, 'src', 'scores_snapshot.json');
  if (fs.existsSync(snapPath)) {
    const snap = JSON.parse(fs.readFileSync(snapPath, 'utf8')).companies || {};
    let ok = 0, diff = 0, missing = 0;
    for (const [id, v] of Object.entries(snap)) {
      if (v.n8 == null) continue;
      const co = T.CO.find((o) => o.id === id);
      const tk = co && co.tk ? String(co.tk).split('·')[0].trim().toUpperCase() : null;
      const mine = tk && byTicker[tk];
      if (!mine) { missing++; continue; }
      if (Math.round(mine.n8) === v.n8) ok++;
      else { diff++; console.error(`n8 differs: ${id} snapshot=${v.n8} dump=${mine.n8}`); }
    }
    console.log(`tickers=${Object.keys(byTicker).length} snapshot_match=${ok} diff=${diff} missing=${missing}`);
  } else {
    console.log(`tickers=${Object.keys(byTicker).length} (no scores_snapshot.json to check)`);
  }
  console.log(`wrote ${OUT}`);
}

main();
