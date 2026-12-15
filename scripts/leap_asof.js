#!/usr/bin/env node
/**
 * 선점 as-of 되감기 검증.
 * - src/leap_events.json 각 사건 날짜로 leapLeadOk / leapLayerGate / leapThen 재평가
 * - LEAP_THEN when ≤ 사건일만 선행으로 인정(진짜 as-of)
 * - ECO_TAG·investWatch·PARA·SECRET·철학 축·leapScore 가산은 오늘 스냅샷(누수) → as-of 합격에서 제외·표시만
 * - 수익률은 prices.js 스냅샷만 있어 계산 불가(보고서에만 한계). leapScore에 가격 넣지 않음.
 *
 * 사용: node scripts/leap_asof.js
 * 종료코드: as-of 층 게이트 기대와 불일치가 있으면 1, 아니면 0.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { loadApp } = require('./lib/app_vm');

const root = path.join(__dirname, '..');
const eventsPath = path.join(root, 'src', 'leap_events.json');
const EXPORTS = 'CO,nid,leapGate,leapScore,leapPool,leapTrack,leapLayerGate,leapThen,leapLeadOk,leapGrowthOk,leapMarketOk,investWatch,PRICES';

const LEAKAGE = [
  { key: 'ECO_TAG', why: '층 태그(power/mem/…)에 이력 없음 · 오늘 지도 기준' },
  { key: 'investWatch', why: '관찰·요청 종목 집합이 오늘 기준' },
  { key: 'PARA.k / SECRET', why: 'early·late·비밀 스크린이 오늘 스냅샷' },
  { key: '철학·증명 축(E.*)', why: '확인/부분확인 칸·점수가 오늘 값' },
  { key: 'leapScore / leapGate(무 asOf)', why: '가산·망 게이트는 asOf 인자 없음 · 오늘 점수' },
  { key: 'AIACC when 없는 행', why: '매출 가속 일부는 when이 없어 되감기 불가(leapGrowthOk는 when 있을 때만 asOf 적용)' },
];

function pxSnap(T, o) {
  if (!T.PRICES || !o || !o.tk) return null;
  const p = T.PRICES[o.tk];
  if (!p) return null;
  return { tk: o.tk, date: p.date || null, last: p.last == null ? null : p.last, dd52: p.dd52 == null ? null : p.dd52 };
}

function main() {
  const pack = JSON.parse(fs.readFileSync(eventsPath, 'utf8'));
  const events = pack.events || [];
  const { T } = loadApp(EXPORTS);
  const byId = (id) => (T.nid && T.nid[id]) || (T.CO || []).find((o) => o.id === id);

  const rows = [];
  let mismatch = 0;
  for (const ev of events) {
    const o = byId(ev.co);
    const asOf = ev.when;
    const lead = o && T.leapLeadOk ? T.leapLeadOk(o, asOf) : null;
    const layerAsOf = o && T.leapLayerGate ? !!T.leapLayerGate(o, asOf) : false;
    const then = o && T.leapThen ? !!T.leapThen(o, asOf) : false;
    const growthAsOf = o && T.leapGrowthOk ? T.leapGrowthOk(o, asOf) : null;
    const gateNow = o && T.leapGate ? !!T.leapGate(o) : false;
    const scNow = o && T.leapScore ? T.leapScore(o) : null;
    const expect = !!ev.expect_layer_gate;

    /* as-of 합격 = 선행 표·층 게이트만. 오늘 leapGate/leapScore는 참고(누수). */
    let asof_pass;
    let asof_basis;
    if (!o) {
      asof_pass = false;
      asof_basis = '회사 없음';
    } else if (ev.role === 'outcome') {
      /* outcome은 선행 사건이 아님. 같은 회사의 이전 LEAP_THEN으로 층이 켜져 있어도 됨. */
      asof_pass = expect === false;
      asof_basis = 'outcome 행 · expect_layer_gate=false(이전 선행으로 층이 켜져 있어도 됨)';
    } else if (ev.label === 'control') {
      asof_pass = expect === false && !layerAsOf;
      asof_basis = '대조 · as-of 층 게이트 꺼짐 기대';
    } else if (ev.in_leap_then) {
      asof_pass = expect ? !!(lead && layerAsOf) : !layerAsOf;
      asof_basis = expect
        ? 'LEAP_THEN≤사건일 ∧ leapLayerGate(asOf)'
        : '선행 표에 있어도 층 게이트 꺼짐 기대';
    } else {
      asof_pass = expect === false && !lead && !layerAsOf;
      asof_basis = '선행 표 없음 · as-of 층 꺼짐 기대';
    }
    if (!asof_pass) mismatch++;

    /* hit/miss 라벨 vs as-of 게이트: hit는 게이트 켜짐, miss는 켜져도 ‘늦은 신호’일 수 있음 */
    let hit_aligned = null;
    if (ev.label === 'hit' && ev.role !== 'outcome') hit_aligned = !!layerAsOf;
    else if (ev.label === 'miss' && ev.in_leap_then) hit_aligned = !!layerAsOf; /* 게이트는 켜질 수 있음 · 라벨은 늦은 신호 */
    else if (ev.label === 'control') hit_aligned = !layerAsOf;

    rows.push({
      id: ev.id,
      co: ev.co,
      when: asOf,
      label: ev.label,
      sample: ev.sample,
      role: ev.role || 'signal',
      st: ev.st,
      expect_layer_gate: expect,
      found_co: !!o,
      lead_asof: lead ? `${lead.k}@${lead.when}:${lead.st}` : null,
      layer_asof: layerAsOf,
      leap_then: then,
      growth_asof: growthAsOf ? `${growthAsOf.k}:${growthAsOf.st}` : null,
      leap_gate_now_leak: gateNow,
      leap_score_now_leak: scNow == null ? null : Math.round(scNow),
      asof_pass,
      asof_basis,
      hit_aligned,
      px_snap: pxSnap(T, o),
      forward_return: null,
      forward_return_note: 'prices.js에 사건일 시계열 없음 · 단일 스냅샷만',
      src: ev.src,
    });
  }

  const scored = rows.filter((r) => r.role !== 'outcome');
  const inRows = scored.filter((r) => r.sample === 'in');
  const outRows = scored.filter((r) => r.sample === 'out');
  const rate = (arr, pred) => {
    const a = arr.filter(pred);
    return { n: a.length, of: arr.length, rate: arr.length ? +(a.length / arr.length).toFixed(3) : null };
  };

  const summary = {
    as_of_pack: pack.as_of,
    n_events: events.length,
    n_signal_rows: scored.length,
    asof_inputs: {
      true_asof: ['LEAP_THEN.when', 'leapLeadOk(o,asOf)', 'leapLayerGate(o,asOf)', 'leapThen(o,asOf)', 'leapGrowthOk when 있는 AIACC'],
      present_day_leakage: LEAKAGE,
    },
    asof_pass: rows.filter((r) => r.asof_pass).length,
    asof_fail: rows.filter((r) => !r.asof_pass).length,
    layer_hit_rates: {
      /* hit 라벨이 as-of에 층으로 잡힌 비율 */
      in_sample_hit: rate(inRows.filter((r) => r.label === 'hit'), (r) => r.layer_asof),
      out_sample_hit: rate(outRows.filter((r) => r.label === 'hit'), (r) => r.layer_asof),
      in_sample_miss_still_gated: rate(inRows.filter((r) => r.label === 'miss'), (r) => r.layer_asof),
      out_sample_miss_still_gated: rate(outRows.filter((r) => r.label === 'miss'), (r) => r.layer_asof),
      out_sample_control_off: rate(outRows.filter((r) => r.label === 'control'), (r) => !r.layer_asof),
    },
    rule_asof_pass_rates: {
      in_sample: rate(inRows, (r) => r.asof_pass),
      out_of_sample: rate(outRows, (r) => r.asof_pass),
      all_signal: rate(scored, (r) => r.asof_pass),
    },
    returns_proven: false,
    returns_note: 'prices.js는 2026-10-02 단일 종가만. 사건 후 N일 수익률 계산 불가. leapScore에 미포함.',
    limitations: pack.limitations || [],
  };

  const out = { summary, rows };
  const outPath = path.join(root, 'research', 'leap_asof_report.json');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2) + '\n');

  console.log('선점 as-of 요약');
  console.log(JSON.stringify({
    asof_pass: summary.asof_pass,
    asof_fail: summary.asof_fail,
    layer_hit_rates: summary.layer_hit_rates,
    rule_asof_pass_rates: summary.rule_asof_pass_rates,
    returns_proven: summary.returns_proven,
  }, null, 2));
  console.log('실패 행:', rows.filter((r) => !r.asof_pass).map((r) => r.id).join(', ') || '(없음)');
  console.log('보고서:', outPath);
  process.exit(mismatch ? 1 : 0);
}

main();
