# 네트워크 노드 추가 배치 2 — AMD · Lisa Su · Fei-Fei Li(World Labs) + 영상 분석 + 3요소 가설 + M&A 수직통합

작성: 2026-10-03 (KST) · 범위: 제안·조사 문서. **기존 코드·데이터·문서는 수정하지 않음.** 모든 가중/반영안은 **[제안]**, 근거 없는 추론은 **[추측]**.
증거 강도: ●●● 1차(공식 발표·SEC·논문) / ●●○ 신뢰 2차(Reuters·CNBC·Bloomberg 등) / ●○○ 요약·집계·SNS.
기계판독본: `research/network_nodes_batch2.json` (노드·엣지·AMD 인수 목록·시뮬레이션 결과).

---

## 0. 한 장 요약

| 질문 | 결론 |
|---|---|
| **NVIDIA의 Hugging Face 인수가 실제로 있었나?** | **있음 — 공식 발표.** 2026-09-02 NVIDIA 8-K, 확정계약(총 약 $12.93B), 2026-09-03 Jensen Huang 공식 블로그, Reuters 보도. **다만 종결 전**(2027 상반기 예상, 규제 승인 대기). 루머 아님. ●●● |
| **AMD–World Labs 인수?** | **있음 — 공식.** AMD 8-K(합병계약 2026-09-26)·뉴스룸(09-28). 약 $8.2B 전액 주식, 연말 종결 목표. ●●● |
| **AMD 최근 인수(2025~2026)** | ZT Systems(완료 2025-03), Enosemi, Brium, (Untether AI 팀), MK1, MEXT, Taalas(대기), World Labs(대기) — §6. 컴퓨트 → 소프트웨어/추론/모델로 확장 중. |
| **영상 주장 검증** | 핵심(AMD–World Labs, $8.2B, 전액 주식, Li의 AMD 합류, AlexNet 15.3% vs 26.2%)은 맞음. **틀리거나 미확인**: "Lisa Su가 초기 투자자"(공개 출처엔 AMD Ventures뿐), "2024 가치 $200M"(실제 $230M 조달·평가 $1B), ImageNet 수치 혼동, LeCun 인용 귀속 의심 — §2. |
| **'GPU+ImageNet+신경망 = 현대 AI의 시작' 가설** | **대체로 맞음(2012 딥러닝 시대의 시작).** 보완점: AlexNet이 최초의 GPU CNN은 아니고, 현대 LLM 시대는 Transformer(2017)·스케일링 법칙(2020)·전력/자본이 추가됨 — §4. |
| **v3 순위 영향** | 세 노드를 연결 노드로 투입해도 **상위권 변화 없음**(Tesla N8 +0.7, Polymarket −0.7뿐). AMD를 순위에 넣으면 철학 근거가 없어 68위, 가설적 부분확인 시 22위(민감도일 뿐) — §7. |

---

## 1. 영상 요약 (https://youtu.be/qHEnKSsymow)

- 제목: "ChatGPT 다음은 여깁니다 AMD가 82억 달러를 건 '공간지능'의 정체 #amd #nvda" (채널 위즈덤투스).
- **접근 방식·한계(중요)**: yt-dlp·자막 API는 YouTube 봇 차단(429/로그인 요구)으로 실패(쿠키는 쓰지 않음). 대신 **WebFetch로 얻은 영어 번역 전사본**을 읽었음. **타임스탬프 없음**, 번역을 거친 문장이라 숫자·고유명사는 §2에서 공개 출처로 재검증함. 영상 화면(시각 자료)은 보지 못함.

