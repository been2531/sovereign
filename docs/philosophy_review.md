# 철학 검토 (docs/philosophy_review.md) — 초안

작성: 2026-10-03 · 질문: **"틸식 8축이 이 네트워크를 가장 잘 설명하는가?"** + 총점 구조 + 사용자 네트워크 정의 반영 + a16z/Baillie Gifford 중요도.
범위: 문서·오프라인 분석만. `src/`, `data.js` 등 기존 파일은 수정하지 않았고 점수는 앱 코드를 그대로 재현해 비교했다(오차 0.0).
표기: **[확정]** 공개 출처·코드로 확인 · **[부분]** 일부만 확인 · **[추측]** 근거 없는 제안/해석. 증거 강도는 ●●●(1차 출처) ●●○(신뢰할 만한 2차 보도) ●○○(요약·간접).

---

## 0. 결론 요약 (먼저 읽기)

1. **8축 철학은 "기업 품질"을 재는 데는 쓸 만하나 "네트워크 위치"를 재지 못한다.** 그런데 `order`(질서 적합도) 축이 질문과 달리 실제로는 *리더 4인과의 직접 연결*을 재고 있어 네트워크 대용 지표로 이미 쓰이고 있다(N8과 Spearman 0.73). 네트워크 축을 새로 만들면 **이중계산**이 된다 → `order`를 네트워크 축으로 **교체**하는 안(W-D)이 순위 변동이 가장 작다(ρ=0.993, 상위10 동일).
2. **가중치를 바꿔도 순위는 거의 안 변한다(ρ≥0.98). 순위를 움직이는 건 가중치가 아니라 *데이터 커버리지와 미확인 처리***다. 미확인=0.5로 두면 ρ=0.54, 분모 제외면 0.70. 확인 축 수 평균은 76사 기준 1.28개(0개 23사, 1개 31사).
3. **총점은 단순 가중합에 네트워크를 넣는 것(S1)보다 "증명=하한(게이트), 철학·네트워크=병렬 표시"가 낫다고 본다**(사용자 결정 항목). 가중합/게이트/기하평균 모두 현행 대비 ρ 0.87~0.91로 크게 바뀌므로 총점 구조는 가중치보다 큰 결정이다.
4. **사용자 네트워크 정의(핵심 8노드)는 대부분 사실이나 세 군데는 다듬어야 한다.** (ⓐ "페이팔→테슬라→팔란티어"는 계승 사슬이 아니라 병렬 알럼나이 그룹 ⓑ Thiel은 Tesla에 투자하지 않음 ⓒ Thiel의 SpaceX·Anduril 영향은 Founders Fund 경유 근거만 확인.) 8노드는 모두 대시보드에 있으나 **Meta 노드·계보(알럼나이) 엣지·Baillie–Tesla 이력**이 없다.
5. **a16z와 Baillie Gifford: "틸 계보"로는 중요도가 낮지만 "네트워크 기능"으로는 낮다고 할 수 없다.** a16z는 FF와 공동투자(Anduril·SpaceX·Erebor)·Meta 이사회 중복·정치 연합의 증거가 강하고, 대시보드 매개중심성도 8노드 중 4위(0.087)다. Baillie Gifford는 계보 밖의 **장기 자본 공급자/검증자**로, 2026년 SpaceX 최대 보유(13F 1위)지만 Tesla는 전량 매도했다. 권고: **"계보 코어"와 "동맹 코어"를 구분해 둘 다 코어로 두되, 점수는 노드 정체성이 아니라 *엣지 강도*로 매긴다**(§7).

**사용자가 결정할 것**은 §8에 모았다.

---

## 1. 네트워크 구조 vs 현행 점수 (설명 못하는 노드·패턴)

데이터: 대시보드 그래프(허브 26 + 회사 76, 위성 70개는 제외, 대립 엣지 'c' 제외). 오프라인 지표:
- v1 일반 중앙성(pagerank·리더 2홉 도달·자본링크·betweenness 백분위): 철학–net ρ=0.51, 증명–net 0.39, 최종–net 0.50, 리포트 sc–net 0.20(n=40).
- **N8(권장 정의, §4)**: 철학 0.53, 증명 0.34, 최종 0.50, 리포트 sc 0.10(n=40). N8–v1 0.84.

→ 철학·증명은 네트워크와 **중간 정도만** 겹친다. 즉 네트워크는 현 점수가 이미 담은 정보가 아니며(독립 정보 있음), 동시에 리포트 sc와 거의 무관해 *리서치 양에 따른 엣지 밀도 편향*의 영향은 크지 않아 보인다([추측]: n=40, 확실치 않음).

**현행 점수가 못 설명하는 패턴**

