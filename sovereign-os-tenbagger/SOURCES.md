# 출처 — 2026-12-04 확인(12/3 종가 기준)

숫자와 날짜는 아래 원문에서 확인한 것만 적었어요. 확인하지 못한 값은 README와 picks.json에 '확인 못 함'으로 표시했어요.

## 2026-12-04 추가 — 드론 트랙·Dot-to-Line·희석 재점검

12/3 종가(Yahoo `query1.finance.yahoo.com/v8/finance/chart/{ticker}`, 2026-12-03)와 아래 1차 공시로 확인했어요.

### 드론·무인체계

- **ONDS 온다스**
  - 10-Q 2026-09-30 분기, 2026-11-12 접수(accession 0001193125-26-458517): 매출 $167,489천, Omnisys 인수 $211,603천(주식 3,098,291주·이연 $170,011천·earn-out $13,150천), Sentrycs $224.6M, Roboteam 8-K 2025-11-25
    - https://www.sec.gov/Archives/edgar/data/1646188/000119312526458517/onds-20260930.htm
  - 3Q26 실적 보도자료 2026-11-12(EX-99.1): 매출·마진·백로그 $835M·현금 $820.3M·FY26 $550M+·FY27 $1.1B+
    - https://ir.ondas.com/press-releases/detail/341/ondas-posts-record-q3-2026-revenue-of-167-5-million-on
  - Regna AI 설립 2026-10-12(Palantir AIP 기반): https://ir.ondas.com/press-releases/detail/334/ondas-announces-regna-ai-powered-by-palantir-to-advance
  - BRO+Regna AI 공개 2026-12-03: https://ir.ondas.com/press-releases/detail/344/ondas-launches-ai-enhanced-bro-platform-through-regna-ais
  - IDF UGV 400회 이상 임무·27개사 인수·이스라엘 $10억 투자(회사 관계자 발언): WireIsrael 2026-12-03
    - https://www.wireisrael.com/news/anduril-ondas-israel-defense-03
    - 예루살렘포스트 2026-11-12 보도 정리(인수 건수 27, Olam): https://olam.business/ondas-israel-billion-investment
  - Roboteam 인수 완료 2025-12-17: https://ir.ondas.com/press-releases/detail/264/ondas-completes-acquisition-of-roboteam-a-global-leader-in
- **LASR 엔라이튼**
  - 3Q26 실적 2026-11-05: 매출 $73,763천, 제품 GM 47.4%, 조정 EBITDA $11,050천, 4Q 가이던스 $84~90M
    - https://investors.nlight.net/news-releases/news-details/2026/nLIGHT-Inc--Announces-Third-Quarter-2026-Results/default.aspx
  - 어닝콜 2026-11-06: JLWS $627M, 2028 야전 배치 언급, 공급망으로 $15M 이연
    - https://www.fool.com/earnings/call-transcripts/2026/11/06/nlight-lasr-q3-2026-earnings-call-transcript/
  - 10-Q 2026-11-06, 424B5 2026-02-03(공모)
- **KTOS 크라토스**
  - 3Q26 8-K EX-99.1 2026-11-05: 매출 $471.8M(+35.7%), KGS $397.2M·KUS $74.6M, 백로그 $2.650B, B2B 2.2
    - https://www.sec.gov/Archives/edgar/data/1069258/000106925826000085/ktos202609278kexhibit991.htm
  - 10-Q 2026-11-05(accession 0001069258-26-000088), 8-K 2026-03-06 Item 2.01(Nomad·Orbit), 424B5 2026-02-26
- **RDW 레드와이어**
  - 3Q26 보도자료 2026-11-04: 매출 $109.0M, GM 32.3%, 백로그 $619.7M, 유동성 $538.9M, 가이던스 $450~500M
    - https://ir.rdw.com/news-events/press-releases/detail/250/redwire-corporation-reports-third-quarter-2026-financial
  - Edge Autonomy 인수 완료 8-K 2025-06-13: $925M 중 주식 $765M, 49,764,847주 @ $15.07
    - https://www.sec.gov/Archives/edgar/data/1819810/000181981025000163/rdw-20250613.htm
  - 10-Q 2026-11-05(accession 0001819810-26-000142), 424B 2026-06-09(ATM)
