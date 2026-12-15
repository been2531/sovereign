#!/usr/bin/env node
/** 재무 축 일회성 비용 제외 · 리더 축(판뒤집기 창업자만) 규칙. RULES.md §재무·§리더 */
const { loadApp } = require('./lib/app_vm');
const { T } = loadApp('SV,CO,SEC_AUTO,FIN_ONE_TIME,finAxis,finOneTimeOf,evOf,evInfo,invalidateScores');
let failed = 0;
const ok = (n, c, d) => { console.log((c ? 'PASS ' : 'FAIL ') + n, d == null ? '' : d); if (!c) failed++; };
const co = id => T.CO.find(o => o.id === id);

// 1) 일회성: Cloudflare Q2 구조조정 $150.7M(SEC 같은 분기) → 빼도 순손실 → 3 상한 유지
const net = co('net'), ni = T.SEC_AUTO.byId.net.num.ni;
const ot = T.finOneTimeOf(net, ni.end);
ok('NET 일회성 = SEC 같은 분기 구조조정', ot && !ot.manual && ot.items.some(i => i[0] === 'restructuring' && Math.round(i[1] / 1e6) === 151), ot && ot.sum);
let f = T.finAxis(net);
ok('일회성 빼도 손실 → 재무 3 이하', f.v <= 3 && /빼도 순손실/.test(f.why), f.v);
// 일회성이 손실보다 크면 흑자 취급(손실 상한 해제) — 같은 규칙, 수동 표로 시험
T.FIN_ONE_TIME.net = { end: ni.end, items: [['restructuring', Math.abs(ni.val) + 1, '시험', 'https://www.sec.gov/']] };
T.invalidateScores(); f = T.finAxis(net);
ok('일회성 빼면 흑자 → 손실 상한 없음', f.v >= 4 && /빼면 흑자/.test(f.why) && !(f.riskKinds || []).includes('operating_loss'), f.v);
delete T.FIN_ONE_TIME.net; T.invalidateScores();
// 다른 분기의 일회성은 안 씀
ok('다른 분기 일회성은 무시', T.finOneTimeOf(net, '2025-12-31') == null);

// 2) 리더: 판뒤집기 창업자 회사만 점수 · 나머지 0(칸은 채움)
const lead = id => T.evOf(co(id)).lead;
for (const id of ['palantir', 'nvidia', 'spacex', 'tesla', 'anduril']) ok(`${id} 리더 확인`, lead(id).st === '확인' && !lead(id).zero);
for (const id of ['net', 'ddog', 'crwd', 'googl', 'msft', 'snow', 'team']) {
  const L = lead(id);
  ok(`${id} 리더 0점`, !!L.zero && L.st === '미확인' && /리더 점수 0/.test(L.why));
}
ok('neuralink(Musk 창업) 근거 상태 유지', !lead('neuralink').zero);
const e = T.evInfo(co('ddog'));
ok('0점 리더 칸은 채운 칸으로 셈(미확인 수 아님)', e.unk === 0 || e.philosophyCoverage > 0, e.philosophyCoverage);
if (failed) { console.error(failed + ' failed'); process.exit(1); }
console.log('\nall fin/lead rule tests passed');
