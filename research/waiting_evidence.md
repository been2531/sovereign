# 평가 대기 종목 1차 출처 리서치 (PR #20 누적 문서)

- 기준: PR #21 규칙(평가 완료 = 관찰 아님 AND 확인 축 ≥2 AND 철학 커버리지 ≥45%). **순위 대상 75개 중 평가 완료 19→36, 평가 대기 56→39** (이 문서 생성 시점).
- 표기: 확인 / 부분확인 / 불리 / 미확인. 표의 “앱 계산”은 PR #21 로직으로 계산한 8축 상태이고 `network`는 그래프 파생(이번에 손대지 않음). 점수·로직 무변경.
- 출처 등급: 1차 = SEC/DART/USAspending/회사 IR·PR/공식 문서, 2차 = 언론·위키백과·집계 사이트(문장에 명시).

## 요약

| 기업 | 배치 | 확인 N/8 (전→후) | 평가 대기→(후) | 철학점수 전→후 | 비고(얇은 이유) |
|---|---|---|---|---|---|
| cohr | B1 (P1 잔여 4) | 1→1 | 관찰→관찰(점수 미산정) | 37.9→47.3 | 관찰(점수 미산정)이라 확인 축이 늘어도 순위 진입 불가 — 보고서 c/sc 부여는 소유자 결정. mono 확인엔 c.m≥4 필요 |
| lite | B1 (P1 잔여 4) | 1→1 | 관찰→관찰(점수 미산정) | 37.9→47.3 | 위와 동일. 미 정부 조달은 소액뿐 |
| rcat | B1 (P1 잔여 4) | 2→2 | 관찰→평가 완료 | 24.8→39.8 | 근거 도출 점수 2.00(범위 2.00~3.50)로 순위 진입 — 확인 2/8; 앱 DIL(희석)이 리더 축 자동 하향 |
| satl | B1 (P1 잔여 4) | 0→2 | 관찰→관찰(점수 미산정) | 2.9→24.8 | 관찰(점수 미산정). 독점·SoS 근거 없음, para 미작성 |
| pdyn | B2 (US 상장·평가 대기 7) | 1→2 | 대기→평가 완료 | 25.9→25.9 | 정부 계약은 R&D 소액·구 Sarcos 법인 수령(대조 필요). 리더 축은 앱 DIL(희석 감점)로 불리 유지 |
| xe | B2 (US 상장·평가 대기 7) | 1→2 | 대기→평가 완료 | 54.3→63.6 | SBC 급증(매출 45%)·IPO 직후 — 지분 25%는 SC 13G 발췌 기준 |
| coreweave | B2 (US 상장·평가 대기 7) | 1→1 | 대기→대기 | 37.8→37.8 | 확인 가능한 두 번째 축 없음: 정부 계약 0건, 리더 축은 앱 DIL로 불리, mono/sos는 보고서 점수 의존 |
| nebius | B2 (US 상장·평가 대기 7) | 1→2 | 대기→평가 완료 | 58.9→68.3 | 20-F/6-K 파일러라 SBC·주식 수 수치 미추출, 지분(52% 의결권)은 20-F 발췌 기준 |
| intel | B2 (US 상장·평가 대기 7) | 1→2 | 대기→평가 완료 | 56.7→56.7 | 정부 자금은 지분 투자(Secure Enclave)이며 상용 조달 아님 — 해석 여지. 리더(Tan)는 비창업자 |
| nokia | B2 (US 상장·평가 대기 7) | 1→2 | 대기→평가 완료 | 55.3→55.3 | 미 정부 계약은 R&D·실증 소액 합계 약 $6,400만, AI-RAN 매출은 2027 이후 전망 |
| paypal | B2 (US 상장·평가 대기 7) | 1→1 | 대기→대기 | 20.8→20.8 | 확인 가능한 두 번째 축 없음 — 정부 0건, 비창업 CEO, para b(경제 변화 수치) 없음. 자사주 매입으로 희석은 오히려 감소 |
| generalmatter | B3 (비상장·평가 대기 7) | 0→2 | 대기→평가 완료 | 36→42.3 | 비상장: 지분·재무 미공개(Form D 0건). 확인 근거는 DOE 의무부담 $9억(마일스톤 기반) — 지급·매출 전 |
| figure | B3 (비상장·평가 대기 7) | 1→1 | 대기→대기 | 41→41 | 비상장: Form D(시리즈B)·회사 PR만, 미 정부 계약 0건, 지분·재무 미공개 |
| twg | B3 (비상장·평가 대기 7) | 1→1 | 대기→대기 | 32.9→32.9 | 1차 공시·정부 계약 모두 없음(Form D 0건). 제휴는 공동 발표문뿐, 당국 조사 보도(2차) 리스크 |
| erebor | B3 (비상장·평가 대기 7) | 1→1 | 대기→대기 | 21.5→21.5 | Form D·OCC/FDIC 승인만 확인 — 정부 조달 해당 없음, 영업 실적 미공개 |
| neuralink | B3 (비상장·평가 대기 7) | 1→1 | 대기→대기 | 20.3→20.3 | Form D(임원·모집액)만 1차, 재무·지분 비공개, 정부 조달 0건(FDA 임상 참여는 규제 절차) |
| boring | B3 (비상장·평가 대기 7) | 1→1 | 대기→대기 | 20.3→20.3 | Form D(모집액·임원)만 1차, 가치 $230억은 2차 단일, 연방 조달 0건 |
| polymarket | B3 (비상장·평가 대기 7) | 0→0 | 대기→대기 | 18.3→18.3 | Form D(Blockratize Inc.)만 1차, 재무·규제상태 미확인, 정부 조달 0건 |
| hd | B4 (한국 상장·평가 대기 — USAspending/KRX 1차 보강) | 1→2 | 대기→평가 완료 | 56.7→56.7 | 미 정부 계약은 해군 함정 정비(MSRA) $3,710만 — 신조 계약 아님. 지분·재무는 DART 원문 미열람 |
| naver | B4 (한국 상장·평가 대기 — USAspending/KRX 1차 보강) | 1→1 | 대기→대기 | 37.3→37.3 | NVIDIA $10억 지분 투자는 KRX 공시로 확인했지만 미 정부 계약 없음(한국 기업). 이해진 3.7%는 반기보고서 인용 보도(2차). 두 번째 확인 축 없 |
| kt | B4 (한국 상장·평가 대기 — USAspending/KRX 1차 보강) | 1→1 | 대기→대기 | 27.9→27.9 | 재심(소유자 결정, 엄격 규칙 복원): 미 육군 임차회선 3건 약 $1,524만은 상용 통신 서비스라 부분확인(line) → 확인 1/8(패러다임만)·평가 대기. |
| samsung | B4 (한국 상장·평가 대기 — USAspending/KRX 1차 보강) | 1→1 | 대기→대기 | 57.1→57.1 | 미 정부 조달은 소액 상용(복합기 임차), CHIPS $47.45억은 보조금이라 제외. 지분·재무·희석은 DART 원문 미열람 |
| lges | B4 (한국 상장·평가 대기 — USAspending/KRX 1차 보강) | 1→1 | 대기→대기 | 54.8→54.8 | Tesla $43억 계약은 KRX 공시 보도 인용(원문 미열람), 미 정부 조달 없음 |
| kal | B4 (한국 상장·평가 대기 — USAspending/KRX 1차 보강) | 0→1 | 관찰→관찰(점수 미산정) | 5.8→5.8 | 미 공군 MRO 계약은 확인되나 Anduril 건은 시연 단계; 보고서 점수 없음(관찰 노드 — 순위 불가) |
| amazon | B5 (미국 상장 — 관찰 노드, SEC XBRL·USAspending·SDA) | 2→4 | 관찰→평가 완료 | 30.4→42.9 | 재심: 평가 완료·근거 도출 점수 1.25(범위 1.25~4.00; SoS 근거 없음). 확인 4/8(정부·패러다임·리더·AI). 설비투자 TTM $1,730억· |
| bbai | B5 (미국 상장 — 관찰 노드, SEC XBRL·USAspending·SDA) | 1→1 | 관찰→관찰(점수 미산정) | 9.4→9.4 | 순위 불가(관찰 노드). ORION 의무부담 $606만뿐이고 희석 +65%·현금 $3,630만. 창업자 아님 |
| rklb | B5 (미국 상장 — 관찰 노드, SEC XBRL·USAspending·SDA) | 0→2 | 관찰→관찰(점수 미산정) | 9.4→18.8 | 순위 불가(관찰 노드). 확인 근거는 SDA OTA $5.15억·Beck 7.51%(13D/A 발췌) — 희석 +30% 병기 |
| asts | B5 (미국 상장 — 관찰 노드, SEC XBRL·USAspending·SDA) | 0→1 | 관찰→관찰(점수 미산정) | 9.4→18.8 | 순위 불가(관찰 노드). SDA OTA $3,000만 시연, 상용 매출 전; SBC·CapEx 급증; Avellan 지분은 13D/A 발췌 |
| joby | B5 (미국 상장 — 관찰 노드, SEC XBRL·USAspending·SDA) | 1→2 | 관찰→평가 완료 | 14.8→37.3 | 근거 도출 점수 2.00(범위 2.00~3.50)로 순위 진입 — 확인 2/8(패러다임·리더); 상업 매출 전 |
| apld | B5 (미국 상장 — 관찰 노드, SEC XBRL·USAspending·SDA) | 0→1 | 관찰→관찰(점수 미산정) | 10.8→20.2 | 순위 불가(관찰 노드). 미 정부 계약 0건; SBC 10배 증가·희석 +30%·Cummins 지분 질권 |
| micron | B5 (미국 상장 — 관찰 노드, SEC XBRL·USAspending·SDA) | 0→2 | 관찰→평가 완료 | 14.2→48.6 | 재심(2026-10-03): 평가 완료·근거 도출 점수 2.00(범위 2.00~3.50). 확인 2/8(패러다임·AI). 정부=CHIPS 보조금(부분), 리더=부 |
| tem | B6 (바이오·AI 소프트웨어 관찰 노드 8) | 1→3 | 관찰→관찰(점수 미산정) | 23.1→32.5 | 순위 불가(관찰 노드). gov 확인(NIH·VA 약 $6,300만)·lead 확인(24.0%) 이나 SBC·적자; 주식 수 태그 오표기로 희석률 미산출 |
| ibrx | B6 (바이오·AI 소프트웨어 관찰 노드 8) | 0→1 | 관찰→관찰(점수 미산정) | 15.6→25 | 순위 불가(관찰 노드). 미 정부 계약 0건; 지배주주 62.5~64.8%에 희석 +20%·현금 $7,570만 |
| rxrx | B6 (바이오·AI 소프트웨어 관찰 노드 8) | 1→1 | 관찰→관찰(점수 미산정) | 27.9→27.9 | 순위 불가(관찰 노드). 미 정부 기록은 2016 NIH $161만뿐; 희석·적자; 창업자 지분 미확인 |
| abcl | B6 (바이오·AI 소프트웨어 관찰 노드 8) | 0→0 | 관찰→관찰(점수 미산정) | 15.6→15.6 | 순위 불가(관찰 노드). 정부 기록은 2018 보조금·2022 소액 계약뿐; 창업자 지분 미확인 |
| bfly | B6 (바이오·AI 소프트웨어 관찰 노드 8) | 0→0 | 관찰→관찰(점수 미산정) | 15.6→15.6 | 순위 불가(관찰 노드). 정부 구매는 건당 소액; 창업자 지분 미확인 |
| genb | B6 (바이오·AI 소프트웨어 관찰 노드 8) | 0→0 | 관찰→관찰(점수 미산정) | 1.6→1.6 | 순위 불가(관찰 노드). 상장 직후(2026) — 정부 계약 0건, NVIDIA 보유는 2차 집계(13F 원문 미대조) |
| inkt | B6 (바이오·AI 소프트웨어 관찰 노드 8) | 1→1 | 관찰→관찰(점수 미산정) | 21.9→21.9 | 순위 불가(관찰 노드). NIH 소액 보조금 $61만뿐; 현금 $880만 소규모 재무 |
| snps | B6 (바이오·AI 소프트웨어 관찰 노드 8) | 1→1 | 관찰→관찰(점수 미산정) | 36.8→36.8 | 순위 불가(관찰 노드). 미 정부는 소액 라이선스 구매뿐(대형 계약 없음); 리더 지분 미확인 |
| tmobile | B7 (Starlink/Palantir/NVIDIA 연결 관찰 노드 6) | 0→1 | 관찰→관찰(점수 미산정) | 2.9→27.9 | 재심(엄격 규칙): DISA·VA 통신 서비스 계약(약 $3.07억, 상용 서비스)은 부분확인(line) → 확인 1/8(패러다임만)·관찰 노드 유지, 도출 점수 |
| united | B7 (Starlink/Palantir/NVIDIA 연결 관찰 노드 6) | 0→1 | 관찰→관찰(점수 미산정) | 2.9→24.8 | 재심(엄격 규칙): USTRANSCOM CRAF 항공수송($1,318만 3건)은 상용 서비스라 부분확인(line) → 확인 1/8(패러다임만)·관찰 노드 유지,  |
| rxt | B7 (Starlink/Palantir/NVIDIA 연결 관찰 노드 6) | 1→1 | 관찰→관찰(점수 미산정) | 34.2→34.2 | 재심: 확인 1/8(패러다임) 유지 — 미 정부 직접 계약 0건(2Q26 8-K의 “경쟁 입찰 연방 국방 사업”은 계약명·금액 없음), Palantir 제휴 매출 |
| tsmc | B7 (Starlink/Palantir/NVIDIA 연결 관찰 노드 6) | 1→2 | 관찰→평가 완료 | 20.5→48.6 | 재심: 평가 완료·2.00(2.00~3.50). 확인 2/8(패러다임·AI; HPC 66%는 AI 단독 아님). 20-F 외국 발행인이라 SBC·희석 미추출, 리 |
| foxconn | B7 (Starlink/Palantir/NVIDIA 연결 관찰 노드 6) | 1→2 | 관찰→평가 완료 | 36.1→48.6 | 재심: 평가 완료·2.00(2.00~3.50). 확인 2/8(패러다임·AI; Hon Hai 2Q26 IR). 미 정부 계약 0건, 대만 공시 재무 미추출, AI  |
| panasonic | B7 (Starlink/Palantir/NVIDIA 연결 관찰 노드 6) | 1→1 | 관찰→관찰(점수 미산정) | 36.1→36.1 | 재심: 확인 1/8(패러다임)에서 못 올라감. AI=부분(데이터센터 축전 매출 증가는 요약 인용·금액 미확인), 정부 계약 0건(DEA 복사기 $1.2만뿐), 일 |
| method | B8 (근거 도출 점수 적용 — P1·기타 관찰 노드) | 2→2 | 관찰→평가 완료 | 58.9→58.9 | 근거 도출 점수 1.20(범위 1.20~2.70)로 순위 진입 — 확인 2/8(정부·패러다임); 독점 m·매출 미확인 (상세 8축은 research/p1_batc |
| nominal | B8 (근거 도출 점수 적용 — P1·기타 관찰 노드) | 3→3 | 관찰→평가 완료 | 59.7→59.7 | 근거 도출 점수 1.20(범위 1.20~2.70)로 순위 진입 — 확인 3/8; Anduril 사용은 회사 보도 인용 (상세: research/p1_batch_2 |
| veri | B8 (근거 도출 점수 적용 — P1·기타 관찰 노드) | 2→2 | 관찰→평가 완료 | 41.4→41.4 | 근거 도출 점수 1.00(범위 1.00~5.00; 접근 점수만)로 순위 진입 — 확인 2/8; going concern·전환사채 위험, Palantir 경쟁 발언 |
| coinbase | B8 (근거 도출 점수 적용 — P1·기타 관찰 노드) | 3→3 | 관찰→평가 완료 | 50→50 | 근거 도출 점수 1.00(범위 1.00~5.00; 접근 점수만)로 순위 진입 — 확인 3/8 (상세: research/p1_batch_20261003.md) |

## 배치 B1 (P1 잔여 4)

### cohr

- **관계·리더·네트워크**: NVIDIA 광학 파트너(Huang 노드). 1차(Coherent 8-K 2026-03-02): NVIDIA가 보통주 7,788,161주를 주당 $256.80, 총 $20억 현금에 사모 인수(Securities Act 4(a)(2)). NVIDIA PR: 다년 비독점 협약 + 고급 레이저·광 네트워킹 제품의 “multibillion” 구매 약정 및 향후 용량 접근권(정확한 금액 미공개); 투자금은 R&D·증설·미국 제조에 사용. CEO Jim Anderson(2024-06-03 취임, 전 Lattice CEO — 회사 PR). 스크린: Palantir·Musk 대립 증거 없음(2026-10-03 검색). Thiel·Founders Fund 직접 연결 미확인.
- **리더**: Jim Anderson(CEO·이사 (2024-06-03~))
- **리더 축 근거**: [부분확인] Jim Anderson CEO·이사(2024-06-03~, 전 Lattice CEO — 회사 PR). 비창업자·임원 지분은 미확인(DEF 14A 미열람)
- **미 정부 계약**: 미 연방: USAspending 수령인 “Coherent Corp”(구 II-VI) 보조금 — 공군 SiC 기판 개발 $2,080만(2017-04, FA86501721727)·에너지부 황 음극 배터리 $359만(2024-06, DEEE0011163). 최근 3년 계약(procurement)은 검색 0건(“Coherent Technical Services”는 별개 회사라 제외). 2025-08-13 항공우주·방산(A&D) 사업을 Advent에 $4억에 매각 합의(회사 PR) → FY26 1Q 중 완료로 실적 발표에 반영 — 방산 직접 노출은 줄어듦. 산업 검증: NVIDIA 구매 약정·$20억.
- **정부 축 인코딩**: stage=ind · NVIDIA 구매 약정·$20억 · 미 연방 조달 0건
- **희석/SBC/CapEx·재무**: FY2026(2026-06-30, 10-K): 매출 $71.2억(+22.5%; 데이터센터·통신 $52.7억), 순이익 $8.05억, SBC $1.87억(매출 2.6%), CapEx $11.0억(매출 15.5%; FY25 $4.4억), 영업현금흐름 $7,950만(FY25 $6.34억) → CapEx가 영업현금을 크게 웃돎. 주식 수 1.554억(2025-05)→1.958억(2026-08) +26% — 이 중 NVIDIA 사모 779만주(약 5%), 나머지 증가분의 원인은 미확인. 장기부채 $32.2억(전년 $37.4억에서 감소), 현금 $11.6억. 점수·가격 미산정.
- **플래그**: CapEx>영업현금 · 주식 수 +26% · NVIDIA $20억 지분
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03). 방산(A&D) 사업 2025-09 매각 → 방산 노출 축소
- **마일스톤(약속 vs 실적)**: cohr-1 분기 가이던스 사슬(달성), cohr-2 A&D 매각(달성), cohr-3 FY27 1Q 가이던스, cohr-4 NVIDIA 약정(진행중)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | 광트랜시버·레이저 — AI 팩토리 광학층(§11·NVIDIA 협약) — 독점 점수는 별도 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 부분확인 | Jim Anderson CEO·이사(2024-06-03~, 전 Lattice CEO — 회사 PR). 비창업자·임원 지분은 미확인(DEF 14A 미열람) |
| 패러다임 | 확인 | 기술 변화: 데이터센터 광트랜시버·레이저 — AI 팩토리 광학층(§11·NVIDIA 협약) · 산업 경제·유통 변화: NVIDIA 다년 광학 공급·구매 약정으로 AI 네트워킹 유통이 묶임(2026-03) — 약정액 미공개 · 단계: 상장 · 초기 아님 |
| 네트워크(파생) | 부분확인 | 접근권 53 (계보 0 · 동맹 83) · 별칭 경유 Huang≡NVIDIA · Huang · 광학 전략 투자 20억 달러 (2026-03-02) |
| AI 가속 | 부분확인 | NVIDIA 다년 광학 협약·20억 투자 + 수십억 규모 구매 약정(2026-03-02). AI 팩토리 광네트워킹. 약정액·효과 수치는 미확인 |
| 정부·산업 | 부분확인 | NVIDIA 구매 약정·$20억 · 미 연방 조달 0건 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: NVIDIA 구매 약정의 정확한 금액 · 주식 수 +26% 중 NVIDIA 외 증가 원인(10-K 주석) · 임원 지분(DEF 14A 미열람) · 영업현금 급감 원인(운전자본 추정, 미확인) · 점수·가격
- **출처**: [1](https://www.sec.gov/Archives/edgar/data/820318/000119312526084366/d42735d8k.htm) [2](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-and-Coherent-Announce-Strategic-Partnership-to-Develop-Optics-Technology-to-Scale-Next-Generation-Data-Center-Architecture/default.aspx) [3](https://www.coherent.com/news/press-releases/fourth-quarter-and-fiscal-year-2026-results) [4](https://www.sec.gov/Archives/edgar/data/820318/000082031826000020/iivi-20260630.htm) [5](https://www.coherent.com/news/press-releases/coherent-announces-agreement-to-sell-aerospace-and-defense-business-to-advent) [6](https://www.coherent.com/news/press-releases/coherent-appoints-jim-anderson-as-chief-executive-officer) [7](https://www.usaspending.gov/award/ASST_NON_FA86501721727_097) [8](https://www.usaspending.gov/award/ASST_NON_DEEE0011163_089)
- **얇은 이유**: 관찰(점수 미산정)이라 확인 축이 늘어도 순위 진입 불가 — 보고서 c/sc 부여는 소유자 결정. mono 확인엔 c.m≥4 필요

### lite

- **관계·리더·네트워크**: NVIDIA 광학 파트너(Huang 노드). 1차(Lumentum 8-K 2026-03-02): NVIDIA가 Series A 전환우선주 2,876,415주를 주당 $695.31, 총 $20억 현금에 인수(보통주로 1:1 전환 가능, 이사 선임 투표 제외 의결권). NVIDIA PR: 고급 레이저 부품 “multibillion” 구매 약정 + 용량 접근권(금액 미공개); 투자금은 R&D·증설·미국 신규 팹. CEO Michael Hurlston(2025-02-07 취임, 전임 Alan Lowe — 회사 PR). 스크린: Palantir·Musk 대립 증거 없음(2026-10-03 검색). Thiel·Founders Fund 직접 연결 미확인.
- **리더**: Michael Hurlston(사장·CEO·이사 (2025-02-07~))
- **리더 축 근거**: [부분확인] Michael Hurlston CEO·이사(2025-02-07~, 전임 Alan Lowe — 회사 PR). 비창업자·임원 지분은 미확인(DEF 14A 미열람)
- **미 정부 계약**: 미 연방: USAspending 수령인 “Lumentum” 계약 — 해군 Refurbishment $198만(2022-03-21, N0016422FS023)·$8만(2022-07)·NASA 평가 키트 $3만(2024-08)뿐. 최근 대형 조달 없음. 산업 검증: NVIDIA 구매 약정·$20억 우선주.
- **정부 축 인코딩**: stage=ind · NVIDIA 구매 약정·$20억 · 미 연방 조달 소액
- **희석/SBC/CapEx·재무**: FY2026(2026-06-27, 10-K·실적 PR 2026-08-11): 매출 $30.14억(+83%; 4Q $10.06억 +109%), GAAP 순손실 $69.4억 — 전환사채 일부 주식 전환(equitization)에 따른 $78억 비현금 부채 소멸 손실 때문(회사 PR); 비GAAP 순이익은 흑자. 영업이익 $5.25억·SBC $1.70억(매출 5.6%)·CapEx $4.51억(매출 15.0%; FY25 $2.31억)·영업현금 $7.51억. 주식 수 6,940만(2025-04)→8,970만(2026-08) +29%(전환 반영) + NVIDIA 전환우선주 287.6만주(1:1 전환 가능, 별도). 현금 $20.4억. 1Q FY27 가이던스 매출 $12.25~12.75억. 점수·가격 미산정.
- **플래그**: 주식 수 +29% · 전환사채 전환 손실 $78억(비현금) · NVIDIA $20억 전환우선주
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: lite-1 NVIDIA 약정(진행중), lite-2 전환사채 전환·$78억 비현금 손실(달성)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | 고급 레이저 부품 — AI 팩토리 광학층(NVIDIA 협약) — 독점 점수는 별도 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 부분확인 | Michael Hurlston CEO·이사(2025-02-07~, 전임 Alan Lowe — 회사 PR). 비창업자·임원 지분은 미확인(DEF 14A 미열람) |
| 패러다임 | 확인 | 기술 변화: 고급 레이저 부품 — AI 팩토리 광학층(NVIDIA 협약) · 산업 경제·유통 변화: NVIDIA 다년 광학 공급·구매 약정으로 AI 네트워킹 유통이 묶임(2026-03) — 약정액 미공개 · 단계: 상장 · 초기 아님 |
| 네트워크(파생) | 부분확인 | 접근권 53 (계보 0 · 동맹 83) · 별칭 경유 Huang≡NVIDIA · Huang · 광학 전략 투자 20억 달러 (2026-03-02) |
| AI 가속 | 부분확인 | NVIDIA 다년 광학 협약·20억 투자 + 고급 레이저 부품 구매 약정(2026-03-02). 약정액·효과 수치는 미확인 |
| 정부·산업 | 부분확인 | NVIDIA 구매 약정·$20억 · 미 연방 조달 소액 · 200만 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: NVIDIA 구매 약정의 정확한 금액 · 남은 전환사채 잔액·전환 조건(10-K 주석) · 임원 지분(DEF 14A 미열람) · 전환우선주 보통주 전환 시점 · 점수·가격
- **출처**: [1](https://www.sec.gov/Archives/edgar/data/1633978/000119312526085412/d41019d8k.htm) [2](https://investor.nvidia.com/news/press-release-details/2026/NVIDIA-Announces-Strategic-Partnership-With-Lumentum-to-Develop-State-of-the-Art-Optics-Technology/default.aspx) [3](https://investor.lumentum.com/financial-news-releases/news-details/2026/Lumentum-Announces-Fourth-Quarter-and-Full-Fiscal-Year-2026-Results/default.aspx) [4](https://www.sec.gov/Archives/edgar/data/1633978/000162828026057358/lite-20260627.htm) [5](https://investor.lumentum.com/financial-news-releases/news-details/2025/Lumentum-Announces-Leadership-Transition/default.aspx) [6](https://www.usaspending.gov/award/CONT_AWD_N0016422FS023_9700_N0016422DS004_9700) [7](https://www.usaspending.gov/award/CONT_AWD_80NSSC24PC152_8000_-NONE-_-NONE-)
- **얇은 이유**: 위와 동일. 미 정부 조달은 소액뿐

### rcat

- **관계·리더·네트워크**: Palantir 파트너 — 회사 PR(2024-12): Palantir VNav를 Black Widow에 탑재(GPS 차단 환경 항법)·Warp Speed로 제조 협업; VNav 비행시험 완료(2025-10, 회사 PR: 2.7km 경로 평균오차 약 7m). 육군 SRR 정식 사업(2024-11 선정, 10-K). 창업자·회장·CEO Jeff Thompson 지분 13,829,894주(11.3%, DEF 14A 2026-04-30; 검색 발췌 기준). 스크린: Musk·xAI·SpaceX 대립 증거 없음, Palantir는 파트너(경쟁 아님).
- **리더**: Jeff Thompson(창업자·회장·CEO)
- **리더 축 근거**: [확인] Jeff Thompson 창업자·회장·CEO(IR). DEF 14A 2026-04-30: 2026-03-31 기준 13,829,894주(11.3%) 수익적 소유(검색 발췌). ⚠ 같은 기간 주식 수 +68%(9,090만→1억5,270만, 2025-05→2026-08)·H1 2026 증자 수취 $2.59억
- **미 정부 계약**: USAspending 수령인 “Teal Drones”(Red Cat 자회사) 계약 2022~2026: 국경순찰 CBP $170만(2023-09)·$105만(2022-09), 공군 $75만(2025-09-30), ICE $36만(2023-09), 육군 주방위군 $24만(2025-06) 등 소액 다수. 육군 SRR 대형 발주($950만, 2026-05)는 회사 IR 기준이며 USAspending에서는 확인되지 않음(2026-10-03). 2차(DEPLOY 정정 기사): SRR 초기 소량생산 주문 $1,290만이라는 해석 — 일부 보도의 $5,500만·$2.2억은 프로그램 전체 목표치(2차·공매도 리포트 Fuzzy Panda는 이해충돌 가능성). 매출 비중: FY2025 매출 $4,070만 중 정부 비중은 미확인.
- **정부 축 인코딩**: stage=award · SRR 정식 사업 · 발주 소액(최대 $950만~$1,290만)
- **희석/SBC/CapEx·재무**: H1 2026(10-Q 2026-08-06): 매출 $3,566만(전년 H1 $485만, 약 7.4배)·순손실 $6,181만(전년 $3,640만)·영업현금 -$7,870만·SBC $990만(전년 $360만). FY2025 매출 $4,070만·순손실 $7,210만(10-K). 자금조달: 보통주 발행 수취 $2.59억(H1 2026, XBRL)·424B5 2026-05-12/14. 주식 수 9,090만(2025-05)→1억5,270만(2026-08) +68% — 희석 지속. 회사 목표: 중단기 연 매출 $1.5~1.8억(Q1 PR, 가정이며 약속 아님). 매출총이익률 Q2 16.1%. 컨센서스 미달·Gauntlet II 탈락·공매도는 기존 기록 유지.
- **플래그**: 유상증자 반복 · 주식 수 +68% · 영업적자
- **Musk/Palantir 대립 스크린**: Palantir 파트너(대립 아님)·Musk 대립 증거 없음
- **마일스톤(약속 vs 실적)**: rcat-1 CY25 가이던스(미달)·rcat-2~4·rcat-5 SRR 주문 규모 정정(2차)
- **근거 도출 점수†(evidence-derived)**: sc=2.00 · 범위 2.00~3.50 · a(접근)=5 · n(중복)=1 · s(SoS)=3 · m(독점)=미확인(미산정) — 규칙: docs/observe_scoring_2026-10-03.md

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 독점 점수 리포트 미공개 |
| 비밀 | 부분확인 | §8 조건부 숨은 진실 → §9 Gauntlet II 탈락·컨센서스 미달로 “판단 보류” 하향. 하반기 납품이 전부 |
| SoS | 부분확인 | SoS 구성요소 · Palantir VNav를 Black Widow에 탑재·비행시험(회사 PR 2024-12·2025-10) ‖ 근거 도출 점수†: 접근·중복·SoS만 반영(독점 m 미공개), 범위 2.00~3.50 · SoS 점수 3/5 |
| 리더 | 부분확인 | Jeff Thompson 창업자·회장·CEO(IR). DEF 14A 2026-04-30: 2026-03-31 기준 13,829,894주(11.3%) 수익적 소유(검색 발췌). ⚠ 같은 기간 주식 수 +68%(9,090만→1억5,270만, 2025-05 |
| 패러다임 | 확인 | 기술 변화: 소형 UAS·SRR 정식 사업 기체(§8) · 산업 경제·유통 변화: Palantir VNav로 GPS 차단 환경 비행을 검증하는 단계(§8) — 하반기 납품·자체성장 미확인 · 단계: 상장 · SRR 발주·납품 단계 |
| 네트워크(파생) | 부분확인 | 접근권 23 (계보 58 · 동맹 0) · 별칭 경유 Karp≡Palantir · Karp · VNav 비행시험 |
| AI 가속 | 부분확인 | Palantir VNav GPS 차단 환경 비행시험(§8). 효과 수치는 미확인 |
| 정부·산업 | 확인 | SRR 정식 사업 · 발주 소액(최대 $950만~$1,290만) · 950만 달러 · 매출 비중 FY2025 매출 $4,070만 중 정부 비중 미확인 |

- **미확인으로 남은 것**: 미 정부 매출 비중(%) · SRR 발주 총액·후속 tranche 확정 · USAspending에 SRR 대형 발주 미등재 사유 · AiN 두 번째 정식 프로그램 선정 여부
- **출처**: [1](https://ir.redcatholdings.com/news-events/press-releases/detail/237/red-cat-reports-q2-2026-revenue-growth-of-527-yy-q2-gross-margins-increase-39-vs-q2-2025-gross-margins-increased-27-sequentially-from-q1-2026) [2](https://ir.redcatholdings.com/_assets/_957fa12078f0679284245fbfe540e9bd/redcatholdings/news/2026-05-07_Red_Cat_Reports_Q1_2026_Q1_Revenue_Growth_of_849_222.pdf) [3](https://www.sec.gov/Archives/edgar/data/748268/000162828026019861/rcat-20251231.htm) [4](https://www.sec.gov/Archives/edgar/data/748268/000162828026054368/rcat-20260630.htm) [5](https://ir.redcatholdings.com/sec-filings/all-sec-filings/content/0001628280-26-028755/rcat-20260430.htm) [6](https://ir.redcatholdings.com/news-events/press-releases/detail/164/red-cat-partners-with-palantir-to-equip-black-widow-with-autonomous-visual-navigation-and-warp-speed-for-gps-compromised-environments) [7](https://ir.redcatholdings.com/news-events/press-releases/detail/198/red-cat-successfully-completes-flight-testing-of-palantirs-vnav-software-on-black-widow-drone) [8](https://www.usaspending.gov/award/CONT_AWD_70B02C23F00001136_7014_70B02C22A00000002_7014) [9](https://www.usaspending.gov/award/CONT_AWD_FA700025P0127_9700_-NONE-_-NONE-) [10](https://deploy.report/explainers/how-deploy-corrected-red-cat-black-widow-contract-value)
- **얇은 이유**: 근거 도출 점수 2.00(범위 2.00~3.50)로 순위 진입 — 확인 2/8; 앱 DIL(희석)이 리더 축 자동 하향

### satl

- **관계·리더·네트워크**: Palantir 전략 제휴(회사 PR 2022-02-01): Satellogic이 Foundry로 영상 처리·전달, Palantir 고객은 Aleph API로 MetaConstellation·Edge AI 접근, 미 정부 고객용 고해상도 영상 제공 의향. 2022-04 Edge AI 위성(Palantir 블로그). 2026 현재 제휴 계약·발주 공시는 찾지 못함(회사 PR·8-K 2026 검색). 현재 본사 델라웨어·노스캐롤라이나 Davidson(8-K 2026-08-05). 공동창업·CEO Emiliano Kargieman: Class B 전량(10.58M주, 의결권 10.9%; FY2025 10-K 발췌). 스크린: Musk·Palantir 대립 증거 없음. Thiel 직접 투자 미확인.
- **리더**: Emiliano Kargieman(공동창업·CEO (Class B 전량 보유))
- **리더 축 근거**: [확인] Emiliano Kargieman 공동창업·CEO — Class B 전량 10.58M주(의결권 10.9%, FY2025 10-K 발췌). ⚠ 희석 지속: 주식 수 +38%(가중평균 2025-12→2026-06)·전환사채·워런트 공정가치 평가·ATM
- **미 정부 계약**: USAspending 수령인 “Satellogic Federal”: NASA CSDA IDIQ 멀티어워드 계약(2024-09, 기본 $500 최소보장) 하의 태스크오더 $159.9만(2024-09-27, 80HQTR24FA087)·$29.9만(2025-11-25)·$14.3만(2026-09-15) = 약 $204만. 미 방산·정보기관 계약은 USAspending에서 확인되지 않음(2026-10-03). 외국 정부: $1,800만 1년 방산 영상 계약·$1,200만 NewSat 위성 인도(회사 2026 PR — 미 정부 아님).
- **정부 축 인코딩**: stage=award · NASA CSDA 태스크오더 소액 · 방산 대형 미확인
- **희석/SBC/CapEx·재무**: H1 2026(10-Q 2026-08-06): 매출 $2,200만(전년 H1 $780만)·영업손실 -$610만(전년 -$1,580만; Q2 첫 영업이익 +$30만, 회사 PR)·순손실 -$1.38억(공정가치 변동 등 비현금, Q2 순손실 $2,000만은 회사 PR). FY2025 순손실 -$480만(공정가치 평가이익 포함)·영업현금 -$2,690만. 담보 전환사채 공정가치 $5,610만(2025말)→$8,970만(2026-06), 워런트 부채 $582만(2025말). 주식 수 1.09억(2025-12 가중)→1.51억(2026-06 가중) +38%; 2025-10 신주 2,769만주·ATM 순수취 $824만(10-K 발췌). 현금 $1.13억(2026-06). 백로그 $8,070만(회사 PR). SBC FY25 $430만.
- **플래그**: 희석 지속(신주·전환사채·워런트) · 순손실(공정가치 변동 포함)
- **Musk/Palantir 대립 스크린**: Palantir 2022 제휴(대립 아님)·Musk 대립 증거 없음
- **마일스톤(약속 vs 실적)**: satl-1 Palantir 제휴 후속(미확인), satl-2 Q2 첫 영업이익(진행중)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 확인 | Emiliano Kargieman 공동창업·CEO — Class B 전량 10.58M주(의결권 10.9%, FY2025 10-K 발췌). ⚠ 희석 지속: 주식 수 +38%(가중평균 2025-12→2026-06)·전환사채·워런트 공정가치 평가·ATM |
| 패러다임 | 미확인 | 기술 변화·산업 경제 변화·단계 모두 미확인 |
| 네트워크(파생) | 부분확인 | 접근권 23 (계보 58 · 동맹 0) · 별칭 경유 Karp≡Palantir · Karp · Foundry·Edge AI 위성 영상 제휴 (2022) |
| AI 가속 | 부분확인 | Edge AI 위성: 궤도상 AI 처리(Palantir 블로그 2022-04·회사 PR). 성능·매출 효과 수치는 미확인 |
| 정부·산업 | 확인 | NASA CSDA 태스크오더 소액 · 방산 대형 미확인 · 200만 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 2026년 Palantir 제휴의 실제 발주·매출 · 미 방산·정보기관 계약 · Thiel 직접 투자 · 10-K 기준 의결권·지분 원문 대조(발췌 기준) · 점수
- **출처**: [1](https://www.sec.gov/Archives/edgar/data/1874315/000187431526000032/satl-20260630.htm) [2](https://www.sec.gov/Archives/edgar/data/1874315/000187431526000013/satl-20251231.htm) [3](https://www.sec.gov/Archives/edgar/data/1874315/000143774926025939/satl20260805_8k.htm) [4](https://satellogic.com/news/press-releases/satellogic-announces-strategic-partnership-with-palantir-technologies/) [5](https://blog.palantir.com/edge-ai-in-space-93d793433a1e) [6](https://www.usaspending.gov/award/CONT_AWD_80HQTR24FA087_8000_80HQTR24DA016_8000) [7](https://www.usaspending.gov/award/CONT_AWD_80HQTR26FA014_8000_80HQTR24DA016_8000)
- **얇은 이유**: 관찰(점수 미산정). 독점·SoS 근거 없음, para 미작성

## 배치 B2 (US 상장·평가 대기 7)

### pdyn

- **관계·리더·네트워크**: SwarmOS가 Anduril Lattice와 통합돼 육군 Ivy Mass·Project Convergence Capstone 6에서 운용(실전형 연습, 공식 파트너십 아님). 2026-09-08 FANUC America와 Palladyne IQ 산업로봇 통합 전략 협력(재무조건·고객·일정 미공시). Palantir 지분·계약은 미확인. 스크린: Palantir·Musk 대립 증거 없음(검색 2026-10-03). CEO Ben Wolff는 창업자 아님.
- **리더**: Ben Wolff(CEO·이사)
- **리더 축 근거**: [부분확인] Ben Wolff CEO·이사(회사 페이지). 창업자 여부·지분·재임 성과는 미확인
- **미 정부 계약**: USAspending 수령인 “Sarcos Group LC”(Palladyne AI의 전신 Sarcos 계열 법인 — 10-K 직접 대조는 미실시) 공군 계약: STRATFI SBIR Ph II $10,608,641(2023-09-15, FA857123C0042)·CLUTCHES $3,991,129(2022-02, FA875022C1005)·HANGTIME(게임이론 다제대 통합) $856,700(2026-05-14, FA875026CB010); 구형 SOCOM Alpha 7 $333만(2019)·AF 외골격 $300만(2019). 수령인 “Palladyne AI”로는 0건. 생산 계약 비공개·IL5 인증 취득(회사). 최근 3년 확정 합계 약 $1,147만.
- **정부 축 인코딩**: stage=award · 공군 STRATFI/SBIR 확정 계약(R&D·소액)
- **희석/SBC/CapEx·재무**: H1 2026(10-Q 2026-08-06): 매출 $930만(전년 H1 $270만), 영업손실 -$2,530만(전년 -$1,500만), 순손실 -$2,490만(전년 H1은 비현금 이익으로 +$1,530만), 영업현금 -$2,040만, SBC $360만, 현금 $3,380만(2026-06-30). FY2025(10-K): 매출 $520만·영업손실 -$3,240만·영업현금 -$2,760만, 보통주 발행 수취 $3,640만. 발행주식 3,570만(2025-04)→4,930만(2026-07) +38%(기존 기록 “2년간 +86%”), S-3 2025-08·2026-01·ATM 증자 지속.
- **플래그**: 희석 지속(ATM·S-3) · 영업적자 · 소액 정부 R&D 계약
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: pdyn-1~5 (pdyn-5: 공군 STRATFI 계약)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 불리 | 리포트 독점 점수 1/5 (복리 근거는 별도 확인 필요) |
| 비밀 | 불리 | 욕먹을 만함(§9) |
| SoS | 부분확인 | SoS 구성요소 · 욕먹을 만함 · SoS 점수 3/5 |
| 리더 | 불리 | Ben Wolff CEO·이사(회사 페이지). 창업자 여부·지분·재임 성과는 미확인 ⚠ 감점: ATM 증자 · 2년간 주식 수 +86% |
| 패러다임 | 확인 | 기술 변화: SwarmOS·무인기 군집이 Anduril Lattice와 연동되는 엣지 자율층(§9) · 산업 경제·유통 변화: 육군 Ivy Mass·Project Convergence에서 운용(실전형 연습, 공식 파트너십 아님) — 생산 계약 비공개  |
| 네트워크(파생) | 부분확인 | 접근권 59 (계보 70 · 동맹 47) · 별칭 경유 Karp≡Palantir · Anduril · Lattice 통합 (틸 직접 지분 간선 아님) |
| AI 가속 | 부분확인 | SwarmOS·Lattice 연동 엣지 자율(§9). AI 가속·계약 효과 수치는 미확인 |
| 정부·산업 | 확인 | 공군 STRATFI/SBIR 확정 계약(R&D·소액) · 1,150만 달러 · 매출 비중 정부 매출 비중 미확인 |

- **미확인으로 남은 것**: Palantir 현재 지분·계약 · FANUC 협력 재무조건·배치 물량 · Sarcos Group LC ↔ Palladyne 법인 관계 10-K 대조 · 정부 매출 비중(%) · 생산(양산) 계약
- **출처**: [1](https://www.sec.gov/Archives/edgar/data/1826681/000119312526336656/pdyn-20260630.htm) [2](https://www.sec.gov/Archives/edgar/data/1826681/000119312526092443/pdyn-20251231.htm) [3](https://www.usaspending.gov/award/CONT_AWD_FA857123C0042_9700_-NONE-_-NONE-) [4](https://www.usaspending.gov/award/CONT_AWD_FA875022C1005_9700_-NONE-_-NONE-) [5](https://www.usaspending.gov/award/CONT_AWD_FA875026CB010_9700_-NONE-_-NONE-) [6](https://www.sec.gov/Archives/edgar/data/1826681/000119312526170401/pdyn-20260422.htm)
- **얇은 이유**: 정부 계약은 R&D 소액·구 Sarcos 법인 수령(대조 필요). 리더 축은 앱 DIL(희석 감점)로 불리 유지

### xe

- **관계·리더·네트워크**: Thiel Macro 13F 신규 보유(20만 주), Amazon 고객·투자자, Centrus HALEU 공급. 2026-09-24 자회사 TRISO-X의 TX-1(오크리지) 수직 구조 공사 완료 → 내부·장비 설치 단계(연료 생산 개시 전). IPO(2026-04-27 424B4): Class A 4,425만주 × $23 ≈ $10.2억. SC 13G 발췌: 창업자·회장 Kam Ghaffarian 25.0%(9,287만주), Amazon 22.9%(6,584만주). 스크린: Palantir·Musk 대립 증거 없음(검색 2026-10-03).
- **리더**: Clay Sell(CEO); Kam Ghaffarian(창업자·회장)
- **리더 축 근거**: [확인] Kam Ghaffarian 창업자·회장 — Class A 25.0%(9,287만주, SC 13G 발췌)·Clay Sell CEO(위키백과 2차). IPO 4,425만주($23, 424B4)로 현금 $11.5억. ⚠ 감시: H1 2026 SBC $4,390만(매출 약 45%)·영업현금 -$1.65억·CapEx $1.06억
- **미 정부 계약**: DOE ARDP 50/50 비용분담, 누적 환급 5.47억 달러(6/30), 2027-03까지 연장. 최대 10억 달러 추가 지원 보도(확정 여부 미확인). USAspending 수령인 “X ENERGY, LLC” 에너지부 협력협약: ARDP DE-NE0009040 $9.217억 의무부담(2021-02-02)·Xe-100 $2,550만(2016)·FOAK $1,862만(2018) — 비용분담 협약이라 조달(PoR/계약)로 보지 않음.
- **정부 축 인코딩**: stage=cost · ARDP 비용분담 실증, 2027-03까지 연장
- **희석/SBC/CapEx·재무**: IPO $23 → $14.43, Piper Sandler 매도 의견(목표가 $9). 건설허가 2027년 1분기 예상. H1 2026(10-Q 2026-08-13): 매출 $9,800만(전년 H1 $4,230만), 영업손실 -$1.76억(전년 -$6,910만), 순손실 -$5,910만, SBC $4,390만(전년 $640만; 매출 대비 약 45%), CapEx $1.06억(전년 $3,560만), 영업현금 -$1.65억, 현금 $11.5억(IPO 후; 2026-03 $2.24억). 주식 수는 IPO 4,425만주 신규.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: xe-1~6 (xe-6: DOE ARDP 협약)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | AI 전력 수요 + 첨단원자로(ARDP 실증)(§11) — 독점 점수는 별도 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 부분확인 | 중 · 차순위 |
| 리더 | 확인 | Kam Ghaffarian 창업자·회장 — Class A 25.0%(9,287만주, SC 13G 발췌)·Clay Sell CEO(위키백과 2차). IPO 4,425만주($23, 424B4)로 현금 $11.5억. ⚠ 감시: H1 2026 SBC $4,3 |
| 패러다임 | 확인 | 기술 변화: AI 전력 수요 + 첨단원자로(ARDP 실증)(§11) · 산업 경제·유통 변화: Amazon 고객·투자자·Centrus HALEU 공급으로 AI 전력·원전 연료망에 묶임(§11) — 마진·원가 수치는 미확인 · 단계: DOE ARDP 실 |
| 네트워크(파생) | 부분확인 | 접근권 34 (계보 69 · 동맹 39) · 별칭 경유 Karp≡Palantir · Thiel · 13F 신규(20만 주) |
| AI 가속 | 부분확인 | AI 전력 수요 + ARDP 첨단원자로 실증(§11). 효과 수치는 미확인 |
| 정부·산업 | 부분확인 | ARDP 비용분담 실증, 2027-03까지 연장 · 5.47억 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 10억 달러 추가 지원 확정 여부 · SBC 급증(매출 45%) 중 IPO 일회성 비중 · 매출 구성(정부 협약 vs 상업) · 13G 원문 대조(발췌 기준)
- **출처**: [1](https://www.sec.gov/Archives/edgar/data/1562087/000131586326000593/) [2](https://x-energy.com/news/triso-x-completes-vertical-construction-of-tx-1-fuel-fabrication-facility/)
- **얇은 이유**: SBC 급증(매출 45%)·IPO 직후 — 지분 25%는 SC 13G 발췌 기준

### coreweave

- **관계·리더·네트워크**: NVIDIA 20억 달러 추가투자(2026-01), 지분 약 11.5%. NVIDIA SoS를 임대형으로 배포하는 네오클라우드.
- **리더**: Michael Intrator(CEO·공동창업)
- **리더 축 근거**: [부분확인] Michael Intrator CEO·공동창업(위키백과 2차). 지분·재임 성과는 미확인
- **미 정부 계약**: 미 정부 조달 대형 계약은 미확인(USAspending “CoreWeave” 계약·보조금 0건, 2026-10-03). 산업 검증: NVIDIA 20억 추가투자·지분 약 11.5% + OpenAI 대형 컴퓨트 계약.
- **정부 축 인코딩**: stage=ind · NVIDIA·OpenAI 산업 검증 · 미 정부 금액 미확인
- **희석/SBC/CapEx·재무**: 부채·조달비용, 지속적 희석. 52주 고점 -40.5%(사상 최고가 대비 -53.7%). SEC 10-K/10-Q(XBRL): FY2025 매출 $51.3억(+168%)·순손실 -$11.7억·SBC $6.3억(12.3%)·CapEx $103.1억·영업현금 $30.6억. H1 2026(10-Q 2026-08-12): 매출 $46.5억(+112%)·영업손실 -$1.93억·순손실 -$13.7억·SBC $3.18억·CapEx $141.2억(영업현금 $36.6억의 3.9배)·차입 장부가 $355.5억(2025-12 $216.2억)·현금 $55.2억. 가중평균 주식 4.11억(2025-Q3)→5.51억(2026-Q2) +34%. 424B5 2026-09-17(내용 미확인).
- **플래그**: OpenAI 대형 계약. 틸 필터 “약”, 순환 금융 모니터링용
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: crwv-1 H1 2026 재무(진행중)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | NVIDIA SoS를 임대형으로 배포하는 네오클라우드(§1) — 독점 점수는 별도 |
| 비밀 | 불리 | §7 틸 필터 약·순환 금융 모니터링용. 하락은 있어도 “숨은 진실”로 올리지 않음(§7-2·§8 제외 규칙) |
| SoS | 부분확인 | SoS 구성요소 · SoS 점수 3/5 — NVIDIA SoS를 임대형으로 배포하는 네오클라우드 |
| 리더 | 불리 | Michael Intrator CEO·공동창업(위키백과 2차). 지분·재임 성과는 미확인 ⚠ 감점: 부채·조달비용, 지속적 희석 |
| 패러다임 | 확인 | 기술 변화: NVIDIA SoS를 임대형으로 배포하는 네오클라우드(§1) · 산업 경제·유통 변화: GPU 용량을 임대로 배포해 AI 컴퓨트 소비 방식을 바꿈(§1) — 부채·희석과 병기 · 단계: 상장 · 초기 여부 미확인 |
| 네트워크(파생) | 부분확인 | 접근권 53 (계보 0 · 동맹 83) · 별칭 경유 Huang≡NVIDIA · Huang · 지분 약 11.5% |
| AI 가속 | 부분확인 | NVIDIA SoS를 임대형으로 배포하는 네오클라우드(§1). 효과 수치는 미확인 |
| 정부·산업 | 부분확인 | NVIDIA·OpenAI 산업 검증 · 미 정부 금액 미확인 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 개별 총점(차순위 범위 2.3~2.6만 기재) · 미 정부 직접 계약(0건·부재 증명 아님) · 수주잔고(RPO) 대비 고객 집중도 · 임원 지분·매도(DEF 14A 미열람) · 424B5(2026-09-17) 성격
- **출처**: [1](https://www.reuters.com/technology/nvidia-invests-2-billion-coreweave-expands-partnership-2026-01-26/)
- **얇은 이유**: 확인 가능한 두 번째 축 없음: 정부 계약 0건, 리더 축은 앱 DIL로 불리, mono/sos는 보고서 점수 의존

### nebius

- **관계·리더·네트워크**: NVIDIA 지분 약 9.3%(13G), NVIDIA 20억 달러 투자(2026-03), Palantir 우선 소버린 인프라 파트너 지정(2026-09-08).
- **리더**: Arkady Volozh(CEO)
- **리더 축 근거**: [확인] Arkady Volozh 창업자·CEO(회사 주주서한) — FY2025 20-F: Class B 28,655,509주(LASTAR Trust 통해 간접, Class B의 약 85.4%·총 의결권 약 52%, 발췌). ⚠ 감시: H1 2026 CapEx $81.3억 규모·2025-09/11 424B5 증자 계열 — 희석 수치는 20-F 미추출
- **미 정부 계약**: 미 정부 조달 대형 계약은 미확인. 산업 검증: NVIDIA 지분·20억 투자 + Palantir 우선 소버린 인프라 파트너(2026-09-08).
- **정부 축 인코딩**: stage=ind · NVIDIA·Palantir 산업 검증 · 미 정부 금액 미확인
- **희석/SBC/CapEx·재무**: -19.1%, EV/S 48.5 → 시장 할인으로 보기 어려워 §7 스크린에서 제외. Q2 2026(회사 PR): 매출 $5.82억(+454%)·AI 클라우드 $5.75억·ARR $30억·Q2 CapEx 약 $57억(H1 $81.3억). 외국 민간발행인(20-F/6-K)이라 XBRL이 없어 SBC·주식 수·순부채는 이번에 수치로 못 뽑음 — 2025-09·11 424B5(신주/전환증권 성격 미확인)가 있어 희석 가능성은 열려 있음.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: nbis-1 Q2 2026 (검색 발췌)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | 네오클라우드(컴퓨트층) + Palantir 소버린 스택 배포(§1·파트너 보도) — 독점 점수는 별도 |
| 비밀 | 미확인 | 【할인 스크린 제외】§7: 네트워크 확대는 강하나 -19.1%·EV/S 48.5로 할인으로 보기 어려워 스크린 제외 → 철학 분모 제외 |
| SoS | 부분확인 | SoS 구성요소 · SoS 점수 3/5 — 네오클라우드(컴퓨트층) |
| 리더 | 확인 | Arkady Volozh 창업자·CEO(회사 주주서한) — FY2025 20-F: Class B 28,655,509주(LASTAR Trust 통해 간접, Class B의 약 85.4%·총 의결권 약 52%, 발췌). ⚠ 감시: H1 2026 CapEx |
| 패러다임 | 확인 | 기술 변화: 네오클라우드 + Palantir 소버린 AI 스택(§1·파트너 보도) · 산업 경제·유통 변화: 소버린 인프라로 Palantir 고객 배포층을 만듦(2026-09-08) — 매출·마진 수치는 미확인 · 단계: 상장 · 초기 여부 미확인 |
| 네트워크(파생) | 부분확인 | 접근권 71 (계보 58 · 동맹 83) · 별칭 경유 Huang≡NVIDIA·Karp≡Palantir · Huang · 지분 약 9.3% |
| AI 가속 | 부분확인 | 네오클라우드 + Palantir 소버린 인프라 파트너(§1·§7). 효과 수치는 미확인 |
| 정부·산업 | 부분확인 | NVIDIA·Palantir 산업 검증 · 미 정부 금액 미확인 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 개별 총점 · SBC·주식 수·순부채(20-F/6-K 수치 미추출) · 미 정부 직접 계약(USAspending 0건) · Microsoft·Meta 계약 총액·고객 집중도 원문
- **출처**: [1](https://nebius.com/newsroom/palantir-and-nebius-partner-to-deliver-a-complete-sovereign-ai-stack-to-palantir-customers)
- **얇은 이유**: 20-F/6-K 파일러라 SBC·주식 수 수치 미추출, 지분(52% 의결권)은 20-F 발췌 기준

### intel

- **관계·리더·네트워크**: NVIDIA 50억 달러(약 4%) 지분 + 커스텀 x86/NVLink 공동개발. 미 정부(상무부)는 2025-08-22 합의로 $88.7억 투자(CHIPS 선지급 $56.95억 + Secure Enclave $31.75억) 대가로 지분 최대 4.33억주(발행 2.746억 + 에스크로 1.587억) + 워런트 최대 2.405억주를 받음(Intel 8-K 2025-08-29·PR). 스크린: Palantir·Musk 대립 증거 없음(검색 2026-10-03).
- **리더**: Lip-Bu Tan(CEO)
- **리더 축 근거**: [부분확인] Lip-Bu Tan CEO(위키백과 2차). 창업자 아님·지분 미확인. ⚠ 감시: FY25 CapEx 매출 대비 27.7%·주식 수 +15.6%(2025-04→2026-07)·Q2 2026 비현금 평가손 $125.3억
- **미 정부 계약**: CHIPS 직접지원 78.65억은 공장 보조금(조달 아님, GAO Table 2). 2025-08 합의로 미 정부가 Secure Enclave(국방부용 신뢰 파운드리) 자금 $31.75억을 포함해 $88.7억을 지분으로 투자(Intel 8-K) — 상용 제품 조달과는 구분. USAspending 수령인 “Intel Federal LLC”: IARPA TIGRE $998만(2022-09)·공군 뉴로모픽 $740만(2020-09)·해군 PRONTO 보안 $388만(2024-09) 등 R&D 계약 다수.
- **정부 축 인코딩**: stage=award · Secure Enclave 확정 자금(국방부 신뢰 파운드리) · CHIPS와 구분
- **희석/SBC/CapEx·재무**: NVIDIA 13F 최대 비중 47.3%. Q2 2026(Intel PR 2026-07-23): 매출 $161억(+25%)·GAAP 순손실 -$110억 — 에스크로 주식 평가손 $125.3억(비현금)이 원인, 비GAAP 순이익 $22억. FY2025(10-K XBRL): 매출 $528.5억·순손실 -$2.7억·SBC $24.3억(4.6%)·CapEx $146.5억(매출 27.7%)·영업현금 $97.0억·차입 $466억. H1 2026 CapEx $61.9억·영업현금 $81.0억. 발행주식 43.6억(2025-04)→50.4억(2026-07) +15.6%(정부 지분·SoftBank·NVIDIA 등 포함). 424B5 2026-04·08 존재(성격 미확인).
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: intc-1 정부 지분 $88.7억(달성), intc-2 18A 램프(진행중)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | CPU·파운드리가 NVIDIA 플랫폼에 들어가는 부품(§1) — 독점 점수는 별도 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 부분확인 | SoS 구성요소 · SoS 점수 3/5 — CPU·파운드리가 NVIDIA 플랫폼에 들어가는 부품 |
| 리더 | 부분확인 | Lip-Bu Tan CEO(위키백과 2차). 창업자 아님·지분 미확인. ⚠ 감시: FY25 CapEx 매출 대비 27.7%·주식 수 +15.6%(2025-04→2026-07)·Q2 2026 비현금 평가손 $125.3억 |
| 패러다임 | 확인 | 기술 변화: CPU·파운드리가 NVIDIA 플랫폼에 들어가는 부품(§1) · 산업 경제·유통 변화: NVIDIA 50억 지분·커스텀 x86/NVLink 공동개발로 설계·제조가 NVIDIA 스택에 묶이는 단계(§1) — 마진·점유 수치는 미확인 · 단계 |
| 네트워크(파생) | 부분확인 | 접근권 53 (계보 0 · 동맹 83) · 별칭 경유 Huang≡NVIDIA · Huang · 50억 달러 지분 |
| AI 가속 | 부분확인 | NVIDIA 50억 지분·커스텀 x86/NVLink 공동개발(§1). AI 가속 수치는 미확인 |
| 정부·산업 | 확인 | Secure Enclave 확정 자금(국방부 신뢰 파운드리) · CHIPS와 구분 · 31.7억 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 개별 총점 · Secure Enclave 계약의 인도 조건 · 424B5(2026-04·08) 성격 · 정부 보유 지분 최신 비율
- **출처**: [1](https://www.reuters.com/world/asia-pacific/nvidia-bets-big-intel-with-5-billion-stake-chip-partnership-2025-09-18/)
- **얇은 이유**: 정부 자금은 지분 투자(Secure Enclave)이며 상용 조달 아님 — 해석 여지. 리더(Tan)는 비창업자

### nokia

- **관계·리더·네트워크**: NVIDIA 10억 달러(약 2.9%) 지분 + AI-RAN/6G 제휴(2025-10-28). Nokia 이사회 결의(회사 내부정보 공시): NVIDIA에 신주 166,389,351주를 주당 $6.01에 직접 발행 → 약 $10억, 발행 후 NVIDIA 지분 2.90%. 스크린: Palantir·Musk 대립 증거 없음(검색 2026-10-03).
- **리더**: Justin Hotard(사장·CEO)
- **리더 축 근거**: [부분확인] Justin Hotard 사장·CEO(위키백과 2차). 창업자 아님·지분·재임 성과는 미확인
- **미 정부 계약**: USAspending 수령인 “Nokia of America”: NASA 달 표면 4G LTE 시스템 개발·배치·시연 $1,429만(2021-03, 80LARC21C0009)·NIST 보조 $4,500만(2025-01, 3460IF2403)·상무부 셀룰러 테스트베드 $209만(2024-09)·에너지부 협력협약 $199만(2022-05)·해군 5G $70만(2022) 등 합계 약 $6,400만. Infinera CHIPS 0.93억은 공장 보조금(조달 아님).
- **정부 축 인코딩**: stage=award · NASA·NIST·상무부 확정 계약/보조(소액·R&D)
- **희석/SBC/CapEx·재무**: AI-RAN 매출은 2027년 이후, 현금 유출. Ericsson(fPE 15.2)보다 비싸 밸류 할인은 아님. Q2 2026(Nokia 보고서): 순매출 €48.15억(+8%)·보고 영업손실 -€0.5억(구조조정 €3.9억)·비교영업이익 €4.34억(+18%, 9.0%). NVIDIA 신주 1.664억주 직접 발행(약 +3%). 외국 민간발행인(20-F/6-K)이라 SBC·CapEx XBRL은 미추출.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: nok-1 NVIDIA $10억·AI-RAN(진행중)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | 통신망(RAN)을 NVIDIA 컴퓨트 위에 올리는 네트워크 부품(§1) — 독점 점수는 별도 |
| 비밀 | 부분확인 | §7: NVIDIA AI-RAN 옵션이 주가에 덜 반영됐다는 논리. Ericsson 대비 fPE는 할인이 아님·매출 전환은 2027년 이후 |
| SoS | 부분확인 | SoS 구성요소 · SoS 점수 3/5 — 통신망(RAN)을 NVIDIA 컴퓨트 위에 올리는 네트워크 부품 |
| 리더 | 부분확인 | Justin Hotard 사장·CEO(위키백과 2차). 창업자 아님·지분·재임 성과는 미확인 |
| 패러다임 | 확인 | 기술 변화: 통신망(RAN)을 NVIDIA 컴퓨트 위에 올리는 네트워크 부품(§1) · 산업 경제·유통 변화: AI-RAN은 옵션 성격 · 매출은 2027년 이후(§7) · 단계: 상장 · 초기 아님 |
| 네트워크(파생) | 부분확인 | 접근권 53 (계보 0 · 동맹 83) · 별칭 경유 Huang≡NVIDIA · Huang · 10억 달러 지분 |
| AI 가속 | 부분확인 | NVIDIA 10억 지분·AI-RAN/6G 제휴(§1). 매출 전환은 2027년 이후(§7) |
| 정부·산업 | 확인 | NASA·NIST·상무부 확정 계약/보조(소액·R&D) · 6,400만 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 개별 총점 · NASA·NIST 계약의 후속 조달 · SBC·CapEx(20-F/6-K 수치 미추출) · AI-RAN 매출 시점(2027 이후는 회사 전망)
- **출처**: [1](https://www.nokia.com/newsroom/inside-information-nvidia-to-make-usd-1-billion-equity-investment-in-nokia-in-addition-to-new-strategic-partnership-nokias-board-resolved-on-directed-share-issuance-to-nvidia/)
- **얇은 이유**: 미 정부 계약은 R&D·실증 소액 합계 약 $6,400만, AI-RAN 매출은 2027 이후 전망

### paypal

- **관계·리더·네트워크**: 2000년 X.com(머스크)과 Confinity(틸) 합병, 공동창업(역사적 연결, 현재 지분·경영 관계 없음으로 판단). 결제 네트워크 단일 사업.
- **리더**: Enrique Lores(사장·CEO); Peter Thiel(공동창업 (Confinity)); Elon Musk(공동창업 (X.com))
- **리더 축 근거**: [부분확인] Enrique Lores 사장·CEO · Thiel·Musk는 역사적 공동창업(현재 경영 관계 없음으로 판단, §1). 지분·재임 성과는 미확인
- **미 정부 계약**: 미 정부 조달 계약 미확인(USAspending “PayPal” 계약·보조금 0건, 2026-10-03). 결제 네트워크 상용 반복.
- **정부 축 인코딩**: stage=ind · 결제 네트워크 상용 반복 · 미 연방 계약 0건
- **희석/SBC/CapEx·재무**: SEC(XBRL): FY2025 매출 $331.7억(+4.3%)·순이익 $52.3억·SBC $10.0억(3.0%)·CapEx $8.5억(2.6%)·영업현금 $64.2억·차입 약 $109억. 발행주식 9.892억(2025-01)→8.821억(2026-04) −10.8%(자사주 매입; TTM 약 $60억·1.11억주, Q2 2026 실적 발표). Q2 2026: 매출 $86.8억(+5%)·TPV $4,864억. CEO Lores는 에이전트 결제·디지털 신원·광고·PayPal World의 의미 있는 기여를 2028년 이후로 설명(실적 콜 전사, 2차) — 아직 수치 근거 없음.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: pypl-1 에이전트 결제 2028 이후(진행중)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 독점 점수 리포트 미공개 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 불리 | 해당 없음 · SoS 점수 0/5 — 결제 네트워크 단일 사업 |
| 리더 | 부분확인 | Enrique Lores 사장·CEO · Thiel·Musk는 역사적 공동창업(현재 경영 관계 없음으로 판단, §1). 지분·재임 성과는 미확인 |
| 패러다임 | 미확인 | 기술 변화·산업 경제 변화·단계 모두 미확인 |
| 네트워크(파생) | 확인 | 접근권 91 (계보 86 · 동맹 0) · Musk · X.com 창업 · Thiel · Confinity 창업 |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 부분확인 | 결제 네트워크 상용 반복 · 미 연방 계약 0건 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 독점 점수·총점 · 에이전트·스테이블코인 매출 기여 수치 · 임원 지분(DEF 14A 미열람)
- **출처**: [1](https://www.forbes.com/2000/03/03/mu2.html) [2](https://www.sec.gov/Archives/edgar/data/1633917/000163391726000024/pypl-20251231.htm) [3](https://www.sec.gov/Archives/edgar/data/1633917/000163391726000080/pypl2q-26earningsrelease.htm)
- **얇은 이유**: 확인 가능한 두 번째 축 없음 — 정부 0건, 비창업 CEO, para b(경제 변화 수치) 없음. 자사주 매입으로 희석은 오히려 감소

## 배치 B3 (비상장·평가 대기 7)

### generalmatter

- **관계·리더·네트워크**: FF 인큐베이팅 / DOE 파두카 부지 임대(2025-08). 미국 내 우라늄 농축(원전·AI 전력 SoS의 연료 병목). FF가 2025-04 시리즈A 리드(위키백과·NEI 2차). 스크린: Palantir·Musk 대립 증거 없음(검색 2026-10-03). SEC Form D 검색 0건(2026-10-03) — 지분·조달 규모 공시 미확인.
- **리더**: Scott Nolan(CEO·공동창업)
- **리더 축 근거**: [부분확인] Scott Nolan CEO·공동창업(위키백과 2차). 지분·재임 성과는 미확인
- **미 정부 계약**: USAspending 수령인 “General Matter, Inc.” 에너지부 납품주문 89243226FNE400213(2026-03-04 서명, 수행 2026-03-15~2036-03-14): 의무부담 $9억(옵션 포함 $11.35억) — 신규 연간 상업 HALEU 용량 구축 및 DOE 구매용 HALEU UF6 생산 착수(LEU 농축 IDIQ 89243225DNE000023 하). 별도 LEU 태스크오더 $395,255(2025-04-11, 신규 농축 용량 배치 보고서). 마일스톤 기반 10년 자금(PRN·지역방송, 2차 요약). DOE 파두카 부지 임대(2025-08).
- **정부 축 인코딩**: stage=award · DOE 확정 납품주문(10년, 마일스톤 기반)
- **희석/SBC/CapEx·재무**: 비상장 — 재무제표·지분·SBC 미공개(SEC Form D 검색 0건). 일정: 건설 2026 착수 예정·운영 2030 이전 목표(CEO 발언, 지역방송 2차) vs 상업 운영이 2034까지 늦어질 수 있다는 보도(ANS·NEI 2차). 의무부담 $9억은 마일스톤 기반 자금이라 일시 현금 수취가 아님.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: gm-1 DOE HALEU 납품주문(진행중)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 부분확인 | SoS 구성요소 · SoS 점수 3/5 — 미국 내 우라늄 농축(원전·AI 전력 SoS의 연료 병목) |
| 리더 | 부분확인 | Scott Nolan CEO·공동창업(위키백과 2차). 지분·재임 성과는 미확인 |
| 패러다임 | 확인 | 기술 변화: 미국 내 우라늄 농축 — 원전·AI 전력 SoS의 연료 병목(§1) · 산업 경제·유통 변화: DOE가 10년 HALEU 구매 납품주문($9억 의무부담, 옵션 포함 $11.35억)으로 민간 농축 용량의 첫 수요를 앵커 — 가동·매출 전(U |
| 네트워크(파생) | 부분확인 | 접근권 63 (계보 86 · 동맹 0) · Thiel · 인큐베이팅 |
| AI 가속 | 부분확인 | 원전·AI 전력 SoS의 미국 내 우라늄 농축 병목(§1). 효과 수치는 미확인 |
| 정부·산업 | 확인 | DOE 확정 납품주문(10년, 마일스톤 기반) · 9억 달러 · 매출 비중 비상장 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 개별 총점 · 지분·조달 규모(Form D 0건) · 가동 시점(2030 이전은 CEO 발언, 2034 가능은 2차 보도) · 의무부담 중 실제 지급액 · Hanford 연료 임무 계약 범위(2차)
- **출처**: [1](https://www.reuters.com/business/energy/general-matter-signs-lease-with-us-energy-department-enrich-uranium-2025-08-05/) [2](https://www.usaspending.gov/award/CONT_AWD_89243226FNE400213_8900_89243225DNE000023_8900) [3](https://www.usaspending.gov/award/CONT_AWD_89243225FNE400179_8900_89243225DNE000027_8900) [4](https://www.prnewswire.com/news-releases/us-department-of-energy-awards-900-million-contract-to-general-matter-to-supply-domestic-high-assay-low-enriched-uranium-302655690.html) [5](https://www.wkms.org/energy/2026-01-07/general-matter-scores-900m-award-from-doe-to-support-haleu-enrichment-in-paducah) [6](https://www.ans.org/news/2026-02-04/article-7734/doe-general-matter-team-up-for-new-fuel-mission-at-hanford/)
- **얇은 이유**: 비상장: 지분·재무 미공개(Form D 0건). 확인 근거는 DOE 의무부담 $9억(마일스톤 기반) — 지급·매출 전

### figure

- **관계·리더·네트워크**: NVIDIA가 시리즈C(2025-09, 390억 달러 가치) 참여. 휴머노이드 로봇(피지컬 AI 엔드포인트). 1차: SEC Form D(2024-03-13, 시리즈B) — 목표 $6.75억 중 $674,981,967 판매·투자자 45명·최초 판매 2024-02-27·임원 Brett Adcock(CEO·이사)·Dana Berlin·Lee Randaccio·Logan Berkowitz, 이사 Colby Adcock·Jesse Coors-Blankenship·Grant Hosking·Peter Welinder·Gregg Hill. 시리즈C: Parkway 리드, 확약 자본 $10억 초과·사후가치 $390억(회사 PR 2025-09-16). 스크린: Palantir·Musk 대립 증거 없음(검색 2026-10-03).
- **리더**: Brett Adcock(창업·CEO·이사 (SEC Form D)); Colby Adcock(이사 (SEC Form D))
- **리더 축 근거**: [부분확인] Brett Adcock 창업·CEO·이사(SEC Form D 2024-03-13에 임원·이사로 등재 — 1차). 지분율은 비공개라 미확인
- **미 정부 계약**: USAspending 수령인 “Figure AI” 계약·보조금 0건(2026-10-03). BMW Spartanburg F.02/F.03 공장 배치(Figure·BMW PR, 산업 검증).
- **정부 축 인코딩**: stage=ind · BMW 공장 배치·물류 시연 · 미 정부 금액 미확인
- **희석/SBC/CapEx·재무**: 비상장 — 재무제표·SBC·지분율 미공개(Form D: 시리즈B $6.75억 판매). 매출·양산 대수·마진 미공개. 회사 주장: F.02가 BMW에서 X3 3만대+ 생산 기여(2025-11 회사)·F.03 물류 작업 프로젝트 발표(BMW PR).
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: fig-f1 Form D, fig-f2 BMW 배치

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 독점 점수 리포트 미공개 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 부분확인 | SoS 구성요소 · SoS 점수 3/5 — 휴머노이드 로봇(피지컬 AI의 엔드포인트) |
| 리더 | 부분확인 | Brett Adcock 창업·CEO·이사(SEC Form D 2024-03-13에 임원·이사로 등재 — 1차). 지분율은 비공개라 미확인 |
| 패러다임 | 확인 | 기술 변화: 휴머노이드 로봇 — 피지컬 AI 엔드포인트(§1) · 산업 경제·유통 변화: BMW Spartanburg 생산·물류 배치로 공장 유통에 휴머노이드를 넣는 단계(Figure·BMW) — 양산 대수·마진 미공개 · 단계: 비상장 · 시리즈C( |
| 네트워크(파생) | 부분확인 | 접근권 53 (계보 0 · 동맹 83) · 별칭 경유 Huang≡NVIDIA · Huang · 시리즈C 참여 |
| AI 가속 | 부분확인 | 휴머노이드 로봇 — 피지컬 AI 엔드포인트(§1) |
| 정부·산업 | 부분확인 | BMW 공장 배치·물류 시연 · 미 정부 금액 미확인 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 독점 점수·총점 · 양산 대수·마진 · 시리즈C Form D(발행사 단독 제출분 못 찾음, SPV 제출분만) · 지분율·창업자 보유 · 미 정부 계약(0건)
- **출처**: [1](https://www.figure.ai/news/production-at-bmw) [2](https://www.figure.ai/news/series-c) [3](https://www.sec.gov/Archives/edgar/data/2014185/000149315224009735/primary_doc.xml) [4](https://www.prnewswire.com/news-releases/figure-exceeds-1b-in-series-c-funding-at-39b-post-money-valuation-302556936.html) [5](https://www.press.bmwgroup.com/global/article/detail/T0458778EN/bmw-group-advances-the-use-of-physical-ai-in-production-with-figure-03-project-in-spartanburg?language=en)
- **얇은 이유**: 비상장: Form D(시리즈B)·회사 PR만, 미 정부 계약 0건, 지분·재무 미공개

### twg

- **관계·리더·네트워크**: Palantir JV + xAI 3자 금융 AI 제휴. 구현·유통 파트너. 1차(TWG 공동 발표문 2025-05-05): TWG가 AI 에이전트 배포를 이끌고 xAI 모델·Colossus 인프라를 제공, Palantir가 플랫폼. Mubadala Capital과 다조 달러 투자 동맹(Mubadala PR 2025-04-29: TWG가 $25억 커밋·Mubadala Capital 소수 지분, Mubadala가 TWG $100억 신디케이트 주도). 스크린: xAI(Musk) 협력 — 대립 아님, Palantir 파트너.
- **리더**: Mark Walter(CEO·공동회장·창업); Thomas Tull(공동회장)
- **리더 축 근거**: [부분확인] Mark Walter CEO·공동회장·창업 · Thomas Tull 공동회장(위키백과 2차). 지분·재임 성과는 미확인
- **미 정부 계약**: USAspending 수령인 “TWG Global” 계약·보조금 0건(2026-10-03). 산업 검증: Palantir JV + xAI 3자 금융·보험 AI 배포.
- **정부 축 인코딩**: stage=ind · Palantir JV·xAI 금융 AI · 미 정부 금액 미확인
- **희석/SBC/CapEx·재무**: 비상장 지주 — 재무제표·지분 미공개(SEC Form D 검색 0건). 리스크: TWG/Guggenheim 관련 미 당국 조사로 Mubadala $100억 규모 조달(TWG $150억 증자의 일부)이 약 15개월째 미종결이라는 보도(Bloomberg Law 2026-08, 2차 — 1차 확인 불가).
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: twg-f1 xAI·Palantir 제휴(미확인)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 독점 점수 리포트 미공개 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 불리 | 해당 없음 · SoS 점수 0/5 — 구현·유통 파트너 |
| 리더 | 부분확인 | Mark Walter CEO·공동회장·창업 · Thomas Tull 공동회장(위키백과 2차). 지분·재임 성과는 미확인 |
| 패러다임 | 확인 | 기술 변화: Palantir JV + xAI 금융·보험 AI 배포(BusinessWire 2025-03) · 산업 경제·유통 변화: 금융·보험 워크플로에 AI 프로그램을 올리는 유통 파트너 — 매출·마진 미확인 · 단계: 상장 여부·초기 여부는 미확인 |
| 네트워크(파생) | 부분확인 | 접근권 63 (계보 58 · 동맹 0) · 별칭 경유 Karp≡Palantir · Karp · JV · Musk · xAI 금융 AI 제휴 |
| AI 가속 | 부분확인 | Palantir JV·xAI 금융 AI 배포(BusinessWire 2025-03). 효과 수치는 미확인 |
| 정부·산업 | 부분확인 | Palantir JV·xAI 금융 AI · 미 정부 금액 미확인 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 독점 점수·총점 · Palantir JV 매출·고객 · 지분·재무(비상장) · 당국 조사 1차 문서 · Mubadala 투자 실행 여부
- **출처**: [1](https://www.businesswire.com/news/home/20250305483890/en/Palantir-and-TWG-Global-Announce-Joint-Venture-to-Deploy-AI-Program-Across-Financial-Services-and-Insurance) [2](https://twgglobal.com/wp-content/uploads/2025/08/xAI-TWG-Global-Palantir-Announcement_5.5.2025-FINAL_dc.pdf) [3](https://www.mubadalacapital.ae/newsroom-articles/twg-global-and-mubadala-capital-to-enter-multi-billion-dollar-investment-alliance/) [4](https://news.bloomberglaw.com/mergers-and-acquisitions/mark-walters-10-billion-capital-raise-left-in-limbo-amid-probe)
- **얇은 이유**: 1차 공시·정부 계약 모두 없음(Form D 0건). 제휴는 공동 발표문뿐, 당국 조사 보도(2차) 리스크

### erebor

- **관계·리더·네트워크**: 틸 투자(창업자는 Anduril 창업자 팔머 럭키) / 2025-10 OCC 인가, 워런 상원의원 조사 중. 디지털 은행 단일 사업. 1차: OCC 조건부 인가 2025-10-15 → FDIC 예금보험 승인 2025-12-16 → 최종 전국은행 인가·영업 개시 2026-02(Reuters/WSJ 2차). SEC Form D(2026-06-12): Erebor Group 우선주 $276,042,425 판매·투자자 76명·최초 판매 2025-11-10; 임원·이사 Owen Rapaport(CEO)·Jacob Hirshman·Michael Hagedorn·Michael Mosier, 이사 Palmer Luckey·Joe Lonsdale(8VC)·Diogo Monica·Trevor Capozza·Anre Williams. 스크린: Palantir·Musk 대립 증거 없음.
- **리더**: Palmer Luckey(창업자·이사 (SEC Form D)); Owen Rapaport(CEO·이사 (SEC Form D)); Jacob Hirshman(임원·이사 (SEC Form D)); Joe Lonsdale(이사 (SEC Form D))
- **리더 축 근거**: [부분확인] Palmer Luckey 창업자(이사) · Owen Rapaport·Jacob Hirshman 임원(CEO 서명 Rapaport) — SEC Form D 2026-06-12 임원·이사 명단(1차). 지분율은 미확인
- **미 정부 계약**: 미 정부 조달 해당 없음. 규제 승인: OCC 조건부 인가(2025-10-15)·FDIC 예금보험 승인(2025-12-16)·최종 인가·개점(2026-02). USAspending “Erebor” 0건. 영업·예금·대출 실적은 미확인. 상원 조사 진행.
- **정부 축 인코딩**: stage=line · OCC·FDIC 승인 · 영업 실적 미확인
- **희석/SBC/CapEx·재무**: 상원 조사 진행 중. 비상장 — 재무제표·예금·대출 실적 미공개(은행 Call Report는 미열람). Form D: 우선주 $2.76억 조달(2025-11~).
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: erb-f1 OCC/FDIC 승인

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 독점 점수 리포트 미공개 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 불리 | 해당 없음 · SoS 점수 0/5 — 디지털 은행 단일 사업 |
| 리더 | 부분확인 | Palmer Luckey 창업자(이사) · Owen Rapaport·Jacob Hirshman 임원(CEO 서명 Rapaport) — SEC Form D 2026-06-12 임원·이사 명단(1차). 지분율은 미확인 |
| 패러다임 | 미확인 | 기술 변화·산업 경제 변화·단계 모두 미확인 |
| 네트워크(파생) | 확인 | 접근권 97 (계보 99 · 동맹 83) · Thiel · 틸 투자 · Thiel · 후원 (Business Insider 2025-07) |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 부분확인 | OCC·FDIC 승인 · 영업 실적 미확인 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 독점 점수·총점 · 영업 실적(예금·대출·Call Report) · 지분율 · 상원 조사 결과
- **출처**: [1](https://www.bankingdive.com/news/erebor-bank-receives-national-bank-charter/811724/) [2](https://www.sec.gov/Archives/edgar/data/2134781/000213478126000001/primary_doc.xml) [3](https://www.occ.gov/news-issuances/news-releases/2025/nr-occ-2025-101.html) [4](https://www.fdic.gov/news/press-releases/2025/fdic-approves-deposit-insurance-application-erebor-bank-na-columbus-ohio) [5](https://www.reuters.com/business/finance/palmer-luckey-backed-erebor-receives-us-national-banking-charter-wsj-reports-2026-02-06/)
- **얇은 이유**: Form D·OCC/FDIC 승인만 확인 — 정부 조달 해당 없음, 영업 실적 미공개

### neuralink

- **관계·리더·네트워크**: M 창업 / FF가 2023 시리즈D 리드. 단일 BCI 제품 중심, 외부 시스템 통합층이 아님. 1차: SEC Form D(2025-06-12) — Neuralink Corp.(네바다 법인, 프리몬트): 판매 $649,000,093·투자자 49명·최초 판매 2025-05-30·임원 Jared Birchall(임원·이사)·Elon Musk(임원). 머스크 계열(대립 아님).
- **리더**: Elon Musk(공동창업·임원 (SEC Form D)); Jared Birchall(임원·이사 (SEC Form D))
- **리더 축 근거**: [부분확인] Musk 공동창업·임원 · Jared Birchall 임원·이사 — SEC Form D 2025-06-12(1차). 지분율·재임 성과 수치는 미확인
- **미 정부 계약**: FDA PRIME 인체 시험 · 참가자 21명(Reuters 2026-01-28). 상용 승인·미 정부 제품 조달 전.
- **정부 축 인코딩**: stage=proto · FDA PRIME 인체 시험(참가자 등록) · 상용 전
- **희석/SBC/CapEx·재무**: 키맨 리스크(머스크). 임상 단계. 재무제표·지분·SBC 비공개(Form D만: 2025-05 라운드 $6.49억). 임상: 참가자 21명(Reuters 2026-01-28 인용 회사 발표).
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: nl-f1 Form D

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 독점 점수 리포트 미공개 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 불리 | 해당 없음 · SoS 점수 0/5 — 단일 BCI 제품(임플란트+수술로봇) 중심, 외부 시스템 통합층이 아님 |
| 리더 | 부분확인 | Musk 공동창업·임원 · Jared Birchall 임원·이사 — SEC Form D 2025-06-12(1차). 지분율·재임 성과 수치는 미확인 |
| 패러다임 | 미확인 | 기술 변화·산업 경제 변화·단계 모두 미확인 |
| 네트워크(파생) | 확인 | 접근권 87 (계보 78 · 동맹 0) · Musk · 창업 · Thiel · 시리즈D 리드 |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 부분확인 | FDA PRIME 인체 시험(참가자 등록) · 상용 전 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 독점 점수·총점 · 매출·재무제표 · 지분율(머스크 보유 비율) · 임상 결과 수치 · 미 정부 조달(0건)
- **출처**: [1](https://www.reuters.com/legal/litigation/elon-musks-neuralink-says-it-has-21-participants-enrolled-trials-2026-01-28/) [2](https://www.reuters.com/technology/musks-neuralink-raises-280-mln-latest-fundraise-2023-08-07/) [3](https://www.sec.gov/Archives/edgar/data/1708503/000170850325000003/primary_doc.xml)
- **얇은 이유**: Form D(임원·모집액)만 1차, 재무·지분 비공개, 정부 조달 0건(FDA 임상 참여는 규제 절차)

### boring

- **관계·리더·네트워크**: M 창업 / FF가 2022 시리즈C 참여. 터널 건설·Loop 운송 단일 사업. 1차: SEC Form D(2026-09-10; 텍사스 Bastrop): 총 모집 $34.2억 중 $31.99억 판매·투자자 141명·최초 판매 2026-08-21(→ 아래 2026-09 라운드 보도를 1차로 부분 확인); 임원 Jared Birchall(임원·이사·서명)·Steve Davis(임원), 이사 Baris Akis·Antonio Gracias·John Hering. 머스크 계열(대립 아님).
- **리더**: Elon Musk(창업); Steve Davis(임원 (SEC Form D)); Jared Birchall(임원·이사 (SEC Form D))
- **리더 축 근거**: [부분확인] Musk 창업 · Steve Davis 임원 · Jared Birchall 임원·이사 — SEC Form D 2026-09-10(1차). 지분율·재임 성과 수치는 미확인
- **미 정부 계약**: Vegas Loop 상용 운행(누적 승객 400만+, 회사). 미 연방 조달 대형 라인 미확인.
- **정부 축 인코딩**: stage=ind · Vegas Loop 상용 운행(누적 400만+) · 미 연방 금액 미확인
- **희석/SBC/CapEx·재무**: 2026-09 라운드: SEC Form D로 $31.99억 판매·투자자 141명 확인(기업가치 $230억 보도는 MarketScreener 2차 — 가치는 미확인). 재무제표·매출·SBC·지분 비공개.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: tbc-f1 Form D

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 독점 점수 리포트 미공개 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 불리 | 해당 없음 · SoS 점수 0/5 — 터널 건설·Loop 운송 단일 사업 |
| 리더 | 부분확인 | Musk 창업 · Steve Davis 임원 · Jared Birchall 임원·이사 — SEC Form D 2026-09-10(1차). 지분율·재임 성과 수치는 미확인 |
| 패러다임 | 미확인 | 기술 변화·산업 경제 변화·단계 모두 미확인 |
| 네트워크(파생) | 확인 | 접근권 87 (계보 78 · 동맹 0) · Musk · 창업 · Thiel · 시리즈C 참여 |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 부분확인 | Vegas Loop 상용 운행(누적 400만+) · 미 연방 금액 미확인 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 독점 점수·총점 · 2026-09 라운드의 기업가치($230억은 2차) · 매출·재무제표 · 머스크 지분율 · 미 연방 조달(0건)
- **출처**: [1](https://boringcompany.com/projects/las-vegas-loop) [2](https://techcrunch.com/2022/04/20/elon-musks-boring-company-raises-675m-to-scale-loop-projects/) [3](https://www.sec.gov/Archives/edgar/data/1737630/000173763026000003/primary_doc.xml)
- **얇은 이유**: Form D(모집액·임원)만 1차, 가치 $230억은 2차 단일, 연방 조달 0건

### polymarket

- **관계·리더·네트워크**: FF가 2024 시리즈B(4,500만 달러) 리드 / X·xAI 공식 예측시장 파트너(2025-06). 1차: SEC Form D(Blockratize Inc., 2025-08-01): 모집 $2.575억 중 $1.354억 판매·투자자 23명·최초 판매 2025-07-18·워런트 포함; 임원·이사 Shayne Coplan, 이사 Joshua Rivera. 스크린: xAI(Musk) 제휴 — 대립 아님, Palantir 대립 증거 없음.
- **리더**: Shayne Coplan(창업·CEO·이사 (SEC Form D))
- **리더 축 근거**: [부분확인] Shayne Coplan 창업·CEO — SEC Form D(Blockratize Inc. 2025-08-01)에 임원·이사로 등재(1차). 지분율은 미확인
- **미 정부 계약**: 예측시장 상용 운영 · X/xAI 파트너. 미 정부 조달 해당 없음.
- **정부 축 인코딩**: stage=ind · 예측시장 상용·X/xAI 파트너
- **희석/SBC/CapEx·재무**: 비상장 — 재무제표·지분·SBC 미공개. Form D(Blockratize Inc.): 2025-07 라운드 $1.35억 판매. 규제·합법성 리스크는 이번에 1차 확인 못함.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: pm-f1 Form D

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 독점 점수 리포트 미공개 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 불리 | 해당 없음 · SoS 점수 0/5 — 예측시장 단일 플랫폼(X 안에서는 데이터 피드 성격) |
| 리더 | 부분확인 | Shayne Coplan 창업·CEO — SEC Form D(Blockratize Inc. 2025-08-01)에 임원·이사로 등재(1차). 지분율은 미확인 |
| 패러다임 | 미확인 | 기술 변화·산업 경제 변화·단계 모두 미확인 |
| 네트워크(파생) | 부분확인 | 접근권 71 (계보 78 · 동맹 0) · Thiel · 시리즈B 리드 · Musk · X·xAI 파트너 |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 부분확인 | 예측시장 상용·X/xAI 파트너 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 독점 점수·총점 · 거래량·점유(독립 지표) · 규제 상태(1차) · 지분율 · ICE 등 추가 투자 1차 문서
- **출처**: [1](https://www.theblock.co/news/deals/2024-05-14-polymarket-raises-45-million-from-peter-thiels-founders-fund-vitalik-buterin-and-others-294367) [2](https://www.sec.gov/Archives/edgar/data/2041378/000204137825000003/primary_doc.xml)
- **얇은 이유**: Form D(Blockratize Inc.)만 1차, 재무·규제상태 미확인, 정부 조달 0건

## 배치 B4 (한국 상장·평가 대기 — USAspending/KRX 1차 보강)

### hd

- **관계·리더·네트워크**: Palantir와 무인수상정 Tenebris 공동개발(2024), 2026-01 그룹 AI 파트너십 확대 / Anduril ASV 시제선 계약(2025-11)·무인잠수정 MOU(2026-03). Palantir·Anduril 양쪽에 선체를 공급하는 유일한 상장사.
- **리더**: 이상균 · 금석호(HD현대중공업 각자대표(부회장·사장)); 정기선(지주 HD한국조선해양 회장)
- **리더 축 근거**: [부분확인] HD현대중공업 이상균·금석호 각자대표 · 지주 정기선 회장(공개 보도). 지분·재임 성과 수치는 미확인
- **미 정부 계약**: USAspending 수령인 “HD HYUNDAI HEAVY INDUSTRIES CO.,LTD.” 미 해군 계약 3건 의무부담 합계 약 $3,595만: 보급함 정기 오버홀 USNS Alan Shepard(2025-08, $853만)·Cesar Chavez(2025-12, $1,042만)·Richard E. Byrd(2026-03, $1,700만) + 해군 보조금 $115만(WAAM 대형 부품 기술, 2026-04). MSRA(5년, 2024-07 체결, 연합뉴스 2차). 산업 검증: Palantir Tenebris·그룹 AI + Anduril ASV 시제선(2025-11)·무인잠수정 MOU. 미국 해군 함정 해외 건조 제약은 리스크(§7).
- **정부 축 인코딩**: stage=award · 미 해군 MSRA 정비 계약 3건(2025~26) · 신조는 없음
- **희석/SBC/CapEx·재무**: 노조 파업(9/18 결렬, 9/29 재개), 무인정은 시제선 단계. 동종사도 -44~48%라 업종 전체 조정.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: hd-u1 해군 MSRA 정비 3건

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | 리포트 독점 점수 3/5 · 선체·추진·자율운항 플랫폼이 Palantir/Anduril 통합 레이어에 탑재(§1) (복리 근거는 별도 확인 필요) |
| 비밀 | 부분확인 | 할인 요인이 노조 파업·업종 조정이라 일시적 성격(§9) — 임단협 타결 여부가 촉매·반증. §7-1위: Palantir·Anduril 연결 확대 vs 업종 조정 |
| SoS | 부분확인 | SoS 구성요소 · SoS 점수 3/5 — 선체·추진·자율운항 플랫폼이 Palantir/Anduril 통합 레이어에 탑재(§1) |
| 리더 | 부분확인 | HD현대중공업 이상균·금석호 각자대표 · 지주 정기선 회장(공개 보도). 지분·재임 성과 수치는 미확인 |
| 패러다임 | 확인 | 기술 변화: 무인수상정·자율운항(Tenebris, Anduril ASV)이 조선 플랫폼에 탑재(§1·§7) · 산업 경제·유통 변화: 조선 부문에서 Palantir가 오케스트레이션 레이어(§1) — 마진·원가 변화는 미확인 · 단계: ASV 시제선 계 |
| 네트워크(파생) | 부분확인 | 접근권 67 (계보 73 · 동맹 47) · 별칭 경유 Karp≡Palantir · Karp · Tenebris · 그룹 파트너십 · Anduril · ASV·무인잠수정 (틸 직접 지분 간선 아님) |
| AI 가속 | 부분확인 | Palantir 그룹 전반 AI 파트너십 확대(2026-01). 효과 수치는 미확인 |
| 정부·산업 | 확인 | 미 해군 MSRA 정비 계약 3건(2025~26) · 신조는 없음 · 3,700만 달러 · 매출 비중 미확인(전체 매출 대비 소액) |

- **미확인으로 남은 것**: 3분기 실적 발표일 · Tenebris 수주전 결과(2026-08 보도만) · 지분·재무(DART 원문 미열람) · 신조 함정 계약(아직 없음 — 수리·정비 계약만)
- **출처**: [1](https://www.navalnews.com/naval-news/2024/05/hd-hhi-and-palantir-reveal-tenebris-unmanned-surface-vessel/) [2](https://en.yna.co.kr/view/AEN20260507008600320) [3](https://www.usaspending.gov/award/CONT_AWD_N6264926CL008_9700_-NONE-_-NONE-) [4](https://www.usaspending.gov/award/CONT_AWD_N6264926CL003_9700_-NONE-_-NONE-) [5](https://www.usaspending.gov/award/CONT_AWD_N6264925CL021_9700_-NONE-_-NONE-) [6](https://www.usaspending.gov/award/ASST_NON_N629092612007_097) [7](https://en.yna.co.kr/view/AEN20240711005500320)
- **얇은 이유**: 미 정부 계약은 해군 함정 정비(MSRA) $3,710만 — 신조 계약 아님. 지분·재무는 DART 원문 미열람

### naver

- **관계·리더·네트워크**: NVIDIA와 피지컬 AI 플랫폼 MOU(APEC 2025), GPU 6만 장. 소버린 AI 클라우드·디지털 트윈층(국내 한정). 1차(KRX 주요사항보고서 2026-07-27): NVIDIA에 $10억(보통주 7,241,564주·주당 204,500원, 증자 전 156,977,585주 → 약 4.6%) 제3자배정 유상증자 결정(납입 기한 2026-10-30, 1년 매각금지). 선결조건: 조달자금 외 AI Factory용 컴퓨팅 인프라 최소 $90억 확보.
- **리더**: 이해진 (Lee Hae-jin)(창업자·의장); 최수연 (Choi Soo-yeon)(CEO)
- **리더 축 근거**: [부분확인] 이해진 창업자·의장 · 최수연 CEO(위키백과 2차). 지분·재임 성과는 미확인
- **미 정부 계약**: NVIDIA 피지컬 AI MOU. 미 정부 조달 해당 없음.
- **정부 축 인코딩**: stage=ind · NVIDIA 피지컬 AI MOU · 미 정부 해당 없음
- **희석/SBC/CapEx·재무**: 희석: NVIDIA 제3자배정 신주 7,241,564주(증자 전 총수의 약 4.6%, 할인율 0%). 선결조건으로 AI Factory 컴퓨팅 인프라 최소 $90억 확보 요구 — 고객 유치가 늦으면 설비투자 부담은 네이버(머니투데이 2차 해석). 이해진 지분 3.7%(2025 반기보고서 인용 보도 — DART 원문 미열람, 2차).
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: nav-1 NVIDIA $10억(KRX)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 부분확인 | SoS 구성요소 · SoS 점수 3/5 — 소버린 AI 클라우드·디지털 트윈층(국내 한정) |
| 리더 | 부분확인 | 이해진 창업자·의장 · 최수연 CEO(위키백과 2차). 지분·재임 성과는 미확인 |
| 패러다임 | 확인 | 기술 변화: 소버린 AI 클라우드·디지털 트윈층(국내 한정, §1) · 산업 경제·유통 변화: NVIDIA가 $10억 지분 투자(4.5%, KRX 주요사항보고서 2026-07-27) + AI Factory 컴퓨팅 $90억 확보를 선결조건으로 — 202 |
| 네트워크(파생) | 부분확인 | 접근권 23 (계보 0 · 동맹 59) · 별칭 경유 Huang≡NVIDIA · Huang · 피지컬 AI MOU |
| AI 가속 | 부분확인 | 소버린 AI 클라우드, NVIDIA GPU 6만 장 MOU(§1) |
| 정부·산업 | 부분확인 | NVIDIA 피지컬 AI MOU · 미 정부 해당 없음 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 개별 총점 · AI Factory 선계약 고객 · 이해진 지분 DART 원문 · SBC·CapEx 수치(DART 원문 미열람)
- **출처**: [1](https://www.businesskorea.co.kr/news/articleView.html?idxno=255402) [2](https://kind.krx.co.kr/external/2026/07/27/000002/20260727000004/11306.htm) [3](https://www.mt.co.kr/tech/2026/07/28/2026072722395857976) [4](https://www.bloter.net/news/articleView.html?idxno=645018)
- **얇은 이유**: NVIDIA $10억 지분 투자는 KRX 공시로 확인했지만 미 정부 계약 없음(한국 기업). 이해진 3.7%는 반기보고서 인용 보도(2차). 두 번째 확인 축 없음

### kt

- **관계·리더·네트워크**: Palantir 한국 첫 프리미엄 파트너(한국금융신문 2025-09-04 보도 · palantir_links.json 확인). 파트너십은 확인, 계약 금액·범위는 미확인.
- **리더**: 박윤영(대표이사 (2026-03-31 취임))
- **리더 축 근거**: [부분확인] 박윤영 대표이사(2026-03-31 취임). 창업자 여부·지분·재임 성과는 미확인
- **미 정부 계약**: USAspending 수령인 “KT CORPORATION” 미 육군 통신 임차회선 서비스 계약(2021~2026, 상위: $804만 2023-06, $598만 2021-01, $122만 2026-01) — 주한미군 통신·DISA 광통신 지원용 일반 상용 서비스. Palantir 프리미엄 파트너십(보도)과는 별개; 계약 금액·범위 미확인.
- **정부 축 인코딩**: stage=line · 미 육군 통신 임차회선(상용 서비스, 상위 3건 약 $1,524만) · Palantir 건은 금액 미확인
- **희석/SBC/CapEx·재무**: 리포트 미수록 (미확인)
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 독점 점수 리포트 미공개 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | 미확인 — 계약 성격을 확인하지 못함 |
| 리더 | 부분확인 | 박윤영 대표이사(2026-03-31 취임). 창업자 여부·지분·재임 성과는 미확인 |
| 패러다임 | 확인 | 기술 변화: Palantir 한국 프리미엄 파트너(보도·palantir_links) · 산업 경제·유통 변화: 국내 통신·공공에 온톨로지 배포 채널 — 계약 금액·범위 미확인 · 단계: 상장 · 파트너십 단계 |
| 네트워크(파생) | 부분확인 | 접근권 23 (계보 58 · 동맹 0) · 별칭 경유 Karp≡Palantir · Karp · 파트너십 확인(한국금융신문 2025-09) · 계약 범위 미확인 |
| AI 가속 | 부분확인 | Palantir 한국 프리미엄 파트너(보도·palantir_links). 계약 금액·AI 효과 수치는 미확인 |
| 정부·산업 | 부분확인 | 미 육군 통신 임차회선(상용 서비스, 상위 3건 약 $1,524만) · Palantir 건은 금액 미확인 · 1,500만 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 계약 금액·범위 · SoS 판정 · 독점 점수·총점
- **출처**: [1](https://www.fntimes.com/html/view.php?ud=202509040920567360141825007d_18) [2](http://www.the-biz.co.kr/news/articleView.html?idxno=674943) [3](https://www.usaspending.gov/award/CONT_AWD_W91QVN23F0408_9700_W91QVN20G0001_9700)
- **얇은 이유**: 재심(소유자 결정, 엄격 규칙 복원): 미 육군 임차회선 3건 약 $1,524만은 상용 통신 서비스라 부분확인(line) → 확인 1/8(패러다임만)·평가 대기. 정부 확정(award)로 올리지 않음

### samsung

- **관계·리더·네트워크**: Tesla AI6 칩 165억 달러 위탁생산 / NVIDIA AI 메가팩토리(GPU 5만 장)·HBM4 공급. 4인 중 2명과 동시 연결된 한국 상장사.
- **리더**: 이재용 (Lee Jae-yong)(회장); 전영현 (Jun Young-hyun)(부회장·DS부문 CEO)
- **리더 축 근거**: [부분확인] 이재용 회장 · 전영현 부회장(DS부문 CEO). 위키백과 2차 출처. 지분·재임 성과 수치는 미확인
- **미 정부 계약**: 미 정부 제품 조달 대형 계약은 미확인. CHIPS 47.45억은 공장 보조금(조달 아님). 산업 검증: Tesla·NVIDIA 공급(§1).
- **정부 축 인코딩**: stage=ind · 산업 고객(Tesla·NVIDIA) 검증 · CHIPS는 보조금 · 미 정부 조달은 소액 상용
- **희석/SBC/CapEx·재무**: HBM4 수율, 테일러 공장 가동 2027, 메모리 사이클.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | 리포트 독점 점수 3/5 · 파운드리·HBM이 Tesla·NVIDIA SoS에 들어가는 핵심 부품(§1) (복리 근거는 별도 확인 필요) |
| 비밀 | 부분확인 | §7-3위: M·H 동시 연결·fPE 3.8. 실행 리스크(HBM4·테일러)·메모리 사이클과 병기 — 확정 비밀은 아님 |
| SoS | 부분확인 | SoS 구성요소 · SoS 점수 3/5 — 파운드리·HBM이 Tesla·NVIDIA SoS에 들어가는 핵심 부품(§1) |
| 리더 | 부분확인 | 이재용 회장 · 전영현 부회장(DS부문 CEO). 위키백과 2차 출처. 지분·재임 성과 수치는 미확인 |
| 패러다임 | 확인 | 기술 변화: HBM·파운드리가 Tesla·NVIDIA SoS에 들어가는 핵심 부품(§1) · 산업 경제·유통 변화: Tesla AI6 위탁·NVIDIA 메가팩토리·HBM4가 메모리·파운드리 유통을 AI 수요에 묶음(§1) — 납품 규모 일부 미확인 · |
| 네트워크(파생) | 부분확인 | 접근권 71 (계보 0 · 동맹 69) · 별칭 경유 Huang≡NVIDIA · Musk · Tesla AI6 위탁생산 · Huang · AI 메가팩토리·HBM4 |
| AI 가속 | 부분확인 | NVIDIA GPU 5만 장 AI 메가팩토리 협력·HBM4 공급(§1) |
| 정부·산업 | 부분확인 | 산업 고객(Tesla·NVIDIA) 검증 · CHIPS는 보조금 · 미 정부 조달은 소액 상용 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: NVIDIA향 HBM4 납품 규모
- **출처**: [1](https://www.reuters.com/business/tesla-samsung-165-billion-supply-deal-may-spur-chipmakers-us-contract-business-2025-07-28/) [2](https://news.samsung.com/global/samsung-teams-with-nvidia-to-lead-the-transformation-of-global-intelligent-manufacturing-through-new-ai-megafactory) [3](https://files.gao.gov/reports/GAO-26-107882/index.html) [4](https://www.usaspending.gov/award/CONT_AWD_SP700023C0003_9700_-NONE-_-NONE-)
- **얇은 이유**: 미 정부 조달은 소액 상용(복합기 임차), CHIPS $47.45억은 보조금이라 제외. 지분·재무·희석은 DART 원문 미열람

### lges

- **관계·리더·네트워크**: Tesla LFP 셀 43억 달러 공급계약(Megapack용, 2027년부터).
- **리더**: 김동명(대표이사 사장)
- **리더 축 근거**: [부분확인] 김동명 대표이사 사장(공개 보도). 창업자 여부·지분·재임 성과는 미확인
- **미 정부 계약**: 미 정부 조달 대형 계약은 미확인. 산업 검증: Tesla Megapack용 LFP 셀 43억 달러 공급계약(2027년부터).
- **정부 축 인코딩**: stage=ind · Tesla 공급계약(43억) · 미 정부 조달 금액 미확인
- **희석/SBC/CapEx·재무**: 리포트 미수록 (미확인)
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: lges-1 $43억 LFP 계약

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | Tesla Megapack용 LFP 셀 — Tesla 에너지 SoS 부품(43억 계약, Reuters) — 독점 점수는 별도 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 부분확인 | SoS 구성요소 · SoS 점수 3/5 — Tesla 에너지 SoS에 들어가는 셀 |
| 리더 | 부분확인 | 김동명 대표이사 사장(공개 보도). 창업자 여부·지분·재임 성과는 미확인 |
| 패러다임 | 확인 | 기술 변화: Tesla Megapack용 LFP 셀 공급(§1) · 산업 경제·유통 변화: 대형 에너지 저장 셀 공급이 Tesla 에너지 SoS에 묶임(43억 계약, §1) — 마진 수치는 미확인 · 단계: 상장 · 2027년부터 공급 |
| 네트워크(파생) | 부분확인 | 접근권 39 (계보 0 · 동맹 0) · Musk · Tesla 셀 공급 |
| AI 가속 | 부분확인 | Tesla Megapack용 LFP 셀 43억 달러 공급(§1). 에너지 SoS AI·전력 수요와 연결되나 효과 수치는 미확인 |
| 정부·산업 | 부분확인 | Tesla 공급계약(43억) · 미 정부 조달 금액 미확인 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 개별 총점
- **출처**: [1](https://www.reuters.com/business/energy/us-government-confirms-tesla-lg-energy-solutions-43-billion-battery-deal-2026-03-17/)
- **얇은 이유**: Tesla $43억 계약은 KRX 공시 보도 인용(원문 미열람), 미 정부 조달 없음

### kal

- **관계·리더·네트워크**: Anduril 2촌. 대한항공 2025-08-07: Anduril 제품 기반 한국형 무인기 공동개발, 아시아·태평양 라이선스 생산, 국내 생산 검토. 연합뉴스 2026-05-07: Anduril Korea가 대한항공과 세 개 플랫폼으로 자율 소프트웨어 시연을 했다고 말함. 시연 날짜는 “지난주”로만 적혀 있음. 계약 금액은 미확인.
- **미 정부 계약**: USAspending 수령인 “KOREAN AIR LINES CO.,LTD.” 미 공군·DCMA 항공기 정비 계약(상위 100건 합계 약 $3.13억, 2020-10 이후 개시 기준): 카데나 F-15 정비 $710만·$681만(2023), H-53 정비 $482만(2024-12), F-16 수명연장 $420만(2025-05) 등. Anduril 공동개발·시연은 별도(양산 계약·미 정부 조달 미확인).
- **정부 축 인코딩**: stage=award · 미 공군 정비(MRO) 계약 다수 · Anduril 건은 시연 단계
- **희석/SBC/CapEx·재무**: 점수·가격 미산정. 양산 계약 여부는 미확인.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: kal-u1 미 공군 MRO

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 미확인 | 창업자·리더 근거 미수집 · 희석·CapEx 여부도 미확인 |
| 패러다임 | 미확인 | 기술 변화·산업 경제 변화·단계 모두 미확인 |
| 네트워크(파생) | 부분확인 | 접근권 47 (계보 67 · 동맹 47) · 별칭 경유 Huang≡NVIDIA·Karp≡Palantir · Anduril · 자율 무인기 (2025-08-07 계약, 2026-05 시연) (틸 직접 지분 간선 아님) |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 확인 | 미 공군 정비(MRO) 계약 다수 · Anduril 건은 시연 단계 · 3.1억 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 계약 금액 · 시연의 정확한 날짜 · 양산 계약 · 점수·가격
- **출처**: [1](https://www.koreanair.com/contents/footer/about-us/newsroom/list/250807-Korean-Air-partners-with-Anduril) [2](https://en.yna.co.kr/view/AEN20260507008600320) [3](https://www.usaspending.gov/award/CONT_AWD_FA850523F0016_9700_FA850518D0005_9700) [4](https://www.usaspending.gov/award/CONT_AWD_SKR08A25F0011_9700_N6264921D0001_9700) [5](https://www.usaspending.gov/award/CONT_AWD_FA823225FB135_9700_FA823221D0001_9700)
- **얇은 이유**: 미 공군 MRO 계약은 확인되나 Anduril 건은 시연 단계; 보고서 점수 없음(관찰 노드 — 순위 불가)

## 배치 B5 (미국 상장 — 관찰 노드, SEC XBRL·USAspending·SDA)

### amazon

- **관계·리더·네트워크**: Thiel Macro 13F 2분기 신규 보유 1위(28.2%, 1억 1,798만 달러). Kuiper는 Starlink와 경쟁. Thiel Macro 13F 보유는 확인.
- **리더**: Andy Jassy(사장·CEO); Jeff Bezos(창업자·집행 의장)
- **리더 축 근거**: [확인] Jeff Bezos 창업자·집행 의장 — 2026-02-24 기준 950,434,581주(8.8%), Andy Jassy CEO 2,313,536주(<1%) (DEF 14A 2026-04-09 — 검색 발췌, 표 원문은 직접 열람 못 함). 희석 감점 요인 없음(발행주식 +1.6%)
- **미 정부 계약**: USAspending AWS 상위 8건 의무부담 합계 약 $6.77억: JWCC 육군 태스크오더 $1.63억(2024-11)·GSA $1.05억·해군 $9,475만(2024-07)·공군 클라우드 $6,616만(2026-01)·DISA ADVANA $6,300만(2025-09) 등. JWCC 공유 상한 90억 달러(Reuters)는 상한이라 금액에 넣지 않음. 2026-07-30 회사 발표: AWS Secret Cloud for Industry 일반 제공(Northrop Grumman이 첫 기밀 워크로드)·미 정보기관 클라우드 이전에 최대 $10억 크레딧 약정.
- **정부 축 인코딩**: stage=award · JWCC 등 미 정부 클라우드 확정 발주(상위 8건 약 $6.8억)
- **희석/SBC/CapEx·재무**: 재무(2Q26 보도자료 2026-07-30·10-Q): AWS 매출 $422억(+37%)·영업이익 $166억. 최근 12개월 설비투자(P&E 매입) $1,730억(+$661억 YoY, 대부분 AI)·잉여현금흐름 -$76억(TTM). 장기부채 $656억(2025-12)→$1,289억(2026-06), 2026-06~09 424B5 다수 — AI 인프라 차입 조달. 2Q 순이익 $626억 중 비영업이익 $534억은 주로 Anthropic 투자 평가이익(비현금·일회성 성격). SBC TTM $193억. 발행주식 +1.6%(2025-04→2026-07, 10-Q 표지).
- **플래그**: Kuiper는 Starlink와 경쟁. Thiel Macro 13F 보유는 확인
- **Musk/Palantir 대립 스크린**: Kuiper가 Starlink와 경쟁 — 사업 경쟁, 공개 대립 근거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: amzn-u1 AWS 정부 발주
- **근거 도출 점수†(evidence-derived)**: sc=1.25 · 범위 1.25~4.00 · a(접근)=5 · n(중복)=1 · s(SoS)=미확인 · m(독점)=미확인(미산정) — 규칙: docs/observe_scoring_2026-10-03.md

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 독점 점수 리포트 미공개 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 확인 | Jeff Bezos 창업자·집행 의장 — 2026-02-24 기준 950,434,581주(8.8%), Andy Jassy CEO 2,313,536주(<1%) (DEF 14A 2026-04-09 — 검색 발췌, 표 원문은 직접 열람 못 함). 희석 감점 |
| 패러다임 | 확인 | 기술 변화: AWS·Trainium — AI 학습·추론이 클라우드 인프라 수요를 바꿈(Amazon IR 2026-07-30: AI 사업 $250억+, Anthropic·OpenAI Trainium 약정) · 산업 경제·유통 변화: JWCC·Secret |
| 네트워크(파생) | 부분확인 | 접근권 43 (계보 50 · 동맹 52) · 별칭 경유 Karp≡Palantir · Thiel · 13F 28.2% |
| AI 가속 | 확인 | 2Q26(Amazon IR 2026-07-30): AWS AI 사업 연환산 매출 $250억 초과·자체 칩 사업 $250억 초과(둘 다 전년 대비 세 자릿수 성장), Trainium에 Anthropic·OpenAI가 다년·멀티기가와트 약정, AWS 매출 |
| 정부·산업 | 확인 | JWCC 등 미 정부 클라우드 확정 발주(상위 8건 약 $6.8억) · 6.77억 달러 · 매출 비중 미확인(AWS 매출 대비 소액) |

- **미확인으로 남은 것**: AWS 클라우드 시장 점유율(1차 수치 없음) · JWCC 실제 집행 규모 · Kuiper(Leo)–Starlink 경쟁 결과 · Thiel·Musk 직접 지분 관계 · 점수·시세
- **출처**: [1](https://www.usaspending.gov/award/CONT_AWD_W519TC25FA004_9700_HC105023D0005_9700) [2](https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Second-Quarter-Results/) [3](https://www.sec.gov/Archives/edgar/data/1018724/000101872426000026/amzn-20260630.htm) [4](https://www.sec.gov/Archives/edgar/data/1018724/000110465926041026/0001104659-26-041026-index.html) [5](https://ir.aboutamazon.com/sec-filings/sec-filings-details/default.aspx?FilingId=19330567)
- **얇은 이유**: 재심: 평가 완료·근거 도출 점수 1.25(범위 1.25~4.00; SoS 근거 없음). 확인 4/8(정부·패러다임·리더·AI). 설비투자 TTM $1,730억·부채 $656억→$1,289억 플래그

### bbai

- **관계·리더·네트워크**: Palantir의 국방 AI 경쟁사 (§8). 공매도 31.5%.
- **리더**: Kevin McAleenan(CEO (2025-01 임명))
- **리더 축 근거**: [부분확인] Kevin McAleenan CEO(2025-01 임명). 창업자 아님·지분·재임 성과는 미확인
- **미 정부 계약**: USAspending 수령인 “BIGBEAR.AI FEDERAL, LLC” 육군 ORION(J-35 DSP) $605.9만 의무부담(2025-03-03; 회사 발표는 3.5년 $1,320만 상한)·Global Force Information Management 후속 양산 $391.8만(2024-09) 등. SeaPort NxG 프라임 IDIQ(최소보장 $500). Q1 2026 국가안보 백로그 $60M+(회사 IR).
- **정부 축 인코딩**: stage=award · J-35 ORION 확정 발주(의무부담 $606만) · SeaPort NxG IDIQ
- **희석/SBC/CapEx·재무**: 희석·현금: 발행주식 약 +65%(2.91억→4.79억, 2025-04→2026-06), 2025년 주식발행 유입 $6.37억에도 순손실 -$2.94억(FY2025), 2026-06 현금 $3,630만(2026-03 $1.0억), 424B5 2026-07-31. 매출 FY2025 $1.28억(-19%). SBC $2,330만. 차입 장부 $1,770만(2025-12 $1.42억)으로 축소.
- **플래그**: Palantir 국방 AI 경쟁
- **Musk/Palantir 대립 스크린**: Palantir 국방 AI 경쟁사 — 사업 경쟁이며 공개 대립 근거는 못 찾음(검색 2026-10-03). 대립 해석 여부는 사용자 판단
- **마일스톤(약속 vs 실적)**: bbai-f1 H1 재무

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 부분확인 | Kevin McAleenan CEO(2025-01 임명). 창업자 아님·지분·재임 성과는 미확인 |
| 패러다임 | 미확인 | 기술 변화·산업 경제 변화·단계 모두 미확인 |
| 네트워크(파생) | 미확인 | 그래프에서 핵심 8노드와 닿는 독립 경로 없음 — 네트워크 밖 또는 아직 미조사(정보 부족≠불리) |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 확인 | J-35 ORION 확정 발주(의무부담 $606만) · SeaPort NxG IDIQ · 1,320만 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 매출 비중 · 개별 발주 합산 · USAspending는 의무부담 기준이라 총 상한과 다름
- **출처**: [1](https://bigbear.ai/newsroom/bigbear-ai-awarded-contract-to-modernize-critical-department-of-defense-force-management-platform/) [2](https://ir.bigbear.ai/news-events/press-releases/detail/141/bigbear-ai-announces-first-quarter-2026-results-increases) [3](https://www.usaspending.gov/award/CONT_AWD_W519TC25C0017_9700_-NONE-_-NONE-) [4](https://www.usaspending.gov/award/CONT_AWD_W519TC24C0040_9700_-NONE-_-NONE-) [5](https://www.sec.gov/Archives/edgar/data/1836981/000183698126000064/bbai-20260630.htm)
- **얇은 이유**: 순위 불가(관찰 노드). ORION 의무부담 $606만뿐이고 희석 +65%·현금 $3,630만. 창업자 아님

### rklb

- **관계·리더·네트워크**: SpaceX 발사 경쟁 (§8) — 사업 경쟁일 뿐 소송·공개 대립 근거는 이번에 못 찾음(검색 2026-10-03). 1차: SDA Tranche 2 Transport Layer Beta 위성 18기 설계·제작·운용 OTA 약 $5.15억(2024-01-08, SDA·회사 8-K 99.1; 기본 $4.89억 + 인센티브·옵션 $2,600만; 2027-07 이전 발사).
- **리더**: Peter Beck(창업·CEO·CTO · 지분 7.51% (SC 13D/A 발췌))
- **리더 축 근거**: [확인] Peter Beck 창업·CEO·CTO, Series A 우선주 지명 이사·의장(2026 DEF 14A) — SC 13D/A(2026-03-27): 본인·계열 보통주 46,443,180주(7.51%, 2026-03-20 기준; 13D/A 목록 사이트 발췌). 희석(+30%)은 위험으로 병기
- **미 정부 계약**: SDA Tranche 2 Transport Layer Beta OTA 약 $5.15억(2024-01, Rocket Lab National Security LLC; OTA라 USAspending 계약 검색에는 안 잡힘) + USAspending 계약: NASA VADR 태스크오더 $5,160만(2023-03)·공군 STP-S30 $1,450만(2024-04)·NASA CAPSTONE $1,007만(2020-02)·NSSL Phase 3 Lane 1 $500만(2025-03) 등. 뉴멕시코 CHIPS 2,390만은 공장 보조금(GAO)이라 별도.
- **정부 축 인코딩**: stage=award · SDA 위성 18기 OTA $5.15억 · NASA/공군 발사 계약
- **희석/SBC/CapEx·재무**: 희석: 발행주식 4.61억→5.98억(2025-05→2026-08, +30%), 주식발행 유입 FY2025 $11.5억 + 2026 H1 $15.3억, 424B5 3회(2026-03·05·08). SBC FY2025 $7,110만(2026 H1 $4,770만). CapEx FY2025 $1.56억. 순손실 FY2025 -$1.98억, 영업현금 -$1.65억. 단 현금 $21.3억(2026-06)·장기부채 $1,310만으로 축소.
- **플래그**: SpaceX 발사 경쟁
- **Musk/Palantir 대립 스크린**: SpaceX 발사 경쟁사 — 사업 경쟁이며 소송·공개 대립 근거는 못 찾음(검색 2026-10-03). 대립 해석 여부는 사용자 판단
- **마일스톤(약속 vs 실적)**: rklb-1 SDA OTA, rklb-2 H1 재무

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 확인 | Peter Beck 창업·CEO·CTO, Series A 우선주 지명 이사·의장(2026 DEF 14A) — SC 13D/A(2026-03-27): 본인·계열 보통주 46,443,180주(7.51%, 2026-03-20 기준; 13D/A 목록 사이트  |
| 패러다임 | 미확인 | 기술 변화·산업 경제 변화·단계 모두 미확인 |
| 네트워크(파생) | 미확인 | 그래프에서 핵심 8노드와 닿는 독립 경로 없음 — 네트워크 밖 또는 아직 미조사(정보 부족≠불리) |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 확인 | SDA 위성 18기 OTA $5.15억 · NASA/공군 발사 계약 · 5.15억 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: SDA 계약 매출 인식 진행률 · Neutron 첫 발사 일정 · Beck 지분의 SEC 원문(13D/A는 목록 사이트 발췌)
- **출처**: [1](https://files.gao.gov/reports/GAO-26-107882/index.html) [2](https://www.sda.mil/space-development-agency-makes-third-award-to-build-18-additional-beta-variant-satellites-for-tranche-2-transport-layer/) [3](https://www.sec.gov/Archives/edgar/data/1819994/000095017024002931/rklb-ex99_1.htm) [4](https://www.usaspending.gov/award/CONT_AWD_80KSC023FA107_8000_80KSC022DA107_8000) [5](https://www.usaspending.gov/award/CONT_AWD_FA881824FB016_9700_FA881820D0008_9700) [6](https://www.usaspending.gov/award/CONT_AWD_FA881125FB007_9700_FA881125DB007_9700) [7](https://www.sec.gov/Archives/edgar/data/1819994/000181999426000062/rklb-20260630.htm) [8](https://www.stocktitan.net/sec-filings/RKLB/schedule-13d-a-rocket-lab-corp-amended-major-shareholder-report-5ee0eaa2bf4f.html)
- **얇은 이유**: 순위 불가(관찰 노드). 확인 근거는 SDA OTA $5.15억·Beck 7.51%(13D/A 발췌) — 희석 +30% 병기

### asts

- **관계·리더·네트워크**: Starlink 직접 경쟁 (§8). 공매도 21.8%.
- **리더**: Abel Avellan(창업·회장·CEO · Class A 20.8%·의결권 약 72% (SC 13D/A 발췌))
- **리더 축 근거**: [확인] Abel Avellan 창업·회장·CEO — SC 13D/A: Class A 78,163,078주(20.8%, 2026-02-27 기준; AST 유닛 포함) + Class C 전량 보유로 의결권 약 72%(2026 DEF 14A 요약; 13D/A·프록시 목록 사이트 발췌). SBC·희석 급증은 위험으로 병기
- **미 정부 계약**: SDA HALO Europa Track 2: AST SpaceMobile에 $3,000만 firm-fixed-price OTA 프라임 계약(2026-02, SDA 발표·회사 PR) — BlueBird로 군 단말 전술 SATCOM 시연(2027-12까지), SDA 최초 HALO 수주·AST 첫 프라임. USAspending에는 AST 수령 기록 없음(OTA). 상용 D2D는 2027 초 목표로 연기(회사).
- **정부 축 인코딩**: stage=proto · SDA 시연 OTA $3,000만 · 대형 라인 없음
- **희석/SBC/CapEx·재무**: 희석·자금·CapEx: 가중평균 주식 2.47억→2.99억(2025-09→2026-06), 2026 H1 순손실 -$4.22억(전년 -$1.45억), SBC H1 $1.19억(전년 $1,840만), CapEx H1 $8.59억(FY2025 $10.6억), 영업현금 H1 -$1.45억. 현금 $22.9억(2026-06), 424B5 2026-02 다수. 매출은 FY2024 $440만 수준.
- **플래그**: Starlink 직접 경쟁
- **Musk/Palantir 대립 스크린**: Starlink 직접 경쟁사 — 사업 경쟁이며 공개 대립 근거는 못 찾음(검색 2026-10-03). 대립 해석 여부는 사용자 판단
- **마일스톤(약속 vs 실적)**: asts-1 HALO Europa, asts-2 H1 재무

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 확인 | Abel Avellan 창업·회장·CEO — SC 13D/A: Class A 78,163,078주(20.8%, 2026-02-27 기준; AST 유닛 포함) + Class C 전량 보유로 의결권 약 72%(2026 DEF 14A 요약; 13D/A·프록 |
| 패러다임 | 미확인 | 기술 변화·산업 경제 변화·단계 모두 미확인 |
| 네트워크(파생) | 미확인 | 그래프에서 핵심 8노드와 닿는 독립 경로 없음 — 네트워크 밖 또는 아직 미조사(정보 부족≠불리) |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 부분확인 | SDA 시연 OTA $3,000만 · 대형 라인 없음 · 3,000만 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 연속 커버리지 달성일 · 상용 매출 · SDA HALO 계약 이행 · Avellan 13D/A 원문(목록 사이트 발췌)
- **출처**: [1](https://ast-science.com/faqs/) [2](https://satnews.com/2026/07/16/ast-spacemobile-defers-commercial-direct-to-device-timeline-to-early-2027/) [3](https://www.sda.mil/sda-makes-halo-europa-award/) [4](https://www.businesswire.com/news/home/20260222381971/en/AST-SpaceMobile-Awarded-%2430-Million-Prime-Contract-by-U.S.-Space-Development-Agency-for-HALO-Europa-Program) [5](https://www.sec.gov/Archives/edgar/data/1780312/000119312526342550/asts-20260630.htm) [6](https://www.stocktitan.net/sec-filings/ASTS/schedule-13d-a-ast-space-mobile-inc-amended-major-shareholder-report-ee3e7a406642.html)
- **얇은 이유**: 순위 불가(관찰 노드). SDA OTA $3,000만 시연, 상용 매출 전; SBC·CapEx 급증; Avellan 지분은 13D/A 발췌

### joby

- **관계·리더·네트워크**: NVIDIA 항공 파트너. Joby 2025-10-28: IGX Thor(Blackwell)의 유일한 항공 출시 파트너로 선정. Superpilot 자율비행을 군·민수용으로 개발. 지분 투자나 대금은 이 보도자료에 없음.
- **리더**: JoeBen Bevirt(창업·CEO·최고설계자 · 지분 9.40% (DEF 14A)); Paul Sciarra(집행 의장·최초 외부 투자자 · 5.76% (DEF 14A))
- **리더 축 근거**: [확인] JoeBen Bevirt 창업(2009)·CEO·최고설계자 — 2026 DEF 14A(2026-04-21): 본인·신탁 합계 92,154,657주(9.40%, 2026-03-31 기준). Toyota 13.10%·Baillie Gifford 6.37%·Sciarra Management Trust 5.76%. 희석(+25%)은 위험으로 병기
- **미 정부 계약**: 공군 Agility Prime 잠재 가치 최대 1.31억 달러(Joby IR 2023-04-25, 상한). USAspending 수령인 “JOBY AERO INC” 공군 계약 6건 합계 약 $2,029만: Oblique Flying Wing 시제 $1,380만(2024-02)·Xwing 원격운용 화물 시험 $310만(2023-03)·REFORPAC $244만(2025-02) 등 — 확정 의무부담은 상한의 일부. FAA 인증은 규제 절차.
- **정부 축 인코딩**: stage=proto · 공군 시제·운용 계약(상한) · 확정 의무부담 약 $2,029만
- **희석/SBC/CapEx·재무**: 희석·적자: 발행주식 7.92억→9.89억(2025-05→2026-08, +25%), 2026-08 ATM 424B5, 2026-01 전환사채 발행(장기부채 $0→$7.02억). 순손실 FY2025 -$9.3억(2026 H1 -$3.55억), SBC FY2025 $1.28억(H1 $9,600만), CapEx H1 $1.07억(전년 $2,710만), 영업현금 H1 -$3.18억. 현금·단기투자 $22.6억(2026-06). 매출 H1 $6,290만.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: joby-1 H1 재무·지분
- **근거 도출 점수†(evidence-derived)**: sc=2.00 · 범위 2.00~3.50 · a(접근)=5 · n(중복)=1 · s(SoS)=3 · m(독점)=미확인(미산정) — 규칙: docs/observe_scoring_2026-10-03.md

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 독점 점수 리포트 미공개 |
| 비밀 | 불리 | §8: 인증 선두는 사실이나 매출·수익화 전·희석 — 욕먹을 만함(단기) |
| SoS | 부분확인 | SoS 구성요소 · NVIDIA IGX Thor(Blackwell) 유일 항공 출시 파트너(Joby 2025-10-28) ‖ 근거 도출 점수†: 접근·중복·SoS만 반영(독점 m 미공개), 범위 2.00~3.50 · SoS 점수 3/5 |
| 리더 | 확인 | JoeBen Bevirt 창업(2009)·CEO·최고설계자 — 2026 DEF 14A(2026-04-21): 본인·신탁 합계 92,154,657주(9.40%, 2026-03-31 기준). Toyota 13.10%·Baillie Gifford 6.37% |
| 패러다임 | 확인 | 기술 변화: eVTOL·NVIDIA IGX Thor 항공 출시 파트너(§8) · 산업 경제·유통 변화: 자율비행·eVTOL이 도심 항공 유통을 바꾸는 단계(§8) — 상업 매출·마진은 미확인 · 단계: FAA 형식인증 마지막 단계 · 상업 매출 전(§ |
| 네트워크(파생) | 부분확인 | 접근권 23 (계보 0 · 동맹 59) · 별칭 경유 Huang≡NVIDIA · Huang · IGX Thor 항공 출시 파트너 (2025-10-28) |
| AI 가속 | 부분확인 | NVIDIA IGX Thor 유일 항공 출시 파트너(§8, 2025-10-28). Superpilot 자율비행. 상업 매출·효과 수치는 미확인 |
| 정부·산업 | 부분확인 | 공군 시제·운용 계약(상한) · 확정 의무부담 약 $2,029만 · 1.31억 달러 상한/최대 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 지분·대금(NVIDIA) · Agility Prime 이후 확정 의무부담 총액 · FAA 형식인증 일정 · 점수·가격
- **출처**: [1](https://www.jobyaviation.com/news/joby-taps-nvidia-to-accelerate-next-era-autonomous-flight-named-launch-partner-of-igx-thor) [2](https://www.sec.gov/Archives/edgar/data/1819848/000181984826000313/joby-20260421.htm) [3](https://www.sec.gov/Archives/edgar/data/1819848/000181984826000435/joby-20260630.htm) [4](https://www.usaspending.gov/award/CONT_AWD_FA873024PB005_9700_-NONE-_-NONE-) [5](https://www.usaspending.gov/award/CONT_AWD_FA228023P0002_9700_-NONE-_-NONE-) [6](https://www.usaspending.gov/award/CONT_AWD_FA228025F0012_9700_FA228024D0001_9700)
- **얇은 이유**: 근거 도출 점수 2.00(범위 2.00~3.50)로 순위 진입 — 확인 2/8(패러다임·리더); 상업 매출 전

### apld

- **관계·리더·네트워크**: 핵심 임차인이 CoreWeave(OpenAI 측). NVIDIA가 2024-09 사모 증자에 참여(현재 보유 여부 미확인).
- **리더**: Wes Cummins(공동창업·회장·CEO · 지분 7.6% (SC 13D/A 발췌, 일부 질권))
- **리더 축 근거**: [확인] Wes Cummins 공동창업·회장·CEO — SC 13D/A(2026-07-09): 22,042,487주(7.6%, 2026-07-07 기준; 일부 질권 설정; 목록 사이트 발췌). SBC 급증·희석(+30%)은 위험으로 병기
- **미 정부 계약**: 미 정부 조달 계약 없음 — USAspending 수령인 “Applied Digital” 검색 결과는 무관한 법인(Applied Digital Solutions Inc, 해군·육군 음성녹음기 $2.5만·$1.4만)뿐(2026-10-03). 산업 검증: CoreWeave Polaris Forge 1 총 400MW 장기 임대 · 초기기간 예상 임대매출 약 $11B(회사·8-K 2025-08).
- **정부 축 인코딩**: stage=ind · CoreWeave 400MW 장기 임대 · 미 정부 금액 미확인
- **희석/SBC/CapEx·재무**: 희석·SBC 급증: 발행주식 2.25억→2.92억(2025-04→2026-07, +30%), SBC FY2026(5월 결산) $2.20억(FY2025 $2,270만), 영업손실 FY2026 -$2.37억, 매출 $6.11억(+167%). 영업현금 FY2026 +$8,970만. 현금 $15.9억(2026-05). 부채 약 50억 달러·임대료 대부분 2029년부터(기존 기록). 창업자 Cummins 지분 질권 설정(13D/A).
- **플래그**: 핵심 임차인이 CoreWeave. NVIDIA 현재 보유는 미확인
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: apld-f1 FY2026

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 확인 | Wes Cummins 공동창업·회장·CEO — SC 13D/A(2026-07-09): 22,042,487주(7.6%, 2026-07-07 기준; 일부 질권 설정; 목록 사이트 발췌). SBC 급증·희석(+30%)은 위험으로 병기 |
| 패러다임 | 미확인 | 기술 변화·산업 경제 변화·단계 모두 미확인 |
| 네트워크(파생) | 부분확인 | 접근권 11 (계보 0 · 동맹 42) · 별칭 경유 Huang≡NVIDIA |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 부분확인 | CoreWeave 400MW 장기 임대 · 미 정부 금액 미확인 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: NVIDIA 현재 보유 여부 · 가동 일정 준수 · 부채 항목별 수치(XBRL 태그 미추출) · CapEx 수치(태그 미추출)
- **출처**: [1](https://ir.applieddigital.com/news-events/press-releases/detail/128/applied-digital-finalizes-additional-150mw-lease-with) [2](https://www.reuters.com/technology/applied-digital-surges-funding-deal-with-investors-including-nvidia-2024-09-05/) [3](https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm) [4](https://www.stocktitan.net/sec-filings/APLD/schedule-13d-a-applied-digital-corp-amended-major-shareholder-report-57b8ac7d5c42.html)
- **얇은 이유**: 순위 불가(관찰 노드). 미 정부 계약 0건; SBC 10배 증가·희석 +30%·Cummins 지분 질권

### micron

- **관계·리더·네트워크**: HBM·SOCAMM 공급. Micron IR(GTC 2025-03-18): HBM3E 12H 36GB는 NVIDIA HGX B300 NVL16·GB300 NVL72용, 8H 24GB는 HGX B200·GB200 NVL72용으로 설계·공급하고 SOCAMM(LPDDR5X)은 NVIDIA와 공동 개발. IR(2026-03-16): HBM4 36GB 12H를 2026년 1분기부터 양산 출하, “NVIDIA Vera Rubin용으로 설계”. FQ3-26 보도자료(2026-06-24): HBM4가 “lead customer’s platform”에 대량 출하 중(고객명 미공개), 누적 HBM4 매출 $10억 초과(준비발언). 2차 출처(Substack, 1차 아님)는 Vera Rubin HBM4 물량을 SK하이닉스 약 70%·삼성 약 30%로 배분해 Micron이 못 땄다고 주장 — Micron IR과 어긋나며 1차로 확인되지 않음. 그래프의 HBM4 주 공급 서술은 SK하이닉스 쪽 유지.
- **리더**: Sanjay Mehrotra(의장·CEO (Micron 리더십))
- **미 정부 계약**: CHIPS(상무부) — Micron 8-K(2024-12-10): Idaho 최대 $15억·New York 최대 $46억 + 인력 최대 $6,500만의 구속력 있는 Funding Agreement(성과 마일스톤별 지급)와 Manassas(버지니아) 최대 $2.75억 비구속 PMT(방산·항공우주·자동차 장수명 DRAM) → 총 최대 $64.4억(NIST). 2026-05 Manassas 1α DRAM 생산 시작(Micron). 제품 조달: USAspending “Micron Technology” 계약은 2016 DTRA 고성능 컴퓨팅 $299.7만 1건뿐(최근 3년 0건). 공장 보조금이라 조달(확정 발주)로 치지 않아 부분확인.
- **정부 축 인코딩**: stage=chips · CHIPS 공장 보조금(구속 Funding Agreement) · 조달 최근 3년 0건
- **희석/SBC/CapEx·재무**: 재무(FQ3-26 보도자료 2026-06-24·10-Q 2026-05-28): FQ3 매출 $414.6억(전년 동기 $93.0억, +346%)·GAAP 순이익 $282.4억·영업현금 $253.9억, 9개월 누계 영업이익 $556억·순이익 $473억. CapEx 9개월 $196억(FY2025 $158.6억; FQ3 순 $71억), SBC 9개월 $9.5억. 발행주식 11.18억→11.29억(+1%)로 희석 미미. 현금·투자 $302억(2026-05), 장기부채 $88억(2025-11). 위험: 상위 10개 고객이 매출의 약 절반(10-K), 특허소송 배심 $4.45억(항소 중, 10-K 요약), 사이클 정점 우려, 16개 SCA(5년) 이행 의무.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: mu-f1 FY2026 3Q 누계
- **근거 도출 점수†(evidence-derived)**: sc=2.00 · 범위 2.00~3.50 · a(접근)=5 · n(중복)=1 · s(SoS)=3 · m(독점)=미확인(미산정) — 규칙: docs/observe_scoring_2026-10-03.md

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | DRAM은 Samsung·SK hynix·Micron 3강 과점(10-K 경쟁사 명시, 2025) + 16개 5년 SCA로 물량 락인 시도(FQ3-26 준비발언). HBM 점유는 DRAM 점유에 가깝게 유지한다고 회사가 발언 — 독점 점수(m)는 근거 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 부분확인 | SoS 구성요소 · HBM·SOCAMM이 NVIDIA 가속기 스택의 메모리 부품층(Micron IR 2025-03·2026-03) ‖ 근거 도출 점수†: 접근·중복·SoS만 반영(독점 m 미공개), 범위 2.00~3.50 · SoS 점수 3/5 |
| 리더 | 미확인 | 창업자·리더 근거 미수집 · 희석·CapEx 여부도 미확인 |
| 패러다임 | 확인 | 기술 변화: HBM·SOCAMM — AI 가속기의 대역폭 병목을 푸는 메모리(Micron IR GTC 2025·2026, HBM3E→HBM4) · 산업 경제·유통 변화: 전략고객계약(SCA) 16건: 보통 5년(2026~2030)·DRAM 물량 약 2 |
| 네트워크(파생) | 부분확인 | 접근권 39 (계보 0 · 동맹 69) · 별칭 경유 Huang≡NVIDIA · Huang · HBM3E → H200 (Micron IR 2024-02-26) |
| AI 가속 | 확인 | FQ3-26(2026-06-24, Micron IR·준비발언): 데이터센터 매출 $250억 초과(연환산 $1,000억+)·데이터센터 SSD $50억 초과·HBM4 누적 매출 $10억 초과. HBM3E는 NVIDIA H200·B200·GB300 탑재용으 |
| 정부·산업 | 부분확인 | CHIPS 공장 보조금(구속 Funding Agreement) · 조달 최근 3년 0건 · 64.4억 달러 상한/최대 보조금 · 매출 비중 미확인 |

- **미확인으로 남은 것**: HBM4의 NVIDIA 실제 공급 비중(Micron은 lead customer 비공개) · HBM 점유율 수치(회사는 “DRAM 점유율에 가깝게”라고만 발언) · SCA 계약 금액·가격 조건 · Manassas 2.75억 PMT의 최종 구속 계약 전환 여부 · 임원 지분 DEF 14A 표(Form 4만 확인) · 시세
- **출처**: [1](https://www.sec.gov/Archives/edgar/data/723125/000072312526000013/a2026q3ex991-pressrelease.htm) [2](https://s25.q4cdn.com/621799436/files/doc_financials/2026/q3/Q3-FY26-Prepared-Remarks.pdf) [3](https://www.globenewswire.com/news-release/2025/03/18/3044997/14450/en/Micron-Innovates-From-the-Data-Center-to-the-Edge-With-NVIDIA.html) [4](https://investors.micron.com/news/press-release/2026/Micron-in-High-Volume-Production-of-HBM4-Designed-for-NVIDIA-Vera-Rubin-PCIe-Gen6-SSD-and-SOCAMM2-03-16-2026/default.aspx) [5](https://www.sec.gov/Archives/edgar/data/723125/000110465924127174/tm2430615d1_8k.htm) [6](https://www.nist.gov/chips/micron-virginia-manassas) [7](https://www.micron.com/us-expansion/va) [8](https://www.sec.gov/Archives/edgar/data/723125/000072312525000028/mu-20250828.htm) [9](https://investors.micron.com/static-files/9c303c09-4eef-481c-b2f0-c46ae66e9a75) [10](https://www.usaspending.gov/award/CONT_AWD_HDTRA116P0001_9700_-NONE-_-NONE-) [11](https://drrobertcastellano.substack.com/p/micron-is-locked-out-of-hbm4-in-nvidias)
- **얇은 이유**: 재심(2026-10-03): 평가 완료·근거 도출 점수 2.00(범위 2.00~3.50). 확인 2/8(패러다임·AI). 정부=CHIPS 보조금(부분), 리더=부분(창업자 아님·지분 약 0.1%), HBM4 NVIDIA 비중 비공개·2차 보도와 상충

## 배치 B6 (바이오·AI 소프트웨어 관찰 노드 8)

### tem

- **관계·리더·네트워크**: 정밀의료 AI·임상·유전체 데이터 플랫폼(나스닥 TEM). 최근: Recursion과 데이터 파트너십 연장(2029-11) 및 Recursion TxFM RNA 모델 종양학 라이선스(Tempus가 $12M 지급, 2026-09-15/21 회사·BioSpace). Thiel·NVIDIA·Palantir 직접 지분·제휴는 이번 조사에서 미확인.
- **리더**: Eric Lefkofsky(창업·CEO · Class A 24.0% (SC 13G/A))
- **리더 축 근거**: [확인] Eric Lefkofsky 창업·CEO — SC 13G/A(2026-02-10): 42,767,997주(Class A 24.0%; 본인 1,478,213 + 공동 41,289,784). Class B는 주당 30표라 의결권은 더 큼(DEF 14A 2026). SBC·적자는 위험으로 병기
- **미 정부 계약**: USAspending 수령인 “TEMPUS AI, INC” 상위 8건 의무부담 합계 약 $6,300만: NIH ADAPT CRO 지원 $2,419만(2025-09)·VA MVP Tasso+ 검사 $839만(2026-07)·VA 종양-정상 유전체 검사 연도별 $800만·$600만·$572만·$553만(2023~2026) 등 + NIH 보조금 $262만(2017). 실제 매출 비중은 미확인.
- **정부 축 인코딩**: stage=award · NIH·VA 확정 계약 다수(상위 8건 약 $6,300만)
- **희석/SBC/CapEx·재무**: 적자·SBC: 2026 H1 매출 $7.31억(+28%)이나 영업손실 -$1.61억, SBC $1.07억(전년 H1 $4,540만; FY2024 $5.34억), 영업현금 -$8,080만, 현금 $6.0억(2026-06). 주식 수 XBRL 태그 오표기로 희석률은 이번에 미산출. 창업자 Lefkofsky 24.0%(Class B 30표/주 구조).
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: tem-f1 재무·정부 기록

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 【분석 보류】바이오 관찰 · 비밀 스크린 미수행 → 철학 분모 제외 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 확인 | Eric Lefkofsky 창업·CEO — SC 13G/A(2026-02-10): 42,767,997주(Class A 24.0%; 본인 1,478,213 + 공동 41,289,784). Class B는 주당 30표라 의결권은 더 큼(DEF 14A 20 |
| 패러다임 | 확인 | 기술 변화: 정밀의료 임상·유전체 데이터에 AI를 올리는 플랫폼(회사) · 산업 경제·유통 변화: Recursion 데이터·RNA 모델 제휴 연장(2026-09) — 점유·마진 미확인 · 단계: 상장 · 상용 데이터 플랫폼 |
| 네트워크(파생) | 부분확인 | 접근권 10 (계보 0 · 동맹 41) · 별칭 경유 Huang≡NVIDIA |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 확인 | NIH·VA 확정 계약 다수(상위 8건 약 $6,300만) · 6,300만 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: Thiel·NVIDIA·Palantir 직접 연결 · 점수 전체 · 정부 매출 비중 · 희석률(주식 수 태그 오표기)
- **출처**: [1](https://www.usaspending.gov/award/CONT_AWD_75N99225C00002_7529_-NONE-_-NONE-) [2](https://www.usaspending.gov/award/CONT_AWD_36C24E26N0165_3600_36C24E26D0008_3600) [3](https://www.usaspending.gov/award/CONT_AWD_36C10G23N0026_3600_36C10G22D0004_3600) [4](https://www.sec.gov/Archives/edgar/data/1717115/000119312526326090/tem-20260630.htm) [5](https://investors.tempus.com/static-files/6c0c5609-d744-487f-b608-0aae0e281650)
- **얇은 이유**: 순위 불가(관찰 노드). gov 확인(NIH·VA 약 $6,300만)·lead 확인(24.0%) 이나 SBC·적자; 주식 수 태그 오표기로 희석률 미산출

### ibrx

- **관계·리더·네트워크**: 상용 면역항암(ANKTIVA®). 최근: FDA가 BCG-nonresponsive NMIBC papillary(CIS 없음) sBLA 접수, PDUFA 2027-01-06(회사 IR 2026-05-19). Q2 2026 순제품매출 $50.7M(+92% YoY), H1 $94.8M(+121%)(회사 EX-99.1 요약). Thiel 네트워크 직접 연결 미확인.
- **리더**: Patrick Soon-Shiong(창업·회장·CEO · 약 62.5~64.8% (DEF 14A·SC 13D/A))
- **리더 축 근거**: [확인] Patrick Soon-Shiong 창업·회장·CEO — 2026 DEF 14A: 본인·계열 약 62.5%(2026-04-13 기준), SC 13D/A: 64.8%(2026-07-31 기준; 목록 사이트 발췌). 지배주주 구조 + 희석(+20%)·현금 감소는 위험으로 병기
- **미 정부 계약**: USAspending 수령인 “ImmunityBio” 계약·보조금 0건(2026-10-03). 상업 제품 ANKTIVA 매출이 근거(Q2 2026 순제품 $50.7M, 회사). 미 정부 조달 대형 계약 없음.
- **정부 축 인코딩**: stage=ind · ANKTIVA 상용 매출 · 미 정부 조달 없음
- **희석/SBC/CapEx·재무**: 희석·현금: 발행주식 8.83억→10.60억(2025-05→2026-07, +20%), 현금 $7,570만(2026-06; 2026-03 $2.05억), 2026 H1 순손실 -$8.63억(영업손실 -$1.32억 — 차이는 비영업 손익, 주석 미대조), 영업현금 H1 -$1.42억. 매출 H1 $9,540만(전년 $4,290만). 지배주주 Soon-Shiong 62.5%→64.8%(희석·지배 구조 리스크). sBLA는 단일군·외삽 정당화가 리뷰 초점.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: ibrx-f1 재무·정부 기록

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 【분석 보류】바이오 관찰 · ANKTIVA sBLA PDUFA는 일정 탭. claim 미산정 → 철학 분모 제외 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 확인 | Patrick Soon-Shiong 창업·회장·CEO — 2026 DEF 14A: 본인·계열 약 62.5%(2026-04-13 기준), SC 13D/A: 64.8%(2026-07-31 기준; 목록 사이트 발췌). 지배주주 구조 + 희석(+20%)·현금 |
| 패러다임 | 부분확인 | 기술 변화: ANKTIVA 상용 면역항암 + papillary sBLA(PDUFA 2027-01-06, 회사 IR) · 산업 경제·유통 변화: 미확인 · 단계: 상용 매출 성장 중 · 적응증 확장 심사 |
| 네트워크(파생) | 미확인 | 그래프에서 핵심 8노드와 닿는 독립 경로 없음 — 네트워크 밖 또는 아직 미조사(정보 부족≠불리) |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 부분확인 | ANKTIVA 상용 매출 · 미 정부 조달 없음 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: Thiel·FF·a16z·Palantir 연결 · 점수 전체 · papillary 승인 여부(미결정) · 순손실-영업손실 차이의 원인(주석 미열람)
- **출처**: [1](https://www.sec.gov/Archives/edgar/data/1326110/000132611026000050/def14a2026427.htm) [2](https://www.stocktitan.net/sec-filings/IBRX/schedule-13d-a-immunity-bio-inc-amended-major-shareholder-report-6cfff079fdb6.html) [3](https://www.sec.gov/Archives/edgar/data/1326110/000132611026000064/ibrx-20260609.htm)
- **얇은 이유**: 순위 불가(관찰 노드). 미 정부 계약 0건; 지배주주 62.5~64.8%에 희석 +20%·현금 $7,570만

### rxrx

- **관계·리더·네트워크**: TechBio·AI 신약 탐색. NVIDIA와 2023 전략 제휴·$50M 투자, BioHive-2(DGX)·Phenom을 BioNeMo에 공개(회사·NVIDIA 보도). 최근: 2026-09-15 Tempus와 데이터 라이선스 연장(2029-11까지)·연 라이선스료 3·4·5년차 각 $14M(약정 $42M/3년) + TxFM RNA 파운데이션 모델 종양학 비독점 라이선스 $12M(2회 $6M)(회사 BioSpace·8-K 요약). Thiel·FF·Palantir 직접 연결은 미확인.
- **리더**: Chris Gibson(공동창업·CEO)
- **리더 축 근거**: [부분확인] Chris Gibson 공동창업·CEO(위키백과 2차). 지분·재임 성과는 미확인
- **미 정부 계약**: 미 정부 조달 거의 없음 — USAspending “Recursion Pharmaceuticals” NIH 보조금 $161만(2016-09, 노화 관련 senolytics) 1건뿐(2026-10-03). 산업 검증: NVIDIA BioNeMo·BioHive 스택.
- **정부 축 인코딩**: stage=ind · NVIDIA 산업 검증 · 미 정부 금액 미확인
- **희석/SBC/CapEx·재무**: 희석·적자: 가중평균 주식 4.23억→5.33억(2025-09→2026-06), 2026-02 ATM 424B5, 주식발행 유입 FY2025 $5.29억. 순손실 FY2025 -$6.45억(2026 H1 -$2.49억), SBC FY2025 $1.11억, 영업현금 H1 -$1.87억, 현금 $5.46억(2026-06). 매출 H1 $1,410만(전년 $3,400만).
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: rxrx-f1 재무·정부 기록

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 【분석 보류】바이오 관찰 · 비밀 스크린 미수행. NVIDIA BioNeMo·Tempus 제휴는 확인되나 claim 미산정 → 철학 분모 제외 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 부분확인 | Chris Gibson 공동창업·CEO(위키백과 2차). 지분·재임 성과는 미확인 |
| 패러다임 | 확인 | 기술 변화: AI·페노믹스 신약 탐색 플랫폼 + NVIDIA BioHive/BioNeMo(회사·NVIDIA) · 산업 경제·유통 변화: Tempus에 TxFM RNA 모델 라이선스·데이터 연장(2026-09) — 마진·점유 미확인 · 단계: 상장 ·  |
| 네트워크(파생) | 부분확인 | 접근권 23 (계보 0 · 동맹 59) · 별칭 경유 Huang≡NVIDIA · Huang · 2023 전략 제휴·$50M · BioHive/BioNeMo (회사·NVIDIA) |
| AI 가속 | 부분확인 | NVIDIA BioHive/BioNeMo·페노믹스 플랫폼 제휴(회사·NVIDIA). 원가·마진 효과 수치는 미확인 |
| 정부·산업 | 부분확인 | NVIDIA 산업 검증 · 미 정부 금액 미확인 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: Thiel·FF·Palantir 연결 · 미 정부 계약 금액 · 점수 전체 · Roche/Genentech 옵션 상세 금액 · Gibson 지분(DEF 14A 원문 미열람)
- **출처**: [1](https://www.recursion.com/partners) [2](https://www.sec.gov/Archives/edgar/data/1601830/000160183026000098/rxrx-20260630.htm) [3](https://www.usaspending.gov/award/ASST_NON_R44AG053131_075)
- **얇은 이유**: 순위 불가(관찰 노드). 미 정부 기록은 2016 NIH $161만뿐; 희석·적자; 창업자 지분 미확인

### abcl

- **관계·리더·네트워크**: 항체 발굴·다중특이 T-cell engager 플랫폼. 최근: 2026-06-17 Jazz와 GI/고형암 TCE 협업 — 선불 $56M(2프로그램)+3번째 개시 시 $28M, 옵션 행사 시 프로그램당 최대 $792M 마일스톤+로열티(회사·Jazz IR). 2026-07-29 Vertex와 자가면역 등 TCE 협업 — 선불 $28M, Vertex가 R&D 전액·상업화 권리(회사 IR·SEC). Thiel 네트워크 직접 연결 미확인.
- **리더**: Carl Hansen(공동창업·CEO)
- **리더 축 근거**: [부분확인] Carl Hansen 공동창업·CEO(위키백과 2차). 지분·재임 성과는 미확인
- **미 정부 계약**: USAspending 수령인 “ABCELLERA BIOLOGICS INC”: 보조금 $1,762만(ASST D18AC00002, 2018-01, 수여 기관 표기 “Departmental Offices”)·CDC 계약 $88.4만(2022-08, 인간 항체 유전자이식 마우스). 대형 최근 조달 계약은 없음.
- **정부 축 인코딩**: stage=cost · 정부 보조금·소액 계약(2018·2022) · 최근 조달 없음
- **희석/SBC/CapEx·재무**: SBC·현금: SBC FY2025 $5,580만(2026 H1 $2,430만), 순손실 FY2025 -$1.46억(H1 -$9,860만), 현금·단기투자 $5.40억(2026-06), 발행주식 2.99억→3.07억(+3%). 매출 FY2025 $7,510만(2026 H1 $1,240만 vs 전년 $2,130만). 선불·마일스톤은 옵션·단계 조건.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: abcl-f1 재무·정부 기록

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 【분석 보류】바이오 관찰 · 비밀 스크린 미수행 → 철학 분모 제외 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 부분확인 | Carl Hansen 공동창업·CEO(위키백과 2차). 지분·재임 성과는 미확인 |
| 패러다임 | 부분확인 | 기술 변화: 다중특이 T-cell engager 발굴 엔진(Jazz·Vertex 2026 협업, 회사 IR) · 산업 경제·유통 변화: 미확인 · 단계: 임상 전·파트너 옵션 단계 |
| 네트워크(파생) | 미확인 | 그래프에서 핵심 8노드와 닿는 독립 경로 없음 — 네트워크 밖 또는 아직 미조사(정보 부족≠불리) |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 부분확인 | 정부 보조금·소액 계약(2018·2022) · 최근 조달 없음 · 1,800만 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: Thiel·FF·a16z·Palantir 연결 · 점수 전체 · 마일스톤 실제 수령액 · D18AC00002의 수여 기관·목적(USAspending 표기만 확인)
- **출처**: [1](https://www.sec.gov/Archives/edgar/data/1703057/000170305726000012/abcl-20251231.htm) [2](https://www.usaspending.gov/award/ASST_NON_D18AC00002_014) [3](https://www.usaspending.gov/award/CONT_AWD_75D30122C14450_7523_-NONE-_-NONE-)
- **얇은 이유**: 순위 불가(관찰 노드). 정부 기록은 2018 보조금·2022 소액 계약뿐; 창업자 지분 미확인

### bfly

- **관계·리더·네트워크**: 반도체 초음파(Ultrasound-on-Chip™)·클라우드·AI. 최근: Q2 2026 매출 $32.6M(+39% YoY), 총마진 71%, FY2026 매출 가이던스 $119–123M로 상향·조정 EBITDA 손실 $19–23M으로 개선(회사 IR 2026-07-30). Thiel 네트워크 직접 연결 미확인.
- **리더**: Jonathan Rothberg(창업자); Joseph DeVivo(사장·CEO)
- **리더 축 근거**: [부분확인] Jonathan Rothberg 창업자(위키백과 2차) · Joseph DeVivo CEO. 지분·재임 성과는 미확인
- **미 정부 계약**: USAspending 수령인 “BFLY OPERATIONS INC” 소액 구매 다수(건당 $2.5만~$15.4만: 육군 프로브 번들 $15.4만(2022-09)·국무부 $12.9만 등). 대형 조달 계약 없음.
- **정부 축 인코딩**: stage=line · 소액 정부 구매 다수 · 상용 매출이 본체
- **희석/SBC/CapEx·재무**: 적자·희석: 순손실 FY2025 -$7,710만(2026 H1 -$2,560만), 영업현금 H1 -$3,020만, 현금 $1.25억(2026-06; 2025-12 $1.51억), 가중평균 주식 2.45억→2.62억(2025-09→2026-06). 매출 FY2025 $9,760만(2026 H1 $5,910만, +33%). SBC FY2025 $2,340만.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: bfly-f1 재무·정부 기록

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 【분석 보류】바이오 관찰 · 비밀 스크린 미수행 → 철학 분모 제외 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 부분확인 | Jonathan Rothberg 창업자(위키백과 2차) · Joseph DeVivo CEO. 지분·재임 성과는 미확인 |
| 패러다임 | 부분확인 | 기술 변화: Ultrasound-on-Chip™ + 클라우드·AI 임베디드 초음파(회사 IR) · 산업 경제·유통 변화: 미확인 · 단계: 상용 성장·가이던스 상향(Q2 2026) · 적자 지속 |
| 네트워크(파생) | 미확인 | 그래프에서 핵심 8노드와 닿는 독립 경로 없음 — 네트워크 밖 또는 아직 미조사(정보 부족≠불리) |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 부분확인 | 소액 정부 구매 다수 · 상용 매출이 본체 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: Thiel·FF·a16z·Palantir 연결 · 점수 전체 · 정부 매출 비중 · Rothberg 지분
- **출처**: [1](https://www.sec.gov/Archives/edgar/data/1804176/000180417626000009/bfly-20251231.htm) [2](https://www.usaspending.gov/award/CONT_AWD_W50S8L22P0011_9700_-NONE-_-NONE-)
- **얇은 이유**: 순위 불가(관찰 노드). 정부 구매는 건당 소액; 창업자 지분 미확인

### genb

- **관계·리더·네트워크**: NVIDIA 13F 보유로만 연결. stockzoa·InsiderSet는 NVIDIA Corp(CIK 0001045810)가 2026-06-30 기준 833,325주를 보유한 것으로 집계. SEC 13F XML은 이번에 열지 않아 부분확인. 전략 제휴 보도자료는 확인하지 못함.
- **미 정부 계약**: 미 정부 계약 미확인
- **희석/SBC/CapEx·재무**: 2026 상장 직후: 가중평균 주식 3,290만(2025-06)→1.28억(2026-06), 2026 H1 순손실 -$1.29억(전년 -$9,410만)·SBC $1,460만, 현금·단기투자 $4.57억(2026-06). 매출 H1 $1,350만(전년 $1,890만). 보유 주식 수(NVIDIA 833,325주)는 2차 집계.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: genb-f1 재무·정부 기록

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 미확인 | 창업자·리더 근거 미수집 · 희석·CapEx 여부도 미확인 |
| 패러다임 | 미확인 | 기술 변화·산업 경제 변화·단계 모두 미확인 |
| 네트워크(파생) | 부분확인 | 접근권 13 (계보 0 · 동맹 52) · 별칭 경유 Huang≡NVIDIA · Huang · 13F 집계 833,325주 (원문 미대조) (부분·미확인) |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 미확인 | 미확인 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 13F 원문 대조 · 전략 제휴 여부 · 점수·가격 · SEC 10-Q 원문 미열람(XBRL만)
- **출처**: [1](https://stockzoa.com/cusip/370920100/ownership/nvidia-corp/) [2](https://www.sec.gov/Archives/edgar/data/1045810/000104581026000065/)
- **얇은 이유**: 순위 불가(관찰 노드). 상장 직후(2026) — 정부 계약 0건, NVIDIA 보유는 2차 집계(13F 원문 미대조)

### inkt

- **관계·리더·네트워크**: 동종 iNKT 세포치료(agenT-797). 최근: 중증 폐손상/ARDS 대상 무작위 Phase 2(C-1300-02, NCT07615010) 2026-05 첫 투여·모집 중(회사 BioSpace·ClinicalTrials.gov). 2026-08 MHSRS에서 초기 Day28 관찰 발표(회사 GlobeNewswire) — 예비·소규모. Thiel 네트워크 직접 연결 미확인.
- **리더**: Jennifer Buell(CEO)
- **리더 축 근거**: [부분확인] Jennifer Buell CEO(회사 IR). 창업자 여부·지분·재임 성과는 미확인
- **미 정부 계약**: USAspending 수령인 “MINK THERAPEUTICS INC” NIH SBIR 보조금 $61.3만(R41AI192061, 2025-05, 동종 iNKT 세포 HSCT 적응증). 미 정부 조달 계약은 없음. Phase 2 시험(NCT07615010) 모집 중 · 상용 전.
- **정부 축 인코딩**: stage=cost · NIH 소액 보조금 · Phase 2 모집 · 상용 전
- **희석/SBC/CapEx·재무**: 현금·희석: 현금 $880만(2026-06; 2025-12 $1,340만), 순손실 FY2025 -$1,250만, 발행주식 4.0M→5.1M(+28%, 2025-05→2026-08) — 소규모 재무라 추가 조달 불가피. 예비 데이터는 확정 효능 아님.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: inkt-f1 재무·정부 기록

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 【분석 보류】바이오 관찰 · 비밀 스크린 미수행 → 철학 분모 제외 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 부분확인 | Jennifer Buell CEO(회사 IR). 창업자 여부·지분·재임 성과는 미확인 |
| 패러다임 | 확인 | 기술 변화: 동종 iNKT(agenT-797) — ARDS Phase 2 무작위(NCT07615010) · 산업 경제·유통 변화: 중증 폐손상 치료 유통에 iNKT를 넣는 임상 단계(회사·CT.gov) — 확정 효능·상용 전 · 단계: 임상 단계 ·  |
| 네트워크(파생) | 미확인 | 그래프에서 핵심 8노드와 닿는 독립 경로 없음 — 네트워크 밖 또는 아직 미조사(정보 부족≠불리) |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 부분확인 | NIH 소액 보조금 · Phase 2 모집 · 상용 전 · 600만 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: Thiel·FF·a16z·Palantir 연결 · 점수 전체 · 무작위 Phase 2 확정 효능 · 대주주(Agenus 등) 지분 원문
- **출처**: [1](https://www.sec.gov/Archives/edgar/data/1840229/000119312526134813/inkt-20251231.htm) [2](https://www.usaspending.gov/award/ASST_NON_R41AI192061_075)
- **얇은 이유**: 순위 불가(관찰 노드). NIH 소액 보조금 $61만뿐; 현금 $880만 소규모 재무

### snps

- **관계·리더·네트워크**: NVIDIA 설계 소프트웨어 파트너. NVIDIA Newsroom 2025-12-01: 다년·비독점 확대 제휴. NVIDIA가 Synopsys 보통주에 20억 달러 투자, 매수가 주당 414.79달러. CUDA-X·에이전트 AI·Omniverse 디지털 트윈. 2026-09-30 Synopsys는 OpenAI와 GPT-Synopsys 다년 협약, Amazon과 10억 달러 초과 다년 IP 협약도 발표. Amazon 선은 그래프에 따로 긋지 않음.
- **미 정부 계약**: 미 정부 조달 대형 계약 없음 — USAspending “SYNOPSYS, INC.” 소프트웨어 라이선스 구매(건당 $21만~$56만: 육군 Protecode $55.8만(2020), 공군 $31.0만(2023), DMEA TCAD $29.1만(2025) 등). 산업 검증: NVIDIA 20억 지분·다년 제휴 + OpenAI·Amazon 다년 협약.
- **정부 축 인코딩**: stage=line · 소액 라이선스 구매 · NVIDIA·OpenAI·Amazon 산업 검증
- **희석/SBC/CapEx·재무**: 재무(10-K/10-Q): 순이익 FY2025(10월 결산) $13.3억(FY2024 $22.6억), 2026 3분기 누계 영업이익 $6.81억(전년 $7.94억); SBC FY2025 $8.93억; 발행주식 1.55억→1.92억(2025-05→2026-02, 인수 시기와 겹침 — 원인은 10-K 미대조). 현금 $36.1억(2026-07).
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **마일스톤(약속 vs 실적)**: snps-f1 재무·정부 기록

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | EDA·IP가 NVIDIA·OpenAI·Amazon 설계 스택에 묶임(다년 제휴) — 독점 점수는 별도 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 미확인 | 창업자·리더 근거 미수집 · 희석·CapEx 여부도 미확인 |
| 패러다임 | 확인 | 기술 변화: 칩 설계 EDA·IP — AI·에이전트 설계 도구층(NVIDIA·OpenAI 협약) · 산업 경제·유통 변화: 설계 SW·IP가 GPU·프런티어 모델 스택에 묶임(§1 인접) — 마진 수치는 미확인 · 단계: 상장 · 초기 아님 |
| 네트워크(파생) | 부분확인 | 접근권 45 (계보 0 · 동맹 63) · 별칭 경유 Huang≡NVIDIA · Huang · 보통주 20억 달러 (2025-12-01) |
| AI 가속 | 부분확인 | NVIDIA 20억 지분·다년 제휴 + OpenAI GPT-Synopsys·Amazon 다년 IP(§1 인접). 설계 AI 가속 수치는 미확인 |
| 정부·산업 | 부분확인 | 소액 라이선스 구매 · NVIDIA·OpenAI·Amazon 산업 검증 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 미 정부 계약 금액 · 점수·가격 · 발행주식 증가 원인(10-K 주석 미대조)
- **출처**: [1](https://nvidianews.nvidia.com/news/nvidia-and-synopsys-announce-strategic-partnership-to-revolutionize-engineering-and-design) [2](https://news.synopsys.com/2026-09-30-OpenAI-and-Synopsys-Announce-GPT-Synopsys-Frontier-Intelligence-to-Revolutionize-Chip-Design) [3](https://www.sec.gov/Archives/edgar/data/883241/000088324125000028/snps-20251031.htm) [4](https://www.usaspending.gov/award/CONT_AWD_W56JSR20P0032_9700_-NONE-_-NONE-)
- **얇은 이유**: 순위 불가(관찰 노드). 미 정부는 소액 라이선스 구매뿐(대형 계약 없음); 리더 지분 미확인

## 배치 B7 (Starlink/Palantir/NVIDIA 연결 관찰 노드 6)

### tmobile

- **관계·리더·네트워크**: Starlink Direct to Cell 파트너. T-Mobile Newsroom 2024-01-03: 첫 Falcon 9 발사. 상용 출시: T-Satellite with Starlink 2025-07-23(문자·MMS), 위성 데이터 2025-10-01 시작(Reuters 2025-06-23·T-Mobile Newsroom), 2026-01 기준 일일 15만 명 이상·최적화 앱 34개(T-Mobile Newsroom). KDDI·Optus·One NZ·Rogers 등도 참여. 독점 기간은 원문 미확인.
- **리더**: Srini Gopalan(사장·CEO (2025-11-01~))
- **리더 축 근거**: [부분확인] Srini Gopalan 사장·CEO(2025-11-01 취임, T-Mobile 임원 페이지·10-K). 창업자 아님. 최대주주 Deutsche Telekom 55.8%(SC 13D/A, 2025-07 — stocktitan 발췌) — 경영진 지분 정렬은 미확인
- **미 정부 계약**: USAspending 확정 계약(수령인 T-Mobile Secure Federal Operations / T-Mobile USA): DISA 유럽 암흑광섬유 운영·유지 $1.824억(HC104715C4000, 2014-10~2025-04 누적)·DISA 국가안보 비상대비 우선서비스(NSEP) 2 $6,421만(HC101324CA004, 2024-05~, 최대 FY34)·VA 무선통신 $5,995만(2023-03)·IRS 단말·핫스팟 $3,318만(2022-09). 국방(DISA) 계약이 포함돼 확인으로 분류하되 모두 통신 서비스이며 Starlink 제휴와는 별개.
- **정부 축 인코딩**: stage=line · DISA·VA 통신 서비스(상용 서비스, 상위 3건 약 $3.07억)
- **희석/SBC/CapEx·재무**: 재무(10-K/10-Q): 장기부채 $863억(2025-12; 2023-12 $750억), CapEx FY2025 $99.6억, SBC $8.29억, 순이익 $110억. 발행주식 11.35억→10.73억(2025-04→2026-07, 감소) — 희석 아님. 현금 $28.3억(2026-06)으로 감소.
- **Musk/Palantir 대립 스크린**: Starlink(SpaceX) 파트너 — 대립 아님
- **마일스톤(약속 vs 실적)**: tmus-1 T-Satellite 출시

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 부분확인 | Srini Gopalan 사장·CEO(2025-11-01 취임, T-Mobile 임원 페이지·10-K). 창업자 아님. 최대주주 Deutsche Telekom 55.8%(SC 13D/A, 2025-07 — stocktitan 발췌) — 경영진 지분 정 |
| 패러다임 | 확인 | 기술 변화: T-Satellite with Starlink — 위성-휴대폰 직접 연결(별도 단말 불필요), 2025-07-23 상용 출시·2025-10 데이터(T-Mobile Newsroom·Reuters) · 산업 경제·유통 변화: 지상 기지국이 없 |
| 네트워크(파생) | 부분확인 | 접근권 23 (계보 0 · 동맹 0) · Musk · Starlink Direct to Cell (2024-01-03 첫 발사) |
| AI 가속 | 부분확인 | T-Mobile AI-RAN Innovation Center(NVIDIA·Ericsson·Nokia) — 2026 현장시험 계획 단계(2025 연차보고서). 성과 수치 없음 |
| 정부·산업 | 부분확인 | DISA·VA 통신 서비스(상용 서비스, 상위 3건 약 $3.07억) · 3.07억 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 상용 범위·Starlink 독점 기간 · Starlink 제휴 금액 · T-Satellite 매출 기여 · AI-RAN 센터 성과(2026 현장시험 계획 단계) · 점수·시세
- **출처**: [1](https://www.t-mobile.com/news/un-carrier/first-spacex-satellites-launch-for-breakthrough-direct-to-cell-service-with-t-mobile) [2](https://www.reuters.com/business/media-telecom/t-mobile-launch-data-service-satellite-based-network-october-2025-06-23/) [3](https://www.t-mobile.com/news/un-carrier/reaching-for-the-stars-with-t-satellite) [4](https://www.usaspending.gov/award/CONT_AWD_HC101324CA004_9700_-NONE-_-NONE-) [5](https://www.usaspending.gov/award/CONT_AWD_HC104715C4000_9700_-NONE-_-NONE-) [6](https://www.usaspending.gov/award/CONT_AWD_36C10B23C0014_3600_-NONE-_-NONE-) [7](https://www.sec.gov/Archives/edgar/data/1283699/000119312526182029/d43081dars.pdf) [8](https://www.stocktitan.net/sec-filings/TMUS/schedule-13d-a-t-mobile-us-inc-sec-filing-0d855b3ef379.html) [9](https://www.t-mobile.com/our-story/executive-leadership-team/srini-gopalan)
- **얇은 이유**: 재심(엄격 규칙): DISA·VA 통신 서비스 계약(약 $3.07억, 상용 서비스)은 부분확인(line) → 확인 1/8(패러다임만)·관찰 노드 유지, 도출 점수 철회. Starlink 제휴(T-Satellite 2025-07)와 별개

### united

- **관계·리더·네트워크**: Starlink 기내 Wi-Fi. United 보도자료 2024-09-13: 전 기체(1,000대 초과)에 Starlink, 승객 무료. 진행: 2026-07-15 Q2 실적 발표 기준 Starlink 장착 450대(본선·지역기), 연말 약 1,000대 목표, 광동체 2026년 약 60대·2027년 여름 전 기종(United 발표). 금액은 비공개.
- **리더**: Scott Kirby(CEO·이사 (2020~))
- **리더 축 근거**: [부분확인] Scott Kirby CEO·이사(2020~, DEF 14A 2026). 창업자 아님. Form 4 기준 보유 841,122주(2026-07, 발행주식의 약 0.26%) — 지분 정렬 약함
- **미 정부 계약**: USAspending 확정 계약(수령인 “UNITED AIRLINES, INC.”, USTRANSCOM·민간예비항공대 CRAF): FY26 $434만(2025-10)·FY25 $384만(2024-10)·Operation Epic Fury 화물 $500만(2026-05) ≈ $1,318만. 국방 군수 항공수송이라 확인(award)으로 분류 — 상용 항공 서비스이며 Starlink 제휴와 별개.
- **정부 축 인코딩**: stage=line · USTRANSCOM CRAF 항공수송(상용 서비스, 3건 약 $1,318만)
- **희석/SBC/CapEx·재무**: 재무(10-K/10-Q): 순이익 FY2025 $33.5억, CapEx FY2025 $58.7억, 부채 장부 $214억(2025-12; 2023-12 $294억), 현금 $101.7억(2026-06). 발행주식 3.27억→3.25억(희석 없음). Q2 2026 유가 상승분 약 $60억 반영한 가이던스(회사).
- **Musk/Palantir 대립 스크린**: Starlink(SpaceX) 고객 — 대립 아님
- **마일스톤(약속 vs 실적)**: ual-1 Starlink 장착 450대

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 미확인 | 리포트에 독점·복리 근거 없음 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 부분확인 | Scott Kirby CEO·이사(2020~, DEF 14A 2026). 창업자 아님. Form 4 기준 보유 841,122주(2026-07, 발행주식의 약 0.26%) — 지분 정렬 약함 |
| 패러다임 | 확인 | 기술 변화: Starlink 기내 Wi-Fi — 저궤도 위성 연결을 전 기체에 장착(United 2024-09-13 발표, 2026-07-15 기준 450대 장착) · 산업 경제·유통 변화: 전 승객 무료 제공으로 기내 연결을 유료 부가서비스에서 기본 |
| 네트워크(파생) | 부분확인 | 접근권 23 (계보 0 · 동맹 0) · Musk · 전 기체 Starlink Wi-Fi (2024-09-13 계약) |
| AI 가속 | 미확인 | AI 가속 구체 증거 미수집 |
| 정부·산업 | 부분확인 | USTRANSCOM CRAF 항공수송(상용 서비스, 3건 약 $1,318만) · 1,300만 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 계약 금액(Starlink 제휴) · Starlink 도입 완료 시점(연말 목표만) · Starlink가 탑승 만족·수익에 준 효과 · AI 활용 사례 · 점수·시세
- **출처**: [1](https://www.prnewswire.com/news-releases/the-inflight-wi-fi-revolution-now-arriving-united-signs-starlink-deal-to-provide-industry-leading-connectivity-in-the-sky--for-free-302247242.html) [2](https://united.mediaroom.com/2026-07-15-United-Posts-Q2-Results-Above-Wall-Street-Expectations-and-Raises-Full-Year-2026-Adjusted-EPS-Guidance1-Despite-a-Nearly-6-Billion-Increase-In-Anticipated-Fuel-Costs) [3](https://united.mediaroom.com/2026-06-22-United-Accelerates-Starlink-Wi-Fi-Rollout-with-First-Widebody-Transatlantic-Flight) [4](https://www.usaspending.gov/award/CONT_AWD_HTC71126F1008_9700_HTC71125DCC17_9700) [5](https://www.usaspending.gov/award/CONT_AWD_HTC71126FE297_9700_HTC71119DW012_9700) [6](https://www.sec.gov/Archives/edgar/data/100517/000110465926040467/tmb-20260519xdef14a.htm)
- **얇은 이유**: 재심(엄격 규칙): USTRANSCOM CRAF 항공수송($1,318만 3건)은 상용 서비스라 부분확인(line) → 확인 1/8(패러다임만)·관찰 노드 유지, 도출 점수 철회. Starlink 450대 장착(2026-07)

### rxt

- **관계·리더·네트워크**: Palantir Foundry·AIP를 규제 산업의 관리형 운영으로 돌리는 파트너(2026-02-18 발표, 2026-07-09 운영 프레임워크). Thiel·Musk 직접 지분은 미확인.
- **미 정부 계약**: 미 정부 직접 계약 기록 없음 — USAspending “Rackspace”·“Rackspace US”·“Rackspace Government Solutions” 0건(2026-10-03 이름 검색, 부재 증명 아님). 2Q26 실적(8-K)에 “경쟁 입찰로 따낸 연방 국방 사업”이 언급되나 계약명·금액은 없음. 산업 검증: Palantir Foundry·AIP 규제산업 관리형 운영 파트너(회사 IR), AMD·Palantir와 Managed Compute and Inference Platform 공개.
- **정부 축 인코딩**: stage=ind · Palantir 상용 운영 파트너 · 미 정부 금액 미확인
- **희석/SBC/CapEx·재무**: 부채·희석: 장기부채 $27.9억 vs 현금 $1.1억(2026-06), 순손실 FY2025 -$2.26억(FY2024 -$8.58억; 2026 H1 -$5,920만), 영업손실 H1 -$5,100만, 영업현금 H1 -$2,640만, 발행주식 2.37억→2.55억(+7%, 2025-05→2026-08), SBC FY2025 $4,510만. 매출 FY2025 $26.9억(-2%) — 정체.
- **Musk/Palantir 대립 스크린**: Palantir 파트너 — 대립 아님
- **마일스톤(약속 vs 실적)**: rxt-f1 재무

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | Palantir Foundry·AIP 규제산업 관리형 운영(회사 IR) — 점유 미확인 — 독점 점수는 별도 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 미확인 | 창업자·리더 근거 미수집 · 희석·CapEx 여부도 미확인 |
| 패러다임 | 확인 | 기술 변화: Palantir Foundry·AIP 규제산업 관리형 운영(회사 IR 2026-02/07) · 산업 경제·유통 변화: 온톨로지 운영을 관리형으로 돌려 규제산업 AI 배포 방식을 바꾸는 단계 — 점유·마진 미확인 · 단계: 상장 · 상용 운 |
| 네트워크(파생) | 부분확인 | 접근권 23 (계보 58 · 동맹 0) · 별칭 경유 Karp≡Palantir · Karp · Foundry·AIP 관리형 운영 파트너 |
| AI 가속 | 부분확인 | Palantir Foundry·AIP 관리형 운영으로 규제산업 AI 배포(회사 IR). 효과 수치는 미확인 |
| 정부·산업 | 부분확인 | Palantir 상용 운영 파트너 · 미 정부 금액 미확인 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 미 정부 계약 금액(0건)·연방 국방 사업의 계약명 · Palantir 제휴 매출 기여(2Q26 8-K에 별도 수치 없음) · Thiel·Musk 직접 지분 · 점수·시세
- **출처**: [1](https://ir.rackspace.com/news-releases/news-release-details/rackspace-and-palantir-partner-run-foundry-and-aip-production) [2](https://www.rackspace.com/newsroom/rackspace-palantir-launch-operating-framework-regulated-enterprises) [3](https://www.sec.gov/Archives/edgar/data/1810019/000181001926000092/rxt991_q22026.htm) [4](https://www.sec.gov/Archives/edgar/data/1810019/000181001926000015/rxt-20251231.htm)
- **얇은 이유**: 재심: 확인 1/8(패러다임) 유지 — 미 정부 직접 계약 0건(2Q26 8-K의 “경쟁 입찰 연방 국방 사업”은 계약명·금액 없음), Palantir 제휴 매출 미공개, 부채 $27.9억 vs 현금 $1.1억

### tsmc

- **관계·리더·네트워크**: NVIDIA 파운드리. 2025-10-17 TSMC 애리조나에서 미국 생산 NVIDIA Blackwell 웨이퍼 첫 출하를 함께 발표(NVIDIA Blog). TSMC 애리조나 CEO는 30년 파트너십이라고 말함. 2026-06-01 GTC 타이베이 발표(팹 공정에 CUDA-X)는 GlobeNewswire 전재만 봐서 계약 범위는 미확인. 웨이퍼 대금·물량은 미확인.
- **미 정부 계약**: CHIPS 직접지원 최대 $66억(+제안 대출 최대 $50억) — Commerce 발표(2024-11)·NIST: 애리조나 3개 팹 $650억 투자 지원. 공장 보조금(조달 아님)이라 부분확인. USAspending 수령인 “Taiwan Semiconductor”·“TSMC Arizona”·“TSMC” 계약·보조금 0건(2026-10-03 이름 검색) — CHIPS 지급이 해당 이름으로 안 잡힘. TSMC는 20-F 제출 외국 발행인이라 XBRL 재무는 미추출.
- **정부 축 인코딩**: stage=chips · CHIPS 공장 보조금(조달 아님) · USAspending 0건
- **희석/SBC/CapEx·재무**: 2Q26(TSMC IR 2026-07-16): HPC 플랫폼이 순매출의 66%(1Q 61%) — AI 가속기 단독 수치는 미공개. 2026 CapEx 가이던스 $600~640억(2분기 상향, 경영진 발언: 선단공정 70~80%), 3분기 매출 가이던스 $446~458억. 희석·SBC·부채는 20-F(외국 발행인 XBRL 없음)라 이번에 미추출. 지정학(대만) 리스크는 별도 판단.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **근거 도출 점수†(evidence-derived)**: sc=2.00 · 범위 2.00~3.50 · a(접근)=5 · n(중복)=1 · s(SoS)=3 · m(독점)=미확인(미산정) — 규칙: docs/observe_scoring_2026-10-03.md

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | 선단 파운드리에서 NVIDIA Blackwell 양산 기반(NVIDIA 블로그 2025-10-17) · 2026 CapEx $600~640억 확대(TSMC IR 2026-07). 점유율은 TSMC IR 문서에 수치가 없어 독점 점수(m)는 미산정 —  |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 부분확인 | SoS 구성요소 · 첨단 공정·패키징이 NVIDIA 가속기 제조 기반(NVIDIA 블로그 2025-10-17·TSMC IR) ‖ 근거 도출 점수†: 접근·중복·SoS만 반영(독점 m 미공개), 범위 2.00~3.50 · SoS 점수 3/5 |
| 리더 | 미확인 | 창업자·리더 근거 미수집 · 희석·CapEx 여부도 미확인 |
| 패러다임 | 확인 | 기술 변화: 첨단 파운드리 — NVIDIA Blackwell 등 AI 가속기 제조 기반(노드·NVIDIA 블로그) · 산업 경제·유통 변화: Blackwell 등 첨단 공정 양산으로 AI 가속기 유통이 파운드리에 묶임(NVIDIA 블로그·20-F) — |
| 네트워크(파생) | 부분확인 | 접근권 39 (계보 0 · 동맹 69) · 별칭 경유 Huang≡NVIDIA · Huang · 파운드리 · 2025-10 미국 Blackwell 웨이퍼 |
| AI 가속 | 확인 | 2Q26 실적(TSMC IR 2026-07-16): HPC 플랫폼이 순매출의 66%(1Q 61%) — AI 가속기 단독 수치는 미공개이므로 HPC 전체 기준. 2026 CapEx 가이던스 $600~640억(경영진: AI 수요 확대). 미국 생산 첫 N |
| 정부·산업 | 부분확인 | CHIPS 공장 보조금(조달 아님) · USAspending 0건 · 65.65억 달러 상한/최대 보조금 · 매출 비중 미확인 |

- **미확인으로 남은 것**: AI 가속기 단독 매출 비중(HPC 66%는 AI 외 포함) · 웨이퍼 대금·물량 · 20-F 재무(SBC·희석·부채) 미추출 · 경영진 지분·리더 근거 · 점수·시세
- **출처**: [1](https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2026-07/a80d7933be643644081584087731f73b22ea5a2c/2Q26%20EarningsRelease.pdf) [2](https://investor.tsmc.com/chinese/encrypt/files/encrypt_file/reports/2026-07/6f49632674bd2d0fd48cb65aaf89ec6ab510b559/2Q26%20ManagementReport.pdf) [3](https://investor.tsmc.com/english/encrypt/files/encrypt_file/reports/2026-07/547d1696765e05ce3adb81c108ce1c8c1682b80c/TSMC%202Q26%20Transcript.pdf) [4](https://blogs.nvidia.com/blog/tsmc-blackwell-manufacturing/) [5](https://www.commerce.gov/news/press-releases/2024/11/biden-harris-administration-announces-chips-incentives-award-tsmc) [6](https://www.nist.gov/chips/tsmc-arizona-phoenix) [7](https://www.reuters.com/technology/nvidia-tsmc-unveil-first-blackwell-chip-wafer-made-us-axios-reports-2025-10-17/)
- **얇은 이유**: 재심: 평가 완료·2.00(2.00~3.50). 확인 2/8(패러다임·AI; HPC 66%는 AI 단독 아님). 20-F 외국 발행인이라 SBC·희석 미추출, 리더 근거 없음, USAspending 0건

### foxconn

- **관계·리더·네트워크**: NVIDIA IR 2025-05-18: 폭스콘(혼하이)이 자회사 Big Innovation Company를 통해 대만에 Blackwell 1만 장 AI 팩토리를 구축. 대만 국가과학기술위원회가 사용하고 TSMC 연구진도 쓸 계획. 서버 전체 공급 독점이나 대금은 미확인.
- **미 정부 계약**: 미 정부 조달 계약 없음 — USAspending “Hon Hai”·“Foxconn”·“Ingrasys” 검색 0건(2026-10-03). 산업 검증: 자회사 Big Innovation Company로 대만 Blackwell 1만 장 AI 팩토리(NVIDIA IR 2025-05-18). 미국 증설: 2Q26 실적 발표(2026-08-12)에서 Texas·Wisconsin·Ohio·California 투자 확대 언급(금액 미공시). 대만 상장사라 SEC 재무 미추출.
- **정부 축 인코딩**: stage=ind · NVIDIA AI 팩토리·AI 랙 증산 · 미 정부 계약 0건
- **희석/SBC/CapEx·재무**: 2Q26 실적(회사 IR 2026-08-12): 매출 NT$2.53조(+41%)·영업이익 NT$948억·순이익 NT$600억(+35%)·순이익률 2.37%(박한 EMS 마진). 상반기 CapEx NT$809억(+5%), 순이자비용 연 NT$66억 증가, 조정 EBITDA NT$2,277억(+52%). 회사는 “직접 증자 계획 없음”이라고 밝힘(희석 요인 아님). 대만 공시 재무·SBC는 이번에 미추출.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **근거 도출 점수†(evidence-derived)**: sc=2.00 · 범위 2.00~3.50 · a(접근)=5 · n(중복)=1 · s(SoS)=3 · m(독점)=미확인(미산정) — 규칙: docs/observe_scoring_2026-10-03.md

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | 회사 주장: EMS 점유율 40% 이상·완제품 시스템 통합(랙 단위)이 강점(Hon Hai IR 2026-08-12). 점유율은 자체 보고라 독점 점수(m)는 미산정 — 독점 점수는 별도 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 부분확인 | SoS 구성요소 · NVIDIA 가속기 서버 랙 조립·통합층(Hon Hai IR 2026-08) ‖ 근거 도출 점수†: 접근·중복·SoS만 반영(독점 m 미공개), 범위 2.00~3.50 · SoS 점수 3/5 |
| 리더 | 미확인 | 창업자·리더 근거 미수집 · 희석·CapEx 여부도 미확인 |
| 패러다임 | 확인 | 기술 변화: 대만 Blackwell 1만 장 AI 팩토리(NVIDIA IR 2025-05-18) · 산업 경제·유통 변화: 국가·TSMC 연구용 AI 팩토리 구축으로 컴퓨트 배포층에 참여 — 서버 대금·독점 미확인 · 단계: 상장 · 초기 아님 |
| 네트워크(파생) | 부분확인 | 접근권 39 (계보 0 · 동맹 69) · 별칭 경유 Huang≡NVIDIA · Huang · AI 팩토리 · Blackwell 1만 장 (2025-05-18) |
| AI 가속 | 확인 | Hon Hai 2Q26 실적(회사 IR 2026-08-12): 매출 NT$2.53조(+41%)·순이익 NT$600억(+35%), CSP 투자 확대에 따른 AI 서버 랙 물량 지속 성장, 2026년 AI 랙 출하 2배 이상·800G 이상 스위치 매출 2 |
| 정부·산업 | 부분확인 | NVIDIA AI 팩토리·AI 랙 증산 · 미 정부 계약 0건 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: AI 서버 랙 매출 비중(2차 보도는 클라우드·네트워크 51%, 1차 문서에서 수치 미확인) · NVIDIA 대금·독점 여부 · 미국 증설 금액 · 리더 지분(창업자 Terry Gou는 경영 직책 아님·미확인) · 점수·시세
- **출처**: [1](https://investor.nvidia.com/news/press-release-details/2025/Foxconn-Builds-AI-Factory-in-Partnership-With-Taiwan-and-NVIDIA/default.aspx) [2](https://www.foxconn.com/en-us/press-center/press-releases/latest-news/2095) [3](https://www.reuters.com/world/asia-pacific/taiwans-foxconn-reports-35-rise-q2-profit-beats-forecasts-2026-08-12/)
- **얇은 이유**: 재심: 평가 완료·2.00(2.00~3.50). 확인 2/8(패러다임·AI; Hon Hai 2Q26 IR). 미 정부 계약 0건, 대만 공시 재무 미추출, AI 매출 비중 1차 수치 없음

### panasonic

- **관계·리더·네트워크**: Tesla 배터리 셀. Tesla IR 2014-07-31: 기가팩토리에서 Panasonic이 원통형 셀을 만들고 Tesla가 모듈·팩을 조립. SEC 8-K(2020-06-10): 네바다 기가팩토리 셀 제조 일반조건 개정, 2020 가격 합의는 2020-04-01~2023-03-31. 그 이후 물량·가격은 이번 조사에서 원문 미확인.
- **미 정부 계약**: 미 정부 조달 계약 없음 — USAspending “Panasonic Corporation of North America” DEA 복사기 유지 $1.2만(2021)류 소액뿐, “Panasonic Energy”·“Panasonic System Solutions”·“Panasonic Avionics” 0건(2026-10-03). 미국 DOE 대출은 검색에서 확인되지 않음(주 정부·세제 인센티브만 보도). 산업 검증: Tesla 기가팩토리 원통형 셀(Tesla IR 2014·SEC 8-K 2020), Kansas De Soto 공장 2025-07 양산 시작(Panasonic North America, 32GWh 목표). 일본 상장사라 SEC 재무 미추출.
- **정부 축 인코딩**: stage=ind · Tesla 기가팩토리 셀 공급 · 미 정부 금액 미확인
- **희석/SBC/CapEx·재무**: Kansas 공장은 EV 수요 약화로 증설 지연(2026-06 현재 4개 라인 가동 — KCUR 보도), 2026-06 데이터센터용 배터리로 전환 계획·양산 목표 FY2029(Reuters 2026-06-08·KCUR, 2차). Panasonic Holdings FY2027 1Q(2026-06 종료, 회사 결산): 매출 ¥2조189억(+6%)·영업이익 ¥1,825억, Energy의 데이터센터용 축전 매출이 생성형 AI 수요로 증가·Kansas 램프업 고정비로 차량용 이익 감소(요약 인용; 금액 미확인). 일본 공시 재무·희석은 미추출.
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | Tesla 기가팩토리 원통형 셀 제조(Tesla IR·SEC 8-K) — 2023-04 이후 물량 미확인 — 독점 점수는 별도 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 미확인 | 창업자·리더 근거 미수집 · 희석·CapEx 여부도 미확인 |
| 패러다임 | 확인 | 기술 변화: Tesla 기가팩토리 원통형 셀 제조(Tesla IR·SEC 8-K) · 산업 경제·유통 변화: 차량·에너지 배터리 셀이 Tesla SoS에 묶임 — 2023-04 이후 물량·가격 미확인 · 단계: 상장 · 초기 아님 |
| 네트워크(파생) | 부분확인 | 접근권 39 (계보 0 · 동맹 0) · Musk · 기가팩토리 네바다 셀 (2014 계약, 2023-03 이후 물량 미확인) |
| AI 가속 | 부분확인 | Tesla 기가팩토리 셀 공급이 에너지·차량 SoS에 묶임(IR·SEC). AI 가속 직접 수치는 미확인 |
| 정부·산업 | 부분확인 | Tesla 기가팩토리 셀 공급 · 미 정부 금액 미확인 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 2023-04 이후 Tesla 물량·가격 · 데이터센터 축전 매출 금액 · Kansas 가동률·손익 · 미 정부 직접 자금(DOE 등) 별도 확인 · 점수·시세
- **출처**: [1](https://ir.tesla.com/press-release/panasonic-and-tesla-sign-agreement-gigafactory) [2](https://na.panasonic.com/news/panasonic-energy-begins-mass-production-at-new-automotive-lithium-ion-battery-factory-in-kansas-aiming-for-annual-capacity-of-32-gwh-to-accelerate-us-local-production) [3](https://www.reuters.com/world/asia-pacific/panasonic-start-us-data-centre-battery-production-by-fiscal-2028-2026-06-08/) [4](https://www.kcur.org/housing-development-section/2026-06-17/panasonics-de-soto-plant-ai-data-center-batteries)
- **얇은 이유**: 재심: 확인 1/8(패러다임)에서 못 올라감. AI=부분(데이터센터 축전 매출 증가는 요약 인용·금액 미확인), 정부 계약 0건(DEA 복사기 $1.2만뿐), 일본 공시 재무 미추출

## 배치 B8 (근거 도출 점수 적용 — P1·기타 관찰 노드)

### method

- **관계·리더·네트워크**: Palantir와 Cardinal Program 발표(2026-09-10 BusinessWire 배포): Method 자율 레드팀·사이버 시스템을 Foundry·AIP·Ontology for Cybersecurity에 올려 지방·유틸·핵심인프라에 무상 옵트인 평가 — 산업 검증이지 매출 아님. 창업 Sam Jones(CEO)·Sean Hacker(CTO)·Daniel Kelly(President) — Palantir 출신(회사 보도). a16z(David Ulevitch)·General Catalyst가 Seed+Series A 합산 $26M 리드(2025-11 PR Newswire; Axios: a16z 시드·GC 시리즈A), Blackstone Innovations 등 참여. 스크린: Palantir·Musk 대립 증거 없음(2026-10-03).
- **리더**: Sam Jones(공동창업·CEO); Sean Hacker(공동창업·CTO); Daniel Kelly(공동창업·President)
- **리더 축 근거**: [부분확인] Sam Jones 공동창업·CEO · Sean Hacker CTO · Daniel Kelly President(회사 PR). 지분·재임 성과는 미확인
- **미 정부 계약**: USAspending 확정 계약 2건 ≈ $139만: 공군 SBIR Phase II FA864925P0004 $1,249,873(2024-12-13, 자율 공격표면관리) + 해군 R&D N6833524C0442 $139,545(2024-07-15). MDA SHIELD IDIQ 초기 발주 $500(2026-01-21)은 최소보장 라이선스라 매출로 안 봄. DoD·연방·Fortune 500 고객은 회사 보도(금액 미공개). 산업 검증: Palantir Cardinal(무상 파일럿).
- **정부 축 인코딩**: stage=award · SBIR Ph II·해군 R&D 확정 발주(소액)
- **희석/SBC/CapEx·재무**: 비상장 — 재무제표·SBC·a16z/GC 지분율 미공개. 연방 수주는 SBIR 소액 단계(≈$139만, 라운드 $26M 대비 작음) — 양산·반복 조달은 미확인.
- **플래그**: 비상장 · 연방 수주 SBIR 소액 단계
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **근거 도출 점수†(evidence-derived)**: sc=1.20 · 범위 1.20~2.70 · a(접근)=1 · n(중복)=1 · s(SoS)=3 · m(독점)=미확인(미산정) — 규칙: docs/observe_scoring_2026-10-03.md

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | 자율 사이버(레드팀·디지털트윈)를 Palantir Ontology for Cybersecurity에 올려 Cardinal로 배포(2026-09-10) — 복리·점유 미확인 — 독점 점수는 별도 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 부분확인 | SoS 구성요소 · Method 자율 레드팀·사이버 시스템을 Palantir Foundry·AIP·Ontology에 올림(Cardinal Program, 2026-09-10 회사 PR) ‖ 근거 도출 점수†: 접근·중복·SoS만 반영(독점 m 미공개) |
| 리더 | 부분확인 | Sam Jones 공동창업·CEO · Sean Hacker CTO · Daniel Kelly President(회사 PR). 지분·재임 성과는 미확인 |
| 패러다임 | 확인 | 기술 변화: 자율 사이버 플랫폼(디지털트윈·레드팀)(회사·PR Newswire) · 산업 경제·유통 변화: Cardinal로 지방·유틸·핵심인프라 사이버 평가를 Palantir 온톨로지에 올리는 단계(2026-09-10) — 점유·마진 미확인 · 단계 |
| 네트워크(파생) | 부분확인 | 접근권 71 (계보 58 · 동맹 83) · 별칭 경유 Karp≡Palantir · Karp · Cardinal Program (2026-09-10) |
| AI 가속 | 부분확인 | Cardinal·Ontology for Cybersecurity로 Palantir 스택에 자율 사이버를 올림(2026-09-10). 효과 수치는 미확인 |
| 정부·산업 | 확인 | SBIR Ph II·해군 R&D 확정 발주(소액) · 139만 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 리포트 총점·독점/중복/SoS/접근 · 매출·고객 수·미 정부 비중(SBIR 이후 후속 계약 여부) · a16z·GC 지분율 · Cardinal 참여 기관·성과
- **출처**: [1](https://investor.wedbush.com/wedbush/article/bizwire-2026-9-10-method-security-and-palantir-announce-the-cardinal-program-delivering-methods-autonomous-cyber-systems-via-palantirs-ontology-for-cybersecurity) [2](https://www.prnewswire.com/news-releases/method-security-raises-26-million-to-build-autonomous-systems-for-american-cyber-resilience-302620469.html) [3](https://www.axios.com/2025/11/19/method-cyber-ai-venture-a16z) [4](https://www.usaspending.gov/award/CONT_AWD_FA864925P0004_9700_-NONE-_-NONE-) [5](https://www.usaspending.gov/award/CONT_AWD_N6833524C0442_9700_-NONE-_-NONE-)
- **얇은 이유**: 근거 도출 점수 1.20(범위 1.20~2.70)로 순위 진입 — 확인 2/8(정부·패러다임); 독점 m·매출 미확인 (상세 8축은 research/p1_batch_20261003.md)

### nominal

- **관계·리더·네트워크**: 하드웨어 엔지니어링 테스트·운영 플랫폼(nominal.io). Founders Fund가 Series B-2 Acceleration $80M 리드(2026-03-05 GlobeNewswire), 기업가치 $10억. Trae Stephens(FF 파트너·Anduril 공동창업)가 리드 — Anduril 엔지니어링팀이 Nominal을 필수 인프라로 썼다고 인용(회사 보도). Sequoia가 직전 Series B $75M 리드(2025-06). 세계 5대 방산 프라임 중 4곳이 고객·매출 7배 YoY·고객 60+(모두 회사 발표). 창업 Cameron McCord(전 Anduril)·Jason Hoch(전 Palantir)·Bryce Strauss. 스크린: Palantir·Musk 대립 증거 없음(2026-10-03).
- **리더**: Cameron McCord(공동창업·CEO)
- **리더 축 근거**: [부분확인] Cameron McCord 공동창업·CEO(GlobeNewswire·TechCrunch). 지분·재임 성과는 미확인
- **미 정부 계약**: USAspending 확정 계약 ≈ $826만(7건 합산·최소보장 $500류 제외): 공군 STTR Ph II $1,799,208(2024-03) · 해군 SBIR Ph III $1,494,796(2025-07) · DARPA $1,320,000(2026-02) · 공군 $1,224,441×2(2023-07·2024-02) · 공군 TO-03 $898,000(2026-04) · TO-01 SW 라이선스 $300,000(2025-09). SBIR Phase II→III 전환·다기관 반복 — 단건은 소액. 산업 검증: 방산·항공·에너지 고객 60+·Anduril(회사·FF 인용).
- **정부 축 인코딩**: stage=award · SBIR/STTR Ph II→III·DARPA 확정 발주(소액·반복)
- **희석/SBC/CapEx·재무**: 비상장 — 매출·SBC·FF/Sequoia 지분율 미공개. 가치 $10억(2026-03)·헤드카운트 43→135(회사) — 급성장 비용 구조 미확인. 미 정부 합산은 라운드($1.55억 10개월 누적, TechCrunch) 대비 작음.
- **플래그**: 비상장 · 매출·희석 수치 미공개
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **근거 도출 점수†(evidence-derived)**: sc=1.20 · 범위 1.20~2.70 · a(접근)=1 · n(중복)=1 · s(SoS)=3 · m(독점)=미확인(미산정) — 규칙: docs/observe_scoring_2026-10-03.md

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | 하드웨어 테스트·운영 데이터 플랫폼이 Anduril 등 방산·항공 엔지니어링 스택에 묶임(FF·회사 보도) — 복리·점유 미확인 — 독점 점수는 별도 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 부분확인 | SoS 구성요소 · Anduril 엔지니어링팀이 필수 테스트 인프라로 사용(Founders Fund 리드 Series B-2 보도 인용, 2026-03-05) ‖ 근거 도출 점수†: 접근·중복·SoS만 반영(독점 m 미공개), 범위 1.20~2.70  |
| 리더 | 부분확인 | Cameron McCord 공동창업·CEO(GlobeNewswire·TechCrunch). 지분·재임 성과는 미확인 |
| 패러다임 | 확인 | 기술 변화: 하드웨어 테스트·운영 데이터 플랫폼(회사 GlobeNewswire) · 산업 경제·유통 변화: 방산·항공 엔지니어링 테스트 유통을 통합 플랫폼으로 바꾸는 단계 — Anduril 등 고객(FF 인용) · 마진 미확인 · 단계: 비상장 · S |
| 네트워크(파생) | 확인 | 접근권 78 (계보 90 · 동맹 47) · 별칭 경유 Huang≡NVIDIA·Karp≡Palantir · Thiel · Series B-2 $80M 리드 (2026-03) · Anduril · 엔지니어링 테스트 플랫폼 고객 (FF·Anduril 인용 |
| AI 가속 | 부분확인 | 하드웨어 테스트 플랫폼이 Anduril 등 방산 엔지니어링에 쓰임(FF·회사 보도). AI 가속 수치는 미확인 |
| 정부·산업 | 확인 | SBIR/STTR Ph II→III·DARPA 확정 발주(소액·반복) · 830만 달러 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 리포트 총점·독점/중복/SoS/접근 · 매출·미 정부 비중(공시 없음) · FF·Sequoia 지분율 · 고객 명단 전부
- **출처**: [1](https://finance.yahoo.com/news/nominal-valued-1b-founders-fund-150000425.html) [2](https://techcrunch.com/2026/03/05/hardware-testing-startup-nominal-hits-1b-valuation-raises-155m-in-10-months/) [3](https://www.usaspending.gov/award/CONT_AWD_FA864924P0556_9700_-NONE-_-NONE-) [4](https://www.usaspending.gov/award/CONT_AWD_N6833525C0414_9700_-NONE-_-NONE-) [5](https://www.usaspending.gov/award/CONT_AWD_HR001126FE022_9700_FA930425D5018_9700) [6](https://www.usaspending.gov/award/CONT_AWD_FA930426F5023_9700_FA930425D5018_9700)
- **얇은 이유**: 근거 도출 점수 1.20(범위 1.20~2.70)로 순위 진입 — 확인 3/8; Anduril 사용은 회사 보도 인용 (상세: research/p1_batch_20261003.md)

### veri

- **관계·리더·네트워크**: aiWARE·공공부문 AI. CEO가 Palantir와 일부 경쟁한다고 발언(H.C. Wainwright 컨퍼런스). Thiel·Musk·Founders Fund 직접 연결은 미확인. Oracle OCI 다년 제휴(회사 2026 Q1 실적 발표).
- **리더**: Ryan Steelberg(공동창업·CEO·이사회 의장)
- **리더 축 근거**: [확인] Ryan Steelberg 공동창업·CEO(2023-01~)·이사회 의장(2024-01~). SC 13D/A(2026-07-16): 수익적 소유 6,204,910주(6.5%)
- **미 정부 계약**: AFOSI sole source(2025-06-24, iDEMS/aiWARE). JAIC BPA 상한 2.49억 달러는 BPA 천장(의무액 아님, 회사 보도자료). DLA aiWARE 가동(회사 Q1 2026).
- **정부 축 인코딩**: stage=award · AFOSI 단독수주 · BPA 상한은 의무 아님
- **희석/SBC/CapEx·재무**: Q2 2026 매출 $24.3M(+4.6% YoY)·순손실 $22.2M. 현금 $12.4M vs 1.75% 전환사채 원금 $45.6M(2026-11-15 만기). 10-Q going concern. H1 ATM 순조달 약 $9.4M(가중평균 주식 수 YoY 약 +89%). 누적적자.
- **플래그**: Palantir와 일부 경쟁(CEO 발언). 전환사채 만기·going concern
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03); Palantir 경쟁 발언
- **근거 도출 점수†(evidence-derived)**: sc=1.00 · 범위 1.00~5.00 · a(접근)=5 · n(중복)=미확인 · s(SoS)=미확인 · m(독점)=미확인(미산정) — 규칙: docs/observe_scoring_2026-10-03.md

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | aiWARE가 미디어·공공 인지 AI 운영 엔진으로 AFOSI·DLA 등에 배치(회사 보도) — 복리·점유 수치는 미확인 — 독점 점수는 별도 |
| 비밀 | 불리 | 전환사채 만기·going concern·ATM 희석 비판이 재무에 그대로 찍힘(회사 10-Q·IR) — 역발상 비밀로 보기 어려움 |
| SoS | 부분확인 | SoS 구성요소(AI 운영 플랫폼) · 점수 미산정 ‖ 근거 도출 점수†: 접근·중복·SoS만 반영(독점 m 미공개), 범위 1.00~5.00 — aiWARE 인지 AI 운영 플랫폼(미디어·공공). SoS 구성요소·점수 미산정 |
| 리더 | 부분확인 | Ryan Steelberg 공동창업·CEO(2023-01~)·이사회 의장(2024-01~). SC 13D/A(2026-07-16): 수익적 소유 6,204,910주(6.5%) ⚠ 감점: ATM 희석(H1 순조달 ~$9.4M) · 가중평균 주식 수 Yo |
| 패러다임 | 확인 | 기술 변화: aiWARE 인지 AI 운영 플랫폼(미디어·공공)(회사 IR·AFOSI/DLA 배치) · 산업 경제·유통 변화: 공공·국방 인지 AI 워크플로에 aiWARE를 올려 기존 미디어/조사 도구 유통을 바꾸는 단계(회사 보도) — 점유·마진 미확 |
| 네트워크(파생) | 부분확인 | 접근권 14 (계보 49 · 동맹 0) · 별칭 경유 Karp≡Palantir |
| AI 가속 | 부분확인 | 제품 자체가 aiWARE 인지 AI · AFOSI sole source·DLA 가동(회사 보도). 데이터 복리·원가 효과 수치는 미확인 |
| 정부·산업 | 확인 | AFOSI 단독수주 · BPA 상한은 의무 아님 · 금액 미확인 · 매출 비중 미확인 |

- **미확인으로 남은 것**: 리포트 총점·독점/중복/SoS/접근 · 미 정부 매출 비중(%) · AFOSI·DLA 확정 의무액 · Thiel·Musk·FF 연결
- **출처**: [1](https://investors.veritone.com/news-events/press-releases/detail/434/veritone-reports-second-quarter-2026-results-and-provides-update-on-cost-reductions) [2](https://investors.veritone.com/news-events/press-releases/detail/380/veritone-provides-business-updates) [3](https://www.veritone.com/newsroom/press-releases/veritone-selected-by-department-of-defense-in-249-million-bpa-to-accelerate-ai-capabilities-of-joint-artificial-intelligence-center/) [4](https://stockanalysis.com/stocks/veri/transcripts/383103-h-c-wainwright-27th-annual-global-investment-conference/) [5](https://investors.veritone.com/corporate-governance/board-of-directors) [6](https://investors.veritone.com/sec-filings/all-sec-filings/content/0001705446-26-000010/primary_doc.html)
- **얇은 이유**: 근거 도출 점수 1.00(범위 1.00~5.00; 접근 점수만)로 순위 진입 — 확인 2/8; going concern·전환사채 위험, Palantir 경쟁 발언

### coinbase

- **관계·리더·네트워크**: 2013-12 a16z·USV·Ribbit이 $25M 투자(위키백과, TechCrunch 2013-12-12 인용) — a16z 투자 목록에도 등재. 리더 Brian Armstrong(공동창업·CEO); 공동창업자 Fred Ehrsam은 2026-03 PCAST 위원(백악관). 2026년 선거에 5,710만 달러 정치 지출(그중 Fairshake 5,240만, WaPo 인용 위키백과). Q2 2026(Business Wire 2026-07-30): 암호 거래량 점유 10.3%(사상 최고, 3분기 연속 상승), 구독·서비스 매출 $5.55억(순매출 48%), 평균 USDC 보유 $200억(전체 USDC 30%+·USDC 경제성 약 50%), Base 스테이블코인 거래량 7배 YoY, 에이전틱 온체인 거래 중 x402 프로토콜 97%+(모두 회사 지표). 스크린: Palantir·Musk와의 직접 제휴·대립 확인 못함(2026-10-03 재검색; X의 스테이블코인 결제 검토는 보도뿐 협력 확정 아님).
- **리더**: Brian Armstrong(공동창업·의장·CEO); Fred Ehrsam(공동창업 (2026-03 PCAST 위원))
- **리더 축 근거**: [부분확인] Brian Armstrong 공동창업·CEO(Q2 2026 Business Wire). ⚠ 감시: SBC FY25 $8.39억(매출 11.7%)·상반기 2026 $4.86억(18.5%) · 기본 가중평균 주식 FY25 2.601억→Q2 2.634억(+1.3%, 10-Q XBRL). 임원 매도·지분은 미확인
- **미 정부 계약**: 미 법무부 U.S. Marshals Service 압수 암호자산 관리 서비스(Class 1~4) — USAspending: $8,128,125(Class 2-4 FY27 오더, 2026-09-30) · $6,978,346(Class 1 기본연도, 2024-07-01) · $4,416,680(Class 1, 2026-06-24) + ICE 분석 라이선스 $910,000(2021-09-16) ≈ $2,043만. 해마다 갱신되는 반복 조달.
- **정부 축 인코딩**: stage=award · USMS 암호자산 관리 확정 발주(반복)
- **희석/SBC/CapEx·재무**: Q2 2026 매출 $12.2억(전분기 −14%·전년 $15.0억 대비 −18.5%), GAAP 순손실 $3.59억 — 보유 암호자산 평가손 $2.1억 포함, 조정 EBITDA는 +$2.08억(14분기 연속 흑자, 회사). SBC FY25 $8.39억(매출 11.7%)·상반기 2026 $4.86억(매출 18.5%) — 구조적 희석 비용; 기본 가중평균 주식 FY25 2.601억→Q2 2.634억(+1.3%). CapEx 최신값은 XBRL 태그가 2023년 이후 갱신되지 않아 미확인. 2025-05 데이터 유출(최대 4억 달러 비용 추정), 2026-05 인력 14% 감축(위키백과 인용). “미움” 이유 분해: 시세 연동 매출·평가손(순환적) vs SBC·규제(구조적) — 시세 반등 시 순손실 해소 여부는 미확인.
- **플래그**: SBC 매출 대비 ~19%(상반기 2026) · GAAP 순손실 · 시세 연동
- **Musk/Palantir 대립 스크린**: Palantir·Musk 대립 증거 없음(검색 2026-10-03)
- **근거 도출 점수†(evidence-derived)**: sc=1.00 · 범위 1.00~5.00 · a(접근)=5 · n(중복)=미확인 · s(SoS)=미확인 · m(독점)=미확인(미산정) — 규칙: docs/observe_scoring_2026-10-03.md

| 축 | 앱 계산 | 근거(앱 표시 문구) |
|---|---|---|
| 독점·복리 | 부분확인 | 규제 거래소 위에 스테이블코인(USDC 경제성 약 50%·평균 보유 $200억)·Base·x402 결제를 쌓는 스택(회사 Q2 2026 지표) — 거래 점유 10.3%라 독점 아님·점유 외 수치 미확인 — 독점 점수는 별도 |
| 비밀 | 미확인 | 리포트 §7·§8·§11에 시장 비판·숨은 사실 분석 없음 |
| SoS | 미확인 | SoS 역할 미조사 |
| 리더 | 부분확인 | Brian Armstrong 공동창업·CEO(Q2 2026 Business Wire). ⚠ 감시: SBC FY25 $8.39억(매출 11.7%)·상반기 2026 $4.86억(18.5%) · 기본 가중평균 주식 FY25 2.601억→Q2 2.634억(+ |
| 패러다임 | 확인 | 기술 변화: 규제 거래소 + 스테이블코인(USDC)·Base·x402 에이전트 결제 스택(회사 Q2 2026) · 산업 경제·유통 변화: 스테이블코인 거래량 Base 7배 YoY·에이전틱 온체인 거래의 97%+가 x402(회사 지표) — 결제·금융 유 |
| 네트워크(파생) | 확인 | 접근권 75 (계보 47 · 동맹 95) · 별칭 경유 Karp≡Palantir |
| AI 가속 | 부분확인 | 회사 지표(Q2 2026): 엔지니어당 PR 처리 2.2배 YoY·통합 테스트 커버리지 2.5배(6개월)·에이전틱 결제 x402 점유 97%+ — 자체 지표, 비용·매출 효과의 독립 검증은 미확인 |
| 정부·산업 | 확인 | USMS 암호자산 관리 확정 발주(반복) · 2,040만 달러 · 매출 비중 미확인(매출 대비 극소) |

- **미확인으로 남은 것**: Palantir·Musk 직접 연결(재검색 후에도 증거 없음) · 독점 점수·총점 · SBC 대비 자사주 매입 순효과 · 임원 매도 · 2026 상반기 CapEx
- **출처**: [1](https://en.wikipedia.org/wiki/Coinbase) [2](https://a16z.com/investment-list/) [3](https://www.whitehouse.gov/releases/2026/03/president-trump-announces-appointments-to-presidents-council-of-advisors-on-science-and-technology/) [4](https://www.nasdaq.com/press-release/coinbase-q2-earnings-everything-exchange-drives-3rd-consecutive-quarter-record-crypto) [5](https://www.sec.gov/Archives/edgar/data/1679788/000167978826000088/coin-20260630.htm) [6](https://www.usaspending.gov/award/CONT_AWD_15M50026FA4400070_1544_15M50026DA4400052_1544) [7](https://www.usaspending.gov/award/CONT_AWD_15M50024FA4400016_1544_15M50024DA4400010_1544) [8](https://www.usaspending.gov/award/CONT_AWD_15M50026FA4400036_1544_15M50024DA4400010_1544) [9](https://www.usaspending.gov/award/CONT_AWD_70CMSD21P00000141_7012_-NONE-_-NONE-)
- **얇은 이유**: 근거 도출 점수 1.00(범위 1.00~5.00; 접근 점수만)로 순위 진입 — 확인 3/8 (상세: research/p1_batch_20261003.md)

## 1차 근거를 못 찾은(또는 구조적으로 찾을 수 없는) 종목 — 순위 제외 검토용

| 기업 | 사유 |
|---|---|
| twg | SEC Form D·USAspending·재무제표 모두 0건 — 1차 근거는 TWG·Palantir·xAI 공동 발표문뿐(2025-05) |
| genb | 정부 계약 0건 + NVIDIA 보유가 2차 집계(13F 원문 미대조) — 1차 근거 부족 |
| rxrx | 정부·창업자 지분 1차 근거가 없고 재무만 SEC 확인 |
| panasonic | 확인 1/8·정부 계약 0건 — 1차 근거는 Tesla IR·SEC 8-K·Panasonic NA 보도자료(Kansas 양산)뿐, 일본 공시 재무 미추출 |
