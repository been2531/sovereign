/* 수동 증명 근거 · 리포트·1차 보도만. 철학축 확인 자동 금지.
   growth/fin: {v, why, qRev?, src?} · app.js growthAxis/finAxis가 SEC·KR보다 우선.
   optional: technologyProof / commercialProof
     {v, why, src?, stage?, firstCustomer?, firstCommercialOrder?, production?,
      repeatOrder?, scaledDeployment?, recurringRevenue?, proofOfRevenue?}
   없으면 gov stage에서 유도 · 기존 val 평균식은 변하지 않음. */
const PROOF_MANUAL = {
  /* TechCrunch 2026-05-13: CEO 블로그 · 2025 매출 $2.2B(전년 대비 약 2배) */
  anduril: {
    growth: {
      v: 8,
      why: "2025 매출 $2.2B(전년 대비 약 2배) · CEO 블로그·TechCrunch 2026-05-13",
      qRev: 550000000,
      src: "https://techcrunch.com/2026/05/13/anduril-raises-5b-doubles-valuation-to-61b/"
    },
    fin: {
      v: 4,
      why: "비상장 · 2025 매출 $2.2B 규모 공개 · 희석·적자 공시 라인 없음(우량 재무 확정 아님)",
      src: "https://techcrunch.com/2026/05/13/anduril-raises-5b-doubles-valuation-to-61b/"
    }
  },
  /* report §1 · Lattice·TITAN·Golden Dome. 공개 매출 YoY 없음 → 성장 칸 비움(대리 금지 시 수동만) */
  anthropic: {
    fin: {
      v: 3,
      why: "비상장 · 국방부 공급망 위험 지정(보도) · 희석·적자 공시 미확인",
      src: null
    }
  },
  /* Scale AI Series F $1B · 매출 수치 미공개. 성장 칸 채우지 않음 */
  scale: {
    fin: {
      v: 3,
      why: "비상장 · Series F(2024) 등 기관 라운드 · 매출·적자 공시 미확인",
      src: "https://www.businesswire.com/news/home/20240521674964/en/Scale-AI-Raises-%241-Billion-Series-F-to-Push-The-Frontier-of-AI-Data"
    }
  },
  /* Archer · Midnight 비행·Anduril·Boeing 딜은 기술/산업 증명. Insitu 매출은 종결 전이라 growth에 넣지 않음.
     fin은 DIL(희석)이 우선. */
  archer: {
    technologyProof: {
      v: 5,
      why: "Midnight 유인 city-to-city(Salinas–Monterey, 2026-07) · FAA 조율 · Anduril Halo/Thunder 공동 VTOL 공개(Farnborough 2026-07)",
      stage: "proto",
      src: "https://investors.archer.com/news/news-details/2026/Archer-Announces-Second-Quarter-2026-Results-Announces-Deal-with-Boeing-to-Shape-Physical-AI-Future-of-Aerospace-and-Defense/"
    },
    commercialProof: {
      v: 3,
      why: "Boeing Wisk·Insitu·SkyGrid 인수 확정계약·HSR 만료(2026-09-18) · 종결 전. Insitu 연매출 $200M+(회사 발표)는 종결 후. 승객 운항·반복 매출 전",
      stage: "line",
      firstCommercialOrder: false,
      production: false,
      repeatOrder: false,
      proofOfRevenue: false,
      src: "https://investors.boeing.com/investors/news/press-release-details/2026/Archer-to-Shape-Physical-AI-Future-of-Aerospace-and-Defense-with-Acquisition-of-Boeings-Wisk-Aero-Insitu-and-SkyGrid-Subsidiaries-Boeing-to-Invest-in-Archer-and-Collaborate/"
    }
  },
  figure: {
    growth: {
      v: 5,
      why: "BMW Spartanburg F.02 11-month line placement · 90k+ parts per company/BMW(2025-11) · audited revenue YoY 미공개",
      src: "https://www.figure.ai/news/production-at-bmw"
    },
    fin: {
      v: 5,
      why: "Series C ~$1B round(2025-09, company) · going concern·ATM 공시 라인 미확인(우량 재무 확정 아님)",
      src: "https://www.figure.ai/news/production-at-bmw"
    },
    technologyProof: {
      v: 5,
      why: "BMW Spartanburg F.02 11개월 라인 배치(1,250+ 운행시간) · F.03 물류 시퀀싱(Figure·BMW 2025-11·2026)",
      stage: "proto",
      src: "https://www.figure.ai/news/production-at-bmw"
    },
    commercialProof: {
      v: 4,
      why: "BMW 공장 실제 생산 라인 배치(X3 3만대+ 기여) · 대규모 양산 판매·반복 발주 수치는 미공개",
      stage: "ind",
      firstCustomer: true,
      production: false,
      repeatOrder: false,
      proofOfRevenue: false,
      src: "https://www.figure.ai/news/production-at-bmw"
    }
  },
  neuralink: {
    technologyProof: {
      v: 5,
      why: "FDA PRIME 인체 시험 · 참가자 21명 등록(Reuters 2026-01-28) · 상용 승인 전",
      stage: "proto",
      src: "https://www.reuters.com/legal/litigation/elon-musks-neuralink-says-it-has-21-participants-enrolled-trials-2026-01-28/"
    },
    commercialProof: {
      v: 2,
      why: "임상 단계 · 상용 판매·보험 수가 전",
      stage: "proto",
      firstCommercialOrder: false,
      proofOfRevenue: false,
      src: "https://www.reuters.com/legal/litigation/elon-musks-neuralink-says-it-has-21-participants-enrolled-trials-2026-01-28/"
    }
  },
  rcat: {
    technologyProof: {
      v: 6,
      why: "Palantir VNav·Warp GPS-denied autonomy on Black Widow (IR 2024-11)",
      stage: "proto",
      src: "https://ir.redcatholdings.com/news-events/press-releases/detail/164/red-cat-partners-with-palantir-to-equip-black-widow-with-autonomous-visual-navigation-and-warp-speed-for-gps-compromised-environments"
    },
    commercialProof: {
      v: 6,
      why: "Army SRR program of record · Q2 2026 revenue $20.2M (+527% YoY)",
      stage: "award",
      firstCommercialOrder: true,
      proofOfRevenue: true,
      src: "https://ir.redcatholdings.com/news-events/press-releases/detail/237/red-cat-reports-q2-2026-revenue-growth-of-527-yy-q2-gross-margins-increase-39-vs-q2-2025-gross-margins-increased-27-sequentially-from-q1-2026"
    }
  },
  bbai: {
    technologyProof: {
      v: 6,
      why: "DoD J-35 ORION Decision Support Platform 구축·유지(회사 2025-03)",
      stage: "award",
      src: "https://bigbear.ai/newsroom/bigbear-ai-awarded-contract-to-modernize-critical-department-of-defense-force-management-platform/"
    },
    commercialProof: {
      v: 6,
      why: "J-35 ORION $13.2M 단독수주 · SeaPort NxG 프라임 IDIQ · Q1 2026 국가안보 백로그 $60M+(회사 IR)",
      stage: "award",
      firstCommercialOrder: true,
      proofOfRevenue: true,
      src: "https://ir.bigbear.ai/news-events/press-releases/detail/141/bigbear-ai-announces-first-quarter-2026-results-increases"
    }
  },
  boring: {
    technologyProof: {
      v: 5,
      why: "Vegas Loop 터널·역 운영 · FSD 감독 주행 시험(보도)",
      stage: "ind",
      src: "https://boringcompany.com/projects/las-vegas-loop"
    },
    commercialProof: {
      v: 5,
      why: "Vegas Loop 상용 운행 · 누적 승객 400만+(회사) · 요금·지방 기관 유지계약(보도)",
      stage: "ind",
      production: true,
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://boringcompany.com/projects/las-vegas-loop"
    }
  },
  apld: {
    growth: {
      v: 7,
      why: "FY2026(5/31) 매출 $6.11억(+167% YoY, 10-K) · CoreWeave Polaris Forge 장기 임대 전제",
      src: "https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm"
    },
    commercialProof: {
      v: 5,
      why: "FY2026(5/31) 총 매출 $6.11억(전년 $2.29억) · HPC 호스팅 부문 · CoreWeave 400MW 장기 임대(8-K)",
      stage: "por",
      firstCustomer: true,
      firstCommercialOrder: true,
      proofOfRevenue: true,
      src: "https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm"
    }
  },
  xe: {
    commercialProof: {
      v: 4,
      why: "DOE ARDP 50/50 비용분담 · 누적 연방 환급 $5.47억(USAspending 6/30) · 상업 발전 전 산업 실증",
      stage: "ind",
      firstCommercialOrder: false,
      proofOfRevenue: false,
      src: "https://www.usaspending.gov/award/ASST_NON_DENE0009040_089"
    }
  },
  voyager: {
    growth: {
      v: 5,
      why: "2분기 2026 매출 $5,270만 사상 최고(전분기 +51%) · 수주 $1.13억·수주잔고 $3.355억(SEC ex99.1, YoY +15.5%는 자동 SEC 축과 병기)",
      src: "https://www.sec.gov/Archives/edgar/data/1788060/000162828026016044/a2025q4earningsreleaseex99.htm"
    }
  },
  xe: {
    commercialProof: {
      v: 5,
      why: "H1 2026 매출 $9,800만(전년 H1 $4,230만, 10-Q) · Amazon·Centrus 상업·공급 관계 · DOE ARDP는 비용분담(상업 PoR 아님)",
      stage: "ind",
      firstCustomer: true,
      proofOfRevenue: true,
      src: "https://www.sec.gov/Archives/edgar/data/1562087/000131586326000593/"
    }
  },
  asts: {
    technologyProof: {
      v: 5,
      why: "BlueBird 위성 발사·FCC SCS 상용 허가 · 스마트폰 D2D 시험(회사) · 연속 서비스 범위 전",
      stage: "proto",
      src: "https://ast-science.com/faqs/"
    },
    commercialProof: {
      v: 3,
      why: "AT&T·Verizon 등 MNO 파트너 · 상용 D2D는 2027 초로 연기(회사 2026-07)",
      stage: "line",
      firstCommercialOrder: false,
      proofOfRevenue: false,
      src: "https://satnews.com/2026/07/16/ast-spacemobile-defers-commercial-direct-to-device-timeline-to-early-2027/"
    }
  },
  inkt: {
    technologyProof: {
      v: 4,
      why: "agenT-797 ARDS 무작위 Phase 2(NCT07615010) 모집 · MHSRS Day28 초기 관찰(회사 2026-08) · 확정 효능 전",
      stage: "proto",
      src: "https://clinicaltrials.gov/study/NCT07615010"
    },
    commercialProof: {
      v: 1,
      why: "임상 단계 · 상용 판매·보험 수가 전",
      stage: "proto",
      firstCommercialOrder: false,
      proofOfRevenue: false,
      src: "https://clinicaltrials.gov/study/NCT07615010"
    }
  },
  nokia: {
    fin: {
      v: 3,
      why: "상장 · NVIDIA 10억 달러 지분 인수·신주발행 이사회 결의(회사 2025-10) · AI-RAN 매출 전환은 2027년 이후 · SEC US-GAAP 분기 매출 자동수집 없음(IFRS ADR)",
      src: "https://www.nokia.com/newsroom/inside-information-nvidia-to-make-usd-1-billion-equity-investment-in-nokia-in-addition-to-new-strategic-partnership-nokias-board-resolved-on-directed-share-issuance-to-nvidia/"
    },
    technologyProof: {
      v: 4,
      why: "NVIDIA AI-RAN/6G 제휴 · 컴퓨트 위 RAN 통합(회사 2025-10)",
      stage: "line",
      src: "https://www.nokia.com/newsroom/inside-information-nvidia-to-make-usd-1-billion-equity-investment-in-nokia-in-addition-to-new-strategic-partnership-nokias-board-resolved-on-directed-share-issuance-to-nvidia/"
    },
    commercialProof: {
      v: 2,
      why: "AI-RAN 관련 매출은 2027년 이후(회사·§7) · 현재 조달·반복 매출 증명 아님",
      stage: "chips",
      proofOfRevenue: false,
      src: "https://www.nokia.com/newsroom/inside-information-nvidia-to-make-usd-1-billion-equity-investment-in-nokia-in-addition-to-new-strategic-partnership-nokias-board-resolved-on-directed-share-issuance-to-nvidia/"
    }
  },
  tsmc: {
    technologyProof: {
      v: 7,
      why: "NVIDIA Blackwell 등 첨단 공정 파운드리 양산(NVIDIA 블로그·SEC 6-K 2Q26)",
      stage: "ind",
      src: "https://blogs.nvidia.com/blog/tsmc-blackwell-manufacturing/"
    },
    commercialProof: {
      v: 8,
      why: "2Q26 매출 +36% y/y·HPC 66%·2026 매출 성장 약 40%(USD, TSMC 6-K) · 2Q26 순수 파운드리 72.5%(TrendForce)",
      stage: "ind",
      production: true,
      scaledDeployment: true,
      proofOfRevenue: true,
      src: "https://www.sec.gov/Archives/edgar/data/1046179/000104617926000451/a2q26e_withguidancexfinal.htm"
    }
  },
  nebius: {
    fin: {
      v: 2,
      why: "Q2 2026 주주서한: 2026-06-30까지 ATM 1,270만 Class A주·약 $2.8B · H1 2026 설비투자 $81.3억 · 순조달 희석(인수 대가 아님)",
      src: "https://assets.nebius.com/assets/a6ecfd85-a6cb-4967-8ef7-9a25bd261f9c/SHLQ226.pdf"
    }
  },
  asml: {
    commercialProof: {
      v: 8,
      why: "2Q26 매출 €9.33B 중 설치기반(서비스·업그레이드) €2.76B(약 30%) · 2019·2022·2023 침체기 매출 증가(SEC XBRL) · EUV 유일(20-F)",
      stage: "ind",
      production: true,
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://www.sec.gov/Archives/edgar/data/937966/000162828026048235/pressreleasefinancialresul.htm"
    }
  },
  foxconn: {
    fin: {
      v: 3,
      why: "대만 상장 · SEC US-GAAP 분기 자동수집 대상 아님 · 순손실·대규모 희석 공시 라인은 이번 조회에서 미확인(우량 재무 확정 아님)",
      src: "https://investor.nvidia.com/news/press-release-details/2025/Foxconn-Builds-AI-Factory-in-Partnership-With-Taiwan-and-NVIDIA/default.aspx"
    },
    commercialProof: {
      v: 5,
      why: "대만 Blackwell 1만 장 AI 팩토리(NVIDIA IR 2025-05-18) · 서버 대금·독점 미확인",
      stage: "ind",
      firstCustomer: true,
      production: true,
      proofOfRevenue: false,
      src: "https://investor.nvidia.com/news/press-release-details/2025/Foxconn-Builds-AI-Factory-in-Partnership-With-Taiwan-and-NVIDIA/default.aspx"
    }
  },
  panasonic: {
    fin: {
      v: 3,
      why: "일본 상장 · SEC US-GAAP 분기 자동수집 대상 아님 · 2023-04 이후 Tesla 셀 물량·가격 미확인(우량 재무 확정 아님)",
      src: "https://ir.tesla.com/press-release/panasonic-and-tesla-sign-agreement-gigafactory"
    },
    commercialProof: {
      v: 5,
      why: "Tesla 기가팩토리 원통형 셀 공급(Tesla IR·SEC 8-K) · 2023-04 이후 물량·가격 미확인",
      stage: "ind",
      production: true,
      firstCustomer: true,
      proofOfRevenue: true,
      src: "https://ir.tesla.com/press-release/panasonic-and-tesla-sign-agreement-gigafactory"
    }
  },
  vrt: {
    commercialProof: {
      v: 6,
      why: "FY2025 net sales $10.23B(+27.7%) · orders backlog $15.0B(vs $7.2B prior year) · commercial datacenter power/cooling (10-K)",
      stage: "ind",
      firstCustomer: true,
      production: true,
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://www.sec.gov/Archives/edgar/data/1674101/000167410126000008/vrt-20251231.htm"
    }
  },
  substrate: {
    growth: {
      v: 5,
      why: "첫 양산급 300mm in-house lithography tool complete(Our Purpose, 2025-10) · audited revenue YoY 미공개",
      src: "https://substrate.com/our-purpose"
    },
    commercialProof: {
      v: 4,
      why: "첫 양산급 300mm in-house X-ray lithography tool complete(Our Purpose) · customer PO·매출 미공개",
      stage: "ind",
      firstCustomer: false,
      proofOfRevenue: false,
      src: "https://substrate.com/our-purpose"
    }
  },
  method: {
    growth: {
      v: 5,
      why: "USAspending 공군 SBIR Ph II $1.25M(2024-12)+해군 R&D $139k · Palantir Cardinal 배포 경로(매출 수치 미공개)",
      src: "https://www.usaspending.gov/award/CONT_AWD_FA864925P0004_9700_-NONE-_-NONE-"
    },
    fin: {
      v: 5,
      why: "Seed+A $26M(2025-11 PR) · going concern·ATM 공시 라인 미확인(우량 재무 확정 아님)",
      src: "https://www.prnewswire.com/news-releases/method-security-raises-26-million-to-build-autonomous-systems-for-american-cyber-resilience-302620469.html"
    },
    commercialProof: {
      v: 5,
      why: "공군 SBIR Phase II 확정 발주 $1,249,873(USAspending) + 해군 R&D $139,545",
      stage: "award",
      firstCommercialOrder: true,
      proofOfRevenue: false,
      src: "https://www.usaspending.gov/award/CONT_AWD_FA864925P0004_9700_-NONE-_-NONE-"
    }
  },
  armada: {
    growth: {
      v: 5,
      why: "Palantir Certified Modular DC Partner(2026-10-01) · Founders Fund Series B(2026-05) · 공개 매출 YoY 미공개",
      src: "https://investors.palantir.com/news-details/2026/Palantir-and-Armada-Partner-to-Accelerate-Sovereign-AI-Infrastructure/"
    },
    fin: {
      v: 5,
      why: "Series B $230M + Johnson Controls strategic investment(2026-05) · going concern·ATM 공시 라인 미확인(우량 재무 확정 아님)",
      src: "https://www.armada.ai/blog/armada-230m-series-b-johnson-controls-galleon-edge-ai"
    },
    commercialProof: {
      v: 4,
      why: "Palantir Certified Modular DC Partner · Sovereign AI OS on Galleon(2026-10-01) · 유상 연방 계약·매출 미공개",
      stage: "ind",
      firstCustomer: false,
      proofOfRevenue: false,
      src: "https://investors.palantir.com/news-details/2026/Palantir-and-Armada-Partner-to-Accelerate-Sovereign-AI-Infrastructure/"
    }
  },
  anello: {
    growth: {
      v: 5,
      why: "비상장 · 공개 매출 YoY 없음 · Lockheed Martin·IQT co-led Series B + SiPhOG product(2024-11 IR)",
      src: "https://www.anellophotonics.com/anello-photonics-secures-series-b-funding"
    },
    fin: {
      v: 5,
      why: "Series B institutional round · going concern·ATM 공시 라인 미확인(우량 재무 확정 아님)",
      src: "https://www.anellophotonics.com/anello-photonics-secures-series-b-funding"
    },
    commercialProof: {
      v: 4,
      why: "Lockheed Martin Ventures·IQT Series B(회사 IR) · Army APFIT $20M 1차 USAspending 미확인",
      stage: "ind",
      firstCustomer: false,
      proofOfRevenue: false,
      src: "https://www.anellophotonics.com/anello-photonics-secures-series-b-funding"
    }
  },
  openlight: {
    growth: {
      v: 5,
      why: "비상장 · Tower PH18DA PDK·Cadence EDA design path(2026-08) · 20+ design customers(회사 Series A IR)",
      src: "https://towersemi.com/2026/08/11/08112026/"
    },
    fin: {
      v: 5,
      why: "Synopsys spinout Series A($34M, 2025-08) · going concern·ATM 공시 라인 미확인(우량 재무 확정 아님)",
      src: "https://openlightphotonics.com/newsroom/openlight-raises-34m-series-a-to-scale-next-gen-integrated-photonics-for-ai-data-centers"
    },
    commercialProof: {
      v: 4,
      why: "Tower PH18DA PDK production path + Cadence EDA enablement(2026-08 Tower IR)",
      stage: "ind",
      firstCustomer: false,
      proofOfRevenue: false,
      src: "https://towersemi.com/2026/08/11/08112026/"
    }
  },
  googl: {
    growth: {
      v: 5,
      why: "SEC companyfacts Q2 2026-06-30 vs 2025-06-30 매출 YoY +14% · 2Q26 Cloud $24.8B(+82%, ex.99.1)",
      qRev: 24800e6,
      src: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000066/googexhibit991q22026.htm"
    },
    fin: {
      v: 6,
      why: "FY25 OCF $164.7B·capex $91.5B · 순이익 흑자(SEC 2026-06-30) · ATM/going concern 라인 없음 · 주식 수 YoY 미추출(표지 태그)",
      src: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000042/goog-20251231.htm"
    },
    commercialProof: {
      v: 8,
      why: "2Q26 Cloud backlog $514B · TPU 시스템 매출 인식 시작(대부분 2027) · Palantir GCP Marketplace(2026-06-04)",
      stage: "ind",
      production: true,
      recurringRevenue: true,
      scaledDeployment: true,
      proofOfRevenue: true,
      src: "https://www.sec.gov/Archives/edgar/data/1652044/000165204426000066/googexhibit991q22026.htm"
    }
  },
  msft: {
    growth: {
      v: 5,
      why: "SEC companyfacts Q4 FY26 매출 YoY +18% · Azure +43%(FY26 Q4 콜)",
      qRev: 70000e6,
      src: "https://stockanalysis.com/stocks/msft/transcripts/647770-q4-2026/"
    },
    fin: {
      v: 6,
      why: "주식 수 1년 -0.1%(SEC 2025-07-23→2026-07-22) · 순이익 $133.7B(SEC 2026-06-30) · 장기부채/자산 17%",
      src: "https://www.sec.gov/Archives/edgar/data/789019/000095017025100235/msft-20250630.htm"
    },
    commercialProof: {
      v: 7,
      why: "Azure Gov·Palantir·AIP(2024-08-08) · commercial ex-OpenAI +25%(FY26 Q4 콜)",
      stage: "ind",
      production: true,
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://news.microsoft.com/source/2024/08/08/palantir-and-microsoft-partner-to-deliver-enhanced-analytics-and-ai-services-to-classified-networks-for-critical-national-security-operations/"
    }
  },
  cdns: {
    growth: {
      v: 5,
      why: "SEC companyfacts Q2 2026-06-30 vs 2025-06-30 매출 YoY +21% · 2Q26 +24%(CFO commentary)",
      qRev: 1584e6,
      src: "https://www.sec.gov/Archives/edgar/data/813672/000081367226000089/cfocommentary07272026ex9902.htm"
    },
    fin: {
      v: 5,
      why: "주식 수 1년 +1.0%(SEC) · 순이익 $336M(SEC 2026-06-30) · SBC·buyback 혼재 · 우량 확정 아님",
      src: "https://www.sec.gov/Archives/edgar/data/813672/000081367226000089/cfocommentary07272026ex9902.htm"
    },
    technologyProof: {
      v: 6,
      why: "NVIDIA Blackwell/CUDA-X·Millennium M2000 EDA stack(2025-05 NVIDIA Blog)",
      stage: "ind",
      src: "https://blogs.nvidia.com/blog/semiconductor-industry-electronic-design-automation-blackwell-cuda-x/"
    },
    commercialProof: {
      v: 7,
      why: "EDA 2강(약 30%) · backlog $8.1B · recurring 79% · 2016~25 연매출 매년↑(SEC XBRL)",
      stage: "ind",
      production: true,
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://www.sec.gov/Archives/edgar/data/813672/000081367226000089/cfocommentary07272026ex9902.htm"
    }
  },
  crwd: {
    growth: {
      v: 5,
      why: "SEC companyfacts Q2 FY27 revenue YoY +25.8% · ARR $5.84B(+25%)",
      qRev: 1470e6,
      src: "https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-reports-second-quarter-fiscal-year-2027-financial"
    },
    commercialProof: {
      v: 7,
      why: "Falcon SaaS ARR · subscription GM 78% · NVIDIA AI 생태계 보안 파트너(2025)",
      stage: "line",
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://www.crowdstrike.com/en-us/blog/crowdstrike-collaborates-with-ai-leaders-to-secure-ai-across-the-enterprise/"
    }
  },
  ddog: {
    growth: {
      v: 5,
      why: "2Q26 revenue $1.12B (+36% YoY, 10-Q 2026-06-30) · SEC 성장 규칙(20~50% → 5)과 맞춤",
      qRev: 1120000000,
      src: "https://investors.datadoghq.com/news-releases/news-release-details/datadog-announces-second-quarter-2026-financial-results"
    },
    fin: {
      v: 5,
      why: "2Q26 GAAP 순이익 $44.6M · FCF $279M(약 25%) · 가중평균 주식 수 +2.9%(10-Q 356.3M vs 346.2M) → 숫자 규칙상 5 · 주식 보상 매출의 약 21%",
      src: "https://www.sec.gov/Archives/edgar/data/1561550/000162828026054458/ddog-20260630.htm"
    },
    commercialProof: {
      v: 6,
      why: "RPO $34.7억(+43%) · ARR $10만+ 고객 약 4,720 · DBNR low-120%대(10-Q) · 산업 고객 반복 매출",
      stage: "ind",
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://investors.datadoghq.com/news-releases/news-release-details/datadog-announces-second-quarter-2026-financial-results"
    }
  },
  klac: {
    growth: {
      v: 4,
      why: "SEC companyfacts Q4 FY26 revenue YoY +15% · FY2024 -6.6%(장비 사이클, SEC XBRL)",
      qRev: 3660e6,
      src: "https://ir.kla.com/sec-filings/all-sec-filings/content/0000319201-26-000024/exhibit991earningsrelease7.htm"
    },
    technologyProof: {
      v: 6,
      why: "공정관리·검사 장비가 advanced node yield에 병목(회사·NVIDIA 제조 스택 2025-05)",
      stage: "ind",
      src: "https://blogs.nvidia.com/blog/semiconductor-industry-electronic-design-automation-blackwell-cuda-x/"
    },
    commercialProof: {
      v: 7,
      why: "FY26 4Q services $820M(~22%, ~80% contract) · systems+services 양산 고객",
      stage: "ind",
      production: true,
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://ir.kla.com/sec-filings/all-sec-filings/content/0000319201-26-000024/exhibit991earningsrelease7.htm"
    }
  },
  panw: {
    growth: {
      v: 5,
      why: "FY26 NG security ARR $9.10B(+63%) · FY27 revenue guide $14.10~14.20B",
      qRev: 3500e6,
      src: "https://www.prnewswire.com/news-releases/palo-alto-networks-reports-fiscal-fourth-quarter-and-fiscal-year-2026-financial-results-302866744.html"
    },
    fin: {
      v: 5,
      why: "FY26 10-K: FCF 양호·CyberArk 인수 후 부채 증가 · SEC companyfacts 자동수집 타임아웃(2026-10-09) · SBC·인수 주식 혼재 미분해",
      src: "https://www.sec.gov/Archives/edgar/data/1327567/000132756726000010/panw-20260731.htm"
    },
    commercialProof: {
      v: 7,
      why: "통합 NG security ARR(CyberArk 포함) · 반복 구독",
      stage: "line",
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://www.prnewswire.com/news-releases/palo-alto-networks-reports-fiscal-fourth-quarter-and-fiscal-year-2026-financial-results-302866744.html"
    }
  },
  ibrx: {
    growth: {
      v: 7,
      why: "H1 2026 net product revenue $94.8M (+121% YoY); Q2 $50.7M (+92%) · ANKTIVA commercial (10-Q 2026-06-09)",
      qRev: 50700000,
      src: "https://www.sec.gov/Archives/edgar/data/1326110/000132611026000064/ibrx-20260609.htm"
    },
    fin: {
      v: 2,
      why: "Cash $75.7M + STI $563.4M (2026-06); H1 OCF -$141.9M; shares +20% YoY · runway ~2.2y (option_gate)",
      src: "https://data.sec.gov/api/xbrl/companyfacts/CIK0001326110.json"
    },
    commercialProof: {
      v: 6,
      why: "ANKTIVA net product revenue $113M FY2025 (+698% YoY); papillary sBLA PDUFA 2027-01-06",
      stage: "ind",
      firstCommercialOrder: true,
      production: true,
      proofOfRevenue: true,
      src: "https://www.sec.gov/Archives/edgar/data/1326110/000132611026000030/ibrx-20251231.htm"
    }
  },
  bfly: {
    growth: {
      v: 5,
      why: "H1 2026 revenue $59.1M (+33%); Q2 $32.6M (+39.5%) · software/services +149.8% YoY (10-Q 2026-06-30)",
      qRev: 32610000,
      src: "https://www.sec.gov/Archives/edgar/data/1804176/000180417626000027/bfly-20260630.htm"
    },
    fin: {
      v: 2,
      why: "Cash $124.7M (2026-06); H1 OCF -$30.2M; shares +7% YoY · runway ~2.1y",
      src: "https://data.sec.gov/api/xbrl/companyfacts/CIK0001804176.json"
    },
    commercialProof: {
      v: 5,
      why: "Commercial ultrasound + embedded software partnerships (Midjourney co-dev 2025-11); FY26 revenue guide $119–123M",
      stage: "ind",
      firstCommercialOrder: true,
      proofOfRevenue: true,
      src: "https://www.sec.gov/Archives/edgar/data/1804176/000180417626000027/bfly-20260630.htm"
    }
  },
  abcl: {
    growth: {
      v: 4,
      why: "104 partner-initiated programs; Jazz upfront $56M (2026-06) + Vertex $28M (2026-07) · reported revenue lumpy (Q2 2026 $4.05M YoY -76% SEC)",
      src: "https://www.sec.gov/Archives/edgar/data/1703057/000170305726000012/abcl-20251231.htm"
    },
    fin: {
      v: 3,
      why: "Cash+STI $540M (2026-06); H1 net loss -$98.6M; shares +2.6% YoY · long runway",
      src: "https://data.sec.gov/api/xbrl/companyfacts/CIK0001703057.json"
    },
    commercialProof: {
      v: 5,
      why: "Jazz·Vertex 2026 TCE collaborations with disclosed upfronts; 19 clinical-stage molecules from platform (10-K)",
      stage: "line",
      firstCommercialOrder: true,
      proofOfRevenue: true,
      src: "https://www.sec.gov/Archives/edgar/data/1703057/000170305726000012/abcl-20251231.htm"
    }
  },
  net: {
    commercialProof: { v: 6, why: "연 $10만 초과 고객 4,698(+27%) · RPO $27.3억(+38%) · DBNR 120%(10-Q 2026-06-30) · 산업 고객 반복 매출", stage: "ind", recurringRevenue: true, proofOfRevenue: true, src: "https://www.sec.gov/Archives/edgar/data/1477333/000147733326000054/cloud-20260630.htm" }
  },
  snow: {
    growth: { v: 5, why: "Q2 FY27 revenue $1.55B (+35%), product $1.49B (+37%) · SEC 성장 규칙(20~50% → 5)", qRev: 1546793000, src: "https://www.sec.gov/Archives/edgar/data/1640147/000164014726000033/fy2027q2earnings.htm" },
    fin: { v: 3, why: "Q2 GAAP 순손실 $191.7M(분기 손실 → 숫자 규칙상 3 이하) · 표지 주식 수 +4.1%(352.8M vs 338.8M) · 주식 보상 매출의 약 30%(SEC 최근 12개월) · ATM 없음", src: "https://www.sec.gov/Archives/edgar/data/1640147/000164014726000033/fy2027q2earnings.htm" },
    commercialProof: { v: 6, why: "제품 매출 $100만 초과 고객 828(+27%) · Forbes G2000 829 · RPO $9.00B(+30%) · NRR 126%", stage: "ind", recurringRevenue: true, proofOfRevenue: true, src: "https://www.sec.gov/Archives/edgar/data/1640147/000164014726000033/fy2027q2earnings.htm" }
  },
  team: {
    growth: { v: 5, why: "Q4 FY26 revenue $1,766M (+28%), cloud $1,213M (+31%) · SEC 성장 규칙(20~50% → 5)", qRev: 1766469000, src: "https://www.sec.gov/Archives/edgar/data/1650372/000165037226000031/ex991q4fy26.htm" },
    fin: { v: 5, why: "Q4 FY26 GAAP 순이익 $139M · FCF $475M(27%) · 가중평균 주식 수 FY26 260.2M vs FY25 261.8M(−0.6%, 자사주 매입) → 숫자 규칙상 5 · 주식 보상 매출의 약 24%", src: "https://www.sec.gov/Archives/edgar/data/1650372/000165037226000031/ex991q4fy26.htm" },
    commercialProof: { v: 6, why: "RPO $48.2억(+44%) · Subscription ARR $66.1억(+23%) · 클라우드 ARR $1만 초과 고객 57,334", stage: "ind", recurringRevenue: true, proofOfRevenue: true, src: "https://www.sec.gov/Archives/edgar/data/1650372/000165037226000031/ex991q4fy26.htm" }
  },
  frog: {
    growth: { v: 5, why: "2Q26 revenue $163.8M (+29%); cloud $87.5M (+53%) · SEC 성장 규칙(20~50% → 5)", qRev: 163800000, src: "https://www.sec.gov/Archives/edgar/data/1800667/000119312526337998/frog-ex99_1.htm" },
    fin: { v: 3, why: "현금·투자 $824.5M · 2Q26 GAAP 순손실 $4.2M(분기 손실 → 숫자 규칙상 3 이하) · 주식 수 +5.6%(10-Q 123.0M vs 116.5M) · 주식 보상 매출의 약 27% · ATM 없음", src: "https://www.sec.gov/Archives/edgar/data/1800667/000119312526337998/frog-ex99_1.htm" },
    commercialProof: { v: 6, why: "연 $100만 초과 고객 97(+59%) · RPO $659.0M(+38%) · NDR 121% · 클라우드 매출 53%(8-K Ex.99.1)", stage: "ind", recurringRevenue: true, proofOfRevenue: true, src: "https://www.sec.gov/Archives/edgar/data/1800667/000119312526337998/frog-ex99_1.htm" }
  },
  camt: {
    growth: { v: 6, why: "Q2 2026 revenue $133.2M (+8% YoY); Q3 guide +20% QoQ · orders $600M+ YTD", qRev: 133200000, src: "https://www.camtek.com/news-and-events/camtek-announces-results-for-the-second-quarter-of-2026/" },
    fin: { v: 3, why: "Cash $670M vs convertibles $490M; 2023 revenue -2% (yfinance)", src: "https://www.sec.gov/Archives/edgar/data/1109138/000117891326003975/zk2635905.htm" },
    commercialProof: { v: 6, why: "Advanced packaging inspection systems · HBM customer mix 20%+ (company script Q2-2026)", stage: "ind", production: true, proofOfRevenue: true, src: "https://www.camtek.com/news-and-events/camtek-announces-results-for-the-second-quarter-of-2026/" }
  },
  nvmi: {
    growth: { v: 5, why: "Q2 2026 revenue $255M (+16% YoY record); Q3 guide $277–287M", qRev: 255000000, src: "https://www.sec.gov/Archives/edgar/data/1109345/000117891326003892/zk2635873.htm" },
    fin: { v: 4, why: "2023 revenue -9%; GAAP op margin 30% Q2 2026", src: "https://www.sec.gov/Archives/edgar/data/1109345/000117891326003892/zk2635873.htm" },
    commercialProof: { v: 6, why: "Process control metrology · services 21%", stage: "ind", production: true, proofOfRevenue: true, src: "https://www.sec.gov/Archives/edgar/data/1109345/000117891326003892/zk2635873.htm" }
  },
  pdfs: {
    growth: { v: 5, why: "Q2 2026 revenue $61.5M (+19%); backlog $270.7M (+16%)", qRev: 61500000, src: "https://www.pdf.com/resources/pdf-solutions-reports-second-quarter-2026-financial-results/" },
    fin: { v: 3, why: "Cash $110M vs debt $70M (yfinance); recurring 80–89%", src: "https://www.sec.gov/Archives/edgar/data/1120914/000143774926026292/ex_964961.htm" },
    technologyProof: {
      v: 6,
      why: "Exensio ML·analytics on fab·tool data (IR deck · Q2 2026)",
      stage: "line",
      src: "https://www.pdf.com/wp-content/uploads/2026/08/IR-Presentation-Q2-2026.pdf"
    },
    commercialProof: { v: 6, why: "Exensio/Cimetrix fab data layer · hyperscaler 7-figure contracts (IR)", stage: "ind", recurringRevenue: true, proofOfRevenue: true, src: "https://www.pdf.com/resources/pdf-solutions-reports-second-quarter-2026-financial-results/" }
  },
  rmbs: {
    growth: { v: 5, why: "Q2 2026 revenue $207.4M (+20%); product $99.2M (+22% record)", qRev: 207400000, src: "https://www.sec.gov/Archives/edgar/data/917273/000119312526318063/rmbs-ex99_1.htm" },
    fin: { v: 4, why: "Cash $820M · debt $20M; 2023 revenue +1% (yfinance)", src: "https://www.sec.gov/Archives/edgar/data/917273/000119312526318063/rmbs-ex99_1.htm" },
    commercialProof: { v: 6, why: "DDR5 RCD chips + royalty stream · mid-40% share (2025 call)", stage: "ind", production: true, proofOfRevenue: true, src: "https://www.fool.com/earnings/call-transcripts/2026/02/02/rambus-rmbs-q4-2025-earnings-call-transcript/" }
  },
  form: {
    growth: { v: 7, why: "Q2 2026 revenue $258.2M (+31.9% YoY); HBM ~2/3 of DRAM probe revenue", qRev: 258200000, src: "https://www.sec.gov/Archives/edgar/data/1039399/000103939926000030/ex9901-earningsreleasexq226.htm" },
    fin: { v: 4, why: "Gross margin >50%; 2023 revenue -11% (SEC YoY)", src: "https://www.sec.gov/Archives/edgar/data/1039399/000103939926000030/ex9901-earningsreleasexq226.htm" },
    commercialProof: { v: 6, why: "Probe cards per chip design · HBM4 SmartMatrix", stage: "ind", production: true, proofOfRevenue: true, src: "https://www.sec.gov/Archives/edgar/data/1039399/000103939926000030/ex9901-earningsreleasexq226.htm" }
  },
  sitm: {
    growth: { v: 8, why: "Q2 2026 revenue $157.4M (+127%); AI/datacenter $101.2M (+181%)", qRev: 157400000, src: "https://www.sitime.com/company/newsroom/press-release/sitime-reports-second-quarter-2026-financial-results" },
    fin: { v: 2, why: "Renesas timing acquisition funded with converts + stock; 2023 revenue -49%", src: "https://www.sec.gov/Archives/edgar/data/1451809/000119312526291561/d71116d8k.htm" },
    commercialProof: { v: 6, why: "Timing for AI servers · Renesas deal closed 2026-07", stage: "ind", production: true, proofOfRevenue: true, src: "https://www.sitime.com/company/newsroom/press-release/sitime-reports-second-quarter-2026-financial-results" }
  },
  tsem: {
    growth: { v: 7, why: "Q2 2026 revenue $460M (+24%); Q3 guide $520M · SiPho run-rate $680M", qRev: 460000000, src: "https://towersemi.com/2026/08/04/08042026/" },
    fin: { v: 3, why: "2023 revenue -15%; foundry capex cycle exposure", src: "https://towersemi.com/2026/08/04/08042026/" },
    commercialProof: { v: 6, why: "Silicon photonics manufacturing for hyperscalers (company IR)", stage: "ind", production: true, proofOfRevenue: true, src: "https://towersemi.com/2026/08/04/08042026/" }
  },
  lscc: {
    growth: { v: 7, why: "Q2 2026 revenue $201.1M (+62%); AI servers 25%+ of 2026 revenue expected", qRev: 201100000, src: "https://www.sec.gov/Archives/edgar/data/855658/000143774926025650/ex_971139.htm" },
    fin: { v: 2, why: "AMI acquisition $1.65B (debt $925M); 2024 revenue -31%", src: "https://www.sec.gov/Archives/edgar/data/855658/000143774926014654/ex_955285.htm" },
    commercialProof: { v: 6, why: "FPGA/control for AI servers · AMI closes 2026", stage: "ind", production: true, proofOfRevenue: true, src: "https://www.sec.gov/Archives/edgar/data/855658/000143774926025650/ex_971139.htm" }
  },
  lasertec: {
    growth: { v: 6, why: "FY2026 orders ¥237.5B (+125.7%); backlog ¥323B (2026-08 TDnet)", src: "https://fs2.magicalir.net/tdnet/2026/6920/20260806512261.pdf" },
    fin: { v: 3, why: "FY2026 revenue ¥230.5B (-8.3%) · order-driven lumpy revenue", src: "https://fs2.magicalir.net/tdnet/2026/6920/20260806512261.pdf" },
    commercialProof: { v: 6, why: "Actinic EUV mask inspection systems · commercial A150/A300", stage: "ind", production: true, proofOfRevenue: true, src: "https://www.lasertec.co.jp/en/products/semiconductor/actis_a150.html" }
  },
  tokohka: {
    growth: { v: 5, why: "H1 FY2026 revenue ¥139.7B (+25.1%); EUV resist +65%", src: "https://www.tok.co.jp/application/files/7417/8598/0069/q2_2612_en.pdf" },
    fin: { v: 4, why: "Net cash position (yfinance); 2023 revenue -8%", src: "https://www.tok.co.jp/application/files/7417/8598/0069/q2_2612_en.pdf" },
    commercialProof: { v: 6, why: "Photoresist consumable per wafer pass", stage: "ind", production: true, proofOfRevenue: true, src: "https://www.tok.co.jp/application/files/7417/8598/0069/q2_2612_en.pdf" }
  },
  caris: {
    growth: {
      v: 6,
      why: "2Q26 revenue $263.7M (+45% YoY); FY guide $1.03–1.04B (+27–28%)",
      qRev: 263700000,
      src: "https://www.sec.gov/Archives/edgar/data/2019410/000201941026000053/cai_ex99-1.htm"
    },
    fin: {
      v: 4,
      why: "TTM OCF +$168.6M; term loan ~$393M; 1y shares +0.5% (10-Q 2026-06-30)",
      src: "https://www.sec.gov/Archives/edgar/data/2019410/000201941026000055/cai-20260630.htm"
    },
    commercialProof: {
      v: 6,
      why: "2Q26 $263.7M commercial testing; 59.2k cases; FY guide raised (EX-99.1)",
      stage: "ind",
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://www.sec.gov/Archives/edgar/data/2019410/000201941026000053/cai_ex99-1.htm"
    }
  },
  unity: {
    growth: {
      v: 6,
      why: "2Q26 revenue $546.5M (+24% YoY, 6q accel); Vector QoQ +23%",
      qRev: 546500000,
      src: "https://investors.unity.com/news/news-details/2026/Unity-Reports-Second-Quarter-2026-Financial-Results/default.aspx"
    },
    fin: {
      v: 4,
      why: "TTM OCF $554M; cash $2.35B vs converts ~$1.68B; 1y shares +4.2% stock comp; no ATM in EDGAR scan (research)",
      src: "https://investors.unity.com/news/news-details/2026/Unity-Reports-Second-Quarter-2026-Financial-Results/default.aspx"
    },
    commercialProof: {
      v: 6,
      why: "Strategic revenue $486.4M (+38%); Vector run-rate >$1B; Grow guide +68~70% (company IR)",
      stage: "ind",
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://investors.unity.com/news/news-details/2026/Unity-Reports-Second-Quarter-2026-Financial-Results/default.aspx"
    }
  },
  ambiq: {
    growth: {
      v: 7,
      why: "2Q26 revenue $33.9M (+89.7% YoY); 3Q guide $36–37M (~+100%)",
      qRev: 33900000,
      src: "https://www.sec.gov/Archives/edgar/data/1500412/000119312526343443/ambq-ex99_1.htm"
    },
    fin: {
      v: 2,
      why: "TTM OCF −$30M; cash $367M (~12y runway on cash/burn, not OCF+); 1y shares +33% (IPO)",
      src: "https://www.sec.gov/Archives/edgar/data/1500412/000119312526344145/ambq-20260630.htm"
    },
    commercialProof: {
      v: 5,
      why: "2Q26 $33.9M chip revenue; top-3 customers ~78% (10-Q); supply-constrained ramp",
      stage: "ind",
      proofOfRevenue: true,
      src: "https://www.sec.gov/Archives/edgar/data/1500412/000119312526344145/ambq-20260630.htm"
    }
  },
  hawkeye360: {
    fin: {
      v: 3,
      why: "Q2 FCF +$5.4M; cash $503M; adjusted EBITDA +$7M; no active ATM flagged (2Q26 IR)",
      src: "https://investors.he360.com/news-events/press-releases/detail/233/hawkeye-360-announces-second-quarter-2026-financial-results"
    },
    commercialProof: {
      v: 6,
      why: "2Q26 revenue $49.8M (+87%); organic +33%; adjusted EBITDA $7.0M; backlog $292M",
      stage: "ind",
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://investors.he360.com/news-events/press-releases/detail/233/hawkeye-360-announces-second-quarter-2026-financial-results"
    },
    technologyProof: {
      v: 5,
      why: "RF constellation + 1B+ observations DB; cluster 15/16 launch 2H26 (company call)",
      stage: "proto",
      src: "https://stockanalysis.com/stocks/hawk/transcripts/698522-q2-2026/"
    }
  },
  heartflow: {
    growth: {
      v: 6,
      why: "2Q26 revenue $64.1M (+48% YoY); FY guide $246–250M (+40–42%)",
      qRev: 64100000,
      src: "https://www.sec.gov/Archives/edgar/data/1464521/000146452126000129/htfl-20260813xex99_1.htm"
    },
    fin: {
      v: 3,
      why: "Liquidity $247M; ~4.7y runway on H1 burn; OCF −$52M TTM (10-Q); no active ATM in research scan",
      src: "https://www.sec.gov/Archives/edgar/data/1464521/000146452126000129/htfl-20260813xex99_1.htm"
    },
    commercialProof: {
      v: 6,
      why: "FFRct + plaque analysis; major payers cover plaque (Aetna et al.); 2Q26 $64.1M (+48%)",
      stage: "ind",
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://www.sec.gov/Archives/edgar/data/1464521/000146452126000129/htfl-20260813xex99_1.htm"
    },
    technologyProof: {
      v: 5,
      why: "AI coronary CT FFRct CPT 75580; plaque 75577 shared with competitors",
      stage: "ind",
      src: "https://ir.heartflow.com/news-releases/news-release-details/heartflow-plaque-analysis-now-covered-aetna-insurance-plans"
    }
  },
  kratos: {
    growth: {
      v: 7,
      why: "2Q26 revenue $458.8M (+30.5%, organic +19.1%); backlog $2.08B; FY guide $1.75–1.81B",
      qRev: 458800000,
      src: "https://www.kratosdefense.com/newsroom/kratos-reports-second-quarter-2026-financial-results"
    },
    fin: {
      v: 2,
      why: "2026-02 follow-on 16.43M sh × $84 (~$1.38B, 424B5) · dilution penalty not ATM · cash $1.44B",
      src: "https://www.sec.gov/Archives/edgar/data/1069258/000162828026012874/kratos-final424b5.htm"
    },
    commercialProof: {
      v: 6,
      why: "Marines Valkyrie CCA MUX TACAIR 협약 $231.5M (Northrop prime, 2026-01-08); hypersonics ramp",
      stage: "por",
      firstCommercialOrder: true,
      proofOfRevenue: true,
      src: "https://www.kratosdefense.com/newsroom/kratos-reports-second-quarter-2026-financial-results"
    },
    technologyProof: {
      v: 6,
      why: "Valkyrie low-cost jet drone + hypersonic systems in production backlog",
      stage: "por",
      src: "https://www.kratosdefense.com/newsroom/kratos-reports-second-quarter-2026-financial-results"
    }
  },
  pony: {
    growth: {
      v: 7,
      why: "2Q26 robotaxi revenue $12.1M (+691%); fleet 1,975 → 3,500 YE target; unit economics breakeven in 2 cities",
      qRev: 12100000,
      src: "https://ir.pony.ai/news-releases/news-release-details/pony-ai-inc-reports-second-quarter-2026-financial-results-total"
    },
    fin: {
      v: 3,
      why: "Cash $1.11B + LT investments $376M; no 424B5 ATM in EDGAR scan (2025-10~2026-10)",
      src: "https://ir.pony.ai/news-releases/news-release-details/pony-ai-inc-reports-second-quarter-2026-financial-results-total"
    },
    commercialProof: {
      v: 5,
      why: "Paid robotaxi rides; Gen-7 per-vehicle breakeven Guangzhou/Shenzhen (company IR)",
      stage: "ind",
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://ir.pony.ai/news-releases/news-release-details/pony-ai-inc-reports-second-quarter-2026-financial-results-total"
    }
  },
  fly: {
    growth: {
      v: 4,
      why: "Alpha restart 2026-03; SciTec Golden Dome SBI awardee (12 cos); Block II 4Q26",
      src: "https://www.sec.gov/Archives/edgar/data/1860160/000119312526116309/fly-20251231.htm"
    },
    fin: {
      v: 3,
      why: "Cash $635M; H1 OCF −$82M → ~1.9y on cash-only burn (INFERENCE); ~2y borderline",
      src: "https://www.sec.gov/Archives/edgar/data/1860160/000119312526116309/fly-20251231.htm"
    },
    commercialProof: {
      v: 4,
      why: "FORGE·SciTec missile warning software layer; Golden Dome 협약 포함 (Space Force 2026)",
      stage: "proto",
      src: "https://www.sec.gov/Archives/edgar/data/1860160/000119312526116309/fly-20251231.htm"
    },
    technologyProof: {
      v: 5,
      why: "Alpha launch vehicle + SciTec defense software on 10-K",
      stage: "proto",
      src: "https://www.sec.gov/Archives/edgar/data/1860160/000119312526116309/fly-20251231.htm"
    }
  },
  alamar: {
    growth: {
      v: 6,
      why: "2Q26 revenue $29.4M (+82%); consumables $15.5M (+147%); FY guide $116–120M (+59%)",
      qRev: 29400000,
      src: "https://investors.alamarbio.com/news-releases/news-release-details/alamar-biosciences-reports-second-quarter-2026-financial-results"
    },
    fin: {
      v: 3,
      why: "Cash+STI $250M; ~3.9y runway on H1 burn; 2026-04 IPO · no active ATM in research scan",
      src: "https://investors.alamarbio.com/news-releases/news-release-details/alamar-biosciences-reports-second-quarter-2026-financial-results"
    },
    commercialProof: {
      v: 5,
      why: "2Q26 revenue $29.4M (+82%); consumables $15.5M (+147%); FY guide $116–120M",
      stage: "ind",
      proofOfRevenue: true,
      src: "https://investors.alamarbio.com/news-releases/news-release-details/alamar-biosciences-reports-second-quarter-2026-financial-results"
    },
    technologyProof: {
      v: 4,
      why: "NULISA platform; Gates/ADNI 140k+ sample dataset for AI/ML (2027)",
      stage: "proto",
      src: "https://www.globenewswire.com/news-release/2026/08/10/3342188/0/en/alamar-biosciences-expands-global-partnership-with-alzheimer-s-disease-data-initiative-and-gates-ventures.html"
    }
  },
  arm: {
    growth: {
      v: 5,
      why: "Q1 FYE27 royalties $715M(+22%) · total revenue +11% YoY(company PR)",
      qRev: 1288e6,
      src: "https://newsroom.arm.com/news/arm-q1-fye27-results"
    },
    fin: {
      v: 4,
      why: "SEC companyfacts CIK 404(2026-10-09) · IPO 후 SBC·lock-up · 10-K FYE2025 영업현금 양호·PER 높음(밸류 리스크)",
      src: "https://www.sec.gov/Archives/edgar/data/1973237/000197323726000012/arm-20260331.htm"
    },
    commercialProof: {
      v: 6,
      why: "ISA 로열티·DC royalties >2× · NVIDIA Grace licensed Arm IP(2021)",
      stage: "ind",
      recurringRevenue: true,
      proofOfRevenue: true,
      src: "https://nvidianews.nvidia.com/news/nvidia-announces-cpu-for-giant-ai-and-high-performance-computing-workloads"
    }
  },
  twst: {
    growth:     {
        "v": 6,
        "why": "3Q FY26 +23%; DNA/protein +39%; FY26 guide $456–457M",
        "src": "https://www.sec.gov/Archives/edgar/data/1581280/000158128026000044/twst-2026630xex991.htm"
    },
    fin:     {
        "v": 2,
        "why": "2026-08 follow-on ~3.1M sh; cash $235M liquidity; burn improving toward EBITDA BE",
        "src": "https://www.sec.gov/Archives/edgar/data/1581280/000158128026000044/twst-2026630xex991.htm"
    },
    commercialProof:     {
        "v": 5,
        "why": "Commercial DNA synthesis at scale; AI protein design customers repeat orders",
        "stage": "ind",
        "proofOfRevenue": true,
        "src": "https://www.fool.com/earnings/call-transcripts/2026/08/10/twist-bioscience-twst-q3-2026-earnings-call-transcript/"
    },
    technologyProof:     {
        "v": 6,
        "why": "Silicon-based DNA writing platform; high-throughput libraries",
        "stage": "ind",
        "src": "https://www.sec.gov/Archives/edgar/data/1581280/000158128026000044/twst-2026630xex991.htm"
    }
  },
  umac: {
    growth:     {
        "v": 8,
        "why": "2Q26 revenue $16.7M (+687% YoY); motor output ~30k/mo",
        "src": "https://www.sec.gov/Archives/edgar/data/1956955/000168316826006016/umac_i10q-063026.htm"
    },
    fin:     {
        "v": 2,
        "why": "2026-03 registered direct 8.82M sh × $17; shares ~2× YoY; cash $316M",
        "src": "https://www.sec.gov/Archives/edgar/data/1956955/000168316826006016/umac_i10q-063026.htm"
    },
    commercialProof:     {
        "v": 4,
        "why": "US Army 101st motor order 3,500; commercial FPV stack",
        "stage": "ind",
        "proofOfRevenue": true,
        "src": "https://www.sec.gov/Archives/edgar/data/1956955/000168316826006016/umac_i10q-063026.htm"
    },
    technologyProof:     {
        "v": 4,
        "why": "NDAA-compliant US motors/FC/goggles",
        "stage": "ind",
        "src": "https://www.sec.gov/Archives/edgar/data/1956955/000168316826006016/umac_i10q-063026.htm"
    }
  },
  bloom: {
    growth:     {
        "v": 9,
        "why": "2Q26 $1.065B (+166%); FY guide $3.9–4.2B",
        "src": "https://investor.bloomenergy.com/press-releases/press-release-details/2026/Bloom-Energy-Reports-Record-Second-Quarter-2026-Financial-Results-and-Raises-Full-Year-2026-Guidance/default.aspx"
    },
    fin:     {
        "v": 4,
        "why": "OCF positive 2Q; large cap; no ATM flag in hunt scan",
        "src": "https://investor.bloomenergy.com/press-releases/press-release-details/2026/Bloom-Energy-Reports-Record-Second-Quarter-2026-Financial-Results-and-Raises-Full-Year-2026-Guidance/default.aspx"
    },
    commercialProof:     {
        "v": 8,
        "why": "Oracle up to 2.8GW; commercial SOFC deployments",
        "stage": "por",
        "proofOfRevenue": true,
        "recurringRevenue": true,
        "src": "https://investor.bloomenergy.com/press-releases/press-release-details/2026/Bloom-Energy-Reports-Record-Second-Quarter-2026-Financial-Results-and-Raises-Full-Year-2026-Guidance/default.aspx"
    },
    technologyProof:     {
        "v": 7,
        "why": "On-site SOFC bypasses grid interconnection queue",
        "stage": "por",
        "src": "https://investor.bloomenergy.com/press-releases/press-release-details/2026/Bloom-Energy-Reports-Record-Second-Quarter-2026-Financial-Results-and-Raises-Full-Year-2026-Guidance/default.aspx"
    }
  },
  sdgr: {
    growth:     {
        "v": 4,
        "why": "SW ACV guide +10–15%; 2Q SW −10% transition",
        "src": "https://ir.schrodinger.com/press-releases/news-details/2026/Schrdinger-Reports-Second-Quarter-2026-Financial-Results/"
    },
    fin:     {
        "v": 3,
        "why": "Cash $414M; no ATM in hunt EDGAR scan",
        "src": "https://ir.schrodinger.com/press-releases/news-details/2026/Schrdinger-Reports-Second-Quarter-2026-Financial-Results/"
    },
    commercialProof:     {
        "v": 5,
        "why": "Enterprise physics-based drug discovery SW",
        "stage": "ind",
        "recurringRevenue": true,
        "src": "https://ir.schrodinger.com/press-releases/news-details/2026/Schrdinger-Reports-Second-Quarter-2026-Financial-Results/"
    },
    technologyProof:     {
        "v": 5,
        "why": "FDA NAMs computational tox beneficiary",
        "stage": "ind",
        "src": "https://ir.schrodinger.com/press-releases/news-details/2026/Schrdinger-Reports-Second-Quarter-2026-Financial-Results/"
    }
  },
  aehr: {
    growth:     {
        "v": 8,
        "why": "FY27 guide $130–150M; record bookings; $100M backlog",
        "src": "https://www.aehr.com/2026/07/aehr-test-systems-reports-fiscal-2026-fourth-quarter-and-full-year-financial-results-with-record-quarterly-bookings-and-100-million-effective-backlog/"
    },
    fin:     {
        "v": 2,
        "why": "ATM $60M (2026-04); cash $116M",
        "src": "https://www.aehr.com/2026/07/aehr-test-systems-reports-fiscal-2026-fourth-quarter-and-full-year-financial-results-with-record-quarterly-bookings-and-100-million-effective-backlog/"
    },
    commercialProof:     {
        "v": 6,
        "why": "$41M hyperscaler order; production burn-in systems",
        "stage": "por",
        "proofOfRevenue": true,
        "src": "https://www.aehr.com/2026/07/aehr-test-systems-reports-fiscal-2026-fourth-quarter-and-full-year-financial-results-with-record-quarterly-bookings-and-100-million-effective-backlog/"
    },
    technologyProof:     {
        "v": 6,
        "why": "Wafer-level burn-in for AI accelerators",
        "stage": "por",
        "src": "https://www.aehr.com/2026/07/aehr-test-systems-reports-fiscal-2026-fourth-quarter-and-full-year-financial-results-with-record-quarterly-bookings-and-100-million-effective-backlog/"
    }
  },
  nvts: {
    growth:     {
        "v": 3,
        "why": "2Q26 $10.5M; NVIDIA 800V design win",
        "src": "https://investors.navitas.com/"
    },
    fin:     {
        "v": 2,
        "why": "ATM $125M (2026-05); cash $557M",
        "src": "https://investors.navitas.com/"
    },
    commercialProof:     {
        "v": 3,
        "why": "NVIDIA MGX 800V collaboration",
        "stage": "proto",
        "src": "https://investors.navitas.com/"
    },
    technologyProof:     {
        "v": 4,
        "why": "GaN/SiC power for AI racks",
        "stage": "proto",
        "src": "https://investors.navitas.com/"
    }
  },
  sym: {
    growth:     {
        "v": 8,
        "why": "3Q FY26 $721M; backlog $22.5B; profitable quarter",
        "src": "https://ir.symbotic.com/news-releases/news-release-details/symbotic-reports-third-quarter-fiscal-year-2026-results"
    },
    fin:     {
        "v": 3,
        "why": "2025-12 offering; cash $1.75B; profitable",
        "src": "https://ir.symbotic.com/news-releases/news-release-details/symbotic-reports-third-quarter-fiscal-year-2026-results"
    },
    commercialProof:     {
        "v": 8,
        "why": "Walmart deployment; $22.5B backlog",
        "stage": "por",
        "proofOfRevenue": true,
        "src": "https://ir.symbotic.com/news-releases/news-release-details/symbotic-reports-third-quarter-fiscal-year-2026-results"
    },
    technologyProof:     {
        "v": 7,
        "why": "Full-warehouse robotics automation",
        "stage": "por",
        "src": "https://ir.symbotic.com/news-releases/news-release-details/symbotic-reports-third-quarter-fiscal-year-2026-results"
    }
  },
  aur: {
    growth:     {
        "v": 2,
        "why": "2Q $2M rev; pre-commercial driverless ramp",
        "src": "https://ir.aurora.tech/sec-filings/all-sec-filings/content/0001828108-26-000075/aurora26q2shareholderlet.htm"
    },
    fin:     {
        "v": 3,
        "why": "Cash $1.22B; heavy burn ~$225M/q OCF",
        "src": "https://ir.aurora.tech/sec-filings/all-sec-filings/content/0001828108-26-000075/aurora26q2shareholderlet.htm"
    },
    commercialProof:     {
        "v": 2,
        "why": "Driverless truck pilot; minimal revenue",
        "stage": "proto",
        "src": "https://ir.aurora.tech/sec-filings/all-sec-filings/content/0001828108-26-000075/aurora26q2shareholderlet.htm"
    },
    technologyProof:     {
        "v": 4,
        "why": "Autonomous trucking stack",
        "stage": "proto",
        "src": "https://ir.aurora.tech/sec-filings/all-sec-filings/content/0001828108-26-000075/aurora26q2shareholderlet.htm"
    }
  },
  crcl: {
    growth:     {
        "v": 7,
        "why": "USDC scale; Arc launch; OCF +$517M 2Q",
        "src": "https://www.sec.gov/Archives/edgar/data/1876042/000187604226000246/augustepr-circle_q22026f.htm"
    },
    fin:     {
        "v": 4,
        "why": "OCF strong; rate exposure",
        "src": "https://www.sec.gov/Archives/edgar/data/1876042/000187604226000246/augustepr-circle_q22026f.htm"
    },
    commercialProof:     {
        "v": 7,
        "why": "USDC $73B+ circulation (hunt doc)",
        "stage": "ind",
        "recurringRevenue": true,
        "src": "https://www.sec.gov/Archives/edgar/data/1876042/000187604226000246/augustepr-circle_q22026f.htm"
    },
    technologyProof:     {
        "v": 5,
        "why": "Regulated dollar stablecoin + Arc L1",
        "stage": "ind",
        "src": "https://www.sec.gov/Archives/edgar/data/1876042/000187604226000246/augustepr-circle_q22026f.htm"
    }
  },
  qnt: {
    growth:     {
        "v": 4,
        "why": "2Q $8M rev; FY $28–32M guide; tech leadership",
        "src": "https://www.quantinuum.com/press-releases/quantinuum-reports-second-quarter-2026-results"
    },
    fin:     {
        "v": 4,
        "why": "Cash $2.11B post-IPO; no ATM flagged",
        "src": "https://www.quantinuum.com/press-releases/quantinuum-reports-second-quarter-2026-results"
    },
    commercialProof:     {
        "v": 3,
        "why": "Early commercial revenue; enterprise/pharma deals",
        "stage": "proto",
        "src": "https://www.quantinuum.com/press-releases/quantinuum-reports-second-quarter-2026-results"
    },
    technologyProof:     {
        "v": 8,
        "why": "48 logical qubits; 99.921% 2-qubit fidelity (company)",
        "stage": "proto",
        "src": "https://www.quantinuum.com/press-releases/quantinuum-reports-second-quarter-2026-results"
    }
  }
};

