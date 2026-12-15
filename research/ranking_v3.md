# ranking_v3 — 위임 파라미터 확정 후 재계산 (2026-10-03)

> 신규 문서. 기존 파일·코드·데이터는 수정하지 않음(엣지 보강은 계산 내부 오버라이드로만 적용). 모든 가중·임계는 [추측]이며 사용자 위임에 따라 '마피아 네트워크(틸 기점, PayPal·Tesla·Palantir 마피아, FF, 8VC…)' 철학에 맞춰 내가 정함. 근거 강도 ●●●(1차) ●●○(신뢰 2차) ●○○(요약·집계).

## 0. 한눈에

- v2 대비 Spearman ρ=0.986. 상위 6(Palantir·NVIDIA·SpaceX·Anduril·HII·Tesla)은 '확정(Tier A)'. 7~9위는 Anthropic·Voyager·SK하이닉스(잠정 B). 그 아래는 철학 확인 ≤1축(잠정 C)이라 신뢰 할인(×0.8)이 걸려 점수 간격이 크게 벌어짐.
- Voyager: v2 7위 → v3 8위 (확인 2/8, 철학 2/7, 게이트 PASS ×1.00, N8 82 혼합)
- SK하이닉스: v2 9위 → v3 9위 (확인 2/8, 철학 2/7, 게이트 COND ×0.85, N8 50 동맹형)
- X-Energy: v2 10위 → v3 12위 (확인 1/8, 철학 1/7, 게이트 PASS ×1.00, N8 19 공급·제휴형)

## 1. 7·9·10위 판정 (v2) — 입력 추적과 공개 출처 검증

### 1-1. Voyager Technologies (VOYG) — 판정: **부분 과대평가** (사업은 실재, 순위 근거는 약함)
- v2 입력: 철학 68(구간 68–68), 확인 3/8(비밀·패러다임·정부 확인), 증명 growth4·fin2·val9 → 원점수 50 PASS ×1.0, N8 84, 동맹형.
- 사실 검증(맞음): Q2 2026 매출 $52.7M, 수주 $113.0M(book-to-bill 2.1), 백로그 $335.5M(확정 $189.0M), Golden Dome 수주 $84.3M, 순손실 −$46.5M(Starlab), FY26 가이던스 $275–305M, Palantir는 Starlab 주주·Voyager 초기 주주(CEO 콜 발언). 출처: https://voyagertechnologies.com/press-releases/voyager-reports-record-second-quarter-2026-financial-results/ ●●●, https://app.edgar.tools/filing/1788060/0001628280-26-052292 ●●●, https://www.fool.com/earnings/call-transcripts/2026/08/10/voyager-technologies-voyg-q2-2026-earnings-call-transcript/ ●●○. 미 정부 매출 약 93%(집중도).
- 문제 ①: **전체 76개 중 비밀(secret) 축 '확인'은 Voyager 단 1곳**이며 그 근거(SECRET.voyager)에 출처(src)가 없음(리포트 §8의 판단문). → 20점 비중 축이 무출처 단독 판단.
- 문제 ②: N8 84는 **코어와 직접 엣지 없이** Palantir(tie)·Anduril(sup)·SpaceX(tie) 3개 비코어 엣지로 산출. Palantir 주주 사실은 실재하나 데이터에는 약한 tie로 입력(→ v3에서 inv 부분확신으로 보강하되 Karp 별칭 경유만 인정).
- 문제 ③: 증명 PASS는 정부 수주(val 9)가 성장 4·재무 2(순손실)를 끌어올린 결과.
- 결론: '허위'가 아니라 **무출처 단독 근거에 의존한 순위 과대**. v3: 8위(철학 58, 확인 철학 2/7 → 잠정 B).