| 패턴 | 예 | 해석 |
|---|---|---|
| 네트워크 상위 15인데 최종 30위 밖 | neuralink, boring, paypal, erebor (erebor: N8 98.0, 철학 15.6, 최종 64위) | 점수 미산정·`sub`(부분합)이라 철학/증명이 낮게 나옴. Erebor는 Thiel·FF·8VC·a16z 4개 코어와 *모두* 직접 연결인데 최종 64위 → 사용자 정의상 가장 "네트워크 중심"인 기업이 점수에서 설명되지 않음 |
| 최종 상위 20인데 N8 하위(≥40위) | tesla(#10/N8 #40), lges(#20/#61), generalmatter(#15/#41), varda(#7/#42), hii(#5/#47), xe(#12/#60) | 점수는 mono·sos·gov·증명에서 오고 네트워크 근접은 약함. Tesla는 그래프에서 이웃이 Musk 1개뿐(데이터 한계: Baillie 보유 이력 등 엣지 누락) |
| 코어 8에 도달 불가(고립) 7사 | bbai, asts, rklb, ibrx, abcl, inkt, bfly | 사용자 정의상 "네트워크 밖". 선점 후보로 올리려면 네트워크가 아닌 다른 근거 필요 |
| 카테고리 평균 N8 | thiel 62.5 · huang 56.9 · karp 52.3 · a16z 47.7 · musk 42.3 · hub 32.9 · bio 8.9 | 바이오는 구조적으로 네트워크 밖 |

---

## 2. 철학 8축 검토

### 2-a. 축별 적합도

| 축 | 네트워크 설명력(N8과 ρ) | 판정 |
|---|---|---|
| order | **0.73** | 질문과 구현이 다른 네트워크 프록시 → 재정의/교체 대상 |
| sos | 0.48 | 일부 겹침(코어 노드 주변이 SoS 역할). 유지 |
| ai | 0.44 | 유지 |
| mono | 0.37 | 유지 |
| gov | 0.29 | 철학 가중 0이지만 증명으로 재진입(§2-d) |
| para | 0.27 | 유지 |
| lead | 0.26 | 유지 |
| secret | 0.03 | 네트워크와 독립(분리된 정보) — 단 처리 비대칭 문제(§2-c) |

→ `mono·secret·lead·para·ai`는 네트워크와 낮은 상관: **독립 정보를 담고 있어 유지**. 틸 철학의 핵심(독점·비밀)이 네트워크와 따로 움직인다는 점이 8축 유지의 근거다.

### 2-b. order 축 (이중계산)
- 코드: 리더 4인(karp/huang/musk/thiel; 각 노드의 `ORD_NODE` 별칭 포함 karp→palantir, huang→nvidia, musk→spacex/tesla, thiel→ff/thielmacro) 과의 직접 연결 + 관계 문구(창업·CEO·이사회·투자·지분·공급…)로 확인/부분/미확인. 질문("미래를 만드는가")과 무관.
- 영향: 다섯 조건 "핵심 노드"(`hubNear`)와 Build 티어(`order`)도 같은 연결을 쓴다.
- 제안(3가지, [추측] 아님—순위 시뮬레이션 있음):
  1. **교체(W-D)**: order 가중 10 → 0, 네트워크 축 10. ρ=0.993, 상위10 동일(10/10), 평균 순위변동 1.7. 이중계산 제거 + 영향 최소. **권장**.
  2. 유지 + 네트워크를 병렬 표시: 점수 변동 없음. 이중계산은 남지만 총점 산식에는 안 들어감.
  3. order를 원래 질문("10~20년 뒤 구조를 만드는가")으로 재정의하고 근거를 수동 판정 → 현재 데이터에 근거 칸이 없어 76사 대부분 미확인이 됨(구현 부담 큼).

### 2-c. 비밀 축 비대칭 (미확인=0 vs 분모 제외)
- 비밀만 screen out/hold를 **분모에서 제외**(60/76사). 다른 7축의 미확인은 **0점 포함**. 즉 "모름≠약함"이 비밀에만 적용됨.
- 영향: 엄격 처리(P1)와 현행(P0)의 철학 차이 최대 20점(palantir·nvidia), 영향 57사. 순위상으로는 ρ=0.990로 작지만 개별 기업 점수는 크게 달라짐.
- 해소안:
  - (i) **전 축 동일 규칙 + 커버리지 병기**: 미확인은 하한(=0)과 상한(=1) 구간으로 표기. 철학 구간폭 평균 37점 — 지금 점수의 "정확도"는 이 정도다.
  - (ii) 전 축 분모 제외(P3): ρ=0.70, 확인이 1개뿐인 기업이 100점이 될 수 있어 위험(united/tmobile/satl 등이 71→30위로 급상승).
  - (iii) 중립 0.5(P2): ρ=0.54, 근거 없는 기업이 중간으로 몰림.
  - **권고: (i)** — 점수 산식은 건드리지 않고 "확인 N/8, 구간"을 항상 함께 보여 준다. 비밀 hold를 0점 포함으로 맞추는 것(P1)은 ρ 0.99로 영향이 작아 안전하다.

### 2-d. 가중치 근거 점검과 대안
- 현행 W0(독점25·비밀20·SoS15·리더15·패러다임10·질서10·AI5·정부0)은 *코드 주석 외 근거 기록이 없다*([추측]: 틸 철학의 직관적 서열 반영).
- **gov 가중 0의 허점**: gov(`valAxis`)가 증명 점수 구성요소. 증명이 val 하나뿐인 기업이 29사이고, 그중 thin이면서 ≥80: anduril 100, hadrian·saronic·scale·varda 90. 철학 40.6의 hadrian/saronic/varda가 최종 65.3으로 Tesla(60)보다 위. 철학이 "gov=0"이라고 말해도 실제로는 최종 최대 50%를 gov가 좌우.
- 대안(철학 가중, 증명은 동일, 최종 순위 변화 §2-e):

| 안 | 요지 |
|---|---|
| W-A | 네트워크 20 · order 5 · secret 15 |
| W-B | 균등 8축(네트워크 포함 각 12.5) |
| W-C | Anchor 지향 + 네트워크 20 (secret 10) |
| W-D | order 0 · 네트워크 10 (이중계산 제거) |

### 2-e. 순위 민감도 (최종 순위; N8을 네트워크 축으로 사용; 76사)

| 안 | Spearman ρ (vs 현행) | 평균 \|순위변동\| | 상위10 겹침 | 상위20 겹침 |
|---|---|---|---|---|
| P0 현행 | 1.000 | 0.0 | 10/10 | 18/20 |
| P1 엄격(비밀 out/hold도 0점) | 0.990 | 2.1 | 9/10 | 18/20 |
| P2 중립(미확인=0.5) | 0.543 | 15.4 | 9/10 | 16/20 |
| P3 커버리지 정규화(미확인도 분모 제외) | 0.701 | 12.1 | 9/10 | 14/20 |
| W-A | 0.979 | 3.4 | 9/10 | 17/20 |
| W-B | 0.982 | 3.0 | 9/10 | 17/20 |
| W-C | 0.982 | 3.2 | 9/10 | 18/20 |
| **W-D** | **0.993** | **1.7** | **10/10** | 17/20 |

주요 이동(W-A): erebor 64→49, figure 44→31, neuralink/boring 57→49. P2는 net·kal·coinbase 75→27(미확인 다수 기업이 중간으로 이동).
**읽는 법**: 가중치/네트워크 신설은 최대 3~4순위 평균 이동. 순위를 크게 바꾸는 요인은 미확인 처리와 증명 thin 처리.

---

## 3. 총점 구조: 철학×0.5 + 증명×0.5 (네트워크 직접 없음)가 맞는가

### 3-a. 구조 후보

| 안 | 산식 | 성질 |
|---|---|---|
| S0 현행 | 0.5·철학 + 0.5·증명 | 서로 보완 가능(증명 높으면 철학 낮아도 상위). 증명 없으면 철학만 |
| S1 가중합 | 0.4·철학 + 0.3·증명 + 0.3·네트워크 | 네트워크가 총점에 직접 영향. 리서치 많은 기업이 유리해질 수 있음 |
| S2 게이트 | (0.6·철학 + 0.4·네트워크) × 증명게이트 (증명≥50 통과, 미만이면 0.6+0.4·증명/50로 감쇠, 증명 없음=0.8) | 증명을 "하한 조건"으로 취급. 철학·네트워크는 증명과 곱해짐 |
| S3 기하평균 | 철학^0.4 · 증명^0.3 · 네트워크^0.3 (증명 없음=25 가정) | 한 요소가 0에 가까우면 총점 급락(상호 보완 불가) |
| S4 병렬 | 총점 없이 철학/증명/네트워크 3열 + 필터(예: 증명 게이트 통과 & 네트워크 멤버) | 합산 오류 없음. 정렬 기준은 사용자가 선택. **수치 미계산** |

### 3-b. 이중계산 문제
- 철학 `order`(+ 다섯 조건의 핵심 노드)가 이미 네트워크 연결을 쓴다(§2-b). S1~S3에 N8을 넣으면 **order와 N8이 겹침**(ρ 0.73). 네트워크를 총점에 넣기 전에 order를 교체/제거해야 한다.
- SoS 축(N8과 ρ 0.48)도 일부 겹침 — 완전 제거 대상은 아님.

### 3-c. 요소 간 상관 (오프라인, 76사 중 해당 가능 기업)

| 쌍 | Spearman ρ |
|---|---|
| 철학–증명 | 0.40 (n=59) |
| 철학–N8 | 0.53 |
| 증명–N8 | 0.34 |
| 최종–N8 | 0.50 |

→ 세 요소는 **중간 정도 상관**으로 서로 다른 정보를 일부 담는다. 합산하면 서로 상쇄하는 기업(예: 철학 낮고 N8 높은 Erebor)이 중간으로 몰린다.

### 3-d. 순위 민감도 (철학=현행 P0)

| 안 | ρ | 평균 \|Δ순위\| | 상위10 겹침 | 상위20 겹침 |
|---|---|---|---|---|
| S0 | 1.000 | 0.0 | 10/10 | 18/20 |
| S1 가중합 | 0.865 | 8.6 | 7/10 | 15/20 |
| S2 게이트 | 0.870 | 9.3 | 5/10 | 14/20 |
| S3 기하평균 | 0.911 | 7.7 | 7/10 | 16/20 |

상위 순위: S0 anduril>palantir>nvidia>spacex>hii>hadrian>saronic>varda>scale>tesla · S1 palantir>anduril>nvidia>spacex>scale>saronic>voyager>anthropic · S2 palantir>nvidia>spacex>anduril>voyager>openai>armada>hii · S3 palantir>anduril>nvidia>spacex>voyager>saronic>scale>armada.
주요 이동: S1 erebor 64→24, neuralink/boring 57→26, anthropic 24→8, lges 20→43, xe 12→34 · S2 varda 7→29, generalmatter 15→34, rklb 55→74, erebor 64→36.
**읽는 법**: 네트워크를 넣으면 순위가 평균 8~9단계 움직이고 상위10이 5~7개만 유지된다. 합산 방식은 "어떤 기업을 위로 보낼지"를 바꾸는 큰 결정이다.

### 3-e. 권고
- **권장: S4(병렬) + 증명 게이트(하한)**. 철학·증명·네트워크를 각각 보여 주고, "후보"는 *증명 게이트 통과 ∩ 네트워크 멤버 ∩ 철학 확인 N/8 이상* 같은 교집합으로 정의. 이유: ① 세 요소의 상관이 낮아 합산이 정보를 흐린다 ② 네트워크는 "지금 좋은 회사인가"보다 "우리 정의의 범위 안인가·얼마나 가까운가"라는 *범위/자격* 성격이 강하다 ③ thin 증명이 총점을 좌우하는 현행 약점은 게이트가 오히려 보완.
- 사용자가 총점 하나를 꼭 원하면 **S3**(ρ 0.91로 변화가 가장 작고 한쪽 결핍을 벌함) 또는 S2.
- 현행 S0 유지도 가능하나 **증명이 thin일 때의 상한/수축**은 어느 안이든 필요(§2-d).

---

## 4. 네트워크 축 설계 (사용자 정의 반영)

### 4-a. 정의
> 한 기업의 네트워크 점수 = **핵심 8노드(Musk·Huang·Karp·Thiel·Founders Fund·8VC·a16z·Baillie Gifford) 각각까지의 "독립 경로" 근접도의 평균을 76사 내 백분위(0~100)로 환산한 값(N8)**.

- 경로 종류(엣지 유형): 지분·투자(inv) · 창업·CEO·이사회(own) · 공급·고객(sup) · 파트너십(tie). *(+ 제안: `lineage` 알럼나이 이동 — §5-c)*
- 엣지 가중 = 종류(own 1.0 / inv 0.9 / sup 0.7 / tie 0.5) × 확신(확인 1.0 / 부분 0.6 / 미확인 0.3), 대립('c')은 제외. *가중값은 제안값 [추측]*.
- 근접도 = exp(−Σ −ln(엣지가중)) × 0.5^(홉수−1). 다른 코어 노드를 *경유하지 않는* 경로만 인정(한 노드를 거쳐 다른 코어에 닿는 것을 이중으로 세지 않기 위해).
- 별도 보조 지표: **틸 계보 근접도**(thiel/ff/e8vc 중 최댓값).

### 4-b. 결과 개요
- 상위: spacex 99.3 · erebor 98.0 · palantir 96.7 · anduril 95.4 · nvidia 94.1 · openai 92.8 · anthropic 91.4 · crusoe/scale 89.5 · paypal 87.5 · neuralink/boring 85.5.
- 하위(0): bbai, asts, rklb, tem, ibrx, abcl, inkt, bfly.
- 코어 3홉 도달 CO 수(독립경로): thiel 54 · musk 58 · huang 46 · karp 50 · ff 56 · e8vc 27 · a16z 52 · baillie 48. 틸 계보(thiel/ff/e8vc) 2홉 이내 39/76.

### 4-c. 설계 선택지 (결정 필요)
1. **별칭(vehicle alias)**: Huang≡NVIDIA, Karp≡Palantir로 보고 거리 0으로 볼지. 현재 N8은 엄격(Huang–NVIDIA 1홉 + 이후 감쇠)이라 Huang/Karp 쪽이 과소평가될 수 있음. (Huang 직접 엣지 2개, Karp 2개뿐인 것은 데이터의 한계지 사람의 영향력 크기가 아님.) 점수 반영은 [추측]이며 미계산.
2. **계보 vs 동맹 분리 표시**(§7): `N_lineage`(Thiel/FF/8VC/Karp) + `N_coalition`(Huang/a16z/Baillie) + 통합 N8.
3. **엣지 데이터 보강 후 재계산**: Meta 노드, Baillie–Tesla(이력), 알럼나이 계보 엣지, Huang·Karp 직접 엣지(§5).
4. 적용 대상: 76사 랭킹만, 또는 위성 70개 포함.

---

## 5. 핵심 8노드·마피아 계보 점검 (data.js 기준)

### 5-a. 8노드 존재 여부
| 노드 | HUBS | 직접 엣지 | 비고 |
|---|---|---|---|
| thiel | ✓ | 13 (ff, thielmacro, paypalmafia, palantir, paypal, erebor, atomic, marc, lonsdale …) | 코어 간 직접 엣지는 `thiel–ff`뿐 |
| musk | ✓ | 19 (paypal, spacex, tesla, neuralink, boring, openai, samsung, lges, …) | |
| huang | ✓ | **2** (nvidia, pcast) | 데이터 희박 |
| karp | ✓ | **2** (palantir, lonsdale) | 데이터 희박 |
| ff | ✓ | 16 (thiel, spacex, anduril, crusoe, scale, neuralink, boring, polymarket, varda, …) | |
| e8vc | ✓ | **4** (anduril, saronic, erebor, lonsdale) | |
| a16z | ✓ | 11 (marc, horowitz, naut, coinbase, anduril, erebor, spacex, method, openai…) | |
| baillie | ✓ | **4** (net, spacex·nvidia·amazon은 'p' 부분확인) | |

코어 8 간 최단 거리(홉) 평균 2.5. 예: huang–thiel 3홉(huang→nvidia→palantir→thiel), baillie–thiel 3홉(→spacex→ff→thiel), a16z–thiel 2홉(→erebor→thiel).

### 5-b. 빠진 것
- **Meta/Facebook 노드 없음** → Thiel–Meta(2004 투자·2005~2022 이사회), Andreessen–Meta(2008~ 이사회) 모두 표현 불가.
- **Baillie Gifford–Tesla 엣지 없음**(2013년부터 투자 보도; 단 2026 Q2 데이터팩에서 전량 매도 확인 → *현재 보유* 엣지가 아니라 *이력* 엣지).
- Thiel → Anduril/SpaceX는 FF 경유로만(정확). Thiel–Tesla 엣지 없음(정확: 투자 안 함).
- 8VC–Palantir 엣지 없음(정확: 8VC가 Palantir를 가진 것이 아니라 Lonsdale 창업 관계. Lonsdale–Palantir 엣지는 있음). 8VC는 Anduril·Saronic·Erebor 3개 CO와만 연결 — 8VC 포트폴리오 전체는 미수집.
- FF–Palantir 엣지 없음([부분] FF 소개문에 Palantir를 "partners founded and funded"로 명시: https://linkedin.com/company/the-founders-fund; 지분 수치는 2차 자료 ●○○).
- a16z–Meta 이사회(Marc), Huang–Palantir/xAI 같은 제휴는 별도 노드가 없어 표현 약함.

### 5-c. 마피아 계보 표현 점검
- 데이터에는 `paypalmafia` 허브(thiel·musk 엣지 2개)만 있다. **"Tesla 마피아"·"Palantir 마피아" 그룹 노드와 알럼나이(출신) 엣지 유형이 없다.** palantir_links.json의 relationship_type(a–g)은 파트너십 유형이지 출신 계보가 아니다. data.js에 "Palantir 출신" 문구 1건.
- Anduril의 Palantir 출신 공동창업자(Schimpf·Stephens·Grimm)는 a16z 공식 글에서 확인되지만(https://a16z.com/announcement/anduril/ ●●●) 데이터에는 엣지로 없다.
- 제안: 엣지 속성 `lineage: {type:'alumni_of'|'founded_by'|'spun_out_of', gen:0|1|2, source}` 추가, 허브 `lineage_paypal`(Gen0), `lineage_palantir`, `lineage_tesla`를 *그룹*으로 두되 서로 순차가 아니라 병렬(§6). 설계만 제안, 구현 금지.

---

## 6. 사용자 가정의 사실 검증 (공개 출처)

| # | 가정 | 판정 | 근거(증거 강도) | 주의/과장 |
|---|---|---|---|---|
| 1 | 틸이 네트워크의 시작점 | **맞음(프레임)** | PayPal 공동창업·"PayPal Mafia" don 지위 — https://en.wikipedia.org/wiki/PayPal_Mafia ●●○ | "시작점"은 사용자 정의. 시기상 PayPal(1998~2000)이 계보의 Gen0 |
| 2 | 틸→Meta | **맞음** | 2004 첫 외부 투자자 약 $500K·약 10% / 2005 이사회 / 2022 재선 불출마: https://www.cnbc.com/2012/05/18/Facebook-Investors.html ●●○ · https://www.reuters.com/technology/peter-thiel-step-down-meta-platforms-board-2022-02-07/ ●●● · SEC 8-K https://www.sec.gov/Archives/edgar/data/1326801/000132680122000030/fb-20220205.htm ●●● | 지금은 이사 아님. 대시보드에 Meta 노드 없음 |
| 3 | 틸→Palantir | **맞음(가장 강함)** | 2003 공동창업(Thiel·Karp·Lonsdale·Cohen·Gettings), Thiel 초기 자금 — https://en.wikipedia.org/wiki/Joe_Lonsdale · https://www.8vc.com/team/joe-lonsdale ●●○ | 설립 연도는 출처에 따라 2003/2004 표기(8VC 팀 페이지는 2003) |
| 4 | 틸→SpaceX | **부분(FF·Nosek 경유)** | 2008-08 FF $20M, Nosek 이사회, 틸은 처음 회의적이었으나 수락: https://spacenews.com/spacex-receives-20-million-investment-from-founders-fund/ ●●○ · https://venturebeat.com/business/private-rocket-company-spacex-gets-20m-from-the-founders-fund ●●○ · https://www.wired.com/2008/08/musk-qa/ ●●○ | "틸 개인의 영향"보다 FF 자본의 생존기 투자가 정확. 이후 지분은 Baillie·다수 후속 투자자 쪽이 더 클 가능성 [추측: 지분표 미확인] |
| 5 | 틸→Anduril | **부분(FF·Stephens 경유)** | FF 시드 $17.5M(Singerman 주도)·시리즈A $41M, FF GP Trae Stephens(전 Palantir) 공동창업: https://techcrunch.com/2017/10/19/anduril-trae-stephens-battlefield-vr-ar/ ●●○ · https://www.revenuememo.com/p/who-owns-anduril ●○○ · https://a16z.com/announcement/anduril/ ●●● | 틸 *개인* 직접 지분·이사회 근거는 확인 못함(대시보드도 "틸 직접 지분 간선 아님") |
| 6 | PayPal 마피아 → Tesla 마피아 → Palantir 마피아(계승) | **과장 — 병렬 알럼나이** | PayPal Mafia는 확립된 용어. Tesla는 PayPal 마피아가 창업한 회사가 아님(Musk가 합류·CEO). "Tesla/Palantir 마피아"는 2차 집계에서만 확인(founders.io류 ●○○, BI 기사 검색 요약상 Tesla·Palantir를 별개 "마피아" 조직이 아닌 PayPal 출신들의 벤처로 서술 — 원문 확인 필요): https://www.businessinsider.com/why-paypal-mafia-members-elon-musk-have-been-successful-founders-2022-6 ●●○ | **PayPal(Gen0) → Musk·Thiel 사업(Gen1: SpaceX·Tesla·Palantir·FF) → 각 회사 알럼나이 창업(Gen2: Anduril 등)** 의 계보 트리로 보는 편이 정확 |
| 7 | 틸은 Tesla와 무관 | **맞음(기록상)** | Tesla는 Musk 중심. 틸은 클린테크에 회의적이었다는 Isaacson 전기 인용(이전 검색 ●●○, URL 이번엔 미확보) | "Tesla 마피아"를 틸 영향권에 넣는 건 근거 약함 |
| 8 | Lonsdale(팔란티어 공동창업자)이 8VC를 만들었다 | **맞음** | 2015 Formation 8 해체 직후 8VC(원래 "8 Partners") 설립, 공동창업자 Jake Medwell 표기: https://en.wikipedia.org/wiki/8VC ●●○ · https://en.wikipedia.org/wiki/Formation_8 ●●○ · https://www.8vc.com/team/joe-lonsdale ●●● | 8VC는 Thiel/Palantir 소유가 아닌 Lonsdale의 독립 펀드. Lonsdale은 2009 Palantir 퇴사. **Lonsdale은 PayPal 마피아 엄밀 멤버가 아님**(인턴): https://en.wikipedia.org/wiki/PayPal_Mafia ●●○ |
| 9 | a16z는 철학에 맞는 운용사 | **맞음(계보는 아님)** | Anduril 2019 시리즈B 공동투자(FF 기존 투자자 명시)·2026 시리즈H 공동 리드: https://a16z.com/announcement/anduril/ ●●● · https://jobs.a16z.com/company/anduril ●●○ · Erebor·SpaceX 공동투자 · WSJ 인용: https://techcrunch.com/2025/05/16/how-silicon-valleys-influence-in-washington-benefits-the-tech-elite/ ●●○ | 틸 계보(창업·소유)가 아니라 **철학 동맹**(§7) |
| 10 | Baillie Gifford는 철학에 맞는 운용사 | **부분(장기 성장 자본, 틸 직접 연결 근거 못 찾음)** | SpaceX 2018~ 보유, 2026 Q2 13F 1위 $7.9B(7.2%): https://the13f.com/13f/baillie-gifford-and/latest-holdings/ ●●○ · Scottish Mortgage 8월 팩트시트 SpaceX 17.5%, NVIDIA 5.7%, Anthropic 2.9%: https://media.bailliegifford.com/mws/skjak1eh/20260909150412-scottish-mortgage-monthly-factsheet-0926-overseas.pdf ●●● | **Tesla 전량 매도**(데이터팩): https://media.bailliegifford.com/mws/zijpk0jv/20260811091705-scottish-mortgage-data-pack-overseas.pdf ●●● |
| 11 | 젠슨 황이 코어 | **정의상 코어(계보는 아님)** | NVIDIA는 Baillie 13F·SMT 상위 보유, Palantir 제휴 등. Thiel 계보와의 직접 근거 못 찾음 | 철학 동맹/공급 인프라 노드 |

(참고: "론스데일 ~ 8VC" 이전 검색에서 Formation 8 직원 25명 중 15명 합류·AUM 약 $6B·2020 오스틴 이전도 같은 출처에서 확인.)

---

## 7. a16z와 Baillie Gifford: 중요도가 상대적으로 떨어지는가

### 7-a. 8노드 역할 비교 (대시보드 데이터 + 공개 근거)

대시보드 지표(위성·대립 엣지 제외). BT=매개중심성, PR=pagerank. "단독 CO"=해당 코어만 직접 연결된 CO.

| 노드 | 유형 | 직접 엣지 | CO 직접 | 2홉 CO | BT | PR | 단독 CO(예) | 역할 요약 |
|---|---|---|---|---|---|---|---|---|
| Musk | 인물/운영자 | 19 | 16 | 21 | **0.166** | 0.057 | 10 (tesla, samsung, lges, oracle…) | 계보+운영: PayPal 출신이자 SpaceX·Tesla·xAI 오너 |
| Thiel | 인물/원점 | 13 | 3 | 36 | 0.132 | 0.034 | 0 | 계보의 근원. 자기 지분은 FF·Palantir·Meta 등 경유 |
| Founders Fund | 펀드 | 16 | 14 | 24 | 0.139 | 0.044 | 8 (scale, crusoe, varda…) | 틸 계보의 자본 도관 |
| a16z | 펀드 | 11 | 7 | 19 | 0.087 | 0.030 | 3 (coinbase, method, naut) | 계보 밖 자본 동맹: FF와 3건 공동투자 |
| Baillie | 펀드(장기 상장·비상장) | 4 | 4 | 31 | 0.033 | 0.014 | 2 (net, amazon) | 후기 단계 자본·검증자 |
| Huang | 인물/인프라 | 2 | 1 | 29 | 0.019 | 0.007 | 0 | 컴퓨팅 공급 허브(별칭 NVIDIA 29 엣지) |
| 8VC | 펀드 | 4 | 3 | 11 | 0.002 | 0.011 | 1 (saronic) | Palantir 마피아 파생 펀드 |
| Karp | 인물/운영자 | 2 | 1 | 23 | 0.000 | 0.006 | 0 | Palantir 운영(별칭 Palantir 24 이웃) |

⚠ 이 수치는 *데이터 커버리지*에 크게 의존한다. Huang/Karp/8VC/Baillie의 낮은 BT는 그래프가 이들을 NVIDIA/Palantir/각 포트폴리오 쪽으로 덜 수집했기 때문일 수 있다(추측). "2홉 CO"는 허브(NVIDIA·SpaceX·Palantir)를 거치는 것이라 해석 주의.

**코어 노드 간 공동 연결 CO (공동투자·관계)**
- FF × a16z: anduril, erebor, spacex (3건) · FF × 8VC: anduril, erebor · a16z × 8VC: anduril, erebor
- Musk × FF: spacex, boring, neuralink, polymarket · Musk × a16z: spacex, openai · a16z × Baillie: spacex · Musk × Baillie: spacex · Huang × Baillie: nvidia
→ a16z는 FF·8VC와 *같은 라운드를 공유*하는 유일한 계보 외부 코어(Anduril·Erebor). Baillie는 계보 코어와 SpaceX에서만 겹친다.

**공개 근거**
- a16z·FF: Anduril 2019 시리즈B에서 a16z가 "기존 투자자 Founders Fund·General Catalyst와 함께" 참여(https://a16z.com/announcement/anduril/ ●●●), Erebor 시드·시리즈A에 FF·8VC·a16z 모두 참여(https://siliconvalleyinvestclub.com/companies/erebor/ ●○○, https://www.businessinsider.com/palmer-luckeys-new-digital-bank-erebor-valuation-2025-7 ●●○ — BI는 FF·8VC만 명시), SpaceX: "FF와 a16z 모두 후원"(WSJ 인용, TechCrunch 2025-05-16 ●●○).
- 인물 이동/이사회: Thiel(2005~2022)·Andreessen(2008~)이 Facebook/Meta 이사회에서 중복(https://www.cnbc.com/2012/05/18/Facebook-Investors.html ●●○, https://a16z.com/author/marc-andreessen/ ●●●). 인물 이동(a16z→FF 또는 반대) 근거는 이번에 못 찾음.
- 정치·정책 연합: WSJ(2025)가 Musk·Thiel·Andreessen·Luckey를 한 묶음의 "상호 얽힌 사업"으로 분석(https://law-in-action.com/2025/06/05/the-elite-of-the-elite-musk-thiel-andreessen-luckey/ ●●○).

### 7-b. "틸 계보의 일부"인가, "철학이 같은 외부 동조 노드"인가

| 노드 | 창업 계보(PayPal/Palantir 출신) | 공동투자 | 이사회/인물 | 13F 보유 | 판정 |
|---|---|---|---|---|---|
| a16z | 없음(1) | **강함**(Anduril·Erebor·SpaceX) | **중간**(Meta 이사회 중복) | 해당 없음(VC; 13F 비대상) | **외부 동조 노드 — 가장 가까운 인접 코어** |
| Baillie | 없음 | 약함(SpaceX) | 근거 못 찾음 | **직접 측정 가능** | **외부 동조(장기 자본·검증자)** |
| 8VC | **있음**(Lonsdale=Palantir 공동창업) | FF와 2건 | Lonsdale–Thiel 관계 | — | **계보 파생**(독립 펀드) |
| Huang | 없음 | — | Palantir·xAI 등 제휴(근거 약함) | — | 외부(공급 인프라) |
| Karp | **있음**(Palantir 공동창업·CEO) | — | Thiel과 Palantir | — | 계보 |
| Musk | **있음**(PayPal) | FF와 4건 | 이사회·창업 | — | 계보+동맹 |

(1) 단, Anduril·a16z 글에서 Anduril 창업자 중 3명이 Palantir 출신임은 a16z 계보가 아니라 Anduril 계보의 증거.

### 7-c. 결론: 중요도가 상대적으로 떨어지는가?

| 질문 | 결론 | 증거 강도 |
|---|---|---|
| **"틸 계보" 기준으로 a16z·Baillie의 중요도는 낮은가** | **그렇다.** 둘 다 창업·소유 계보 밖이며 8노드 중 계보 증거가 가장 약함 | ●●○ (Baillie는 근거 부재라 ●○○) |
| **"네트워크 기능(자본·검증·정책)" 기준으로 a16z가 낮은가** | **아니다.** Anduril·Erebor·SpaceX 공동투자, Meta 이사회 중복, 대시보드 BT 4위(0.087)로 e8vc(0.002)·huang(0.019)·karp(0.000)보다 위. 다만 제거 민감도는 가장 작음(아래) | ●●○ |
| **Baillie Gifford** | 계보 아님 + 대시보드 연결 4개로 얇음. 그러나 **SpaceX 최대 외부 장기 보유자(13F 1위)**로 후기 자본 검증 역할. 반대로 **Tesla는 전량 매도**(Musk 계보와 공통점이 "항상 동행"은 아님) | ●●● (보유), ●○○ (역할 해석) |
| **데이터상 제거 영향(leave-one-out; 해당 노드를 코어에서 빼고 N8 순위 재계산)** | ρ: huang 0.954 · karp 0.975 · ff 0.982 · musk 0.984 · thiel 0.986 · e8vc 0.988 · baillie 0.990 · a16z 0.994. **a16z·Baillie가 N8 순위에 미치는 한계 영향이 8노드 중 가장 작다** | 계산, 단 그래프 커버리지 의존 |

해석: 사용자의 직관("a16z·Baillie의 중요도가 상대적으로 낮은 게 아닌가")은 **계보 관점에서는 옳고, 현 그래프에서 *순위를 바꾸는 힘*도 가장 작다는 점에서도 부분적으로 옳다.** 하지만 그 이유가 "중요하지 않아서"가 아니라 ① 이미 FF·SpaceX·Anduril 쪽 경로로 도달하는 기업이 겹쳐서(한계 효과 작음) ② Baillie 엣지가 'p'(부분확인)로 약하게 입력된 데이터 한계 때문일 수 있다(추측). 검증: Baillie 엣지 3개(SpaceX·NVIDIA·Amazon)를 '확인'으로 올리면 Amazon 55→31 등 소수만 변하고 ρ=0.987 — 순위상 큰 영향은 없다.

그래서 **"덜 중요"가 아니라 "다른 종류"**라는 권고: a16z=계보 밖 **인접 코어(자본·정책 동맹)**, Baillie=**후기 자본·검증 코어**.

### 7-d. 코어 vs 인접 등급안과 점수 반영

**등급**
| 등급 | 정의 | 8노드 해당 | 추가 후보(인접) |
|---|---|---|---|
| C1 계보 코어 | PayPal/Palantir 창업·소유 계보에 속하고 사용자 정의 코어 | Thiel, FF, Karp, 8VC, Musk | — |
| C2 동맹 코어 | 계보 밖이지만 사용자 정의 코어(자본/인프라 동맹) | a16z, Baillie, Huang | — |
| A 인접 노드 | 코어 2개 이상과 *독립적으로* 확인된 엣지(공동투자·이사회·인물 이동)를 가진 노드 | — | Lonsdale(인물), Marc Andreessen/Horowitz, Palantir, SpaceX, NVIDIA, Anduril, Erebor, Lux Capital, Thrive, General Catalyst, Trae Stephens/Nosek 등 [추측: 목록은 후속 조사 필요] |
| X 외부 | 코어와 연결 없음 | bbai, asts, rklb, ibrx, abcl, inkt, bfly | |

**점수 반영 방식(제안)**
- N_core: 현행 N8 방식 유지(8 코어 동일 가중). 등급(C1/C2)은 가중이 아니라 *표시*로만 사용 — a16z·Baillie를 정체성만으로 할인하지 않는다. 시뮬레이션: 동맹 3노드를 0.5로 줄이면 ρ=0.965(Huang 영향이 큼), a16z·Baillie만 0.5면 ρ=0.982 — 어느 쪽이든 순위가 크게 안 변하므로 **가중 할인은 정보 이득이 작다**.
- N_lineage / N_coalition: 두 열 병기. N_lineage(Thiel·FF·8VC·Karp 4노드만)는 N8과 ρ=0.857(평균 9단계 이동)로 *다른 정보*임: samsung 18→49, oracle 33→57, generalmatter 41→21, varda 42→22. 즉 "틸 계보냐 동맹이냐"에 따라 어떤 기업이 올라오는지가 달라진다.
- N_adjacent(제안): 코어를 직접 안 거치더라도 인접 노드 A와 확인된 엣지를 가진 기업에 0.3 정도의 보너스 [추측: 가중은 미검증]. 사용 전에 인접 노드 목록을 확정해야 한다.
- 고립(X) 기업은 N=0이고 "네트워크 밖" 라벨.

한계: ① 그래프는 리서치된 만큼만 엣지가 있다(Huang 2, Karp 2, 8VC 4, Baillie 4 → 과소평가 가능). ② Baillie 보유는 13F(미국 상장 롱)·팩트시트로 *자동 갱신* 가능하나 FF·8VC·a16z는 비상장 VC라 공개 라운드 보도에 의존. ③ 이 절의 모든 점수 시뮬레이션은 N8 제안값(가중값 포함)에 의존.

---

## 8. 권고(유지/수정/신설)와 사용자 결정 항목

| 구분 | 권고 |
|---|---|
| **유지** | 8축 철학(mono·secret·lead·para·ai·sos·gov 정의), 티어/발견 레이어, 증명 게이트 개념 |
| **수정** | ① `order` 축: 네트워크 프록시임을 인정하고 네트워크 축으로 **교체**(W-D, ρ 0.993) ② 비밀 축 비대칭: 점수 산식은 두고 **커버리지·구간 병기** ③ gov 이중 역할: thin 증명 상한/수축 ④ README/문서에 Anchor `coreScore`·leap 상장사 한정 명시 |
| **신설** | ① 네트워크 축 N8(+ N_lineage / N_coalition 열) ② 엣지 데이터 보강: Meta 노드, Baillie–Tesla 이력, lineage(알럼나이) 엣지, Huang·Karp 직접 엣지, FF–Palantir ③ 총점은 병렬(S4)+증명 게이트(§3-e) |

**사용자가 결정할 항목**
1. 네트워크를 총점에 합산할지(S1/S3), 게이트(S2)로 쓸지, 병렬 표시(S4)로 둘지.
2. `order` 축 처리: 교체(권장) / 유지 / 재정의.
3. 비밀 축 미확인 처리: 현행 유지+커버리지 병기(권장) / P1 엄격 / P3 정규화.
4. 핵심 8노드 확정(추가 후보: Lonsdale 개인, Marc Andreessen·Ben Horowitz, Palantir, Lux Capital, Thrive?) 및 등급 C1/C2/A 채택.
5. "PayPal→Tesla→Palantir 마피아"를 **계보 트리(Gen0/1/2)**로 모델링할지.
6. a16z·Baillie를 코어에서 *할인*할지(권고: 하지 않음).
7. Huang≡NVIDIA, Karp≡Palantir 별칭 처리.
8. 위성 70개를 랭킹에 포함할지, NASA 같은 기관 제외 여부.
9. 증명 thin(축 1개)일 때 상한/수축 도입 여부.

## 9. 한계
- N8의 엣지 가중(own 1.0/inv 0.9/sup 0.7/tie 0.5)·확신 가중·홉 감쇠 0.5는 **제안값 [추측]**이다.
- 그래프는 연구량이 많은 기업에 엣지가 더 많다(편향 가능). 리포트 sc와 N8의 낮은 상관(0.10)은 편향이 크지 않다는 약한 증거일 뿐.
- 공개 근거 일부는 검색 요약(2차) 수준이며 원문 미확인: Founders Fund SpaceX 지분(약 3.5%) 수치, Isaacson "클린테크 회의" 인용, Guardian의 Baillie–Tesla 2013 투자, founders.io Tesla/Palantir 마피아 목록. 필요하면 원문 확인 필요.
- S4(병렬) 수치는 계산하지 않았다.
- 재현: `research/tools/analysis/` 스크립트(`net_analysis.py`, `core8.py`, `core8_loo.py`, `alt_scores*.py`)는 박스의 `/workspace/tnd` 환경을 가정(헤드리스 크롬 덤프 `dump.json` 의존).
