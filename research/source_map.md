# 소스 맵 요약 (research/source_map.json)

생성: 2026-10-03 · 76개 `CO` 전부 포함 · 병합 스크립트 `research/tools/build_source_map.py`

## 신뢰 등급
- **primary**: 기업·정부·규제기관·학술지 원문, 기업 발행 보도자료(wire 포함)
- **secondary**: 언론·위키·집계 사이트
- **signal**: X 등 소셜 (점수 근거 아님)

## 채움 통계 (76개 기준)

| 필드 | 채움 | 비율 |
|---|---|---|
| official.home | 74/76 | 97% |
| official.ir | 44/76 | 58% |
| official.newsroom | 27/76 | 36% |
| filings.sec(CIK) | 45/76 | 59% |
| filings.dart(종목코드; corp_code는 0) | 10/76 | 13% |
| gov.usaspending 질의명 | 14/76 | 18% |
| x.handle(high/medium) | 60/76 | 79% |
| x.posts_collected | 57/76 | 75% |
| sources[] ≥1 | 76/76 | 100% |
| sources에 primary ≥1 | 57/76 | 75% |
| axis_sources.mono | 74/76 | 97% |
| axis_sources.gov | 37/76 | 49% |
| axis_sources.secret | 15/76 | 20% |
| axis_sources.para | 74/76 | 97% |
| axis_sources.lead | 56/76 | 74% |
| axis_sources.ai | 19/76 | 25% |
| milestones researched | 17/76 | 22% |
| sc 산정(st!=none) | 40/76 | 53% |

## 유형별

상장/비상장: US 45, private 18, KR 10, TW 1, agency 1, JP 1

상장사(57) 중 home 55 · IR 44 · SEC/DART 공시 55

## 누락 기업 리스트

- **official.home 없음 (2)**: tesla, tem
- **상장사인데 official.ir 없음 (13)**: hd, lges, hyundai, lgcns, kt, xe, rklb, tem, inkt, united, rotem, kal, cohr
- **상장사인데 공시(SEC/DART) 출처 없음 (2)**: foxconn, panasonic
- **X 핸들 미확인 (16)**: hd, naver, lges, hadrian, lgcns, kt, twg, hims, hii, apld, inkt, tsmc, foxconn, rotem, lite, genb
- **sources[] 비어 있음 (0)**: 없음
- **primary 출처 0건 (19)**: hd, coreweave, naver, lges, generalmatter, neuralink, boring, polymarket, paypal, nominal, erebor, hyundai, kt, asts, tem, satl, foxconn, rotem, lite
- **milestones 미조사/없음 (59)**: oracle, anthropic, openai, coreweave, nebius, intel, nokia, naver, lges, generalmatter, crusoe, scale, neuralink, boring, polymarket, paypal, figure, saronic, armada, method, nominal, varda, hadrian, erebor, hyundai, lgcns, kt, twg, hims, bbai, veri, asts, rklb, apld, amazon, naut, rxrx, tem, ibrx, abcl, inkt, bfly, coinbase, rxt, satl, net, tsmc, micron, foxconn, nasa, tmobile, united, panasonic, rotem, kal, joby, snps, lite, genb
- **축 근거(GOVD·PARA·FOUNDER) 전무 (8)**: satl, net, nasa, tmobile, united, rotem, kal, genb

## 알려진 불일치/주의

