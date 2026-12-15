# 네트워크 모델 v2 확장안 (research/network_model_v2.md · network_model_v2.json)

작성: 2026-10-03 · **제안 문서. `data.js`/앱은 수정하지 않았다.** 사용자 승인 (4) 핵심 8노드·등급, (5) 마피아 계보 세대 트리를 데이터 모델로 옮긴 것. 표기: 증거 강도 ●●●(1차) ●●○(신뢰 2차) ●○○(요약·집계), **[추측]**=근거 없는 제안.

## 1. 핵심 8노드와 등급 (확정)

| 등급 | 노드 | 정의 |
|---|---|---|
| **C1 계보 코어** | Peter Thiel · Founders Fund · Alex Karp · 8VC · Elon Musk | PayPal/Palantir 창업·소유 계보에 직접 속함 |
| **C2 동맹 코어** | a16z · Baillie Gifford · Jensen Huang | 계보 밖 철학 동맹(자본·인프라) |

- 점수: **N8**(8노드 근접도, 백분위) + **N계보**(C1 대상, own/inv 즉 창업·소유·투자 경로만) + **N동맹**(C2 대상, 전체 경로). 파라미터는 `ranking_v2.md` §1.
- Musk는 C1이지만 공급·고객·제휴 관계(Samsung·LGES·Panasonic 등)는 계보가 아니라 **공급·제휴형/동맹형**으로 분류된다(own/inv가 아니므로 N계보에 안 들어감).

## 2. 마피아 계보 세대 트리

```
Gen0  PayPal (1998–2002)  ── Confinity(Thiel) + X.com(Musk) 합병; 창업진에 Nosek·Howery 등
 │
 ├─ Gen1 (PayPal 알럼나이가 만들거나 투자한 사업 — 서로 순차 계승이 아니라 *병렬*)
 │    ├─ Palantir  (2003, Thiel·Karp·Lonsdale 등 공동창업)
 │    ├─ SpaceX    (Musk 창업; Founders Fund 2008 $20M, Nosek 이사)
 │    ├─ Tesla     (Musk가 초기 투자자로 합류 후 CEO; ※ PayPal 마피아 창업 아님, Thiel 투자 없음)
 │    ├─ Founders Fund (2005 Thiel·Nosek·Howery 등)
 │    └─ Meta      (Thiel 2004 첫 외부 투자자·2005–2022 이사; Andreessen 2008~ 이사)
 │
 └─ Gen2 (Gen1 알럼나이/창업자의 후속 사업)
      ├─ Anduril   (Palantir 출신 Schimpf·Stephens·Grimm + Luckey; Stephens=FF GP; FF 시드)
      ├─ 8VC       (Palantir 공동창업자 Lonsdale; 모체 Formation 8 해체 후 2015 설립)
      └─ Erebor    (Luckey + Lonsdale; 투자자 FF·8VC·a16z, Thiel(대시보드 입력))

동맹(계보 밖)  a16z · Baillie Gifford · Huang(NVIDIA) — 공동투자·이사회 중복·보유로 연결
```

**사용자 프레임과의 차이**: "PayPal → Tesla → Palantir 마피아"는 순차 계승 사슬이 아니라 PayPal 알럼나이가 각자 만든 *병렬 갈래(Gen1)*이고, 마피아라는 용어가 붙은 후속 세대(Palantir 출신 → Anduril 등)는 Gen2다. "Tesla 마피아"는 인물 단위 검증이 0건이라 그룹 노드는 만들되 멤버 입력은 보류했다.

## 3. 그룹 노드(제안)

| id | 이름 | 검증된 멤버 | 상태 |
|---|---|---|---|
| `grp_paypal` | PayPal 마피아 | Thiel, Musk, Nosek | 확립된 용어(●●○). Lonsdale은 인턴이라 제외 |
| `grp_palantir` | Palantir 마피아(알럼나이) | Lonsdale, Stephens, Schimpf, Grimm | 용어는 2차 집계 중심(●○○), 인물 단위 근거는 a16z·8VC 공식 페이지(●●●) |
| `grp_tesla` | Tesla 마피아(알럼나이) | (없음) | 용어만 존재. 인물 검증 필요 |