- **UMAC 언유주얼 머신스**
  - Upgrade Energy 인수 완료 8-K 2026-10-23 Item 2.01: 최대 $52M, 주식 1,792,012주($25M) + 현금 $1M
    - https://www.sec.gov/Archives/edgar/data/1956955/000168316826008046/umac_8k.htm
  - 계약 8-K 2026-05-07, 424B 2026-11-23(ATM), 10-Q 2026-11-16
- **RCAT 레드캣**
  - 3Q26 보도자료·10-Q 2026-11-16: 매출 $11,769천·$47,429천, 매출총이익 $65천, 영업손실 -$43,391천, 현금 $242.7M, 가이던스 철회
    - https://www.sec.gov/Archives/edgar/data/748268/000162828026074175/rcat-20260930.htm
    - https://ir.redcatholdings.com/news-events/press-releases/detail/249/
  - 8-K 2026-05-20 Item 2.01·3.02(인수), 424B5 2026-05-12, 8-K 2026-10-23 Item 1.01(Steyr Motors 공개매수)

### 희석 27종 — 근거 파일

- 주식수 증가율: 12/4 스크리너 산출물(`work_sos/summ/*.json`, SEC XBRL dei `EntityCommonStockSharesOutstanding` 1년 전·최신)
- 8-K Item·424B 목록: EDGAR submissions API `https://data.sec.gov/submissions/CIK##########.json`(2025-06 이후 접수분)
- 주식분할 확인
  - CLMB 4:1 — 회사 보도자료 2026-03-02, 10-Q 주석: https://www.climbglobalsolutions.com/investors/news-events/press-releases/detail/241/
  - WLFC 3:1 — 10-Q 주석(2026-07-17 발효), 보도자료 2026-06-23: https://www.wlfc.global/hubfs/PDFs/News-Room/Press%20Releases/WLFC%20-%20Press%20Release%20(2026%20Stock%20Split)%206-23-2026%20(FINAL).pdf
- 역합병
  - ALOY 8-K 2026-02-25 Item 2.01(Blackboxstocks 역합병, 50,365,924주): https://www.sec.gov/Archives/edgar/data/1567900/000118518526000663/realloys8k021026.htm
  - CHRN 8-K12B 2026-07-01, 8-K 2026-11-18 Item 1.01·2.03·5.03
- 전략 M&A
  - COUR 8-K 2026-05-11 Item 2.01(Udemy 전액 주식, 116.6M주·$673.6M): https://www.sec.gov/Archives/edgar/data/1651562/000114036126020399/ef20072971_8k.htm
  - LPTH 8-K 2026-01-23 Item 2.01(Amorphous Materials $10M): https://www.sec.gov/Archives/edgar/data/889971/000143774926001904/lpth20260123_8k.htm
- 증설 CAPEX
  - AXTI 424B5 2026-04-20, AAOI 424B 2026-03-12·05-14·08-21·11-17

### 한국 1차 공시

- 파두: 분기보고서 2026-11-09 접수(2026-09-30), 3Q 잠정실적 2026-10-19 — DART 공시검색(회사명 '파두')
- 스피어: 3Q 실적 공시 2026-11-17 — DART
- 비츠로셀: 분기보고서 2026-11-12 접수 — DART
- 리노공업·HPSP: 분기보고서 2026-11-13 / 2026-11-16
- 씨어스: 3Q 실적 공시 2026-11 — DART
- 아이씨티케이: 3Q 공시 2026-11, BTQ 개발용역 계약 — DART

### 이벤트 추가 근거

- 12/4 고용보고서: BLS 고용상황 발표 일정(22:30 KST)
- 12/10 FOMC: FOMC 2026년 회의 일정(12/8~9 회의, 결과 12/10 04:00 KST)
- 12/15 G20·셧다운 / 12/17 러트닉 청문회: 정부·상원 공개 일정
- 2027-01-27 ASML: investor.asml.com 이벤트 페이지
- ONDS Q4: 전년 동분기 8-K(3월) 기준 예상

## 가격·시총

- 미국 종가·52주 범위: Yahoo Finance chart API (`query1.finance.yahoo.com/v8/finance/chart/{ticker}`), 2026-12-02 정규장 종가
- 미국 시총·TTM 매출·순이익·PER: stockanalysis.com 종목 페이지, 2026-12-02 종가 기준
  - https://stockanalysis.com/stocks/pltr/ · /asml/ · /vicr/ · /bwxt/ · /krmn/ · /ktos/ · /onds/ · /s/ · /rklb/ · /rbrk/ · /tsm/ · /leu/ · /mp/ · /oust/ · /laes/ · /rzlv/ · /gev/ · /vrt/ · /ceg/ · /crwd/ · /panw/ · /axon/