- `spacex`: 확인필요: 이름 불일치 가능 — 대시보드 "SpaceX (xAI·X 포함)" vs SEC "SPACE EXPLORATION TECHNOLOGIES CORP" (SpaceX 등은 법인명이 달라 정상일 수 있음)
- `archer`: 불일치: x_handles.json=@ArcherAviation ≠ x_network.json=@flyarcher
- `pdyn`: 불일치: fetch_sec_snapshot.py EXTRA[pdyn]=1831651 ≠ 채택 CIK 1826681 (milestones.auto_sources) — milestones.auto_sources 값을 우선함
- `saronic`: 불일치: x_handles.json=@SaronicTech ≠ x_network.json=@Saronic
- `rcat`: 불일치: fetch_sec_snapshot.py EXTRA[rcat]=1759783 ≠ 채택 CIK 748268 (milestones.auto_sources) — milestones.auto_sources 값을 우선함
- `rcat`: 불일치: x_handles.json=@RedCat_Holdings ≠ x_network.json=@RedCatHoldings
- `bbai`: 불일치: fetch_sec_snapshot.py EXTRA[bbai]=1834585 ≠ 채택 CIK 1836981 (milestones.auto_sources) — milestones.auto_sources 값을 우선함
- `tsmc`: 확인필요: 이름 불일치 가능 — 대시보드 "TSMC" vs SEC "TAIWAN SEMICONDUCTOR MANUFACTURING CO LTD" (SpaceX 등은 법인명이 달라 정상일 수 있음)

## 기업별 gaps (전체)

