#!/usr/bin/env node
/**
 * Append reliability-5 primary evidence events (dated URLs already in dashboard / SEC).
 * node scripts/append_reliability_5_events.js && node scripts/research_repo_index.js
 */
'use strict';
const fs = require('fs');
const path = require('path');

const RR = path.join(__dirname, '..', 'research-repository', 'companies');

/** @type {import('../research-repository/schema/evidence-event.schema.json')} */
const NEW_EVENTS = [
  // veri — going concern / ATM (SEC)
  { id: 'veri-secret-gc-10q-2026-08-13', company_id: 'veri', date: '2026-08-13', slot: 'secret', claim: '10-Q(2026-06-30): substantial doubt going concern·전환사채·유동성(SEC)', status: '확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/1615165/000162828026056828/veri-20260630.htm', as_of_ok: true, notes: 'FIN_FLAG.veri · reliability-5' },
  { id: 'veri-atm-424b5-2026-09-26', company_id: 'veri', date: '2026-09-26', slot: 'fin', claim: 'ATM 424B5 prospectus supplement(SEC)', status: '확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/1615165/000119312526410799/d59624d424b5.htm', as_of_ok: true, notes: 'FIN_FLAG.atmSrc' },

  // xe — dilution / lead / ops
  { id: 'xe-sc13g-ghaffarian-2026-05-21', company_id: 'xe', date: '2026-05-21', slot: 'lead', claim: 'Kam Ghaffarian SC 13G: Class A 25.0%(9,287만주)(SEC)', status: '확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/2088896/000119312526352666/primary_doc.xml', as_of_ok: true, notes: 'FOUNDER src · reliability-5' },
  { id: 'xe-8k-q1-ex99-2026-06-04', company_id: 'xe', date: '2026-06-04', slot: 'fin', claim: 'Q1 2026 실적 8-K Ex-99.1 — 상장 직후 가이던스·grant income(SEC)', status: '부분확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/2088896/000119312526256369/xe-ex99_1.htm', as_of_ok: true },
  { id: 'xe-triso-vertical-2026-09-24', company_id: 'xe', date: '2026-09-24', slot: 'other', claim: 'TRISO-X TX-1 수직 공사 완료(회사 IR)', status: '부분확인', source_class: 'ir', url: 'https://x-energy.com/news/triso-x-completes-vertical-construction-of-tx-1-fuel-fabrication-facility/', as_of_ok: true },
  { id: 'xe-nrc-triso-cross-2026-04-27', company_id: 'xe', date: '2026-04-27', slot: 'gov', claim: '424B4 — NRC Part 70 SNM 라이선스·TX-1 공사 서술(SEC)', status: '부분확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/2088896/000110465926049515/tm2527015-22_424b4.htm', as_of_ok: true, notes: 'cross-ref NRC license in prospectus' },

  // generalmatter — Form D gap documented; LEU task order
  { id: 'generalmatter-leu-to-2025-04-11', company_id: 'generalmatter', date: '2025-04-11', slot: 'gov', claim: 'DOE LEU 농축 IDIQ 태스크오더 $395,255(USAspending)', status: '확인', source_class: 'gov', url: 'https://www.usaspending.gov/award/CONT_AWD_89243225DNE000023_8900', as_of_ok: true, notes: 'data.js gov text' },
  { id: 'generalmatter-formd-gap-2026-10-07', company_id: 'generalmatter', date: '2026-10-07', slot: 'other', claim: 'SEC EDGAR Form D 검색 “General Matter” 0건(2026-10-07) — 지분·라운드 1차 공시 없음', status: '미확인', source_class: 'other', url: '', as_of_ok: true, notes: 'documented gap; not invented equity' },

  // neuralink — company IR beyond Form D
  { id: 'neuralink-telepathy-21-2026-01-28', company_id: 'neuralink', date: '2026-01-28', slot: 'sos', claim: 'Two Years of Telepathy: 임상 참가자 21명(회사 Updates)', status: '부분확인', source_class: 'ir', url: 'https://neuralink.com/updates/two-years-of-telepathy/', as_of_ok: true, notes: 'replaces Reuters for trial count' },
  { id: 'neuralink-clinicaltrials-prime-2026-01-28', company_id: 'neuralink', date: '2026-01-28', slot: 'gov', claim: 'ClinicalTrials.gov PRIME 등 Neuralink 후원 시험 등록(NCT06429735 등)', status: '부분확인', source_class: 'gov', url: 'https://clinicaltrials.gov/study/NCT06429735', as_of_ok: true },

  // kt / palantir scope
  { id: 'kt-2q26-ir-2026-09-29', company_id: 'kt', date: '2026-09-29', slot: 'fin', claim: 'KT 2Q26 NDR IR: AX·KT Cloud 매출(회사 PDF)', status: '부분확인', source_class: 'ir', url: 'https://corp.kt.com/eng/attach/irdata/10896/2Q26_KT_NDR_PT_ENG_260929%20%281%29.pdf', as_of_ok: true, notes: 'lens_data AIACC' },
  { id: 'kt-palantir-partnership-2025-07-25', company_id: 'kt', date: '2025-07-25', slot: 'mono', claim: 'Palantir 공식 KT 파트너십 페이지', status: '부분확인', source_class: 'ir', url: 'https://www.palantir.com/partnerships/kt/', as_of_ok: true, notes: 'slot.mono timeline anchor' },

  // tem — report_rows + gov
  { id: 'tem-slot-mono-10k-2025-12-31', company_id: 'tem', date: '2025-12-31', slot: 'mono', claim: 'Tempus AI 10-K — 데이터·알고리즘 매출 서술(SEC)', status: '확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/1717115/000119312526066961/tem-20251231.htm', as_of_ok: true, notes: 'reliability-5 tem slot' },
  { id: 'tem-slot-sos-10q-2026-06-30', company_id: 'tem', date: '2026-06-30', slot: 'sos', claim: 'Tempus AI 10-Q — H1 2026 운영·정부 매출(SEC)', status: '확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/1717115/000119312526326090/tem-20260630.htm', as_of_ok: true },
  { id: 'tem-nih-award-2025-09-01', company_id: 'tem', date: '2025-09-01', slot: 'gov', claim: 'NIH SBIR/계약 상위 건(USAspending; lens gov 약 $2,419만)', status: '부분확인', source_class: 'gov', url: 'https://www.usaspending.gov/award/CONT_AWD_75N99225C00002_7529_-NONE-_-NONE-', as_of_ok: true, notes: 'data.js src' },
  { id: 'tem-va-award-2026-03-15', company_id: 'tem', date: '2026-03-15', slot: 'gov', claim: 'VA 유전체 검사 계약(USAspending)', status: '부분확인', source_class: 'gov', url: 'https://www.usaspending.gov/award/CONT_AWD_36C24E26N0165_3600_36C24E26D0008_3600', as_of_ok: true },

  // nokia
  { id: 'nokia-slot-mono-20f-2025-12-31', company_id: 'nokia', date: '2025-12-31', slot: 'mono', claim: 'Nokia 20-F — AI·클라우드·RAN(SEC)', status: '확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/924613/000162828026015034/nok-20251231.htm', as_of_ok: true },
  { id: 'nokia-6k-ai-cloud-2026-07-23', company_id: 'nokia', date: '2026-07-23', slot: 'sos', claim: '2Q26 6-K: AI·클라우드 고객 매출 약 2배 YoY(SEC)', status: '부분확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/924613/000110465926086081/tm2621179d1_6k.htm', as_of_ok: true, notes: 'lens AIACC' },
  { id: 'nokia-nvidia-deal-2025-10-28', company_id: 'nokia', date: '2025-10-28', slot: 'para', claim: 'NVIDIA $1B 지분·AI-RAN 제휴(회사 Newsroom)', status: '확인', source_class: 'ir', url: 'https://www.nokia.com/newsroom/inside-information-nvidia-to-make-usd-1-billion-equity-investment-in-nokia-in-addition-to-new-strategic-partnership-nokias-board-resolved-on-directed-share-issuance-to-nvidia/', as_of_ok: true },

  // samsung
  { id: 'samsung-nvidia-infra-2026-03-18', company_id: 'samsung', date: '2026-03-18', slot: 'para', claim: 'Samsung·NVIDIA 글로벌 AI 인프라 협력(삼성 뉴스룸)', status: '확인', source_class: 'ir', url: 'https://news.samsung.com/global/samsung-teams-with-nvidia-to-lead-the-transformation-of-global-intelligence-infrastructure', as_of_ok: true, notes: 'report_rows slot.para' },
  { id: 'samsung-kind-2026-03-10', company_id: 'samsung', date: '2026-03-10', slot: 'fin', claim: 'KIND 정기공시(지분·사업)(KRX)', status: '부분확인', source_class: 'sec', url: 'https://kind.krx.co.kr/external/2026/03/10/001404/20260310003123/11011.htm', as_of_ok: true },
  { id: 'samsung-hbm4-ship-2026-07-30', company_id: 'samsung', date: '2026-07-30', slot: 'other', claim: 'HBM4 상용 출하·Q2 실적(삼성 반도체 뉴스룸)', status: '부분확인', source_class: 'ir', url: 'https://semiconductor.samsung.com/news-events/news/samsung-ships-industry-first-commercial-hbm4-with-ultimate-performance-for-ai-computing/', as_of_ok: true },

  // hd
  { id: 'hd-press-ai-2026-01-15', company_id: 'hd', date: '2026-01-15', slot: 'mono', claim: 'HD Hyundai AI·스마트조선 그룹 전략(회사 Newsroom)', status: '부분확인', source_class: 'ir', url: 'https://www.hd.com/en/newsroom/media-hub/press/view?detailsKey=3444', as_of_ok: true, notes: 'report_rows src' },
  { id: 'hd-anduril-asv-2025-11-20', company_id: 'hd', date: '2025-11-20', slot: 'para', claim: 'Anduril 자율함정·HD Hyundai 협력(Anduril IR)', status: '부분확인', source_class: 'ir', url: 'https://www.anduril.com/news/anduril-to-build-autonomous-warships', as_of_ok: true },
  { id: 'hd-dart-2026-03-31', company_id: 'hd', date: '2026-03-31', slot: 'lead', claim: 'DART 사업보고서(2025.12) — 지분·사업(329180)', status: '부분확인', source_class: 'sec', url: 'https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260320000872', as_of_ok: true },
  { id: 'hd-usn-overhaul-2026-03-01', company_id: 'hd', date: '2026-03-01', slot: 'gov', claim: 'USNS Richard E. Byrd 정비 $1,700만(USAspending)', status: '확인', source_class: 'gov', url: 'https://www.usaspending.gov/award/CONT_AWD_N6264926CL008_9700_-NONE-_-NONE-', as_of_ok: true },

  // armada — primary CRADA / Palantir
  { id: 'armada-crada-blog-2025-02-19', company_id: 'armada', date: '2025-02-19', slot: 'sos', claim: '해군 NIWC Atlantic Galleon · CRADA(회사 블로그)', status: '부분확인', source_class: 'ir', url: 'https://www.armada.ai/blog/navy-armada-CRADA', as_of_ok: true, notes: 'replaces PR Newswire for slot.sos map' },
  { id: 'armada-palantir-ir-2026-10-01', company_id: 'armada', date: '2026-10-01', slot: 'para', claim: 'Palantir IR: Certified Modular DC Partner(1차)', status: '확인', source_class: 'ir', url: 'https://investors.palantir.com/news-details/2026/Palantir-and-Armada-Partner-to-Accelerate-Sovereign-AI-Infrastructure/', as_of_ok: true },
  { id: 'armada-genesis-2026-06-12', company_id: 'armada', date: '2026-06-12', slot: 'gov', claim: 'Genesis Mission·연방 AI 인프라(회사 블로그)', status: '부분확인', source_class: 'ir', url: 'https://www.armada.ai/blog/genesis-mission', as_of_ok: true },
  { id: 'armada-strategic-131m-2024-11-01', company_id: 'armada', date: '2024-11-01', slot: 'fin', claim: 'Strategic funding $131M · Leviathan(회사 블로그)', status: '부분확인', source_class: 'ir', url: 'https://www.armada.ai/blog/131M-strategic-funding-leviathan', as_of_ok: true },

  // nominal — extra USAspending
  { id: 'nominal-navy-sbir3-2025-07-01', company_id: 'nominal', date: '2025-07-01', slot: 'gov', claim: '해군 SBIR Phase III $1,494,796(USAspending)', status: '확인', source_class: 'gov', url: 'https://www.usaspending.gov/award/CONT_AWD_N6833525C0414_9700_-NONE-_-NONE-', as_of_ok: true },
  { id: 'nominal-darpa-2026-02-01', company_id: 'nominal', date: '2026-02-01', slot: 'gov', claim: 'DARPA 계약 $1,320,000(USAspending)', status: '확인', source_class: 'gov', url: 'https://www.usaspending.gov/award/CONT_AWD_HR001126FE022_9700_FA930425D5018_9700', as_of_ok: true },
  { id: 'nominal-af-2026-04-01', company_id: 'nominal', date: '2026-04-01', slot: 'gov', claim: '공군 TO-03 $898,000(USAspending)', status: '확인', source_class: 'gov', url: 'https://www.usaspending.gov/award/CONT_AWD_FA930426F5023_9700_FA930425D5018_9700', as_of_ok: true },

  // method
  { id: 'method-sbir-usaspending-2024-12-01', company_id: 'method', date: '2024-12-01', slot: 'sos', claim: '공군 SBIR Ph II $1,249,873(USAspending)', status: '확인', source_class: 'gov', url: 'https://www.usaspending.gov/award/CONT_AWD_FA864925P0004_9700_-NONE-_-NONE-', as_of_ok: true, notes: 'report_rows slot.sos' },

  // varda
  { id: 'varda-afrl-idv-2025-01-01', company_id: 'varda', date: '2025-01-01', slot: 'sos', claim: 'AFRL IDV FA945325DX001(USAspending)', status: '부분확인', source_class: 'gov', url: 'https://www.usaspending.gov/award/CONT_IDV_FA945325DX001_9700', as_of_ok: true, notes: 'report_rows slot.sos' },
  { id: 'varda-company-about-2025-05-13', company_id: 'varda', date: '2025-05-13', slot: 'lead', claim: 'Founders · FF 인큐베이팅(회사 About)', status: '부분확인', source_class: 'ir', url: 'https://www.varda.com/company', as_of_ok: true, notes: 'replaces TechCrunch seed row intent' },

  // hadrian
  { id: 'hadrian-series-c-2025-07-01', company_id: 'hadrian', date: '2025-07-01', slot: 'mono', claim: 'Series C · FF 공동리드(회사 블로그)', status: '부분확인', source_class: 'ir', url: 'https://www.hadrian.co/blog/series-c', as_of_ok: true, notes: 'report_rows slot' },
  { id: 'hadrian-army-red-river-2025-06-01', company_id: 'hadrian', date: '2025-06-01', slot: 'sos', claim: '육군 Red River 최초 발주 $39.2M(army.mil)', status: '확인', source_class: 'gov', url: 'https://www.army.mil/article/291165/army_accelerates_advanced_manufacturing_with_contracting_award_at_red_river', as_of_ok: true },

  // figure
  { id: 'figure-series-c-2025-09-16', company_id: 'figure', date: '2025-09-16', slot: 'mono', claim: 'Series C · $390B post-money(회사 뉴스룸)', status: '부분확인', source_class: 'ir', url: 'https://www.figure.ai/news/series-c', as_of_ok: true },
  { id: 'figure-bmw-2024-01-18', company_id: 'figure', date: '2024-01-18', slot: 'sos', claim: 'BMW Spartanburg 배치(회사 뉴스룸)', status: '부분확인', source_class: 'ir', url: 'https://www.figure.ai/news/production-at-bmw', as_of_ok: true },

  // nebius
  { id: 'nebius-palantir-2026-09-08', company_id: 'nebius', date: '2026-09-08', slot: 'para', claim: 'Palantir 소버린 AI 스택 파트너(회사 Newsroom)', status: '부분확인', source_class: 'ir', url: 'https://nebius.com/newsroom/palantir-and-nebius-partner-to-deliver-a-complete-sovereign-ai-stack-to-palantir-customers', as_of_ok: true },
  { id: 'nebius-q2-ex99-2026-08-12', company_id: 'nebius', date: '2026-08-12', slot: 'sos', claim: 'Q2 2026 실적 Ex-99.1(SEC)', status: '확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/1513845/000110465926094844/nbis-20260812xex99d1.htm', as_of_ok: true },

  // archer
  { id: 'archer-boeing-deal-2026-08-10', company_id: 'archer', date: '2026-08-10', slot: 'mono', claim: 'Boeing Wisk·Insitu·SkyGrid 딜·Q2(Archer IR)', status: '부분확인', source_class: 'ir', url: 'https://investors.archer.com/news/news-details/2026/Archer-Announces-Second-Quarter-2026-Results-Announces-Deal-with-Boeing-to-Shape-Physical-AI-Future-of-Aerospace-and-Defense/', as_of_ok: true },
  { id: 'archer-palantir-2025-03-06', company_id: 'archer', date: '2025-03-06', slot: 'para', claim: 'Archer·Palantir AI 기반(Archer IR)', status: '부분확인', source_class: 'ir', url: 'https://investors.archer.com/news/news-details/2025/Archer-and-Palantir-to-Build-the-AI-Foundation-for-the-Future-of-Next-Gen-Aviation-Technologies/default.aspx', as_of_ok: true },
  { id: 'archer-shareholder-q2-2026-08-10', company_id: 'archer', date: '2026-08-10', slot: 'sos', claim: 'Q2 2026 주주서한(SEC)', status: '부분확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/1824502/000182450226000035/archerlettertoshareholde.htm', as_of_ok: true },

  // saronic
  { id: 'saronic-warp-speed-2025-03-01', company_id: 'saronic', date: '2025-03-01', slot: 'para', claim: 'Palantir Warp Speed 제조 OS 제휴(Palantir IR)', status: '부분확인', source_class: 'ir', url: 'https://investors.palantir.com/news-details/2025/Palantir-Warp-Speed-Accelerates-Announces-Six-New-Customers-That-Are-Re-Industrializing-American-Manufacturing/', as_of_ok: true },
  { id: 'saronic-team-2026-03-31', company_id: 'saronic', date: '2026-03-31', slot: 'lead', claim: '창업팀·리더십(회사 Team 페이지)', status: '부분확인', source_class: 'ir', url: 'https://www.saronic.com/team', as_of_ok: true },

  // leu — extra SEC from milestones
  { id: 'leu-8k-antares-2026-09-09', company_id: 'leu', date: '2026-09-09', slot: 'gov', claim: 'Antares HALEU 공급 계약 8-K(SEC)', status: '부분확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/1065059/000162828026061036/leu-20260909.htm', as_of_ok: true },
  { id: 'leu-8k-radiant-2026-09-17', company_id: 'leu', date: '2026-09-17', slot: 'gov', claim: 'Radiant HALEU 공급 파트너십 8-K(SEC)', status: '부분확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/1065059/000162828026062535/leu-20260917.htm', as_of_ok: true },
  { id: 'leu-doe-award-2026-06-18', company_id: 'leu', date: '2026-06-18', slot: 'gov', claim: 'DOE HALEU 과제발주 관련 8-K(SEC)', status: '부분확인', source_class: 'sec', url: 'https://www.sec.gov/Archives/edgar/data/1065059/000162828026044386/leu-20260618.htm', as_of_ok: true },

  // gev
  { id: 'gev-darpa-2025-06-01', company_id: 'gev', date: '2025-06-01', slot: 'gov', claim: 'DARPA 계약(USAspending HR001125C0309)', status: '부분확인', source_class: 'gov', url: 'https://www.usaspending.gov/award/CONT_AWD_HR001125C0309_9700_-NONE-_-NONE-', as_of_ok: true, notes: 'data.js src' },

  // hyundai extra
  { id: 'hyundai-dart-slot-2025-12-31', company_id: 'hyundai', date: '2025-12-31', slot: 'sos', claim: 'DART 2025.12 사업보고서 — 지분·경영', status: '부분확인', source_class: 'sec', url: 'https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260318001394', as_of_ok: true },
];