### 1-2. SK하이닉스 (000660) — 판정: **과대평가**
- v2 입력: 철학 68(구간 68–68), 확인 2/8(독점·패러다임), 증명은 val 40 한 축만 → 조정 41 COND ×0.85, N8 54(코어 직접 없음, NVIDIA→SKH 공급 엣지 1개), 동맹형.
- 사실 검증: NVIDIA HBM4 2026 물량 약 2/3 배정 보도 https://www.koreajoongangdaily.com/business/sk-hynix-has-won-two-thirds-of-nvidias-next-gen-high-bandwidth-memory-orders-industry-sources/12030483 ●●○, https://www.trendforce.com/news/2026/01/28/news-sk-hynix-reportedly-to-supply-about-two-thirds-of-nvidia-hbm4-samsung-targets-early-delivery/ ●●○ — 그러나 **HBM 매출 점유율은 2026 Q2 SK하이닉스 50%(전년 64%), 삼성 33%(Q1 21%에서 급상승), 마이크론 18%** https://www.koreaherald.com/article/10862994 ●●○, https://en.sedaily.com/finance/2026/09/03/samsung-doubles-hbm-market-share-to-33-percent-narrowing ●●○. DRAM 전체는 삼성 38%·SKH 25%.
- 문제 ①: 독점(mono) '확인'은 리포트 점수 임계(m≥4)이지 근거 확인이 아님 — '10년 뒤 더 강해지는가' 질문에 1년 새 14%p 점유율 침식이 역행.
- 문제 ②: 네트워크는 **NVIDIA 공급자(sup) 엣지 1개** — 틸/FF/8VC 계보와 무관하고 SoS 축이 이미 반영(이중계산).
- 문제 ③: 증명 재무 입력(DART) 공백으로 1축만 → COND.
- 결론: 확인 2/8 중 1개가 임계값 산물이고 네트워크 근거는 공급 1건. v3: 9위(잠정 B, 네트워크 N8 50).

### 1-3. X-Energy (XE) — 판정: **가장 큰 과대평가**
- v2 입력: 철학 52.7(구간 42–62), 확인 1/8(패러다임만), 증명 growth8·fin2·val7 → 56.7 PASS ×1.0, N8 22인데 **N계보 75 → '계보형' 분류**.
- 사실 검증: 2026-04-24 Nasdaq IPO(XE) $23, 조달 $1.02B https://www.reuters.com/business/energy/amazon-backed-x-energy-raises-102-billion-ipo-2026-04-24/ ●●●, https://x-energy.com/news/x-energy-announces-pricing-of-upsized-initial-public-offering/ ●●●. 최대주주 Amazon ≈29%(Form 3·13G ●●○ https://www.nexus-alert.com/blog/amazon-x-energy-form-3-65-million-shares-ipo-day/), Ghaffarian 13G 25.0%, Ares 12.3%, Series D $700M 리드 Jane Street(https://x-energy.com/news/x-energy-closes-oversubscribed-700-million-series-d-financing-round-to-continue-expansion-to-meet-global-energy-demand/ ●●●). **Thiel Macro 13F 20만 주(약 $3.7M, 2026Q2 신규)** — HolderBook ●●○, Quiver ●○○. Founders Fund는 Series D 투자자로 확인 안 됨. Q2 2026 매출 $54.6M(+154%, 소기저)·순손실 −$59.1M.
- 문제 ①: 틸 연결 전부가 **소액 13F 패시브 포지션**(대시보드 라벨 '13F 신규(20만 주)')인데 'inv'(투자)로 입력되어 N계보 75·'계보형' 판정 — 실제 앵커는 Amazon·창업자.
- 문제 ②: 확인 1/8, 구간 폭 20. ③ PASS ×1.0은 소기저 성장(8)·val 7 덕, 순손실 지속.
- 결론: 계보 근거가 사실상 소액 13F + 단일 확인 축. v3: 13F는 'hold' 클래스로 분리되어 N계보에서 제외 → N8 19·공급·제휴형, 12위(잠정 C, ×0.8).

## 2. 확정 파라미터와 근거

