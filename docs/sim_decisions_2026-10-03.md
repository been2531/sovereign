# 철학 결정 시뮬레이션 (자동 생성: `node scripts/sim_decisions.js --md`)

기준 = main(결정 반영 전) · 대상 = 순위권(확인≥2·커버≥45%) 기업. 순위 변화는 각 시나리오의 정렬 규칙 기준.

| 비교 | n | Spearman ρ | 평균 \|Δ순위\| | 최대 | 상위10 겹침 | 상위20 겹침 |
|---|---|---|---|---|---|---|
| 결정 2 (order→network 축 교체) · 기존 정렬 | 17 | 0.971 | 0.7 | 3 | 10/10 | 17/20 |
| 결정 1a (확신 = 철학×증명 게이트, 네트워크 비합산) | 19 | 0.912 | 1.6 | 5 | 9/10 | 19/20 |
| 결정 1b (조정 점수 배수 0.90~1.15, 확인<3은 1.0) | 19 | 0.975 | 0.8 | 3 | 9/10 | 19/20 |
| 합계 OLD → 최종 | 17 | 0.814 | 2.1 | 6 | 9/10 | 17/20 |
| 결정 7 (별칭 거리 0) · N8 순위 | 75 | 0.931 | 6.2 | 16 | 8/10 | 17/20 |

## 주요 이동 (≥5단계)

- **결정 2 (order→network 축 교체) · 기존 정렬**: 없음 · 순위권 이탈: 삼성전자 · 순위권 진입: Archer Aviation, Scale AI
- **결정 1a (확신 = 철학×증명 게이트, 네트워크 비합산)**: Centrus Energy 8→13
- **결정 1b (조정 점수 배수 0.90~1.15, 확인<3은 1.0)**: 없음
- **합계 OLD → 최종**: Centrus Energy 8→14 · Ondas 11→17 · Saronic 15→10 · Hadrian 17→12 · 순위권 이탈: 삼성전자 · 순위권 진입: Archer Aviation, Scale AI
- **결정 7 (별칭 거리 0) · N8 순위**: LG에너지솔루션 61→45 · Panasonic 62→47 · General Matter 40→26 · Nautilus Biotechnology 51→37 · Cloudflare 52→38 · Tesla 41→28 · 대한항공 53→40 · 현대로템 54→41

- **결정 7 N8 변화 상위**: Nautilus Biotechnology 32→53 · Cloudflare 32→53 · LG에너지솔루션 19→39 · Panasonic 19→39 · Tesla 46→63 · General Matter 46→63 · Varda Space 46→63 · 현대로템 29→47

## 결정 2 보조
- 철학 점수 평균 절대 변화 1.83점 (n=17) · 순위권 18→19사 · 이탈 삼성전자 · 진입 Archer Aviation, Scale AI

## 결정 1 배수
- 순위권 19사 배수 0.958~1.148 · 1.0 고정 8사 · (확인<3 전체 64사)

## 결정 9
- 실증 1축(=증명 얇음 배지) 12사 / 순위 대상 75사: OpenAI, General Matter, Crusoe, Neuralink, The Boring Company, Polymarket, Figure AI, Armada, Method Security, Nominal, Erebor Bank, TWG Global
- 상한 70 실제 적용 0사: 없음
- 현재 데이터에서 실증 1축 기업의 증명 점수 최대 55점 → 70 상한은 아무도 건드리지 않아 확신·조정 점수·순위 변화 0 (안전장치 + 배지). 수집 축 기준 1축은 0사.

## 결정 8
- 코어 76사 → 순위 대상 75사 (기관 제외: NASA)