- 한국 종가·시총·PER·52주: 네이버금융 종목 API (`m.stock.naver.com/api/stock/{code}/integration`), 2026-12-03 종가
  - https://finance.naver.com/item/main.naver?code=058470 · 403870 · 064760 · 267260 · 042700 · 079550
- 환율: USD/KRW 1,321.93 (Yahoo `KRW=X`, 2026-12-03)

## 1차 공시 — 미국

- PLTR: SEC 10-Q, 2026-11-03 접수, 2026-09-30 분기
  - https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=PLTR&type=10-Q&dateb=&owner=include&count=10
- ASML: 2026 Q3 실적 발표, 2026-10-14
  - https://investor.asml.com/news-releases/news-release-details/asml-reports-eu11-7-billion-total-net-sales-and-eu5-0-billion-net-income-q3-2026
  - https://investor.asml.com/static-files/d310262b-d037-485d-83b5-92c93cc462f0 (US GAAP 연결재무제표)
  - https://www.cnbc.com/2026/10/14/asml-3q-earnings-ai-demand-orders-capacity.html (TSMC·삼성 High NA EUV 도입)
- VICR: SEC 10-Q, 2026-10-26 접수, 2026-09-30 분기
- BWXT: SEC 10-Q, 2026 Q3
- KRMN: SEC 10-Q, 2026-11-06 접수, 2026-09-30 분기
- KTOS: SEC 10-Q, 2026-11-05 접수, 2026-09-27 분기
- ONDS: SEC 10-Q, 2026-11-12 접수, 2026-09-30 분기
  - https://www.sec.gov/Archives/edgar/data/1646188/000119312526458517/onds-20260930.htm (9개월 영업현금흐름 −$278.0M 확인, 현금성자산 $262.8M + 제한현금 $31.5M + 단기투자 $526.1M = $820.3M)
  - https://www.sec.gov/Archives/edgar/data/1646188/000119312526457088/0001193125-26-457088-index.html (8-K 2026-11-12, 보도자료: 수주잔고 $835M·유기 성장 +64%·현금 등 $820.3M. 수주잔고와 유기 성장은 회사 발표 수치이고 10-Q 본문에서는 확인 못 함)
- S: SEC 10-Q, 2026-08-28 접수, 2026-07-31 분기 (FY27 Q2)
- LEU: SEC 10-Q, 2026 Q3 XBRL (CIK 0001065059) — `data.sec.gov/api/xbrl/companyfacts/CIK0001065059.json`
- RBRK: SEC 8-K, 2026-11-30 접수, 2026-10-31 분기
- RKLB: SEC 10-Q, 2026-11-09 접수, 2026-09-30 분기
- PDYN: SEC 10-Q, 2026-11-10 접수
- OUST: SEC 10-Q, 2026-11-03 접수, 2026-09-30 분기, 접수번호 0001628280-26-069640
  - https://www.sec.gov/Archives/edgar/data/1816581/000162828026069640/oust-20260930.htm
  - 12/09 원문 대조(확인): 계속기업 의문 문구 없음(`substantial doubt` 0회, `going concern basis`는 작성기준 문장 1회) · ATM(2026-05-08, $100.0M) 소진·잔여 없음 · 현금·제한현금·단기투자 $421.2M · 차입 없음 · 9개월 영업현금흐름 −$49.4M · 주식수 60,947,757→72,996,390(+19.8%). 이전 문서의 "ATM $97.7M"은 원문에서 찾지 못함(확인 못 함).
- RZLV: SEC 6-K, H1 2026 / 6-K/A 2026-10-08 정정
- 접수번호 전체 목록은 EDGAR 회사 페이지에서 티커로 조회했어요.
  - https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=VICR&type=10-Q&dateb=&owner=include&count=10 (티커만 바꿔 조회)

## 1차 공시 — 한국 (DART)

- 리노공업: 분기보고서 2026-11-13 접수, 2026-09-30 누적
  - https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261113000396
- HPSP: 분기보고서 2026-11-16 접수
  - https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261116001497
- 티씨케이: 분기보고서 2026-11-12 접수
  - https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261112000558
- 리노공업 신규시설투자 2026-11-30, 티씨케이 신규시설투자 2026-10-30 (같은 DART 검색)

## ETF 구성

- 487230 KODEX 미국AI전력핵심인프라 — FunETF 구성종목 PDF, 2026-12-03 장마감
  - https://www.funetf.co.kr/product/etf/view/KR7487230005