| # | 항목 | v2 | **v3 확정** | 마피아 네트워크 철학상 근거 |
|---|---|---|---|---|
| D1 | 비상장 증명 | 일괄 COND ×0.85 | 비상장은 **대체 증명 허용**: 정부·기업 계약 축(val)≥6이면 COND 계수 ×1.0. 상장사는 성장·재무 공백을 입력 공백으로 보아 ×0.85 유지 | 비상장은 공시 재무가 구조적으로 없음. 틸 계보의 질문은 '누가 돈을 내고 검증하는가'이고 Anduril·Palantir 초기처럼 계약이 곧 증명. 대신 val 6 미만이면 감점 유지 → anduril, generalmatter, hadrian, saronic, scale, varda 적용 |
| D2 | 공급·제휴 엣지의 동맹 인정 | sup 0.7·tie 0.5 로 다단계 경로 통과 | **자본 경로(own 1.0·inv 0.9)만 다단계 통과**. sup 0.4·tie 0.25·기타(rel) 0.25는 **마지막 1홉**만. 13F/13G 패시브 보유는 'hold' 0.6(마지막 1홉, N계보 제외). 차량 별칭(Karp≡Palantir, Huang≡NVIDIA)은 own/inv 엣지에 한해 ×0.8, 감쇠 없음 | 마피아 = 창업·소유·투자·이사회·알럼나이로 얽힌 관계. 납품 관계는 SoS 축이 이미 평가(이중계산 방지). 소액 패시브 보유는 네트워크 '가족'이 아님 |
| D3 | Musk C1 배치 | C1 | **C1 유지**, 단 N계보는 own/inv만 → 삼성·LGES·파나소닉은 '계보형'이 아니라 공급·제휴형/동맹형 | PayPal 마피아 1세대 창업자라 계보 기점 자격은 충분. 공급 관계로 계보 점수가 새는 것만 차단 |
| D4 | 상위권 진입 제한 | 없음(확인 수 병기만) | 철학 7축(네트워크 제외) **확인≥3=Tier A(확정), =2 B(잠정), ≤1 C(잠정·단일근거)**. 순위키 = (0.5·점수+0.5·구간 하한) × 게이트 × 리스크 × 신뢰계수(A 1.0 / B 0.9 / C 0.8). 증명 FAIL이면 A 불가. secret·lead·ai 의 '확인'은 **출처(src) 없으면 부분확인으로 강등** | 확인이 많을수록 불확실성이 줄어드는 것을 정렬에 반영. 구간 하한은 '최소 확인 N'과 같은 방향의 보수적 정렬 |
| D5 | critique 리스크 | 선점에서만 제외 | 비밀 조사 critique='확인'(비판이 맞음)이면 순위키 ×0.85 → Oracle, CoreWeave, Archer Aviation, Veritone, Palladyne AI, Joby Aviation | 틸 마피아의 핵심은 '남들이 모르는 진실'. 비판이 맞다면 그 진실이 틀렸다는 뜻이므로 감점 |
| D6 | SpaceX 상장 여부 | 비상장 취급(데이터) | **상장으로 정정**: 2026-06-11 공모가 $135·$75B 조달(옵션 후 총 $85.7B), 6/12 Nasdaq SPCX 거래, 평가 $1.77T(첫날 종가 $161). 출처 https://ir.spacex.com/updates/releases-details/2026/Space-Exploration-Technologies-Corp--Announces-Pricing-of-Initial-Public-Offering/default.aspx ●●●, https://www.reuters.com/world/musks-spacex-prices-record-75-billion-ipo-135-share-2026-06-11/ ●●●, https://www.cnbc.com/2026/06/11/spacex-raises-75-billion-in-record-setting-ipo-ahead-of-nasdaq-debut.html ●●○ | 사실 정정. 선점에서는 앵커 취급 |
| D7 | 선점 앵커 제외 | 발견레이어 gem/Anchor만 | gem/Anchor + **시총 ≥$100B(prices_20260929.json)** + SpaceX 수동. 자격 N8≥50 또는 직접 own/inv 확인 엣지, 철학 확인≥2(비네트워크)·mono 또는 claim 근거, 미반영 신호(claim 확인+3/부분+2, early+1, 낙폭≤−25 +1/≤−50 +2), FAIL·critique 제외. 확인 1축은 '관찰' 트랙 | 이미 시장이 아는 대형 앵커의 낙폭을 '선점'으로 오인하지 않기 |

유지(v2와 동일, [추측]): 철학 가중 mono25 secret20 sos15 lead15 para10 net10 ai5 gov0; 수축 prior 42·λ(1축)0.5·val 단독 상한 65; 게이트 임계 45/35, 계수 PASS1.0·WEAK0.9·COND0.85·FAIL0.6; 홉 감쇠 0.5; 확신 계수 l1.0/p0.6/u0.3; 유형 임계 25.

### 2-1. 계산에만 적용한 엣지 보강(데이터 파일은 미수정, 제안)

| 엣지 | 클래스·확신 | 근거 |
|---|---|---|
| baillie – spacex | hold·l | 13F 2026Q2 1위 $7.9B(7.2%) the13f.com ●●○ |
| baillie – nvidia | hold·l | 13F 2차 집계(philosophy_review §7) ●○○ |
| baillie – amazon | hold·l | 13F 2차 집계(philosophy_review §7) ●○○ |
| baillie – tesla | rel·p | Tesla 전량 매도(Scottish Mortgage 데이터팩) — 이력 엣지 ●●○ |
| ff – palantir | inv·p | Founders Fund의 Palantir 초기 투자 — 2차 서술 ●○○ |
| palantir – voyager | inv·p | Voyager CEO: Palantir는 초기 주주·Starlab 주주(2026Q2 콜) |
| e8vc – anduril | inv·l | 8VC 2019 Series B 합류~Series E 참여 https://www.anduril.com/news/anduril-raises-usd1-48-billion-in-series-e-funding ●●○ |
| e8vc – erebor | inv·l | Erebor $350M(2025-12, Lux 리드) 참여: 8VC https://traded.co/vc/deal/deal-333968/ ●○○ https://www.fintech.am/en/erebor/ ●○○ |
| e8vc – saronic | inv·p | 8VC 포트폴리오 목록(집계 사이트) |
| ff – erebor | inv·l | 동일 라운드에 Founders Fund 참여 ●○○ |
| thiel – erebor | inv·p | FF(Thiel) 표기뿐. 개인 직접 투자 근거 없음 |