## 4. 신설 엣지 타입

| 타입 | 의미 | N 계산 반영(제안 [추측]) |
|---|---|---|
| `alumni_of` | 인물→회사 출신 | own급 1.0, 확신 부분 이상만 N계보 포함 |
| `spun_out_of` | 출신 창업자가 만든 후속 회사 | 동일 |
| `held_historical` | 과거 보유(예: Baillie→Tesla, 2026 전량 매도) | 가중 ×0.5, N동맹에만 |
| `holds` | 상장 보유(13F·팩트시트) | inv급 0.9 |
| `board`, `partner_of`, `merged` | 이사회·펀드 파트너·합병 | own급 |

기존 own/inv/sup/tie는 유지. 이번 `ranking_v2`의 기본 계산은 **현행 `data.js` 엣지만** 사용하고, 아래 보강은 민감도(§7)로만 따로 보았다.

## 5. 부재(absent) 엣지 — 만들지 말아야 할 것

| 쌍 | 이유 |
|---|---|
| Thiel–Tesla | 투자 근거 없음(Isaacson 인용: 클린테크에 회의적, 2차) |
| Thiel–SpaceX / Thiel–Anduril *개인* | FF·Nosek / FF·Stephens 경유만 확인. 개인 직접 지분·이사회 근거 못 찾음 |
| Thiel–a16z / Thiel–Baillie / Thiel–Huang | 직접 근거 못 찾음(Meta 이사회 중복·Erebor 동시 투자 등 간접만) |
| Lonsdale–PayPal 마피아 | PayPal 인턴, 엄밀한 멤버 아님 |

## 6. 데이터 공백(현 `data.js` 대비)

1. Meta 노드 없음 — Thiel 투자/이사회, Andreessen 이사회, Baillie 보유 표현 불가.
2. Baillie–Tesla 이력, FF–Palantir 엣지 없음.
3. 계보 엣지(alumni_of/spun_out_of) 없음 → Anduril↔Palantir는 tie.
4. Tesla/Palantir 마피아 그룹 노드 없음(paypalmafia 허브만).
5. 8VC–Anduril/Saronic/Erebor가 tie로 입력(투자 사실과 불일치).
6. Huang·Karp 직접 엣지 각 2개. **별칭(Huang≡NVIDIA, Karp≡Palantir)은 결정 목록에 없어 적용하지 않았다** — 적용 여부는 여전히 미결정.
7. SpaceX가 대시보드상 비상장이나 2026 상장(Baillie 13F SPCX 보유 공개: https://the13f.com/13f/baillie-gifford-and/latest-holdings/).

## 7. 엣지 보강 시 N8 변화 (참고)
`ranking_v2.md` §7: Baillie–SpaceX/NVIDIA/Amazon 확인 상향, Baillie–Tesla(이력), FF–Palantir 추가 → Amazon N8 28→62가 가장 큼, 나머지는 백분위 재정규화로 소폭 하락. 순위 판단을 뒤집을 정도는 아님(전체 Spearman 변화는 계산하지 않음).

## 8. JSON 구조 (`network_model_v2.json`)
- `core8` (C1/C2) · `nodes`(28: 기존 허브/회사 + 추가 노드 + 그룹 노드) · `edges`(43: type, confidence, period, evidence URL 목록, strength) · `absent_edges` · `generation_tree` · `edge_types` · `parameters` · `data_gaps`.
- 모든 엣지에 공개 출처 URL을 달았고, 출처 미확보 항목(Huang→NVIDIA 창업)은 증거 강도 ●○○로 표시했다.

## 9. 한계
- 출처 일부는 검색 요약 수준이며 원문 미확인: FF–Palantir 지분 수치(●○○), Baillie의 Tesla 2013 투자 시작, Isaacson 인용, a16z의 Erebor 투자(집계 사이트 단독 ●○○).
- "Palantir/Tesla 마피아" 멤버 전수 목록은 만들지 않았다.
- 엣지 가중·감쇠는 모두 제안값이며 검증되지 않았다.
