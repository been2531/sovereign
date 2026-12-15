#!/usr/bin/env node
/**
 * 선점(leap) 검증 스크립트.
 * - src/leap_events.json 로드
 * - 오늘 규칙(leapLeadOk / leapLayerGate / leapThen / leapGate)으로 재채점
 * - in-sample vs out-of-sample, hit/miss/control 집계
 * - 수익률은 계산하지 않음(미증명). 가격을 leapScore에 넣지 않음.
 *
 * 사용: node scripts/leap_validate.js
 * 종료코드: 기대와 게이트 불일치가 있으면 1, 아니면 0.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { loadApp } = require('./lib/app_vm');

const root = path.join(__dirname, '..');
const eventsPath = path.join(root, 'src', 'leap_events.json');
const EXPORTS = 'CO,nid,leapGate,leapScore,leapPool,leapTrack,leapLayerGate,leapThen,leapLeadOk,leapGrowthOk,leapMarketOk,investWatch';

function main() {
  const pack = JSON.parse(fs.readFileSync(eventsPath, 'utf8'));
  const events = pack.events || [];
  const { T } = loadApp(EXPORTS);
  const byId = (id) => (T.nid && T.nid[id]) || (T.CO || []).find((o) => o.id === id);

  const rows = [];
  let mismatch = 0;
  for (const ev of events) {
    const o = byId(ev.co);
    const lead = o && T.leapLeadOk ? T.leapLeadOk(o, ev.when) : null;
    const leadNow = o && T.leapLeadOk ? T.leapLeadOk(o) : null;
    const layerAsOf = o && T.leapLayerGate ? !!T.leapLayerGate(o, ev.when) : false;
    const layerNow = o && T.leapLayerGate ? !!T.leapLayerGate(o) : false;
    const then = o && T.leapThen ? !!T.leapThen(o, ev.when) : false;
    const gate = o && T.leapGate ? !!T.leapGate(o) : false;
    const sc = o && T.leapScore ? T.leapScore(o) : null;
    const expect = !!ev.expect_layer_gate;
    let pass;
    if (!o) {
      pass = false;
    } else if (ev.role === 'outcome') {
      pass = expect === false;
    } else if (ev.label === 'control') {
      pass = expect === false && layerNow === false;
    } else if (ev.in_leap_then) {
      pass = !!lead && (expect ? (layerAsOf || then || layerNow) : true);
    } else {
      pass = expect === false && !leadNow;
    }
    if (!pass) mismatch++;
    rows.push({
      id: ev.id,
      co: ev.co,
      when: ev.when,
      label: ev.label,
      sample: ev.sample,
      expect_layer_gate: expect,
      found_co: !!o,
      lead_asof: lead ? `${lead.k}@${lead.when}:${lead.st}` : null,
      layer_asof: layerAsOf,
      layer_now: layerNow,
      leap_then: then,
      leap_gate_now: gate,
      leap_score_now: sc == null ? null : Math.round(sc),
      pass,
      src: ev.src,
    });
  }

  const summary = {
    as_of_pack: pack.as_of,
    n_events: events.length,
    n_primary_urls: events.filter((e) => String(e.src || '').startsWith('http')).length,
    in_sample: events.filter((e) => e.sample === 'in').length,
    out_of_sample: events.filter((e) => e.sample === 'out').length,
    by_label: {
      hit: events.filter((e) => e.label === 'hit').length,
      miss: events.filter((e) => e.label === 'miss').length,
      control: events.filter((e) => e.label === 'control').length,
    },
    in_leap_then: events.filter((e) => e.in_leap_then).length,
    rule_pass: rows.filter((r) => r.pass).length,
    rule_fail: rows.filter((r) => !r.pass).length,
    limitations: pack.limitations || [],
    returns_proven: false,
  };

  const out = { summary, rows };
  const outPath = path.join(root, 'research', 'leap_validation_report.json');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n');

  console.log('선점 검증 요약');
  console.log(JSON.stringify(summary, null, 2));
  console.log('실패 행:', rows.filter((r) => !r.pass).map((r) => r.id).join(', ') || '(없음)');
  console.log('보고서:', outPath);
  console.log('주의: 수익률은 증명하지 않음. leapScore에 가격 급등 없음.');
  process.exit(mismatch ? 1 : 0);
}

main();
