#!/usr/bin/env python3
"""scripts/sec_val.py 계산 단위 시험 (네트워크 없음)."""
import importlib.util, sys
from pathlib import Path
spec = importlib.util.spec_from_file_location("sv", Path(__file__).with_name("sec_val.py"))
sv = importlib.util.module_from_spec(spec); spec.loader.exec_module(sv)
fails = 0
def ok(name, cond, d=""):
    global fails
    print(("PASS " if cond else "FAIL ") + name, d)
    fails += 0 if cond else 1

# TTM = 연간 + 올해 누적 − 작년 같은 누적
rows = [
    {"start": "2025-01-01", "end": "2025-12-31", "val": 100, "accn": "a", "filed": "2026-02-01", "form": "10-K"},
    {"start": "2025-01-01", "end": "2025-06-30", "val": 40, "accn": "b", "filed": "2025-08-01", "form": "10-Q"},
    {"start": "2026-01-01", "end": "2026-06-30", "val": 60, "accn": "c", "filed": "2026-08-01", "form": "10-Q"},
    {"start": "2026-04-01", "end": "2026-06-30", "val": 35, "accn": "c", "filed": "2026-08-01", "form": "10-Q"},
]
t = sv.ttm(rows)
ok("ttm FY+YTD-prevYTD", t and t["v"] == 120 and t["end"] == "2026-06-30", t)
ok("ttm FY only", sv.ttm(rows[:1])["v"] == 100)
ok("ttm 짝 없으면 None", sv.ttm(rows[2:]) is None)

# 표지 클래스 합산 (같은 contextRef 중복은 한 번만, scale 반영)
html = ('<ix:nonFraction name="dei:EntityCommonStockSharesOutstanding" contextRef="A" unitRef="shares" decimals="INF">2,000,000</ix:nonFraction>'
        '<ix:nonFraction contextRef="B" name="dei:EntityCommonStockSharesOutstanding" scale="3">97,000</ix:nonFraction>'
        '<ix:nonFraction name="dei:EntityCommonStockSharesOutstanding" contextRef="A">2,000,000</ix:nonFraction>'
        '<ix:nonFraction name="us-gaap:Revenues" contextRef="A">5</ix:nonFraction>')
tot, n = sv.sum_cover(html)
ok("cover 클래스 합산", tot == 2_000_000 + 97_000_000 and n == 2, (tot, n))

# compute: 표지(dei) 다중 클래스 같은 공시 합산 · 현금+단기+장기 · 차입 · ADR 비율
s = {"dei": {"sh": [{"end": "2026-08-01", "val": 10, "accn": "x", "filed": "2026-08-05", "form": "10-Q"},
                    {"end": "2026-08-01", "val": 5, "accn": "x", "filed": "2026-08-05", "form": "10-Q"}]},
     "us-gaap": {"CashAndCashEquivalentsAtCarryingValue": [{"end": "2026-06-30", "val": 100, "accn": "x", "filed": "2026-08-05", "form": "10-Q"}],
                 "MarketableSecuritiesCurrent": [{"end": "2026-06-30", "val": 50}],
                 "AvailableForSaleSecuritiesDebtSecuritiesCurrent": [{"end": "2026-06-30", "val": 50}],
                 "MarketableSecuritiesNoncurrent": [{"end": "2026-06-30", "val": 20}],
                 "LongTermDebtNoncurrent": [{"end": "2026-06-30", "val": 30}],
                 "LongTermDebtCurrent": [{"end": "2026-06-30", "val": 5}],
                 "Revenues": rows,
                 "NetCashProvidedByUsedInOperatingActivities": [dict(r, val=-r["val"]) for r in rows]},
     "ifrs-full": {}}
o = sv.compute(s, "ABC")
ok("주식 수 클래스 합산", o["sh"] == 15 and o["shN"] == 2, o.get("sh"))
ok("현금·투자 중복 없이", o["cash"] == 100 and o["sti"] == 50 and o["lti"] == 20, (o["cash"], o["sti"], o["lti"]))
ok("차입 = 비유동+유동", o["debt"] == 35, o["debt"])
ok("매출·OCF TTM", o["rev"] == 120 and o["ocf"] == -120, (o["rev"], o["ocf"]))
o2 = sv.compute(s, "TSM")
ok("ADR 비율", o2["sh"] == 3 and o2["adr"] == 5, o2["sh"])
# IFRS 대체
s3 = {"dei": {}, "us-gaap": {}, "ifrs-full": {"CashAndCashEquivalents": [{"end": "2025-12-31", "val": 7, "accn": "y", "filed": "2026-04-01", "form": "20-F"}]}}
o3 = sv.compute(s3, "FOO")
ok("IFRS 현금 + 표시", o3.get("cash") == 7 and o3.get("ifrs") == 1 and o3.get("debtNa") == 1, o3)

# 일회성 비용: 최근 분기만, 범주별 최대 하나, SBC 제외
s = {"us-gaap": {
  "RestructuringCharges": [{"start": "2026-04-01", "end": "2026-06-30", "val": 150, "accn": "q2"}, {"start": "2026-01-01", "end": "2026-03-31", "val": 9, "accn": "q1"}],
  "SeveranceCosts1": [{"start": "2026-04-01", "end": "2026-06-30", "val": 20, "accn": "q2"}],
  "ShareBasedCompensation": [{"start": "2026-04-01", "end": "2026-06-30", "val": 500, "accn": "q2"}],
  "GoodwillImpairmentLoss": [{"start": "2026-01-01", "end": "2026-06-30", "val": 70, "accn": "h1"}]}}
o = sv.one_time(s)
ok("일회성 최근 분기·범주 최대·SBC 제외", o and o["end"] == "2026-06-30" and o["sum"] == 150 and len(o["items"]) == 1, o)
ok("SBC 태그는 일회성 목록에 없음", all("ShareBased" not in t for v in sv.T_ONE.values() for t in v))
sys.exit(1 if fails else 0)