- 0041D0 KODEX 미국AI소프트웨어TOP10 — FunETF 구성종목 PDF, 2026-12-03 장마감
  - https://www.funetf.co.kr/product/etf/view/KR70041D0000
- SHLD Global X Defense Tech — 상위 25종목, 2026-11-27 갱신
  - https://stockanalysis.com/etf/shld/holdings/
- 465580 ACE 미국빅테크TOP7 Plus — 기존 확인분(3년 +112.55%, 실부담 0.4601%, SPCX 9.14~9.32%)

## 지정학·정책

- 폴란드 국방부–팔란티어 5년 $3억 계약: Reuters, 2026-11-26·27
  - https://www.reuters.com/technology/poland-signs-contract-with-palantir-worth-300-mln-over-5-years-2026-11-27/
- BAAJA(Bipartisan American Affordability and Jobs Act of 2026) 의회 통과 2026-12-01, 인허가·송전·핵심광물 조항
  - https://www.everycrsreport.com/files/2026-12-01_R49506_fbbc7265cd838eee71d23c0ab6e45ad02bec1662.html
  - https://natlawreview.com/article/baaja-delivers-long-awaited-federal-permit-reform
  - https://www.whitehouse.gov/releases/2026/12/president-trumps-historic-permitting-reform-legislation-will-lower-costs-unleash-american-energy-and-get-america-building-again/

## 2026-12-03 재전수조사 — 신규 5종 1차 공시

- AVAV 에어로바이런먼트: Q1 FY27 실적 8-K 2026-09-09, 10-Q(2026-08-01), Q2 실적예고 IR 2026-11-24
  - https://investor.avinc.com/news-releases/news-release-details/aerovironment-inc-announce-second-quarter-fiscal-year-2027
  - https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001368622&type=8-K&count=10
  - 공군 AFRL $9,980만 계약 보도자료 2026-12-02 (같은 IR 페이지)
- KLIC 쿨리케앤소파: FY26 Q4 실적 2026-11-18, FY2026 10-K(2026-10-03)
  - https://investor.kns.com/2026-11-18-Kulicke-Soffa-Reports-Fourth-Quarter-2026-Results
  - https://data.sec.gov/submissions/CIK0000056978.json
- PL 플래닛랩스: Q2 FY27 실적 8-K EX-99.1 2026-09-03, Q3 실적일 보도자료 2026-11-10
  - https://www.sec.gov/Archives/edgar/data/1836833/000119312526381874/pl-ex99_1.htm
  - https://data.sec.gov/submissions/CIK0001836833.json
- AMSC 아메리칸 슈퍼컨덕터: Q2 FY26 실적·10-Q 2026-11-04
  - https://ir.amsc.com/news-releases/news-release-details/amsc-reports-second-quarter-fiscal-year-2026-financial-results/
  - https://ir.amsc.com/static-files/3ba51f12-e770-403a-a0fe-621f0fbd87f5 (10-Q)
- 파크시스템스: DART 분기보고서 2026-11-13 접수(2026-09-30), 3Q26 실적발표 2026-11-13, IR 자료 2026-11-16
  - https://www.parksystems.com/content/dam/parksystems/investor/pdf/Business%20report/국문/-파크시스템스-분기보고서(2026.11.13).pdf
  - https://www.parksystems.com/content/dam/parksystems/investor/pdf/IR%20Presentation/ENG/2026_3Q_IR%20Presentation_261116(ENG).pdf
  - 2026-05-21 신주인수권부사채 발행결정·2026-06-08 증권발행결과: DART 공시검색(회사명 ‘파크시스템스’)

## 2026-12-03 재전수조사 — 탈락 후보 확인 경로

- 시총·매출·PER: stockanalysis.com 종목 페이지(2026-12-02 종가), 네이버금융(한국, 2026-12-03)
- 생존 필터: SEC XBRL companyfacts API(현금·부채·주식수), DART 분기보고서
  - https://data.sec.gov/api/xbrl/companyfacts/CIK##########.json

## 이벤트 일정 근거

- 실적 리듬: 각사 8-K Item 2.02 접수일(EDGAR submissions API) 및 6-K(ASML)
- AVAV Q2 FY27: IR 보도자료 2026-11-24 (12/8 장 마감 후, 16:30 ET 콜)
- PL Q3 FY27: 보도자료 2026-11-10 (12/10 장 마감 후)
- ASML Q4 2026: investor.asml.com 이벤트 페이지 (2027-01-27)
- 한국 4종 잠정실적: DART 공시검색(리노공업·HPSP·티케이·파크시스템스) 2026년 1~3월 접수분