**요지 (내용 순서대로)**
1. AMD가 9/28 World Labs 인수 발표 — 약 $82억 전액 주식, Xilinx 이후 최대급. World Labs는 공개 매출 없음, 직원 소수(영상은 약 70명으로 추정).
2. Fei-Fei Li 서사: 이민, 뉴저지 세탁소, ImageNet(2007~, 크라우드소싱 라벨링), 2012 AlexNet(GTX 580 2장, 5~6일, 15.3% vs 약 26%) → "AI의 어머니".
3. 공간지능: LLM은 "어둠 속의 작가"(물리 세계를 모름). Marble(작년 11월 공개), Atlas(9/1, 다음 시점 예측). 로봇 학습용 데이터가 병목. 휴대폰 영상으로 3D 복원.
4. AMD의 동기: 칩은 설계~양산이 수년 → 미래 워크로드를 앞서 보는 모델 연구소가 필요. Lisa Su가 초기 투자자였고 작년부터 AMD GPU로 학습·추론 협업, CES 1월 무대 공동 출연.
5. 가치 추이: 2024 약 $2억 → 4개월 후 $10억 → 올해 2월 약 $50억 → 인수 $82억. NVIDIA도 2월 라운드 참여, NVIDIA의 Hugging Face 인수, 양사 모두 "open" 강조.
6. TIME 2025 올해의 인물 "AI 설계자들"에 Zuckerberg·Lisa Su·Musk·Huang·Altman·Hassabis·Amodei·Fei-Fei Li.
7. AMD 시총 약 $1T 대비 $8.2B는 1% 미만 → 단기 촉매 아님, 수년짜리 로드맵.

---

## 2. 영상 주장 사실검증