자동 규칙: data.js 라벨에 13F/13G가 있는 inv 엣지는 'hold'로 재분류(예: thielmacro→xe, thielmacro→amazon, baillie→net).

## 3. v3 상위 15

| v3 | v2 | 기업 | Tier | 철학 pt(구간) | 확인 | 증명 게이트 | N8·유형 | 순위키 |
|---|---|---|---|---|---|---|---|---|
| 1 | 1 | Palantir | A | 100 (80–100) | 7/8 (철학 6/7) | PASS  | 97 계보형 | 89.6 |
| 2 | 2 | NVIDIA | A | 96 (77–97) | 5/8 (철학 4/7) | PASS  | 95 혼합 | 86.7 |
| 3 | 3 | SpaceX (xAI·X 포함) | A | 97 (77–97) | 5/8 (철학 4/7) | WEAK  | 99 혼합 | 78.4 |
| 4 | 6 | Anduril | A | 87 (69–89) | 5/8 (철학 4/7) | COND 대체 | 94 혼합 | 78.1 |
| 5 | 4 | HII (Huntington Ingalls) | A | 80 (64–84) | 4/8 (철학 4/7) | PASS  | 38 동맹형 | 71.8 |
| 6 | 5 | Tesla | A | 77 (62–82) | 4/8 (철학 3/7) | PASS  | 67 계보형 | 69.4 |
| 7 | 8 | Anthropic | B | 77 (61–81) | 3/8 (철학 2/7) | COND  | 88 혼합 | 52.7 |
| 8 | 7 | Voyager Technologies | B | 58 (58–58) | 2/8 (철학 2/7) | PASS  | 82 혼합 | 52.4 |
| 9 | 9 | SK하이닉스 | B | 68 (68–68) | 2/8 (철학 2/7) | COND  | 50 동맹형 | 51.6 |
| 10 | 16 | Nokia | C | 58 (58–58) | 2/8 (철학 1/7) | COND  | 75 혼합 | 39.1 |
| 11 | 15 | 삼성전자 | C | 56 (56–56) | 1/8 (철학 1/7) | COND  | 60 동맹형 | 38.1 |
| 12 | 10 | X-Energy | C | 52 (42–62) | 1/8 (철학 1/7) | PASS  | 19 공급·제휴형 | 37.7 |
| 13 | 17 | HD현대중공업 / HD현대 | C | 55 (55–55) | 1/8 (철학 1/7) | COND  | 53 동맹형 | 37.6 |
| 14 | 11 | Nebius | C | 61 (49–69) | 2/8 (철학 1/7) | COND  | 86 혼합 | 37.2 |
| 15 | 13 | Method Security | C | 59 (47–67) | 2/8 (철학 1/7) | COND  | 70 동맹형 | 36.0 |

Tier: A=철학 확인≥3(확정) B=2 C≤1(잠정). 순위키는 신뢰계수 포함.

## 4. v2 대비 변화 (|Δ순위|≥5) 와 이유

| v3 | v2 | 기업 | 철학 | 유형 | 변화 사유 |
|---|---|---|---|---|---|
| 10 | 16 | Nokia | 58 (58–58) | 혼합 | 확인 1/7 → 신뢰 ×0.8 |
| 16 | 24 | Saronic | 44 (35–80) | 계보형 | 게이트 ×0.85→×1.00(비상장 대체 증명) / 확인 2/7 → 신뢰 ×0.9 |
| 17 | 12 | Armada (Armada AI) | 59 (47–67) | 계보형 | N8 81→69(엣지 규칙·보강) / 확인 1/7 → 신뢰 ×0.8 |
| 19 | 29 | Varda Space | 42 (34–79) | 계보형 | N8 47→62(엣지 규칙·보강) / 게이트 ×0.85→×1.00(비상장 대체 증명) / 확인 2/7 → 신뢰 ×0.9 |
| 21 | 26 | Hadrian | 40 (32–77) | 혼합 | N8 61→44(엣지 규칙·보강) / 게이트 ×0.85→×1.00(비상장 대체 증명) / 확인 2/7 → 신뢰 ×0.9 |
| 24 | 33 | Scale AI | 39 (32–77) | 혼합 | 게이트 ×0.85→×1.00(비상장 대체 증명) / 확인 1/7 → 신뢰 ×0.8 |
| 28 | 21 | CoreWeave | 40 (40–40) | 혼합 | critique ×0.85 / 확인 1/7 → 신뢰 ×0.8 |
| 30 | 41 | Amazon | 32 (26–86) | 동맹형 | 철학 29→32 / N8 28→56(엣지 규칙·보강) / 확인 2/7 → 신뢰 ×0.9 |
| 31 | 39 | General Matter | 36 (29–74) | 계보형 | N8 47→62(엣지 규칙·보강) / 게이트 ×0.85→×1.00(비상장 대체 증명) / 확인 0/7 → 신뢰 ×0.8 |
| 33 | 42 | Ondas | 46 (46–46) | 동맹형 | 확인 2/7 → 신뢰 ×0.9 |
| 39 | 30 | Archer Aviation | 39 (39–39) | 동맹형 | N8 74→64(엣지 규칙·보강) / critique ×0.85 / 확인 1/7 → 신뢰 ×0.8 |
| 41 | 35 | Synopsys | 35 (28–78) | 동맹형 | N8 51→32(엣지 규칙·보강) / 확인 1/7 → 신뢰 ×0.8 |
| 48 | 55 | Red Cat | 26 (26–66) | 동맹형 | 확인 2/7 → 신뢰 ×0.9 |

