/* OPTION_GATE — 옵션 picks runway·촉매 스냅샷(SEC companyfacts·수동 촉매). scripts/refresh_option_gate_data.py 로 갱신 가능. */
const OPTION_GATE_AS_OF = "2026-10-08";
const OPTION_RUNWAY = {
  "abcl": {
    "cash": 540104000,
    "sti": 0,
    "liquidity": 540104000,
    "ocfH1": -7600000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001703057.json",
    "annualBurn": 15200000.0,
    "years": 35.53,
    "label": "~36y"
  },
  "amazon": {
    "cash": 78213000000,
    "sti": 44775000000,
    "liquidity": 122988000000,
    "ocfH1": 161403000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001018724.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "apld": {
    "cash": 2949909000,
    "sti": 0,
    "liquidity": 2949909000,
    "ocfH1": 63921000,
    "end": "2026-08-31",
    "fp": "Q1",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001144879.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q1)",
    "years": null
  },
  "archer": {
    "cash": 1560600000,
    "sti": 0,
    "liquidity": 1560600000,
    "ocfH1": -305500000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001824502.json",
    "annualBurn": 611000000.0,
    "years": 2.55,
    "label": "~2.5y"
  },
  "asml": {
    "label": "미확인",
    "why": "cash/OCF 태그 없음",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0000937966.json"
  },
  "asts": {
    "cash": 2288253000,
    "sti": 2300000000,
    "liquidity": 4588253000,
    "ocfH1": -145212000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001780312.json",
    "annualBurn": 290424000.0,
    "years": 15.8,
    "label": "~16y"
  },
  "avgo": {
    "fcfPositive": true,
    "ocfH1": 32950000000,
    "end": "2026-08-02",
    "fp": "Q3",
    "cash": 23975000000,
    "sti": 0,
    "label": "OCF≥0(기간 Q3)",
    "years": null,
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001730168.json"
  },
  "bbai": {
    "cash": 36278000,
    "sti": 0,
    "liquidity": 36278000,
    "ocfH1": -40208000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001836981.json",
    "annualBurn": 80416000.0,
    "years": 0.45,
    "label": "~0.5y"
  },
  "bfly": {
    "cash": 124659000,
    "sti": 0,
    "liquidity": 124659000,
    "ocfH1": -30163000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001804176.json",
    "annualBurn": 60326000.0,
    "years": 2.07,
    "label": "~2.1y"
  },
  "cohr": {
    "cash": 1162018000,
    "sti": 825000000,
    "liquidity": 1987018000,
    "ocfH1": 79514000,
    "end": "2026-06-30",
    "fp": "FY",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0000820318.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 FY)",
    "years": null
  },
  "coinbase": {
    "cash": 8614065000,
    "sti": 174778000,
    "liquidity": 8788843000,
    "ocfH1": 380054000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001679788.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "coreweave": {
    "cash": 5524000000,
    "sti": 15000000,
    "liquidity": 5539000000,
    "ocfH1": 3663000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001769628.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "gd": {
    "fcfPositive": true,
    "ocfH1": 2155000000,
    "end": "2026-04-05",
    "fp": "Q1",
    "cash": 3654000000,
    "sti": 0,
    "label": "OCF≥0(기간 Q1)",
    "years": null,
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0000040533.json"
  },
  "genb": {
    "cash": 457400000,
    "sti": 0,
    "liquidity": 457400000,
    "ocfH1": -138332000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0002100782.json",
    "annualBurn": 276664000.0,
    "years": 1.65,
    "label": "~1.6y"
  },
  "gev": {
    "fcfPositive": true,
    "ocfH1": 10680000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "cash": 13120000000,
    "sti": 0,
    "label": "OCF≥0(기간 Q2)",
    "years": null,
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001996810.json"
  },
  "hii": {
    "cash": 12000000,
    "sti": 0,
    "liquidity": 12000000,
    "ocfH1": -421000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001501585.json",
    "annualBurn": 842000000.0,
    "years": 0.01,
    "label": "~0.0y"
  },
  "hims": {
    "cash": 609811000,
    "sti": 231237000,
    "liquidity": 841048000,
    "ocfH1": 53417000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001773751.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "ibrx": {
    "cash": 75670000,
    "sti": 563402000,
    "liquidity": 639072000,
    "ocfH1": -141853000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001326110.json",
    "annualBurn": 283706000.0,
    "years": 2.25,
    "label": "~2.2y"
  },
  "inkt": {
    "cash": 8806977,
    "sti": 0,
    "liquidity": 8806977,
    "ocfH1": -3815409,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001840229.json",
    "annualBurn": 7630818.0,
    "years": 1.15,
    "label": "~1.1y"
  },
  "ionq": {
    "cash": 1235729000,
    "sti": 883240000,
    "liquidity": 2118969000,
    "ocfH1": -254781000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001824920.json",
    "annualBurn": 509562000.0,
    "years": 4.16,
    "label": "~4.2y"
  },
  "intel": {
    "cash": 12874000000,
    "sti": 16853000000,
    "liquidity": 29727000000,
    "ocfH1": 8102000000,
    "end": "2026-06-27",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0000050863.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "joby": {
    "cash": 2263826000,
    "sti": 0,
    "liquidity": 2263826000,
    "ocfH1": -317582000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001819848.json",
    "annualBurn": 635164000.0,
    "years": 3.56,
    "label": "~3.6y"
  },
  "leu": {
    "cash": 1868500000,
    "sti": 0,
    "liquidity": 1868500000,
    "ocfH1": -16700000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001065059.json",
    "annualBurn": 33400000.0,
    "years": 55.94,
    "label": "~56y"
  },
  "lite": {
    "cash": 2043500000,
    "sti": 694900000,
    "liquidity": 2738400000,
    "ocfH1": 751400000,
    "end": "2026-06-27",
    "fp": "FY",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001633978.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 FY)",
    "years": null
  },
  "lmt": {
    "fcfPositive": true,
    "ocfH1": 3455000000,
    "end": "2026-06-28",
    "fp": "Q2",
    "cash": 3791000000,
    "sti": 3000000,
    "label": "OCF≥0(기간 Q2)",
    "years": null,
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0000936468.json"
  },
  "micron": {
    "cash": 38364000000,
    "sti": 5070000000,
    "liquidity": 43434000000,
    "ocfH1": 89675000000,
    "end": "2026-09-03",
    "fp": "FY",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0000723125.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 FY)",
    "years": null
  },
  "mrcy": {
    "cash": 214306000,
    "sti": 0,
    "liquidity": 214306000,
    "ocfH1": 102388000,
    "end": "2026-07-03",
    "fp": "FY",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001049521.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 FY)",
    "years": null
  },
  "naut": {
    "cash": 13200000,
    "sti": 70900000,
    "lti": 45200000,
    "liquidity": 129200000,
    "ocfH1": -26826000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://www.sec.gov/Archives/edgar/data/1808805/000180880526000034/naut-20260630.htm",
    "annualBurn": 53652000.0,
    "years": 2.41,
    "label": "~2.4y"
  },
  "caris": {
    "fcfPositive": true,
    "ocfH1": 168600000,
    "end": "2026-06-30",
    "fp": "Q2",
    "cash": 0,
    "sti": 0,
    "label": "OCF≥0(TTM +$168.6M)",
    "years": null,
    "kind": "FACT",
    "src": "https://www.sec.gov/Archives/edgar/data/2019410/000201941026000055/cai-20260630.htm"
  },
  "unity": {
    "fcfPositive": true,
    "ocfH1": 554000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "label": "OCF≥0(TTM $554M)",
    "years": null,
    "kind": "FACT",
    "src": "https://investors.unity.com/news/news-details/2026/Unity-Reports-Second-Quarter-2026-Financial-Results/default.aspx"
  },
  "hawkeye360": {
    "cash": 503000000,
    "sti": 0,
    "liquidity": 503000000,
    "ocfH1": 5400000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://investors.he360.com/news-events/press-releases/detail/233/hawkeye-360-announces-second-quarter-2026-financial-results",
    "fcfPositive": true,
    "label": "FCF+(Q2 $5.4M)",
    "years": null
  },
  "heartflow": {
    "cash": 34400000,
    "sti": 128200000,
    "lti": 84300000,
    "liquidity": 247000000,
    "ocfH1": -26000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://www.sec.gov/Archives/edgar/data/1464521/000146452126000129/htfl-20260813xex99_1.htm",
    "annualBurn": 52000000.0,
    "years": 4.75,
    "label": "~4.7y"
  },
  "alamar": {
    "cash": 250000000,
    "sti": 0,
    "liquidity": 250000000,
    "ocfH1": -32000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://investors.alamarbio.com/news-releases/news-release-details/alamar-biosciences-reports-second-quarter-2026-financial-results",
    "annualBurn": 64000000.0,
    "years": 3.91,
    "label": "~3.9y"
  },
  "nebius": {
    "label": "미확인",
    "why": "OCF 기간 없음",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001513845.json"
  },
  "net": {
    "cash": 1663773000,
    "sti": 2499025000,
    "liquidity": 4162798000,
    "ocfH1": 275894000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001477333.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "nokia": {
    "label": "미확인",
    "why": "OCF 기간 없음",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0000924613.json"
  },
  "nvidia": {
    "cash": 22443000000,
    "sti": 0,
    "liquidity": 22443000000,
    "ocfH1": 74421000000,
    "end": "2026-07-26",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001045810.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "ondas": {
    "cash": 657906000,
    "sti": 726587000,
    "liquidity": 1384493000,
    "ocfH1": -137379000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001646188.json",
    "annualBurn": 274758000.0,
    "years": 5.04,
    "label": "~5.0y"
  },
  "oracle": {
    "cash": 36369000000,
    "sti": 708000000,
    "liquidity": 37077000000,
    "ocfH1": 23103000000,
    "end": "2026-08-31",
    "fp": "Q1",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001341439.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q1)",
    "years": null
  },
  "palantir": {
    "cash": 2030047000,
    "sti": 7379052000,
    "liquidity": 9409099000,
    "ocfH1": 2115332000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001321655.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "paypal": {
    "cash": 6977000000,
    "sti": 2365000000,
    "liquidity": 9342000000,
    "ocfH1": 1134000000,
    "end": "2026-03-31",
    "fp": "Q1",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001633917.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q1)",
    "years": null
  },
  "pdyn": {
    "cash": 33774000,
    "sti": 9972000,
    "liquidity": 43746000,
    "ocfH1": -20401000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001826681.json",
    "annualBurn": 40802000.0,
    "years": 1.07,
    "label": "~1.1y"
  },
  "rcat": {
    "cash": 325553000,
    "sti": 0,
    "liquidity": 325553000,
    "ocfH1": -78749000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://ir.redcatholdings.com/news-events/press-releases/detail/237/red-cat-reports-q2-2026-revenue-growth-of-527-yy-q2-gross-margins-increase-39-vs-q2-2025-gross-margins-increased-27-sequentially-from-q1-2026",
    "annualBurn": 157498000.0,
    "years": 2.07,
    "label": "~2.1y"
  },
  "pdfs": {
    "cash": 114883000,
    "sti": 0,
    "liquidity": 114883000,
    "ocfH1": 18075000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001120914.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "rklb": {
    "cash": 2129485000,
    "sti": 172700000,
    "liquidity": 2302185000,
    "ocfH1": -134407000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001819994.json",
    "annualBurn": 268814000.0,
    "years": 8.56,
    "label": "~8.6y"
  },
  "rtx": {
    "fcfPositive": true,
    "ocfH1": 5402000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "cash": 8305000000,
    "sti": 711000000,
    "label": "OCF≥0(기간 Q2)",
    "years": null,
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0000101829.json"
  },
  "rxrx": {
    "cash": 545683000,
    "sti": 0,
    "liquidity": 545683000,
    "ocfH1": -187048000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001601830.json",
    "annualBurn": 374096000.0,
    "years": 1.46,
    "label": "~1.5y"
  },
  "rxt": {
    "cash": 110600000,
    "sti": 0,
    "liquidity": 110600000,
    "ocfH1": -26400000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001810019.json",
    "annualBurn": 52800000.0,
    "years": 2.09,
    "label": "~2.1y"
  },
  "satl": {
    "cash": 112809000,
    "sti": 0,
    "liquidity": 112809000,
    "ocfH1": -8472000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001874315.json",
    "annualBurn": 16944000.0,
    "years": 6.66,
    "label": "~6.7y"
  },
  "sndk": {
    "fcfPositive": true,
    "ocfH1": 11671000000,
    "end": "2026-07-03",
    "fp": "FY",
    "cash": 4762000000,
    "sti": 0,
    "label": "OCF≥0(기간 FY)",
    "years": null,
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0002023554.json"
  },
  "snps": {
    "cash": 3607669000,
    "sti": 0,
    "liquidity": 3607669000,
    "ocfH1": 2298603000,
    "end": "2026-07-31",
    "fp": "Q3",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0000883241.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q3)",
    "years": null
  },
  "spacex": {
    "cash": 93522000000,
    "sti": 6487000000,
    "liquidity": 100009000000,
    "ocfH1": 3466000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001181412.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "tem": {
    "cash": 599614000,
    "sti": 0,
    "liquidity": 599614000,
    "ocfH1": -80802000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001717115.json",
    "annualBurn": 161604000.0,
    "years": 3.71,
    "label": "~3.7y"
  },
  "tesla": {
    "cash": 15219000000,
    "sti": 28305000000,
    "liquidity": 43524000000,
    "ocfH1": 8634000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001318605.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "tmobile": {
    "cash": 2825000000,
    "sti": 0,
    "liquidity": 2825000000,
    "ocfH1": 14722000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001283699.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "tsmc": {
    "label": "미확인",
    "why": "cash/OCF 태그 없음",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001046179.json"
  },
  "united": {
    "cash": 10166000000,
    "sti": 6471000000,
    "liquidity": 16637000000,
    "ocfH1": 6409000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0000100517.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "veri": {
    "cash": 12424000,
    "sti": 4998000,
    "ocfH1": -22126000,
    "end": "2026-06-30",
    "fp": "Q2",
    "annualBurn": 44252000.0,
    "years": 0.39,
    "label": "~0.4y",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001615165.json"
  },
  "voyager": {
    "cash": 373436000,
    "sti": 0,
    "liquidity": 373436000,
    "ocfH1": -84027000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001788060.json",
    "annualBurn": 168054000.0,
    "years": 2.22,
    "label": "~2.2y"
  },
  "vrt": {
    "cash": 2810600000,
    "sti": 0,
    "liquidity": 2810600000,
    "ocfH1": 1866600000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://data.sec.gov/api/xbrl/companyfacts/CIK0001674101.json",
    "fcfPositive": true,
    "label": "OCF≥0(기간 Q2)",
    "years": null
  },
  "xe": {
    "cash": 1145424000,
    "sti": 489752000,
    "lti": 265000000,
    "liquidity": 1905176000,
    "ocfH1": -164568000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://www.sec.gov/Archives/edgar/data/2088896/000119312526256369/xe-ex99_1.htm",
    "annualBurn": 329136000.0,
    "years": 5.79,
    "label": "~5.8y"
  },
  "kratos": {
    "cash": 1440000000,
    "sti": 0,
    "liquidity": 1440000000,
    "ocfH1": 0,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://www.kratosdefense.com/newsroom/kratos-reports-second-quarter-2026-financial-results",
    "fcfPositive": true,
    "label": "OCF≈0·현금 $1.44B",
    "years": null
  },
  "pony": {
    "cash": 1110000000,
    "sti": 0,
    "lti": 376000000,
    "liquidity": 1486000000,
    "ocfH1": -80000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://ir.pony.ai/news-releases/news-release-details/pony-ai-inc-reports-second-quarter-2026-financial-results-total",
    "annualBurn": 160000000.0,
    "years": 9.29,
    "label": "~9.3y"
  },
  "fly": {
    "cash": 635000000,
    "sti": 30000000,
    "lti": 100000000,
    "liquidity": 765000000,
    "ocfH1": -82000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "src": "https://www.sec.gov/Archives/edgar/data/1860160/000119312526116309/fly-20251231.htm",
    "annualBurn": 328000000.0,
    "years": 2.33,
    "label": "~2.3y"
  },
  "twst": {
    "cash": 167000000,
    "sti": 68000000,
    "liquidity": 235000000,
    "ocfH1": -45000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "annualBurn": 90000000,
    "years": 2.61,
    "label": "~2.6y",
    "src": "https://www.sec.gov/Archives/edgar/data/1581280/000158128026000044/twst-2026630xex991.htm"
  },
  "umac": {
    "cash": 316000000,
    "liquidity": 316000000,
    "ocfH1": -21500000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "INFERENCE",
    "annualBurn": 43000000,
    "years": 7.35,
    "label": "~3.7y",
    "src": "https://www.sec.gov/Archives/edgar/data/1956955/000168316826006016/umac_i10q-063026.htm"
  },
  "bloom": {
    "fcfPositive": true,
    "ocfH1": 226000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "label": "OCF+",
    "years": null,
    "src": "https://investor.bloomenergy.com/press-releases/press-release-details/2026/Bloom-Energy-Reports-Record-Second-Quarter-2026-Financial-Results-and-Raises-Full-Year-2026-Guidance/default.aspx"
  },
  "sdgr": {
    "cash": 414000000,
    "liquidity": 414000000,
    "ocfH1": -30000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "INFERENCE",
    "annualBurn": 60000000,
    "years": 6.9,
    "label": "~6.9y",
    "src": "https://ir.schrodinger.com/press-releases/news-details/2026/Schrdinger-Reports-Second-Quarter-2026-Financial-Results/"
  },
  "aehr": {
    "cash": 116000000,
    "liquidity": 116000000,
    "ocfH1": 15000000,
    "end": "2026-06-30",
    "fp": "FY",
    "kind": "FACT",
    "fcfPositive": true,
    "label": "OCF+",
    "years": null,
    "src": "https://www.aehr.com/2026/07/aehr-test-systems-reports-fiscal-2026-fourth-quarter-and-full-year-financial-results-with-record-quarterly-bookings-and-100-million-effective-backlog/"
  },
  "nvts": {
    "cash": 557000000,
    "liquidity": 557000000,
    "ocfH1": -40000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "INFERENCE",
    "annualBurn": 80000000,
    "years": 6.96,
    "label": "~7y",
    "src": "https://investors.navitas.com/"
  },
  "sym": {
    "fcfPositive": true,
    "ocfH1": 120000000,
    "end": "2026-06-30",
    "fp": "Q3",
    "kind": "FACT",
    "label": "OCF+",
    "years": null,
    "src": "https://ir.symbotic.com/news-releases/news-release-details/symbotic-reports-third-quarter-fiscal-year-2026-results"
  },
  "aur": {
    "cash": 1220000000,
    "liquidity": 1220000000,
    "ocfH1": -225000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "annualBurn": 450000000,
    "years": 2.71,
    "label": "~1.4y",
    "src": "https://ir.aurora.tech/sec-filings/all-sec-filings/content/0001828108-26-000075/aurora26q2shareholderlet.htm"
  },
  "crcl": {
    "fcfPositive": true,
    "ocfH1": 517000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "label": "OCF+",
    "years": null,
    "src": "https://www.sec.gov/Archives/edgar/data/1876042/000187604226000246/augustepr-circle_q22026f.htm"
  },
  "qnt": {
    "cash": 2110000000,
    "liquidity": 2110000000,
    "ocfH1": -80000000,
    "end": "2026-06-30",
    "fp": "Q2",
    "kind": "FACT",
    "annualBurn": 160000000,
    "years": 13.19,
    "label": ">5y",
    "src": "https://www.quantinuum.com/press-releases/quantinuum-reports-second-quarter-2026-results"
  }
};
const OPTION_CATALYST = {
  "ionq": {
    "date": "2027-06-30",
    "event": "DARPA QBI·Superion/NVIDIA AQRC 기술 납품 창(회사 IR 2027)",
    "kind": "INFERENCE",
    "src": "https://ionq.com/news/ionq-advances-to-final-stage-of-darpas-quantum-benchmarking-initiative"
  },
  "xe": {
    "date": "2027-03-31",
    "event": "NRC 건설허가(COL) Q1 2027 예상(Seadrift·Dow)",
    "kind": "INFERENCE",
    "src": "https://www.sec.gov/Archives/edgar/data/2088896/000119312526256369/xe-ex99_1.htm"
  },
  "kratos": {
    "date": "2026-11-04",
    "event": "3Q26 실적 · Valkyrie·백로그·FY 가이던스",
    "kind": "INFERENCE",
    "src": "https://www.kratosdefense.com/newsroom/kratos-reports-second-quarter-2026-financial-results"
  },
  "pony": {
    "date": "2026-11-12",
    "event": "3Q26 실적 · 차량·로보택시 손익분기 궤적",
    "kind": "INFERENCE",
    "src": "https://ir.pony.ai/news-releases/news-release-details/pony-ai-inc-reports-second-quarter-2026-financial-results-total"
  },
  "fly": {
    "date": "2026-11-30",
    "event": "3Q26 실적 · SciTec·Alpha Block II(날짜 미확인)",
    "kind": "INFERENCE",
    "src": "https://www.sec.gov/Archives/edgar/data/1860160/000119312526116309/fly-20251231.htm"
  },
  "voyager": {
    "date": "2027-06-30",
    "event": "Golden Dome·우주요격체 수주 이행·양산 자격(2분기 수주잔고 $3.36억)",
    "kind": "INFERENCE",
    "src": "https://www.sec.gov/Archives/edgar/data/1788060/000162828026025842/voyg-20260417.htm"
  },
  "ondas": {
    "date": "2027-03-31",
    "event": "육군 LUS·ULTRA 등 대형 발주 이행 마일스톤",
    "kind": "INFERENCE",
    "src": "https://www.usaspending.gov/award/CONT_AWD_W91CRB26FA027_9700_W91CRB25DA009_9700"
  },
  "archer": {
    "date": "2026-12-31",
    "event": "Boeing Wisk/Insitu/SkyGrid EPA 종결 목표(8-K 2026-08-09) · UAE GCAA RTC(2026-05) 이후 Abu Dhabi Aviation 운항",
    "kind": "INFERENCE",
    "src": "https://www.sec.gov/Archives/edgar/data/1824502/000110465926093056/tm2622394d1_8k.htm"
  },
  "joby": {
    "date": "2027-06-30",
    "event": "FAA Part 135·공군 Agility Prime 추가 기체 인도",
    "kind": "INFERENCE",
    "src": "https://www.usaspending.gov/award/CONT_AWD_FA873024PB005_9700_-NONE-_-NONE-"
  },
  "rklb": {
    "date": "2027-12-31",
    "event": "SDA Tranche 2 Beta 18기 위성 납품 창",
    "kind": "FACT",
    "src": "https://www.sda.mil/space-development-agency-makes-third-award-to-build-18-additional-beta-variant-satellites-for-tranche-2-transport-layer/"
  },
  "rcat": {
    "date": "2027-06-30",
    "event": "육군 SRR DEPLOY 소량생산·후속 발주",
    "kind": "INFERENCE",
    "src": "https://ir.redcatholdings.com/news-events/press-releases/detail/237/red-cat-reports-q2-2026-revenue-growth-of-527-yy-q2-gross-margins-increase-39-vs-q2-2025-gross-margins-increased-27-sequentially-from-q1-2026"
  },
  "leu": {
    "date": "2027-06-30",
    "event": "Piketon HALEU cascade AC100·DOE 확정가 1톤 인도 경로",
    "kind": "INFERENCE",
    "src": "https://investors.centrusenergy.com/"
  },
  "tem": {
    "date": "2026-11-04",
    "event": "3Q26 · data licensing +36%",
    "kind": "FACT",
    "src": "https://www.usaspending.gov/award/CONT_AWD_75N99225C00002_7529_-NONE-_-NONE-"
  },
  "apld": {
    "date": "2027-06-30",
    "event": "HPC/AI 호스팅 추가 가동·Core42 등 장기 임대",
    "kind": "INFERENCE",
    "src": "https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm"
  },
  "nebius": {
    "date": "2027-06-30",
    "event": "Palantir 소버린 AI 스택 고객 배포·신규 DC 가동",
    "kind": "INFERENCE",
    "src": "https://nebius.com/newsroom/palantir-and-nebius-partner-to-deliver-a-complete-sovereign-ai-stack-to-palantir-customers"
  },
  "naut": {
    "date": "2027-12-31",
    "event": "Proteoform·키트 상용 파일럿(회사 일정 미룸)",
    "kind": "INFERENCE",
    "src": "https://stockanalysis.com/stocks/naut/transcripts/647954-q2-2026/"
  },
  "ibrx": {
    "date": "2027-01-06",
    "event": "ANKTIVA papillary NMIBC sBLA PDUFA",
    "kind": "FACT",
    "src": "https://www.sec.gov/Archives/edgar/data/1326110/000132611026000064/ibrx-20260609.htm"
  },
  "bfly": {
    "date": "2026-07-30",
    "event": "Q2 FY26 · FY26 revenue guide $119–123M · adj. EBITDA loss $19–23M (profitability path)",
    "kind": "FACT",
    "src": "https://www.sec.gov/Archives/edgar/data/1804176/000180417626000027/bfly-20260630.htm"
  },
  "abcl": {
    "date": "2026-08-15",
    "event": "Jazz·Vertex TCE upfronts active · partner milestone visibility",
    "kind": "FACT",
    "src": "https://www.sec.gov/Archives/edgar/data/1703057/000170305726000012/abcl-20251231.htm"
  },
  "pdfs": {
    "date": "2027-06-30",
    "event": "Exensio·Cimetrix hyperscaler·photonics fab data contracts · 20% FY26 revenue path",
    "kind": "FACT",
    "src": "https://www.pdf.com/resources/pdf-solutions-reports-second-quarter-2026-financial-results/"
  },
  "rxrx": {
    "date": "2027-06-30",
    "event": "Tempus data license·BioNeMo Phenom milestones · pipeline option exercises",
    "kind": "INFERENCE",
    "src": "https://www.recursion.com/news/recursion-and-tempus-extend-strategic-collaboration"
  },
  "hawkeye360": {
    "date": "2026-11-16",
    "event": "3Q26 실적 · ISA 효과 이후 유기 성장 · 클러스터 15·16 일정",
    "kind": "FACT",
    "src": "https://investors.he360.com/news-events/press-releases/detail/233/hawkeye-360-announces-second-quarter-2026-financial-results"
  },
  "heartflow": {
    "date": "2026-11-11",
    "event": "3Q26 실적 · 플라크 CPT 75577 매출 궤적(추정)",
    "kind": "INFERENCE",
    "src": "https://www.sec.gov/Archives/edgar/data/1464521/000146452126000129/htfl-20260813xex99_1.htm"
  },
  "alamar": {
    "date": "2026-11-03",
    "event": "3Q26 실적 · ARGO HT 출하·FY 가이던스",
    "kind": "FACT",
    "src": "https://investors.alamarbio.com/news-releases/news-release-details/alamar-biosciences-reports-second-quarter-2026-financial-results"
  },
  "caris": {
    "date": "2026-11-04",
    "event": "3Q26 실적 · 케이스 증가율·MRD/Detect 타임라인",
    "kind": "FACT",
    "src": "https://www.sec.gov/Archives/edgar/data/2019410/000201941026000053/cai_ex99-1.htm"
  },
  "unity": {
    "date": "2026-11-05",
    "event": "3Q26 실적 · Vector·Grow 가이던스(회사 일정, 추정)",
    "kind": "INFERENCE",
    "src": "https://investors.unity.com/news/news-details/2026/Unity-Reports-Second-Quarter-2026-Financial-Results/default.aspx"
  },
  "twst": {
    "date": "2026-11-15",
    "event": "FY26/FY27 가이던스(11월 earnings)",
    "kind": "INFERENCE",
    "src": "https://www.sec.gov/Archives/edgar/data/1581280/000158128026000044/twst-2026630xex991.htm"
  },
  "umac": {
    "date": "2026-12-31",
    "event": "자동화 라인 2H26 · Drone Dominance 2–4단계 부품",
    "kind": "INFERENCE",
    "src": "https://www.sec.gov/Archives/edgar/data/1956955/000168316826006016/umac_i10q-063026.htm"
  },
  "bloom": {
    "date": "2026-11-05",
    "event": "3Q26 실적 · Oracle·데이터센터 출하",
    "kind": "INFERENCE",
    "src": "https://investor.bloomenergy.com/press-releases/press-release-details/2026/Bloom-Energy-Reports-Record-Second-Quarter-2026-Financial-Results-and-Raises-Full-Year-2026-Guidance/default.aspx"
  },
  "sdgr": {
    "date": "2026-11-06",
    "event": "3Q26 · hosting transition metrics",
    "kind": "INFERENCE",
    "src": "https://ir.schrodinger.com/press-releases/news-details/2026/Schrdinger-Reports-Second-Quarter-2026-Financial-Results/"
  },
  "aehr": {
    "date": "2026-10-31",
    "event": "FY27 Q2 · hyperscaler burn-in shipments",
    "kind": "INFERENCE",
    "src": "https://www.aehr.com/2026/07/aehr-test-systems-reports-fiscal-2026-fourth-quarter-and-full-year-financial-results-with-record-quarterly-bookings-and-100-million-effective-backlog/"
  },
  "nvts": {
    "date": "2027-06-30",
    "event": "800V AI rack volume ramp (INFERENCE)",
    "kind": "INFERENCE",
    "src": "https://investors.navitas.com/"
  },
  "sym": {
    "date": "2026-11-20",
    "event": "4Q FY26 · backlog conversion",
    "kind": "INFERENCE",
    "src": "https://ir.symbotic.com/news-releases/news-release-details/symbotic-reports-third-quarter-fiscal-year-2026-results"
  },
  "aur": {
    "date": "2026-12-31",
    "event": "200 driverless trucks YE target",
    "kind": "INFERENCE",
    "src": "https://ir.aurora.tech/sec-filings/all-sec-filings/content/0001828108-26-000075/aurora26q2shareholderlet.htm"
  },
  "crcl": {
    "date": "2026-11-12",
    "event": "3Q26 · USDC·Arc metrics",
    "kind": "INFERENCE",
    "src": "https://www.sec.gov/Archives/edgar/data/1876042/000187604226000246/augustepr-circle_q22026f.htm"
  },
  "qnt": {
    "date": "2027-12-31",
    "event": "Fault-tolerant scale milestones (INFERENCE · board flip distant)",
    "kind": "INFERENCE",
    "src": "https://www.quantinuum.com/press-releases/quantinuum-reports-second-quarter-2026-results"
  }
};
const OPTION_AI_LEVERAGE = {
  "ondas": {
    "score": 3,
    "st": "확인",
    "line": "Iron Drone·GATE·Palantir C2 · 자율 감시·요격이 드론 단가·규모를 비선형으로 키움",
    "catalyst": "2027 LUS·ULTRA 발주 이행",
    "src": "https://www.usaspending.gov/award/CONT_AWD_W91CRB26FA027_9700_W91CRB25DA009_9700"
  },
  "abcl": {
    "score": 3,
    "st": "확인",
    "line": "Trianni·실험 항체 데이터 + ML · 후보·파트너 마일스톤이 R&D 단위경제를 비선형으로",
    "catalyst": "2026 Jazz·Vertex TCE·마일스톤",
    "src": "https://www.sec.gov/Archives/edgar/data/1703057/000170305726000012/abcl-20251231.htm"
  },
  "bfly": {
    "score": 3,
    "st": "확인",
    "line": "Ultrasound-on-Chip + Blueprint AI · 판독·워크플로가 장비당 검사량·매출을 비선형으로",
    "catalyst": "FY26 $119–123M 가이던스·EBITDA 경로",
    "src": "https://www.sec.gov/Archives/edgar/data/1804176/000180417626000027/bfly-20260630.htm"
  },
  "ibrx": {
    "score": 1,
    "st": "부분확인",
    "line": "ANKTIVA·세포치료 중심 · AI는 제조·바이오informatics 보조, 접목은 제한적",
    "catalyst": "2027-01 PDUFA",
    "src": "https://www.sec.gov/Archives/edgar/data/1326110/000132611026000064/ibrx-20260609.htm"
  },
  "pdfs": {
    "score": 3,
    "st": "확인",
    "line": "Exensio fab·장비 데이터층 + ML · 칩 수가 아니라 데이터 연결·yield가 비선형 과금",
    "catalyst": "7자리 Exensio·Cimetrix 수주·20% 성장",
    "src": "https://www.sec.gov/Archives/edgar/data/1120914/000143774926026292/ex_964961.htm"
  },
  "rcat": {
    "score": 3,
    "st": "확인",
    "line": "Black Widow + Palantir VNav/Warp·Apium C2 · GPS-denied 자율 ISR·킬체인이 드론 단가를 비선형으로",
    "catalyst": "Drone Dominance Gauntlet II·SRR DEPLOY",
    "src": "https://ir.redcatholdings.com/news-events/press-releases/detail/164/red-cat-partners-with-palantir-to-equip-black-widow-with-autonomous-visual-navigation-and-warp-speed-for-gps-compromised-environments"
  },
  "rxrx": {
    "score": 3,
    "st": "확인",
    "line": "Recursion OS·phenomics + NVIDIA BioNeMo · 독점 실험 데이터에 AI가 후보 폭을 비선형으로",
    "catalyst": "Tempus·BioNeMo·파트너 옵션",
    "src": "https://www.nvidia.com/en-us/clara/biopharma/recursion/"
  },
  "naut": {
    "score": 3,
    "st": "부분확인",
    "line": "단일분자 proteoform 맵 + AI 결측층 · 검사·약물표적 후보가 데이터×모델로 비선형",
    "catalyst": "Voyager 상용 파일럿(2027)",
    "src": "https://www.nautilus.bio/blog/just-published-in-nature-methods-large-scale-single-molecule-analysis-of-tau-proteoforms/"
  },
  "veri": {
    "score": 2,
    "st": "부분확인",
    "line": "aiWARE·iDEMS · 미디어·정부 데이터에 AI 워크플로(기능형; 플랫폼 독점은 약함)",
    "catalyst": "DoD BPA·AFOSI iDEMS",
    "src": "https://www.veritone.com/newsroom/press-releases/veritone-selected-by-department-of-defense-in-249-million-bpa-to-accelerate-ai-capabilities-of-joint-artificial-intelligence-center/"
  },
  "bbai": {
    "score": 2,
    "st": "확인",
    "line": "J-35 ORION DSP·Predictive AI · 국방 의사결정 데이터에 AI(팔란티어 대체 경쟁, 비선형은 약함)",
    "catalyst": "ORION·SeaPort NxG 이행",
    "src": "https://bigbear.ai/newsroom/bigbear-ai-awarded-contract-to-modernize-critical-department-of-defense-force-management-platform/"
  },
  "tem": {
    "score": 3,
    "st": "확인",
    "line": "Tempus clinico-genomic 데이터 + 모델 · 검사·트라이얼 매칭이 데이터 네트워크로 비선형",
    "catalyst": "NIH ADAPT·VA MVP 계약",
    "src": "https://www.usaspending.gov/award/CONT_AWD_75N99225C00002_7529_-NONE-_-NONE-"
  },
  "apld": {
    "score": 2,
    "st": "부분확인",
    "line": "GPU·HPC AI 호스팅 전환 · 전력·DC 자산에 AI 워크로드 임대(용량형, 데이터 독점은 약함)",
    "catalyst": "Core42·Polaris Forge 가동",
    "src": "https://www.sec.gov/Archives/edgar/data/1144879/000114487926000048/apld-20260531.htm"
  },
  "pdyn": {
    "score": 2,
    "st": "부분확인",
    "line": "Palladyne SW·robotics AI · 방산·산업 로봇 자율(초기, 독점 데이터 제한)",
    "catalyst": "DoD 로봇 실증·상용 PoR",
    "src": "https://www.palladyneai.com/"
  },
  "caris": {
    "score": 3,
    "st": "부분확인",
    "line": "113만 환자 분자+결과 DB + AI(Detect/MRD) · 검사·데이터 네트워크가 비선형(회사 IR)",
    "catalyst": "2H26 MRD · 2026-11-04 3Q",
    "src": "https://www.sec.gov/Archives/edgar/data/2019410/000201941026000053/cai_ex99-1.htm"
  },
  "unity": {
    "score": 3,
    "st": "확인",
    "line": "Vector 광고 AI + 엔진 설치 기반 · Grow 3Q +68~70% 가이던스(회사 IR)",
    "catalyst": "3Q26 Vector run-rate",
    "src": "https://investors.unity.com/news/news-details/2026/Unity-Reports-Second-Quarter-2026-Financial-Results/default.aspx"
  },
  "hawkeye360": {
    "score": 2,
    "st": "부분확인",
    "line": "10억+ RF 관측 DB·collect-once sell-many · AI/융합 분석은 초기(독점 데이터 vs GEOINT 경쟁)",
    "catalyst": "클러스터 15·16 2H26 · Valiant Shield 연동",
    "src": "https://stockanalysis.com/stocks/hawk/transcripts/698522-q2-2026/"
  },
  "heartflow": {
    "score": 3,
    "st": "확인",
    "line": "FFRct·플라크 AI 영상 → 보험 보장 확대가 검사량·매출을 비선형으로(회사 IR)",
    "catalyst": "플라크 $29–31M FY 가이던스",
    "src": "https://www.sec.gov/Archives/edgar/data/1464521/000146452126000129/htfl-20260813xex99_1.htm"
  },
  "alamar": {
    "score": 2,
    "st": "부분확인",
    "line": "NULISA 데이터셋(Gates/ADNI) + ML 설계 · 감도 우위는 경쟁 대비 미증명",
    "catalyst": "ARGO HT 100대+ · FY $116–120M",
    "src": "https://www.globenewswire.com/news-release/2026/08/10/3342188/0/en/alamar-biosciences-expands-global-partnership-with-alzheimer-s-disease-data-initiative-and-gates-ventures.html"
  },
  "xe": {
    "score": 2,
    "st": "부분확인",
    "line": "AI 데이터센터 전력 수요 + 현장 SMR·TRISO 연료 스택(Amazon·Dow)",
    "catalyst": "NRC COL Q1 2027",
    "src": "https://www.sec.gov/Archives/edgar/data/2088896/000119312526256369/xe-ex99_1.htm"
  },
  "kratos": {
    "score": 2,
    "st": "부분확인",
    "line": "자율·무인 체계(Drone Dominance)에서 저가 제트·Valkyrie CCA 기체 레이어",
    "catalyst": "Valkyrie MUX TACAIR 협약 이행",
    "src": "https://www.kratosdefense.com/newsroom/kratos-reports-second-quarter-2026-financial-results"
  },
  "pony": {
    "score": 3,
    "st": "확인",
    "line": "Robotaxi 주행 데이터·Gen-7 차량당 손익분기(광저우·선전, 회사 IR)",
    "catalyst": "연말 3,500대 목표",
    "src": "https://ir.pony.ai/news-releases/news-release-details/pony-ai-inc-reports-second-quarter-2026-financial-results-total"
  },
  "fly": {
    "score": 1,
    "st": "부분확인",
    "line": "SciTec 미사일 경보·Golden Dome SW · AI 위성 융합은 초기(10-K)",
    "catalyst": "SciTec 매출 분리 공시",
    "src": "https://www.sec.gov/Archives/edgar/data/1860160/000119312526116309/fly-20251231.htm"
  },
  "twst": {
    "score": 3,
    "st": "부분확인",
    "line": "AI-designed protein libraries → DNA synthesis factory bottleneck (company IR)",
    "catalyst": "FY27 AI order growth guide",
    "src": "https://www.fool.com/earnings/call-transcripts/2026/08/10/twist-bioscience-twst-q3-2026-earnings-call-transcript/"
  },
  "umac": {
    "score": 1,
    "st": "미확인",
    "line": "하드웨어 모터·FC; AI는 2차(자율 스택 아님)",
    "catalyst": "—",
    "src": "https://www.sec.gov/Archives/edgar/data/1956955/000168316826006016/umac_i10q-063026.htm"
  },
  "bloom": {
    "score": 2,
    "st": "부분확인",
    "line": "AI DC on-site power vs grid queue (company IR)",
    "catalyst": "Oracle ramp",
    "src": "https://investor.bloomenergy.com/press-releases/press-release-details/2026/Bloom-Energy-Reports-Record-Second-Quarter-2026-Financial-Results-and-Raises-Full-Year-2026-Guidance/default.aspx"
  },
  "sdgr": {
    "score": 3,
    "st": "부분확인",
    "line": "Physics-based AI/chem vs open models; NAMs tailwind",
    "catalyst": "3Q SW growth",
    "src": "https://ir.schrodinger.com/press-releases/news-details/2026/Schrdinger-Reports-Second-Quarter-2026-Financial-Results/"
  },
  "aehr": {
    "score": 3,
    "st": "부분확인",
    "line": "AI chip wafer burn-in bottleneck at hyperscaler scale",
    "catalyst": "FY27 revenue ramp",
    "src": "https://www.aehr.com/2026/07/aehr-test-systems-reports-fiscal-2026-fourth-quarter-and-full-year-financial-results-with-record-quarterly-bookings-and-100-million-effective-backlog/"
  },
  "nvts": {
    "score": 2,
    "st": "부분확인",
    "line": "800V AI DC power semis with NVIDIA",
    "catalyst": "2027 ramp",
    "src": "https://investors.navitas.com/"
  },
  "sym": {
    "score": 2,
    "st": "부분확인",
    "line": "Warehouse robotics + vision; not foundation-model AI",
    "catalyst": "Backlog deploy",
    "src": "https://ir.symbotic.com/news-releases/news-release-details/symbotic-reports-third-quarter-fiscal-year-2026-results"
  },
  "aur": {
    "score": 3,
    "st": "부분확인",
    "line": "Self-driving data + Aurora Driver",
    "catalyst": "Driverless scale",
    "src": "https://ir.aurora.tech/sec-filings/all-sec-filings/content/0001828108-26-000075/aurora26q2shareholderlet.htm"
  },
  "crcl": {
    "score": 2,
    "st": "부분확인",
    "line": "Agent payments / USDC rails; x402 mostly synthetic",
    "catalyst": "Arc adoption",
    "src": "https://www.sec.gov/Archives/edgar/data/1876042/000187604226000246/augustepr-circle_q22026f.htm"
  },
  "qnt": {
    "score": 2,
    "st": "부분확인",
    "line": "Quantum + HPC/AI hybrid workloads (company)",
    "catalyst": "2027+ commercial",
    "src": "https://www.quantinuum.com/press-releases/quantinuum-reports-second-quarter-2026-results"
  }
};
const OPTION_BOARD_FLIP = {
  "ondas": {
    "line": "드론·RF·Palantir C2를 한 스택으로 묶어 국방·민간 감시·요격 단가를 Palantir급 소프트웨어 레이어로 바꿈(LUS·ULTRA·Iron Drone)",
    "st": "부분확인",
    "src": "https://www.usaspending.gov/award/CONT_AWD_W91CRB26FA027_9700_W91CRB25DA009_9700"
  },
  "abcl": {
    "line": "Trianni·실험 항체 데이터 + ML이 후보·파트너 마일스톤을 비선형으로(바이오 R&D를 Palantir식 데이터 플랫폼으로)",
    "st": "부분확인",
    "src": "https://www.sec.gov/Archives/edgar/data/1703057/000170305726000012/abcl-20251231.htm"
  },
  "bfly": {
    "line": "Ultrasound-on-Chip + Blueprint AI가 장비 1대당 검사량·워크플로를 CUDA급 표준으로 확장",
    "st": "부분확인",
    "src": "https://www.sec.gov/Archives/edgar/data/1804176/000180417626000027/bfly-20260630.htm"
  },
  "naut": {
    "line": "단일분자 proteoform 맵 + AI 결측층이 단백체 검사·약물표적을 새 데이터 표준으로(초기 Palantir ontology급)",
    "st": "부분확인",
    "src": "https://www.nautilus.bio/blog/just-published-in-nature-methods-large-scale-single-molecule-analysis-of-tau-proteoforms/"
  },
  "caris": {
    "line": "분자+임상 결과 결합 DB가 Detect/MRD·AI 레이어로 정밀 종양의 ontology가 될지(2Q +45%)",
    "st": "부분확인",
    "src": "https://www.sec.gov/Archives/edgar/data/2019410/000201941026000053/cai_ex99-1.htm"
  },
  "unity": {
    "line": "게임 엔진 설치 + Vector 광고 AI가 Grow/Runtime을 AppLovin급 광고 스택으로 확장",
    "st": "부분확인",
    "src": "https://investors.unity.com/news/news-details/2026/Unity-Reports-Second-Quarter-2026-Financial-Results/default.aspx"
  },
  "hawkeye360": {
    "line": "RF 위성 신호 DB를 한 번 수집해 국방·민간에 반복 판매하는 GEOINT 레이어(2Q 유기 +33%·백로그 $292M)",
    "st": "부분확인",
    "src": "https://investors.he360.com/news-events/press-releases/detail/233/hawkeye-360-announces-second-quarter-2026-financial-results"
  },
  "heartflow": {
    "line": "FFRct 독점 CPT에서 플라크 75577 보험 보장으로 심장 AI 검사 스택 확장(경쟁사와 코드 공유)",
    "st": "부분확인",
    "src": "https://ir.heartflow.com/news-releases/news-release-details/heartflow-plaque-analysis-now-covered-aetna-insurance-plans"
  },
  "alamar": {
    "line": "초저량 단백체 NULISA가 Olink·SomaLogic 대비 표준이 될지가 판을 가름(2Q 소모품 +147%)",
    "st": "부분확인",
    "src": "https://investors.alamarbio.com/news-releases/news-release-details/alamar-biosciences-reports-second-quarter-2026-financial-results"
  },
  "xe": {
    "line": "Xe-100 + TRISO-X 연료 공장이 Amazon·Dow SMR 주문의 표준 스택이 될지(NRC COL Q1 2027)",
    "st": "부분확인",
    "src": "https://www.sec.gov/Archives/edgar/data/2088896/000119312526256369/xe-ex99_1.htm"
  },
  "kratos": {
    "line": "저가 Valkyrie CCA가 해병대 첫 무인 wingman PoR에서 Northrop 팀의 기체 레이어로 확장",
    "st": "부분확인",
    "src": "https://www.kratosdefense.com/newsroom/kratos-reports-second-quarter-2026-financial-results"
  },
  "pony": {
    "line": "광저우·선전 차량당 손익분기가 중국 로bo택시 단위경제 표준이 될지",
    "st": "부분확인",
    "src": "https://ir.pony.ai/news-releases/news-release-details/pony-ai-inc-reports-second-quarter-2026-financial-results-total"
  },
  "fly": {
    "line": "SciTec(Golden Dome SBI 12사) + Alpha가 우주 방어 데이터·발사 보완 레이어로 고정",
    "st": "부분확인",
    "src": "https://www.sec.gov/Archives/edgar/data/1860160/000119312526116309/fly-20251231.htm"
  },
  "twst": {
    "line": "AI protein design orders must be physically synthesized — Twist fab becomes the bottleneck layer",
    "st": "부분확인",
    "src": "https://www.fool.com/earnings/call-transcripts/2026/08/10/twist-bioscience-twst-q3-2026-earnings-call-transcript/"
  },
  "umac": {
    "line": "중국 부품 차단 뒤 미국 FPV 모터·FC가 Drone Dominance 공급망 병목",
    "st": "부분확인",
    "src": "https://www.sec.gov/Archives/edgar/data/1956955/000168316826006016/umac_i10q-063026.htm"
  },
  "bloom": {
    "line": "61-month grid queue → on-site SOFC becomes AI power bottleneck bypass",
    "st": "부분확인",
    "src": "https://investor.bloomenergy.com/press-releases/press-release-details/2026/Bloom-Energy-Reports-Record-Second-Quarter-2026-Financial-Results-and-Raises-Full-Year-2026-Guidance/default.aspx"
  },
  "sdgr": {
    "line": "FDA NAMs + physics SW layer for AI drug design validation",
    "st": "부분확인",
    "src": "https://ir.schrodinger.com/press-releases/news-details/2026/Schrdinger-Reports-Second-Quarter-2026-Financial-Results/"
  },
  "aehr": {
    "line": "CPO/AI chip volume → wafer burn-in capacity (Aehr) becomes test bottleneck",
    "st": "부분확인",
    "src": "https://www.aehr.com/2026/07/aehr-test-systems-reports-fiscal-2026-fourth-quarter-and-full-year-financial-results-with-record-quarterly-bookings-and-100-million-effective-backlog/"
  },
  "nvts": {
    "line": "800V AI rack power semis — early vs ATM dilution",
    "st": "부분확인",
    "src": "https://investors.navitas.com/"
  },
  "sym": {
    "line": "Humanoid hype vs Symbotic: paid warehouse automation backlog is the listed bottleneck",
    "st": "부분확인",
    "src": "https://ir.symbotic.com/news-releases/news-release-details/symbotic-reports-third-quarter-fiscal-year-2026-results"
  },
  "aur": {
    "line": "Autonomous trucking bottleneck vs sub-2y cash burn",
    "st": "부분확인",
    "src": "https://ir.aurora.tech/sec-filings/all-sec-filings/content/0001828108-26-000075/aurora26q2shareholderlet.htm"
  },
  "crcl": {
    "line": "Regulated stablecoin issuer if agent commerce flips — vs rate sensitivity",
    "st": "부분확인",
    "src": "https://www.sec.gov/Archives/edgar/data/1876042/000187604226000246/augustepr-circle_q22026f.htm"
  },
  "qnt": {
    "line": "Quantum advantage flip is years out — tech lead vs timing",
    "st": "부분확인",
    "src": "https://www.quantinuum.com/press-releases/quantinuum-reports-second-quarter-2026-results"
  },
  "tem": {
    "line": "AI oncology data layer (Tempus) vs clinical data licensing growth (+36%)",
    "st": "부분확인",
    "src": "https://www.tempus.com/news/pr/tempus-reports-second-quarter-2026-results/"
  },
  "asts": {
    "line": "Phone-to-satellite broadband vs Starlink D2D — capital intensive flip",
    "st": "부분확인",
    "src": "https://www.sec.gov/Archives/edgar/data/1780312/000178031226000006/asts-20251231.htm"
  }
};