## 2026-12-09 추가 — 한국 7종 DART 분기보고서 원문

12/8 문서에서 'DART 본문 열람 실패'로 비어 있던 값들을 DART 웹 화면(회사별검색 → 보고서 → 재무에 관한 사항·매출 및 수주상황)으로 직접 읽었어요. 셸에서 `dart.fss.or.kr`는 응답이 없고 브라우저에서는 열려요. 아래 `rcpNo` 링크가 원문이에요.

- **HPSP** — 분기보고서(제12기 3분기) 2026-11-16, rcpNo 20261116001497
  - https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261116001497
  - 요약재무정보·연결 현금흐름표: 매출 129,669백만, 영업이익 72,296백만, 현금성자산 105,567백만 + 유동금융자산 144,968백만, 부채 129,259백만, 영업활동현금흐름 +69,706,742,693원, 설비투자 4,069,287,789원
  - '매출 및 수주상황'에 고객별 매출처 표 없음(수주잔고·매출처는 영업기밀 사유로 미기재)
- **리노공업** — 분기보고서 2026-11-13, rcpNo 20261113000396
  - https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261113000396
  - 자산 86,199백만, 부채 6,267백만, 자본 79,932백만, 당좌자산 54,603백만, 매출 32,565백만, 영업이익 16,023백만, 영업활동현금흐름 +142,355,834,366원, 유형자산 취득 55,658,110,133원
- **HD현대일렉트릭** — 분기보고서 2026-11-16, rcpNo 20261116001028
  - https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261116001028
  - 연결 매출 3,358,176백만, 영업이익 829,797백만, 현금성자산 800,657백만, 부채 3,110,977백만, 영업활동현금흐름 +516,767백만, 유형자산 취득 242,045백만
  - 주요 매출처 NextEra Energy 14.2%, 수주잔고 11조6,727억
- **산일전기** — 분기보고서 2026-11-16, rcpNo 20261116001322
  - https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261116001322
  - 매출 460,517백만, 영업이익 162,036백만, 현금성자산 49,001백만, 부채 87,900백만, 영업활동현금흐름 +62,945,885,621원
  - 매출처 A 31.98% · B 17.96% · C 16.51% · D 16.25%, 수주잔고 6,896억
- **대덕전자** — 분기보고서 2026-11-13, rcpNo 20261113001465
  - https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261113001465
  - 매출 1,165,379백만, 영업이익 209,406백만, 현금성자산 109,306백만, 부채 541,470백만, 영업활동현금흐름 +321,777백만, 설비투자 299,604백만, 수주잔고 4,847억
- **이수페타시스** — 분기보고서 2026-11-16, rcpNo 20261116001194
  - https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261116001194
  - 매출 1,109,400백만, 영업이익 239,200백만, 현금성자산 109,700백만, 부채 595,700백만, 영업활동현금흐름 −4,628백만, 유형자산 취득 111,411백만
  - 매출처 A사 43.1%, 수주잔고 7,849억, 공시 2026-12-01·2026-11-02 풍문또는보도에대한해명(미확정)
- **파두** — 분기보고서 2026-11-09, rcpNo 20261109000334
  - https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20261109000334
  - 매출 276,266백만, 영업이익 60,027백만, 현금성자산 60,002백만, 부채 109,160백만, 영업활동현금흐름 +12,011,344,161원
  - 고객 Customer1 55.08%(152,155백만), 수주잔고 $215.17M, 2026-11-09 주식소각결정

## 확인하지 못한 것

- ASML 2027년 출하 대수·수주잔고 금액: 회사가 숫자로 공개하지 않음
- BWXT 1년 희석률: 최근 10-Q에서 제시되지 않음
- VRT·PDYN의 미 정부/국방 Program of Record: 확인 못 함
- HPSP·티씨케이의 고객별 국가 비중: DART 분기보고서에 분리 표기 없음
- 한미반도체·LIG디펜스의 3분기 상세 수치: 시총·PER·EPS만 네이버금융으로 확인, DART 본문 대조는 하지 않음
- 파크시스템스 BW 1,000억의 행사가격·행사기간: 공시 원문 대조 전
- KLIC의 중국 매출 비중: 10-K 본문 분리 확인 전