상위15 진입: Nokia(v2 16→10), HD현대중공업 / HD현대(v2 17→13). 이탈: Armada (Armada AI)(v2 12→17), Nominal(v2 14→18).

## 5. 선점 후보 (v3, 앵커 제외 규칙 포함)

- **엄격 기준 충족 후보 없음**(상장·비상장 모두). v2에서 후보였던 Tesla는 시총 앵커로 제외, Armada·Method·Nominal은 철학 확인 1/7이라 '관찰'로 강등.

**상장 선점**
- 없음

**비상장 선점**
- 없음

**상장 관찰(확인 1/7, 1축 더 필요)**
- 없음

**비상장 관찰(확인 1/7, 1축 더 필요)**
- Method Security — 미반영 신호 1 (early), N8 70, 철학 확인 1/7, 직접 엣지 [['a16z', 'inv', 'l']]
- Armada (Armada AI) — 미반영 신호 1 (early), N8 69, 철학 확인 1/7, 직접 엣지 [['ff', 'inv', 'l']]
- Nominal — 미반영 신호 1 (early), N8 65, 철학 확인 1/7, 직접 엣지 [['ff', 'inv', 'l']]

제외 사유 분포: 
- 자격: 네트워크 근접 부족: 25건
- 철학 근거 부족: 14건
- 증명 게이트 미달: 10건
- 앵커/보석: 8건
- 미반영 신호 없음: 6건
- 앵커: 4건
- 비밀 critique: 3건
- 독점: 3건

앵커/보석(발견 레이어 gem·Anchor 티어)·시총 제외 기업: SpaceX (xAI·X 포함), Palantir, NVIDIA, 삼성전자, Oracle, Tesla, SK하이닉스, HD현대중공업 / HD현대, Nokia, HII (Huntington Ingalls), Voyager Technologies, Micron

## 6. 남은 이상치

- Nokia(10위): 철학 확인 1/7 단일 근거로 상위 15 — 신뢰 할인 후에도 잔류(점수 58, 구간 58–58)
- 삼성전자(11위): 철학 확인 1/7 단일 근거로 상위 15 — 신뢰 할인 후에도 잔류(점수 56, 구간 56–56)
- X-Energy(12위): 철학 확인 1/7 단일 근거로 상위 15 — 신뢰 할인 후에도 잔류(점수 52, 구간 42–62)
- HD현대중공업 / HD현대(13위): 철학 확인 1/7 단일 근거로 상위 15 — 신뢰 할인 후에도 잔류(점수 55, 구간 55–55)
- Nebius(14위): 철학 확인 1/7 단일 근거로 상위 15 — 신뢰 할인 후에도 잔류(점수 61, 구간 49–69)
- Method Security(15위): 철학 확인 1/7 단일 근거로 상위 15 — 신뢰 할인 후에도 잔류(점수 59, 구간 47–67)
- Oracle(22위): critique 리스크 ×0.85 적용에도 30위 안
- Centrus Energy(23위): 증명 FAIL(×0.6)인데 30위 안 — 철학 확인 4/7이 높음(독점·SoS 확인). 상반된 신호
- CoreWeave(28위): critique 리스크 ×0.85 적용에도 30위 안
- Erebor Bank(50위): N8 98로 네트워크는 최상위인데 철학 근거 미수집(0/7) — 순위가 근거 부재로 눌림(연구 큐 대상)
- PayPal(51위): N8 89로 네트워크는 최상위인데 철학 근거 미수집(0/7) — 순위가 근거 부재로 눌림(연구 큐 대상)
- Anduril: 비상장 대체 증명(val 10)으로 ×1.0 되어 4위(현행 1위·v2 6위). 대체 증명이 '계약 1축'에만 의존한다는 점이 한계.
- 비상장 소형 계보 기업(Saronic·Varda·Hadrian·Scale·GeneralMatter)은 D1로 게이트는 풀렸으나 철학 점수 자체가 낮아(구간 폭 큼) 10~30위 사이.
- N8 백분위 동률 구간(예: N8 5)이 많아 하위권 N8은 순위 정보가 약함.