| # | 영상 주장 | 판정 | 근거 |
|---|---|---|---|
| 1 | AMD가 World Labs 인수, 약 $82억 전액 주식 | ✔ 확인 ●●● | AMD 8-K(합병계약 2026-09-26) https://www.sec.gov/Archives/edgar/data/2488/000000248826000182/amd-20260926.htm · 뉴스룸 https://newsroom.amd.com/news/amd-acquire-world-labs/ · World Labs https://www.worldlabs.ai/blog/amd-announcement · CNBC https://www.cnbc.com/2026/09/28/amd-fei-fei-li-world-labs.html (발행 주식수 미정, 연말 종결 목표, 규제 승인 조건) |
| 2 | Xilinx 이후 최대 인수 | 미확인 | 내가 본 출처에 직접 비교 문구 없음. (Xilinx는 약 $49B로 훨씬 크고 ZT Systems $4.9B보다 큰 것은 맞을 가능성 — [추측]) |
| 3 | Li는 AMD 합류, Su 직속 | ✔ ●●● | EVP·Chief Scientist, Lisa Su에게 보고. Justin Johnson·Ben Mildenhall이 World Labs 팀 계속 리드(위 뉴스룸·World Labs 블로그) |
| 4 | World Labs 직원 약 70명, 공개 매출 없음 | 부분 | 매출 비공개는 맞음(공시 없음). 인원은 출처 미확인 |
| 5 | **Lisa Su가 World Labs 초기 투자자** | **✘/미확인** | 공개 출처의 투자자는 **AMD Ventures(법인)**, NVentures, Intel Capital, a16z, NEA, Radical (Reuters 2024-09-13 https://www.reuters.com/technology/artificial-intelligence/ai-godmother-fei-fei-li-raises-230-million-launch-ai-startup-2024-09-13/). **Su 개인 투자는 확인 못 함** — 법인/개인 혼동 가능성 |
| 6 | 2024 가치 약 $2억 → 4개월 만에 $10억 | **수정 필요** | 2024-09 **$2.3억 조달, 평가 약 $10억**(TechCrunch/Reuters). "$2억"은 조달액 근사값으로 보임 |
| 7 | 2월 약 $50억 | 부분 | 2026-02 $10억 조달 확인(Autodesk $2억, AMD·NVIDIA·Fidelity·Emerson·Sea 등; https://www.worldlabs.ai/blog/funding-2026). 평가액은 회사 미공개, Bloomberg가 약 $50억 협상 보도(https://www.bloomberg.com/news/articles/2026-02-18/ai-pioneer-fei-fei-li-s-startup-world-labs-raises-1-billion) ●●○ |
| 8 | NVIDIA도 2월 라운드 참여 | ✔ ●●○ | 위 World Labs 블로그·Bloomberg |
| 9 | CES 1월 Su 무대에 Li 출연, AMD GPU 협업 | ✔ ●●○ | CES 2026 keynote 전사 https://stockanalysis.com/stocks/amd/transcripts/529025-ces-2026-keynote/ (Marble 시연, MI325X 이전) |
| 10 | Atlas 9/1 출시 | ✔ ●●● | https://www.worldlabs.ai/blog/atlas |
| 11 | NVIDIA가 Hugging Face 인수 | ✔ **확정계약 체결, 미종결** | §5 |
| 12 | ImageNet "100만 장·2만 카테고리" | **혼동** | 데이터셋 전체 약 1,400만 장/2.1~2.2만 synset(2010-04), 대회용 ILSVRC는 1,000 클래스/약 120만 장. 영상은 둘을 섞음 (https://www.image-net.org/static_files/papers/imagenet_cvpr09.pdf, https://www.image-net.org/challenges/LSVRC/2010/index.php) ●●● |
| 13 | AlexNet: GTX 580 2장, 5~6일, 15.3% vs 약 26% | ✔ ●●● | 논문 https://proceedings.neurips.cc/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf (top-5 15.3% vs 26.2%, GTX 580 3GB 2장, 5~6일). "$500짜리"는 Wikipedia(●●○) |
| 14 | 칩 설계 선행 필요 → World Labs로 워크로드 선행 파악, "LeCun의 말" | 부분/귀속 의심 | 동기 설명은 AMD 공식 문구(모델 진화를 이해해야 차세대 컴퓨트 플랫폼 설계 가능)와 맞음. 영상이 인용을 LeCun 발언으로 소개한 부분은 확인 못 함 — 오귀속 가능성 |
| 15 | 세탁소, 15세 이민, 부모 이야기 | 미검증 | 개인사 — 이번에 대조하지 않음 |
| 16 | TIME 2025 "AI 설계자들" 8인 | ✔(검색 결과) | 8인 구성 확인 ●●○ |
| 17 | AMD 시총 약 $1T, $8.2B는 1% 미만 | ✔ ●●○ | WSJ 등 (최근 $1T 터치). 8.2/1000 = 0.8% |

---

## 3. 노드·엣지 제안

### 3-1. 노드 (소스맵 형식; X 핸들은 미검증 후보로만 표기)

| id | 이름 | 분류 | 공식 | 공시/ID | X(후보·미검증) | 상태 |
|---|---|---|---|---|---|---|
| amd | AMD | 기업(NASDAQ AMD) | https://www.amd.com · IR https://ir.amd.com · 뉴스룸 https://newsroom.amd.com | **SEC CIK 2488** | @AMD | 제안. 랭킹 대상은 근거 수집 후 |
| lisasu | Lisa Su | 인물 | https://www.amd.com/en/corporate/leadership/lisa-su.html | — | @LisaSu | 제안. 의장·CEO, PCAST 위원 |
| feifeili | Fei-Fei Li | 인물(허브) | https://profiles.stanford.edu/fei-fei-li · https://hai.stanford.edu/people/fei-fei-li | — | @drfeifei | 제안. ImageNet 창시, World Labs CEO, 종결 시 AMD EVP |
| worldlabs | World Labs | 비상장 | https://www.worldlabs.ai | AMD 8-K에 World Labs Technologies, Inc. | @theworldlabs | 제안. AMD 인수 대기 |
| huggingface | Hugging Face | 비상장 | https://huggingface.co | — | — | 제안. NVIDIA 인수 대기 |
| ssi | Safe Superintelligence | 비상장 | (공식 URL 미확인) | — | — | 제안 |
| sutskever / hinton / krizhevsky | AlexNet 3인 | 인물 | (공식 페이지 미확인) | — | — | 제안(AI 계보 그래프용) |
| imagenet | ImageNet | 데이터 자산 | https://www.image-net.org | — | — | **기업이 아닌 데이터 노드** — 점수 대상 아님, 3요소 라벨용 |

※ X 핸들은 공식 사이트에서 링크 확인을 못 해 **모두 미검증 후보**(X API 미사용). 반영 전 공식 페이지에서 확인 필요.

### 3-2. 엣지 (타입·확신도 l/p/u·출처). 점수 규칙은 v3와 동일(own1.0/inv0.9/hold0.6/sup0.4/tie0.25/rel0.25). `*`는 §7 시뮬레이션에 사용.

| 엣지 | 타입 | 확신도 | 출처/메모 |
|---|---|---|---|
| amd → worldlabs * | 인수(확정계약, **종결 전**) → 종결 시 own | l (pending) | 뉴스룸·8-K. **종결 전엔 inv로만**, 종결 시 own 승계 |
| amd → worldlabs * | 전략투자자(2024 AMD Ventures, 2026) | l | Reuters 2024-09-13, World Labs 블로그 |
| a16z → worldlabs * | 공동 리드(2024)+2026 참여 | l | Reuters 2024-09-13, Bloomberg 2026-02-18 — **핵심 노드(a16z)와 직접 연결** |
| nvidia → worldlabs * | 투자(NVentures 2024, 2026) | l | Crunchbase News(봇차단으로 재확인 못 함)·World Labs 블로그 |
| autodesk → worldlabs | 투자 $2억(2026-02) | l | https://adsknews.autodesk.com/en/news/autodesk-invests-in-world-labs/ — Autodesk는 현 76개 밖 → 후보 노드 |
| feifeili → worldlabs * | 창업·CEO | l | World Labs 블로그 |
| amd ↔ feifeili * | 종결 후 EVP/Chief Scientist(인물 이동) | p (pending) | 뉴스룸 |
| lisasu → amd * | 의장·CEO | l | AMD 약력 |
| lisasu ↔ huang | **친척**(제2외삼촌 관계) | l, **점수 0** | CNN https://www.cnn.com/2023/11/05/tech/nvidia-amd-ceos-taiwan-intl-hnk · Business Insider https://www.businessinsider.com/amd-ceo-lisa-su-nvidia-ceo-jensen-huang-distant-cousins-2024-12 — 사업 관계 아님 → 표시 전용(kin) |
| lisasu ↔ huang / a16z(Andreessen) * | **PCAST 공동 위원**(2026-03) | l / p | https://www.whitehouse.gov/releases/2026/03/president-trump-announces-appointments-to-presidents-council-of-advisors-on-science-and-technology/ ●●●, Reuters 확인(Zuckerberg·Ellison·Huang·Brin·Su·Mumgaard 등 초기 13인). 개인↔회사 노드 매핑은 가정이라 p |
| amd → openai * | 공급 6GW + **워런트 최대 1.6억 주 @$0.01** | l | AMD 8-K https://ir.amd.com/financial-information/sec-filings/content/0001193125-25-230895/d28189d8k.htm (vest 조건 미충족) |
| amd → anthropic * | 공급 최대 2GW MI450 + **AMD→Anthropic 최대 $5B 지분투자 '약속'** | l (미실행) | https://newsroom.amd.com/news/amd-anthropic-strategic-partnership/ (2026-07-22) |
| amd → oracle * | 고객(MI450 5만 GPU) | l | Oracle 공식 발표 2025-10-14 |
| amd → samsung * | HBM4 공급(MOU) | l(MOU) | https://newsroom.amd.com/news/samsung-and-amd-expand-strategic-collaboratio/ — "primary HBM4 supply 정렬", 파운드리는 "논의" 수준 |
| amd → crusoe * | 고객 $4억 + **AMD의 $3억 대출 보증**(고객 못 찾으면 칩 되임대) | l / ●●○ | Reuters 2026-02-19(The Information 인용) |
| amd → tesla * | 가능 고객 | u | Musk 암시(●○○), 2026 계약 공시 없음 |
| feifeili → musk * | Twitter 이사 시절(2020-05~2022-10) | p, 과거 | PRNewswire, Wikipedia(●●○) |
| nvidia → huggingface | **인수(확정계약, 종결 전)** | l | §5 |
| nvidia → ssi * / a16z → ssi * | 투자 | l | Reuters 2026-07-27(NVIDIA $5B는 소식통, 공식 비공개), Reuters 2024-09-04 |
| sutskever → ssi / openai * | 공동창업 | l | WIRED, YourStory |
| thiel → openai * | 2015 창립 약정(실수령은 훨씬 적음) | p, 과거 | Wikipedia(●●○) — 약정 ≠ 지분 |
| hinton → sutskever / krizhevsky | 지도교수-제자 | l | Wikipedia AlexNet, Business Insider — **자본 엣지 아님: AI 계보 그래프로 분리 권고** |

AMD 인수 대상(ZT, Enosemi, Brium, MK1, MEXT, Taalas)은 개별 노드로 만들지 말고 **"amd_acquisitions" 그룹 노드 + 이벤트 목록**(JSON `amd_acquisitions`)으로 관리하길 제안: 소규모(대부분 금액 비공개)라 N8 엣지 가치는 낮고 "수직통합 신호" 근거로만 의미가 있음.

---

## 4. 가설 검증 — "NVIDIA GPU + Fei-Fei Li ImageNet(데이터) + 신경망 알고리즘 = 현대 AI의 시작"

**맞는 부분 (공개 1차 출처)**
- **알고리즘**: AlexNet = Krizhevsky·Sutskever·Hinton(토론토), ILSVRC-2012 top-5 오류 15.3% vs 2위 26.2%. 논문이 ReLU·dropout·GPU 구현을 명시 ●●●.
- **컴퓨트**: GTX 580 3GB **2장**, 5~6일 학습. 논문 결론부 자체가 "더 빠른 GPU와 더 큰 데이터셋이 있으면 결과가 좋아질 것"이라고 씀 → 3요소 서사의 원문 근거.
- **데이터**: ImageNet = Li 팀(당시 Princeton)이 WordNet + Amazon Mechanical Turk로 구축(CVPR 2009), ILSVRC 2010부터 대회화(조직자 Berg·Deng·Li) ●●●.
- 회고: Hinton의 "Ilya thought we should do it, Alex made it work, and I got the Nobel Prize" (Wikipedia 인용 ●●○), Hinton은 2024 노벨 물리학상.

**보완할 부분**
1. **AlexNet은 최초의 GPU 딥러닝이 아님** — Raina·Madhavan·Ng(2009) GPU 딥러닝, Ciresan·Schmidhuber의 DanNet(2011~12 대회 연속 우승, https://people.idsia.ch/~juergen/DanNet-triggers-deep-CNN-revolution-2011.html). AlexNet의 의미는 "ImageNet 규모에서의 결정적 승리와 가시성". NVIDIA 쪽 기반은 **CUDA(2007)** 장기 베팅.
2. **인재 흡수**: Google이 2013-03 DNNresearch(Hinton·Krizhevsky·Sutskever) 인수 → 알고리즘 팀은 곧바로 빅테크로.
3. **'현대 AI' = 두 시기**: 2012(비전·딥러닝 시대 개막) vs 2017~(LLM): **Transformer**(Google, 2017; 8 P100, 3.5일; https://research.google/pubs/attention-is-all-you-need/), **스케일링 법칙**(Kaplan 2020 OpenAI https://arxiv.org/abs/2001.08361), Chinchilla(2022: 데이터·모델 동시 확대) — 3요소는 "규모의 법칙"으로 증폭됨.
4. **4번째·5번째 병목**: **전력**(GW 단위 계약 — OpenAI 6GW, Meta 6GW, Anthropic 최대 2GW(AMD 발표들), Nebius 계약 전력 5GW) · **자본/금융 구조**(워런트·대출보증·지분투자의 순환). 3요소만으로는 2026년 병목을 설명 못 함.
5. **소프트웨어 스택/개방성**: CUDA vs ROCm, Hugging Face 허브 — 컴퓨트와 알고리즘 사이 "접착층"이 별도 전략 자산이 됨(§5, §8).

**우리 네트워크 노드와의 연결** (이미 있는 핵심 노드 기준)
- 컴퓨트 = NVIDIA/Jensen Huang(핵심 노드) · AMD/Lisa Su(신규, 도전자).
- 데이터 = Li(ImageNet → World Labs: a16z·NVIDIA·AMD가 모두 투자) / Hugging Face(NVIDIA 인수 대기) / 팔란티어 온톨로지(고객 데이터 통합, 기존 철학의 'para'에 해당).
- 알고리즘 = Hinton 문하(Sutskever → OpenAI(Musk·Thiel 창립 약정) → SSI(a16z·NVIDIA)), Anthropic(AMD $5B 약속).
- 즉 **3요소는 '핵심 인물 네트워크'(Huang, Andreessen, Musk, Thiel)와 이미 겹침** — 가설은 우리 그래프의 구조적 설명이 됨. 단, 이 결합이 '기업 가치'를 보장하지는 않음(역사 서사 ≠ 현재 수익).

---

## 5. NVIDIA–Hugging Face (실재 여부 확인)

**판정: 실재함 — 루머/보도 단계를 지난 공식 발표. 아직 종결 안 됨.**
- 2026-09-02 NVIDIA **8-K**: 확정계약. 주주 대가 약 $11.9B + 직원 리텐션 지분 최대 약 $1.0B, 총 **약 $12.93B**. https://www.sec.gov/Archives/edgar/data/1045810/000104581026000078/nvda-20260902.htm ●●●
- 2026-09-03 Jensen Huang 공식 블로그: 개방 플랫폼 유지, NVIDIA 컴퓨트 의무화 안 함 약속 https://blogs.nvidia.com/blog/nvidia-to-acquire-hugging-face/ ●●●
- Reuters 2026-09-03 https://www.reuters.com/business/nvidia-buy-hugging-face-nearly-13-billion-big-bet-open-ai-models-2026-09-03/ ●●○ · 반독점 추적 https://www.techpolicylaw.org/trackers/nvidia-hugging-face-acquisition ●●○
- 종결: **2027 상반기 예상**, 규제 승인 필요. → 네트워크에선 `acquisition(pending)`.
- 시사점: 영상의 "NVIDIA가 Hugging Face를 인수했다"는 **엄밀히는 '인수 합의'**. 사용자가 말한 "AMD 인수 건과 맞물린 포인트"는 **사실에 근거함**: 같은 달(9/2·9/26) 두 컴퓨트 1·2위가 각각 *오픈 모델/데이터 허브*와 *공간지능 모델 연구소*를 인수.

---

## 6. AMD 최근 인수·전략투자 (2025~2026)

| 일자 | 대상 | 내용 | 상태 | 출처 |
|---|---|---|---|---|
| 2025-03-31 | **ZT Systems** | AI 랙스케일 시스템 설계 | 완료 | https://ir.amd.com/news-events/press-releases/detail/1240/amd-completes-acquisition-of-zt-systems ●●● |
| 2025-10-27 | (ZT 제조부문 → Sanmina 매각) | 설계팀만 유지 | 완료 | https://ir.amd.com/news-events/press-releases/detail/1263/amd-completes-divestiture-of-zt-systems-data-center-infrastructuremanufacturing-business-to-sanmina ●●● |
| 2025-05 | **Enosemi** | 실리콘 포토닉스·공동패키지 광학 | 완료 | https://www.amd.com/en/blogs/2025/amd-acquires-enosemi-to-accelerate-co-packaged-optics-innovation.html ●●● |
| 2025-06-04 | **Brium** | 컴파일러·추론 최적화(오픈 SW) | 완료 | https://www.amd.com/en/blogs/2025/amd-acquires-brium-to-strengthen-open-ai-software-ecosystem.html ●●● |
| 2025-06 | Untether AI 팀 | 추론 가속기 팀 | 보도만 ●○○ | 개별 1차 URL 미확인 |
| 2025-11-10 | **MK1** | 고속 추론 소프트웨어 | 완료 | https://www.amd.com/en/blogs/2025/amd-acquires-mk1-to-advance-ai-inference-performance.html ●●● |
| 2026-06-15 | **MEXT** | AI 예측 메모리 | 완료(?) ●○○ | LinkedIn·언론 요약만, 1차 URL 미확인 |
| 2026-08-06 | **Taalas** | 추론 특화 실리콘 | 확정계약, 종결 대기 | https://newsroom.amd.com/news/amd-acquires-taalas-ai-inference/ ●●● |
| 2026-09-26/28 | **World Labs** | 공간지능 모델 연구소, $8.2B 전액 주식 | 확정계약, 연말 종결 목표 | AMD 8-K·뉴스룸 ●●● |

**전략투자·제휴(자본 연계)**: OpenAI 6GW+워런트(8-K 2025-10-06), Meta 6GW, **Anthropic 최대 2GW + AMD의 최대 $5B 지분투자 약속(2026-07-22)**, Oracle MI450 5만 GPU, Samsung HBM4 MOU(2026-03-18), Crusoe 대출 보증(●●○). 
**재무 맥락**: AMD 2Q26 매출 $11.5B(+50%), 데이터센터 $6.7B(+107%), 3Q 가이던스 약 $13B, 시총 약 $1T.
**패턴**: ① 하드웨어(ZT·Enosemi) → ② 추론/컴파일러 소프트웨어(Brium·MK1·Taalas) → ③ 메모리(MEXT) → ④ **모델/데이터 레이어(World Labs, Anthropic 지분)**로 이동. 즉 *컴퓨트 수직통합이 알고리즘·데이터 쪽으로 확장*되는 모양. 미확인: Palantir·Anduril과의 AMD 직접 계약은 찾지 못함.
(NVIDIA 쪽 동일 패턴: Hugging Face 인수, SSI 투자·제휴, Nokia $10억 지분, 다수 neocloud 금융 — 기존 v3 엣지에 일부 반영됨.)

---

## 7. v3 순위 영향 추정 (오프라인, 파일 미수정)

| 시나리오 | 설명 | 결과 |
|---|---|---|
| S0 | v3 재현 | 일치 |
| **S1** | 4개 노드·엣지만 추가(AMD는 연결 노드, 비순위) | **순위 변화 0.** N8 변화: Tesla 67.1→67.8, Polymarket 67.1→66.4뿐 |
| **S2** | S1 + AMD를 77번째로 랭킹에 포함, 철학 7축 전부 미확인 | AMD **68위**(철학 8.5, N8 68.2, 혼합형, Tier C). 하위 9개사 각 1칸 하락, 1~67위 불변, N8 변동 ≤1.5 |
| **S3** | S2 + AMD mono·sos·lead·para·ai '부분확인' 가정(상한 민감도, **판정 아님**) | AMD **22위**(철학 52.3 [41.8~61.8], 키 32.0). 21위까지 불변, 이하 55개사 1칸 하락 |
| **S4** | S1 + Sutskever·Hinton·SSI + OpenAI/SSI 엣지 | 순위 변화 ≤3칸. 삼성 N8 59.9→62.5, Saronic 79.6→71.7(16→18위), Generate 13.8→17.8(76→73위) — 퍼센타일 재배열 아티팩트 |

해석: **노드 추가 자체는 상위권을 흔들지 않음.** AMD가 순위권에 들려면 *철학 근거 수집(독점·병목·리더십·기술격차 1차 증거)*이 선결. AMD는 NVIDIA와 직접 경쟁(c 엣지, 점수 제외)이라 Thiel식 'mono' 축에서 불리할 것이 [추측]이며, S3는 상한일 뿐.

---

## 8. 영상·사건에서 철학/점수에 녹일 부분

### 8-1. 기존 철학과의 관계

| 개념 | 판정 | 제안 |
|---|---|---|
| 컴퓨트·데이터·알고리즘(+전력) 3~4요소 | **중복** (para='기술 격차', sos='병목'과 겹침) | **새 점수 축으로 만들지 않음**(이중계산). 대신 기업 속성 태그 `factors:[C,D,A,P]`와 `convergence_span`(0~3, 보유·접근 요소 수) 표시용 지표로 도입. 레이어 초안(`docs/archive/preemption_layers.md`)과 연결 |
| 수직통합 M&A (컴퓨트→모델/데이터/SW) | **신규 개념** | 선점 신호의 **보조 이벤트**로 도입 (§9) |
| "open" 전략(ROCm, HF 개방 약속) | **충돌 가능** | 철학의 'mono'(독점이 가치)와 반대 방향. AMD는 도전자라 오픈으로 경쟁, NVIDIA는 HF 인수 후에도 개방 약속 → *오픈 서약의 이행 여부*를 모니터링 지표로(독점 해체인지 락인 강화인지 구분) |
| 인물 중심 '설계자 8인'(TIME) | **부분 충돌** | 철학은 유명세만으로 가점하지 않음 → TIME 선정은 점수 불산입, 인물 노드의 **자본/직책 엣지만** 반영 |
| 학술 계보(지도·공저) | **신규(자본 아님)** | 두 번째 그래프(AI 계보)로 분리, N8 계산에 불산입 |
| 친척 관계(Su–Huang) | **무관** | 표시 전용(kin), 가중 0 |
| 공간지능/피지컬 AI | **신규 흐름 가설** [추측] | 데이터 병목(로봇 학습 데이터)이 다음 병목이라는 영상 주장은 Li 개인 견해 → 확인 전엔 '관찰' |

### 8-2. 후보 기업·노드 (추가 검토; 모두 [제안])
- World Labs 투자자: **Autodesk**, Emerson, Sea, Fidelity (76개 밖). 
- 컴퓨트 확장 쪽: AMD 공급 파트너(Samsung·Oracle·Crusoe 이미 포함), Sanmina(ZT 제조 인수자).
- 데이터/모델: Hugging Face, SSI, World Labs, Cloudflare(트래픽 데이터, 이미 포함).
- 피지컬 AI 출구: Tesla, Figure, Anduril 계열(이미 포함).

---

## 9. M&A·전략투자가 3요소 레이어에 주는 의미와 반영안

**의미**
1. **컴퓨트 업체가 데이터·알고리즘 레이어를 사들이는 중** — 2026-09 한 달 안에 NVIDIA(HF, 약 $12.9B)·AMD(World Labs, 약 $8.2B). 칩만으로는 차별화가 어려워 *스택 상위의 접착층(허브·워크로드 인사이트)*을 확보하려는 움직임 [추측: 동기 해석].
2. **금융·지분 결합**이 강화: AMD→OpenAI 워런트, AMD→Anthropic $5B 약속, AMD의 Crusoe 보증, NVIDIA→SSI·Nokia. 매출과 투자가 순환하는 구조 → 위험 플래그 필요.
3. **규모 비율**: $8.2B는 AMD 시총의 1% 미만이지만 NVIDIA의 HF 인수는 $12.9B로 NVIDIA 시총 대비 더 작음 → 현금/주식 여력으로 *여러 건 연속 인수 가능*(패턴 지속 [추측]).
4. 네트워크 관점: 피인수 기업(비상장)은 *종결 확정 순간 '선점 후보'에서 사라짐*(인수자 안으로 흡수) → 비상장 선점 후보 관리 방식을 바꿔야 함.

**반영 제안 [제안, 구현 금지]**
- **엣지 타입 추가**: `acquires_pending`(종결 전 점수 0 또는 inv, 종결 시 own 승계), `strategic_invest`(inv), `warrant_linked`(워런트: 행사 전 점수 0, 행사 시 hold로 전환), `loan_backstop`(sup으로 처리하되 순환금융 플래그).
- **노드 상태 필드**: `pending_close`, `expected_close`(예: HF 2027H1, World Labs 2026말), 종결 시 자동으로 피인수 노드를 `merged_into`로 닫기.
- **선점 신호 후보**
  - `vertical_integration`: 컴퓨트 레이어 기업이 모델/데이터/SW 레이어 인수·지분(≥$1B 또는 ≥5% 지분)을 확정하면 *인수자의 레이어 인접 점수 +1*(표시용 배지). 상장 대형주(앵커)는 어차피 선점 순위 제외이므로, **효과는 '그 인수자의 공급사/고객 노드'(예: AMD→Samsung HBM, Nokia, neocloud)에 2차 신호**로 전달.
  - `stake_in_unlisted_target`: 비상장 피인수 후보가 인수자의 앵커 파트너십을 받으면(예: HF 이전의 NVIDIA 협력) *선점 후보 경고*(곧 사라질 수 있음).
  - `circular_finance_flag`(점수 아님): 공급사가 고객에 지분/보증을 제공한 경우(AMD–OpenAI·Crusoe, NVIDIA–SSI·Nokia) 표시 → 수요의 질 검증 필요.
  - `openness_pledge`(관찰): 인수 후 개방 유지 약속의 이행(HF 공개 모델 접근성, 타 가속기 지원) 추적.
- **데이터 업데이트 순서(제안)**: ① amd/lisasu/feifeili/worldlabs/huggingface 노드 추가 → ② pending 엣지는 점수 0 또는 p로 시작 → ③ AMD 랭킹 편입은 철학 근거(evidence_batch1 방식) 수집 후.

---

## 10. 한계·미확인
- 영상은 번역 전사본 기준, 타임스탬프 없음. 시각 자료·원문 한국어 발화 미확인.
- X 핸들 전부 미검증(X API 미사용). SSI·AlexNet 3인 공식 페이지 미확인.
- Reuters·SEC·Crunchbase 링크는 박스 curl에서 401/403(봇 차단)이라 *URL 열람은 못 했으나* 검색 결과·본문(WebFetch/요약)으로 내용을 확인한 것. Untether AI 팀 인수(●○○)·MEXT(●○○)는 1차 출처 미확인.
- Lisa Su 개인의 World Labs 투자 여부·Xilinx 이후 최대 인수 여부·직원 수 70명은 미확인.
- 시뮬레이션은 오프라인 가설(엣지 확신도와 가중치는 v3 규칙 재사용, 새 가중 아님).
