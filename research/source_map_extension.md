# 소스 맵 확장안: 핵심 8노드·계보 (research/source_map_extension.md)

작성: 2026-10-03 · `research/source_map.json` 스키마는 **수정하지 않았다**. 아래는 사용자 네트워크 정의(Thiel 기점, 핵심 8노드)를 소스 맵에 반영하기 위한 *추가 필드 제안*과 노드별 출처 목록이다. 구현 전 사용자 승인 필요.

## 1. 기업 레코드에 추가할 필드(제안)

```json
"network": {
  "core8_proximity": {"thiel":0.25,"musk":1.0,"huang":0.45,"karp":0.25,"ff":0.9,"e8vc":0.12,"a16z":0.9,"baillie":0.3},
  "core8_direct": ["musk","ff","a16z","baillie"],
  "n8": 99.3,
  "n_lineage": 87.5,
  "n_coalition": null,
  "grade": "C1|C2|A|X",
  "edges": [{"core":"ff","kind":"inv","confidence":"확인","evidence":"URL","date":"2008-08"}]
},
"lineage": {"gen": 1, "path": ["paypal","spacex"], "alumni_of": ["paypal"], "source": "URL"}
```
- 현재 값은 오프라인 분석(`research/tools/analysis/core8.json`)에서 가져올 수 있다. `edges[].evidence`는 공개 출처 URL만 허용하고 X 포스트는 신호용이므로 단독 근거로 쓰지 않는다.
- 엣지 확신: 확인(1차 출처: 공시·공식 발표) / 부분(보도) / 미확인(검색 요약).

## 2. 핵심 8노드별 1차 출처(소스 맵 "노드 레코드")

| 노드 | 1차 출처 | 자동화 가능성 |
|---|---|---|
| Peter Thiel | Meta 8-K(2022-02-05) https://www.sec.gov/Archives/edgar/data/1326801/000132680122000030/fb-20220205.htm · Palantir 주주 서류(SEC) | SEC EDGAR |
| Elon Musk | Tesla·SpaceX 공시(SEC), Tesla 위임장 | SEC EDGAR |
| Jensen Huang | NVIDIA 10-K/DEF 14A, Palantir·xAI 제휴 보도자료 | SEC EDGAR + IR |
| Alex Karp | Palantir 10-K/DEF 14A, 13D/13G·Form 4 | SEC EDGAR |
| Founders Fund | https://foundersfund.com (포트폴리오·팀), 포트폴리오사 보도자료, Form D | 부분(비공개 펀드) |
| 8VC | https://www.8vc.com (팀·포트폴리오) | 부분 |
| a16z | https://a16z.com (announcement), 포트폴리오사 보도자료 | 부분 |
| Baillie Gifford | 13F(SEC), Scottish Mortgage 월간 팩트시트·데이터팩 https://media.bailliegifford.com/mws/skjak1eh/20260909150412-scottish-mortgage-monthly-factsheet-0926-overseas.pdf | **13F 자동화 가능** |

## 3. 계보(lineage) 소스
- Gen0 PayPal: https://en.wikipedia.org/wiki/PayPal_Mafia (2차, 구조 참고용) + 각 인물 공식 프로필.
- Gen1(PayPal 알럼나이 창업·투자): SpaceX/Tesla/Palantir/FF 공식 사이트·공시.
- Gen2(Palantir/Tesla 알럼나이): 예 Anduril — https://a16z.com/announcement/anduril/ (Palantir 출신 공동창업자 3명).
- "Palantir 마피아/Tesla 마피아"는 2차 집계에서만 확인되는 용어이므로 `lineage.source`에 *2차*로 표기하고 검증된 인물 단위 근거(LinkedIn·보도)로 대체하는 것을 권장.

## 4. 현재 소스 맵 커버리지와의 관계
- 76사 중 N8 기준 코어 도달 불가: bbai, asts, rklb, ibrx, abcl, inkt, bfly (+ tem 등 N8=0). 이들은 현 소스 맵의 `network` 필드가 비어 있게 된다.
- 소스 맵 `x.handle`/`x.posts`는 이벤트 모니터(T3)에서 신호용으로 활용 가능(근거 아님).