## 7. 전체 순위

| v3 | v2 | 기업 | Tier | 철학 pt(구간) | 확인 | 증명 게이트 | N8·유형 | 순위키 |
|---|---|---|---|---|---|---|---|---|
| 1 | 1 | Palantir | A | 100 (80–100) | 7/8 (철학 6/7) | PASS  | 97 계보형 | 89.6 |
| 2 | 2 | NVIDIA | A | 96 (77–97) | 5/8 (철학 4/7) | PASS  | 95 혼합 | 86.7 |
| 3 | 3 | SpaceX (xAI·X 포함) | A | 97 (77–97) | 5/8 (철학 4/7) | WEAK  | 99 혼합 | 78.4 |
| 4 | 6 | Anduril | A | 87 (69–89) | 5/8 (철학 4/7) | COND 대체 | 94 혼합 | 78.1 |
| 5 | 4 | HII (Huntington Ingalls) | A | 80 (64–84) | 4/8 (철학 4/7) | PASS  | 38 동맹형 | 71.8 |
| 6 | 5 | Tesla | A | 77 (62–82) | 4/8 (철학 3/7) | PASS  | 67 계보형 | 69.4 |
| 7 | 8 | Anthropic | B | 77 (61–81) | 3/8 (철학 2/7) | COND  | 88 혼합 | 52.7 |
| 8 | 7 | Voyager Technologies | B | 58 (58–58) | 2/8 (철학 2/7) | PASS  | 82 혼합 | 52.4 |
| 9 | 9 | SK하이닉스 | B | 68 (68–68) | 2/8 (철학 2/7) | COND  | 50 동맹형 | 51.6 |
| 10 | 16 | Nokia | C | 58 (58–58) | 2/8 (철학 1/7) | COND  | 75 혼합 | 39.1 |
| 11 | 15 | 삼성전자 | C | 56 (56–56) | 1/8 (철학 1/7) | COND  | 60 동맹형 | 38.1 |
| 12 | 10 | X-Energy | C | 52 (42–62) | 1/8 (철학 1/7) | PASS  | 19 공급·제휴형 | 37.7 |
| 13 | 17 | HD현대중공업 / HD현대 | C | 55 (55–55) | 1/8 (철학 1/7) | COND  | 53 동맹형 | 37.6 |
| 14 | 11 | Nebius | C | 61 (49–69) | 2/8 (철학 1/7) | COND  | 86 혼합 | 37.2 |
| 15 | 13 | Method Security | C | 59 (47–67) | 2/8 (철학 1/7) | COND  | 70 동맹형 | 36.0 |
| 16 | 24 | Saronic | B | 44 (35–80) | 2/8 (철학 2/7) | COND 대체 | 80 계보형 | 35.9 |
| 17 | 12 | Armada (Armada AI) | C | 59 (47–67) | 2/8 (철학 1/7) | COND  | 69 계보형 | 35.9 |
| 18 | 14 | Nominal | C | 58 (47–67) | 2/8 (철학 1/7) | COND  | 65 계보형 | 35.6 |
| 19 | 29 | Varda Space | B | 42 (34–79) | 3/8 (철학 2/7) | COND 대체 | 62 계보형 | 34.1 |
| 20 | 18 | LG에너지솔루션 | C | 53 (42–62) | 1/8 (철학 1/7) | COND  | 24 공급·제휴형 | 32.4 |
| 21 | 26 | Hadrian | B | 40 (32–77) | 2/8 (철학 2/7) | COND 대체 | 44 혼합 | 32.3 |
| 22 | 20 | Oracle | B | 45 (45–45) | 2/8 (철학 2/7) | WEAK  | 47 동맹형 | 30.8 |
| 23 | 19 | Centrus Energy | C | 70 (56–76) | 4/8 (철학 4/7) | FAIL  | 38 동맹형 | 30.4 |
| 24 | 33 | Scale AI | C | 39 (32–77) | 2/8 (철학 1/7) | COND 대체 | 91 혼합 | 28.4 |
| 25 | 22 | OpenAI | C | 46 (37–82) | 2/8 (철학 1/7) | COND  | 93 혼합 | 28.1 |
| 26 | 27 | LG CNS | C | 41 (41–66) | 1/8 (철학 1/7) | COND  | 38 동맹형 | 28.1 |
| 27 | 23 | Crusoe | C | 46 (37–82) | 2/8 (철학 1/7) | COND  | 91 혼합 | 28.0 |
| 28 | 21 | CoreWeave | C | 40 (40–40) | 2/8 (철학 1/7) | PASS  | 75 혼합 | 27.2 |
| 29 | 25 | 현대자동차그룹 | C | 44 (35–55) | 1/8 (철학 1/7) | COND  | 28 동맹형 | 27.0 |
| 30 | 41 | Amazon | B | 32 (26–86) | 2/8 (철학 2/7) | PASS  | 56 동맹형 | 25.9 |
| 31 | 39 | General Matter | C | 36 (29–74) | 1/8 (철학 0/7) | COND 대체 | 62 계보형 | 25.8 |
| 32 | 28 | Intel | C | 59 (48–68) | 2/8 (철학 1/7) | FAIL  | 75 혼합 | 25.7 |
| 33 | 42 | Ondas | B | 46 (46–46) | 2/8 (철학 2/7) | FAIL  | 38 동맹형 | 25.0 |
| 34 | 31 | Coherent | C | 41 (32–82) | 2/8 (철학 1/7) | COND  | 75 혼합 | 24.9 |
| 35 | 32 | Lumentum | C | 41 (32–82) | 2/8 (철학 1/7) | COND  | 75 혼합 | 24.9 |
| 36 | 36 | NAVER | C | 38 (30–75) | 1/8 (철학 1/7) | COND  | 28 동맹형 | 23.2 |
| 37 | 37 | Figure AI | C | 38 (30–75) | 1/8 (철학 0/7) | COND  | 75 혼합 | 23.0 |
| 38 | 34 | Foxconn | C | 38 (30–80) | 1/8 (철학 1/7) | COND  | 50 동맹형 | 23.0 |
| 39 | 30 | Archer Aviation | C | 39 (39–39) | 1/8 (철학 1/7) | COND  | 64 동맹형 | 22.5 |
| 40 | 38 | Rackspace Technology | C | 36 (29–79) | 1/8 (철학 1/7) | COND  | 38 동맹형 | 22.0 |
| 41 | 35 | Synopsys | C | 35 (28–78) | 1/8 (철학 1/7) | COND  | 32 동맹형 | 21.6 |
| 42 | 40 | Panasonic | C | 34 (27–77) | 1/8 (철학 1/7) | COND  | 24 공급·제휴형 | 20.9 |
| 43 | 43 | TWG Global | C | 32 (25–70) | 1/8 (철학 1/7) | COND  | 55 동맹형 | 19.5 |
| 44 | 45 | Veritone | B | 41 (41–41) | 2/8 (철학 2/7) | FAIL  | 11 공급·제휴형 | 18.9 |
| 45 | 44 | KT | C | 30 (24–84) | 1/8 (철학 1/7) | COND  | 38 동맹형 | 18.2 |
| 46 | 46 | Hims & Hers Health | C | 26 (21–86) | 1/8 (철학 0/7) | WEAK  | 81 계보형 | 16.7 |
| 47 | 48 | Nautilus Biotechnology | C | 33 (33–78) | 2/8 (철학 1/7) | FAIL  | 58 동맹형 | 16.0 |
| 48 | 55 | Red Cat | B | 26 (26–66) | 2/8 (철학 2/7) | FAIL  | 38 동맹형 | 14.2 |
| 49 | 47 | Tempus AI | C | 23 (18–83) | 1/8 (철학 1/7) | COND  | 5 공급·제휴형 | 13.8 |
| 50 | 49 | Erebor Bank | C | 22 (17–77) | 1/8 (철학 0/7) | COND  | 98 혼합 | 13.2 |
| 51 | 50 | PayPal | C | 20 (16–76) | 1/8 (철학 0/7) | COND  | 89 계보형 | 12.5 |
| 52 | 53 | Recursion Pharmaceuticals | C | 28 (23–83) | 1/8 (철학 1/7) | FAIL  | 28 동맹형 | 12.3 |
| 53 | 51 | The Boring Company | C | 20 (16–76) | 1/8 (철학 0/7) | COND  | 84 계보형 | 12.2 |
| 54 | 52 | Neuralink | C | 20 (16–76) | 1/8 (철학 0/7) | COND  | 84 계보형 | 12.2 |
| 55 | 54 | ImmunityBio | C | 16 (13–78) | 0/8 (철학 0/7) | PASS  | 5 공급·제휴형 | 11.7 |
| 56 | 56 | Polymarket | C | 18 (14–74) | 1/8 (철학 0/7) | COND  | 67 계보형 | 10.9 |
| 57 | 58 | Butterfly Network | C | 16 (13–78) | 0/8 (철학 0/7) | WEAK  | 5 공급·제휴형 | 10.6 |
| 58 | 59 | MiNK Therapeutics | C | 16 (13–78) | 0/8 (철학 0/7) | COND  | 5 공급·제휴형 | 10.0 |
| 59 | 60 | Micron | C | 16 (12–88) | 0/8 (철학 0/7) | COND  | 50 동맹형 | 9.6 |
| 60 | 61 | TSMC | C | 16 (12–88) | 0/8 (철학 0/7) | COND  | 50 동맹형 | 9.6 |
| 61 | 57 | Palladyne AI | C | 23 (23–23) | 1/8 (철학 1/7) | FAIL  | 31 동맹형 | 9.4 |
| 62 | 62 | Joby Aviation | C | 15 (15–70) | 1/8 (철학 1/7) | COND  | 28 동맹형 | 8.8 |
| 63 | 63 | 현대로템 | C | 12 (12–82) | 0/8 (철학 0/7) | COND  | 21 동맹형 | 8.2 |
| 64 | 64 | AbCellera Biologics | C | 16 (13–78) | 0/8 (철학 0/7) | FAIL  | 5 공급·제휴형 | 7.0 |
| 65 | 65 | Applied Digital | C | 11 (9–84) | 0/8 (철학 0/7) | COND  | 12 동맹형 | 6.7 |
| 66 | 66 | Rocket Lab | C | 10 (8–83) | 0/8 (철학 0/7) | WEAK  | 5 공급·제휴형 | 6.5 |
| 67 | 67 | AST SpaceMobile | C | 10 (8–83) | 0/8 (철학 0/7) | COND  | 5 공급·제휴형 | 6.1 |
| 68 | 68 | Coinbase | C | 7 (6–96) | 1/8 (철학 0/7) | COND  | 58 동맹형 | 4.4 |
| 69 | 69 | BigBear.ai | C | 10 (8–83) | 0/8 (철학 0/7) | FAIL  | 5 공급·제휴형 | 4.3 |
| 70 | 71 | Cloudflare | C | 6 (5–95) | 0/8 (철학 0/7) | COND  | 45 동맹형 | 3.5 |
| 71 | 70 | Satellogic | C | 5 (4–94) | 0/8 (철학 0/7) | COND  | 38 동맹형 | 2.9 |
| 72 | 72 | 대한항공 | C | 3 (2–92) | 0/8 (철학 0/7) | COND  | 21 동맹형 | 1.6 |
| 73 | 73 | NASA | C | 2 (2–92) | 0/8 (철학 0/7) | COND  | 16 공급·제휴형 | 1.3 |
| 74 | 74 | T-Mobile | C | 2 (2–92) | 0/8 (철학 0/7) | COND  | 16 공급·제휴형 | 1.3 |
| 75 | 75 | United Airlines | C | 2 (2–92) | 0/8 (철학 0/7) | COND  | 16 공급·제휴형 | 1.3 |
| 76 | 76 | Generate Biomedicines | C | 2 (1–91) | 0/8 (철학 0/7) | COND  | 14 동맹형 | 1.1 |

## 8. 한계

- 모든 가중·임계·계수는 [추측]이며 위임 판단 결과임. 민감도(특히 신뢰계수 0.9/0.8, 비상장 val≥6)를 바꾸면 5~30위가 바뀜.
- 엣지 데이터는 연구량 편향(Huang·Karp·8VC·Baillie 쪽 과소). 오버라이드 엣지는 제안이며 일부는 2차 출처(●●○~●○○).
- Thiel Macro 13F 수치는 HolderBook·Quiver 등 2차. SpaceX·X-Energy IPO 수치는 1차(●●●)와 보도 혼합.
- 증명 축은 앱 proofScore 기준: 비상장·한국 상장사(DART) 재무 입력 공백, 대체 증명은 계약 축 하나.
- secret/lead/ai 무출처 '확인' 강등은 lens_data.js의 src 필드 기준(실제로 영향받는 것은 Voyager 비밀 축, NVIDIA AI 축 등 소수).
- 코드·데이터·앱 미수정, 빌드·커밋·푸시 없음. 재현: research/tools/analysis_v3_bundle.tgz 의 ranking_v3.py.