| id | gaps |
|---|---|
| spacex | 확인필요: 이름 불일치 가능 — 대시보드 "SpaceX (xAI·X 포함)" vs SEC "SPACE EXPLORATION TECHNOLOGIES CORP" (SpaceX 등은 법인명이 달라 정상일 수 있음) ; axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.secret: 판정 칸은 있으나 src 없음 ; axis_sources.ai: 판정 칸은 있으나 src 없음 |
| palantir | axis_sources.secret: 판정 칸은 있으나 src 없음 |
| nvidia | axis_sources.secret: 판정 칸은 있으나 src 없음 ; axis_sources.ai: 판정 칸은 있으나 src 없음 |
| anduril | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; axis_sources.secret: 판정 칸은 있으나 src 없음 ; axis_sources.ai: 판정 칸은 있으나 src 없음 |
| samsung | filings.dart: corp_code 미확보(OpenDART 키 필요), dart 법인명(공식)은 미검증 — krx 약칭만 확인 ; axis_sources.ai: 판정 칸은 있으나 src 없음 |
| oracle | milestones: not_researched |
| tesla | official.home: 후보 https://www.tesla.com 는 blocked(HTTP 403) — 자동 검증 실패, 값 비움 ; axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.secret: 판정 칸은 있으나 src 없음 ; axis_sources.ai: 판정 칸은 있으나 src 없음 |
| archer | 불일치: x_handles.json=@ArcherAviation ≠ x_network.json=@flyarcher ; axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.secret: 판정 칸은 있으나 src 없음 ; axis_sources.ai: 판정 칸은 있으나 src 없음 |
| skh | filings.dart: corp_code 미확보(OpenDART 키 필요), dart 법인명(공식)은 미검증 — krx 약칭만 확인 ; axis_sources.ai: 판정 칸은 있으나 src 없음 |
| anthropic | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| hd | official.ir: 미확인 ; filings.dart: corp_code 미확보(OpenDART 키 필요), dart 법인명(공식)은 미검증 — krx 약칭만 확인 ; x.handle: 미확인 — @HDHyundai/@HdHyundai 관련 없음. 공식 미확인 ; axis_sources.ai: 판정 칸은 있으나 src 없음 |
| openai | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| ondas | axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.secret: 판정 칸은 있으나 src 없음 ; axis_sources.ai: 판정 칸은 있으나 src 없음 |
| pdyn | 불일치: fetch_sec_snapshot.py EXTRA[pdyn]=1831651 ≠ 채택 CIK 1826681 (milestones.auto_sources) — milestones.auto_sources 값을 우선함 ; axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.secret: 판정 칸은 있으나 src 없음 ; axis_sources.ai: 판정 칸은 있으나 src 없음 |
| coreweave | axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| nebius | axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| intel | axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| nokia | axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| naver | filings.dart: corp_code 미확보(OpenDART 키 필요), dart 법인명(공식)은 미검증 — krx 약칭만 확인 ; x.handle: 미확인 — @NAVER_official 무관(일본어). 공식 미확인 ; axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| lges | official.ir: 미확인 ; filings.dart: corp_code 미확보(OpenDART 키 필요), dart 법인명(공식)은 미검증 — krx 약칭만 확인 ; x.handle: 미확인 — 공식 핸들 미확인 ; milestones: not_researched |
| generalmatter | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| crusoe | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| scale | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| neuralink | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; axis_sources.lead: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| boring | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; axis_sources.lead: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| polymarket | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; milestones: not_researched |
| paypal | milestones: not_researched |
| figure | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| saronic | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; 불일치: x_handles.json=@SaronicTech ≠ x_network.json=@Saronic ; axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| armada | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| method | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| nominal | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| varda | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; milestones: not_researched |
| hadrian | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; x.handle: 미확인 — @Hadrian은 무관. 회사 공식 미확인 ; milestones: not_researched |
| erebor | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; milestones: not_researched |
| hyundai | official.ir: 미확인 ; filings.dart: corp_code 미확보(OpenDART 키 필요), dart 법인명(공식)은 미검증 — krx 약칭만 확인 ; axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| lgcns | official.ir: 미확인 ; filings.dart: corp_code 미확보(OpenDART 키 필요), dart 법인명(공식)은 미검증 — krx 약칭만 확인 ; x.handle: 미확인 — 공식 미확인 ; axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| kt | official.ir: 미확인 ; filings.dart: corp_code 미확보(OpenDART 키 필요), dart 법인명(공식)은 미검증 — krx 약칭만 확인 ; x.handle: 미확인 — 공식 미확인 ; axis_sources.ai: 판정 칸은 있으나 src 없음 ; milestones: not_researched |
| twg | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; filings.sec: 비상장 — 정기공시 없음. Form D/투자 발표/보도자료로만 확인 가능(EDGAR 전문검색은 미수행) ; x.handle: 미확인 — 공식 미확인 ; milestones: not_researched |
| hims | x.handle: 미확인 — @hims 패러디. HimsAndHers 핸들 없음 — 미확인 ; axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.secret: 판정 칸은 있으나 src 없음 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| leu | axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.secret: 판정 칸은 있으나 src 없음 ; axis_sources.ai: 판정 칸은 있으나 src 없음 |
| hii | x.handle: 미확인 — 공식 미확인 ; axis_sources.ai: 판정 칸은 있으나 src 없음 |
| voyager | axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.secret: 판정 칸은 있으나 src 없음 |
| rcat | 불일치: fetch_sec_snapshot.py EXTRA[rcat]=1759783 ≠ 채택 CIK 748268 (milestones.auto_sources) — milestones.auto_sources 값을 우선함 ; 불일치: x_handles.json=@RedCat_Holdings ≠ x_network.json=@RedCatHoldings ; axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.ai: 판정 칸은 있으나 src 없음 ; status: 리포트 점수 미산정(sc=null) |
| xe | official.ir: 후보 https://investors.x-energy.com 는 unreachable(The read operation timed out) — 자동 검증 실패, 값 비움 ; axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.ai: 판정 칸은 있으나 src 없음 |
| bbai | 불일치: fetch_sec_snapshot.py EXTRA[bbai]=1834585 ≠ 채택 CIK 1836981 (milestones.auto_sources) — milestones.auto_sources 값을 우선함 ; data.js src[] 비어 있음 ; status: 리포트 점수 미산정(sc=null) ; milestones: not_researched |
| veri | status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| asts | data.js src[] 비어 있음 ; status: 리포트 점수 미산정(sc=null) ; milestones: not_researched |
| rklb | official.ir: 후보 https://investors.rocketlabcorp.com 는 unreachable(The read operation timed out) — 자동 검증 실패, 값 비움 ; status: 리포트 점수 미산정(sc=null) ; milestones: not_researched |
| apld | x.handle: 미확인 — 후보 계정 무관 ; status: 리포트 점수 미산정(sc=null) ; milestones: not_researched |
| amazon | axis_sources.ai: 판정 칸은 있으나 src 없음 ; status: 리포트 점수 미산정(sc=null) ; milestones: not_researched |
| naut | axis_sources.gov: 판정 칸은 있으나 src 없음 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| rxrx | status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| tem | official.home: 후보 https://www.tempus.com 는 blocked(HTTP 429) — 자동 검증 실패, 값 비움 ; official.ir: 후보 https://investors.tempus.com 는 unreachable(The read operation timed out) — 자동 검증 실패, 값 비움 ; axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.secret: 판정 칸은 있으나 src 없음 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| ibrx | axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.secret: 판정 칸은 있으나 src 없음 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| abcl | axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.secret: 판정 칸은 있으나 src 없음 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| inkt | official.ir: 미확인 ; x.handle: 미확인 — 후보 계정 무관 ; axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.secret: 판정 칸은 있으나 src 없음 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| bfly | axis_sources.gov: 판정 칸은 있으나 src 없음 ; axis_sources.secret: 판정 칸은 있으나 src 없음 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| coinbase | axis_sources.gov: 판정 칸은 있으나 src 없음 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| rxt | status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| satl | status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 ; axis: GOVD·PARA·FOUNDER 근거 전무 |
| net | status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 ; axis: GOVD·PARA·FOUNDER 근거 전무 |
| tsmc | 확인필요: 이름 불일치 가능 — 대시보드 "TSMC" vs SEC "TAIWAN SEMICONDUCTOR MANUFACTURING CO LTD" (SpaceX 등은 법인명이 달라 정상일 수 있음) ; x.handle: 미확인 — 공식 X 계정 미확인(검색 결과 무관) ; axis_sources.ai: 판정 칸은 있으나 src 없음 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| micron | axis_sources.ai: 판정 칸은 있으나 src 없음 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| foxconn | filings.other: 대만 상장(2317) — TWSE/MOPS 공시 출처 미정의 ; x.handle: 미확인 — @Foxconn suspended ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| nasa | official.ir: 비상장/IR 사이트 없음 또는 미조사 ; NASA는 기업이 아닌 정부기관 — 기업 점수 대상인지 재검토 필요 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 ; axis: GOVD·PARA·FOUNDER 근거 전무 |
| tmobile | status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 ; axis: GOVD·PARA·FOUNDER 근거 전무 |
| united | official.ir: 후보 https://ir.united.com 는 unreachable(The read operation timed out) — 자동 검증 실패, 값 비움 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 ; axis: GOVD·PARA·FOUNDER 근거 전무 |
| panasonic | filings.other: 도쿄 상장(6752) — TDnet/EDINET 출처 미정의 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| rotem | official.ir: 미확인 ; filings.dart: corp_code 미확보(OpenDART 키 필요), dart 법인명(공식)은 미검증 — krx 약칭만 확인 ; x.handle: 미확인 — 계정 스텁/비활성 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 ; axis: GOVD·PARA·FOUNDER 근거 전무 |
| kal | official.ir: 미확인 ; filings.dart: corp_code 미확보(OpenDART 키 필요), dart 법인명(공식)은 미검증 — krx 약칭만 확인 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 ; axis: GOVD·PARA·FOUNDER 근거 전무 |
| joby | status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| cohr | official.ir: 후보 https://ir.coherent.com 는 unreachable(The read operation timed out) — 자동 검증 실패, 값 비움 ; status: 리포트 점수 미산정(sc=null) |
| snps | status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| lite | x.handle: 미확인 — 계정 스텁 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 |
| genb | x.handle: 미확인 — 공식 미확인 ; status: 리포트 점수 미산정(sc=null) ; milestones: 항목 없음 ; axis: GOVD·PARA·FOUNDER 근거 전무 |