function loadTimeline(id) {
  const p = path.join(RR, id, 'timeline.jsonl');
  const lines = fs.existsSync(p) ? fs.readFileSync(p, 'utf8').split('\n').filter((l) => l.trim()) : [];
  const events = lines.map((l) => JSON.parse(l));
  return { p, events };
}

function mergeEvents(existing, incoming) {
  const byId = new Map(existing.map((e) => [e.id, e]));
  for (const ev of incoming) {
    if (!byId.has(ev.id)) byId.set(ev.id, ev);
  }
  const merged = [...byId.values()].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? -1 : 1;
    return a.id < b.id ? -1 : 1;
  });
  return merged;
}

function main() {
  const byCompany = {};
  for (const ev of NEW_EVENTS) {
    if (!byCompany[ev.company_id]) byCompany[ev.company_id] = [];
    byCompany[ev.company_id].push(ev);
  }
  let added = 0;
  for (const [id, incoming] of Object.entries(byCompany)) {
    const { p, events } = loadTimeline(id);
    const before = events.length;
    const merged = mergeEvents(events, incoming);
    if (merged.length === before) continue;
    added += merged.length - before;
    const body = merged.map((e) => JSON.stringify(e)).join('\n') + '\n';
    fs.writeFileSync(p, body);
    console.log(`${id}: +${merged.length - before} (${before}→${merged.length})`);
  }
  console.log(`total new events appended: ${added}`);
}

main();