/* 앞으로의 근거(증명 한 단계 올림) · 2026-10-12
   회사가 낸 다음 분기·올해 매출 전망(guide)과 수주 잔고·RPO(backlog)만. 출처는 회사 IR·SEC 8-K/10-Q/10-K만.
   guide: {date, period, low(전망 하단 USD), prior(전년 같은 기간 실적 USD), priorPeriod, src(8-K), priorSrc}
   backlog: {date, kind:'RPO'|'backlog', end, val, prior, priorEnd, src, priorSrc}
   기준: guide 하단 ≥ 전년 +30% 또는 backlog ≥ 전년 +50% → 증명 단계 한 칸 위(FAIL→WEAK, WEAK→PASS).
   재무 1 이하(계속기업 의문·심한 희석)는 올리지 않음. 숫자가 없거나 출처가 없으면 넣지 않는다(중립).
   meta.asOf 기준 maxAgeDays보다 오래된 근거는 쓰지 않는다. */
const PROOF_FORWARD_META = {asOf: "2026-10-12", maxAgeDays: 200, guideMin: 30, backlogMin: 50};
const PROOF_FORWARD = {
  palantir: {
    guide: {date: "2026-08-03", period: "Q3 2026", low: 2160000000, prior: 1181092000, priorPeriod: "Q3 2025",
      src: "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000039/a2026q2ex991pressrelease.htm",
      priorSrc: "https://www.sec.gov/Archives/edgar/data/1321655/000132165525000131/pltr-20250930.htm"},
    backlog: {date: "2026-08-04", kind: "RPO", end: "2026-06-30", val: 4900000000, prior: 2400000000, priorEnd: "2025-06-30",
      src: "https://www.sec.gov/Archives/edgar/data/1321655/000132165526000041/pltr-20260630.htm",
      priorSrc: "https://www.sec.gov/Archives/edgar/data/1321655/000132165525000106/pltr-20250630.htm"}
  },
  nvidia: {
    guide: {date: "2026-08-26", period: "Q3 FY2027", low: 105840000000, prior: 57006000000, priorPeriod: "Q3 FY2026",
      note: "$108.0B ±2% → 하단 $105.84B",
      src: "https://www.sec.gov/Archives/edgar/data/1045810/000104581026000073/q2fy27cfocommentary.htm",
      priorSrc: "https://www.sec.gov/Archives/edgar/data/1045810/000104581025000230/nvda-20251026.htm"}
  },
  caris: {
    guide: {date: "2026-08-05", period: "FY2026", low: 1030000000, prior: 812033000, priorPeriod: "FY2025",
      src: "https://www.sec.gov/Archives/edgar/data/2019410/000201941026000053/cai_ex99-1.htm",
      priorSrc: "https://www.sec.gov/Archives/edgar/data/2019410/000201941026000016/cai-20251231.htm"}
  },
  tem: {
    guide: {date: "2026-07-30", period: "FY2026", low: 1595000000, prior: 1271789000, priorPeriod: "FY2025",
      note: "Personalis 인수 효과 제외 전망",
      src: "https://www.sec.gov/Archives/edgar/data/1717115/000119312526326083/tem-ex99_1.htm",
      priorSrc: "https://www.sec.gov/Archives/edgar/data/1717115/000119312526066961/tem-20251231.htm"}
  },
  ondas: {
    guide: {date: "2026-08-13", period: "FY2026", low: 525000000, prior: 50731000, priorPeriod: "FY2025",
      note: "인수(DZYNE·Cyberhawk 등) 매출 포함 목표 · 수주 잔고 $613M(6/30, 전년 같은 시점 비교 없음)",
      src: "https://www.sec.gov/Archives/edgar/data/1646188/000119312526347973/onds-ex99_1.htm",
      priorSrc: "https://www.sec.gov/Archives/edgar/data/1646188/000121390026035981/ea0282911-10k_ondas.htm"}
  },
  net: {
    guide: {date: "2026-08-06", period: "Q3 2026", low: 736000000, prior: 562027000, priorPeriod: "Q3 2025",
      src: "https://www.sec.gov/Archives/edgar/data/1477333/000147733326000053/q226exhibit991.htm",
      priorSrc: "https://www.sec.gov/Archives/edgar/data/1477333/000147733325000141/cloud-20250930.htm"},
    backlog: {date: "2026-08-06", kind: "RPO", end: "2026-06-30", val: 2732000000, prior: 1976700000, priorEnd: "2025-06-30",
      src: "https://www.sec.gov/Archives/edgar/data/1477333/000147733326000054/cloud-20260630.htm",
      priorSrc: "https://www.sec.gov/Archives/edgar/data/1477333/000147733325000137/cloud-20250630.htm"}
  }
  /* abcl: 매출 전망·수주 잔고 공시 없음(2026-08-05 8-K) → 넣지 않음(중립) */
};
