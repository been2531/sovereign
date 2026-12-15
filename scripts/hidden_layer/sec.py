"""SEC·가격 불러오기 도우미. 공개 주소만 쓴다.
- SEC 제출 목록과 재무 자료: data.sec.gov (User-Agent에 연락처를 적어야 막히지 않는다)
- 본문: www.sec.gov/Archives (같은 조건)
- 주가: Yahoo Finance 차트 공개 주소(비공식, 1차 출처 아님)
"""
import subprocess, json, datetime, re, html, os, time

UA = "Mozilla/5.0 (compatible; thiel-dashboard/1.0; research@localhost)"
UA_API = "thiel-dashboard research@localhost"
CACHE = os.environ.get("HL_CACHE", "/tmp/hl_cache")
os.makedirs(CACHE, exist_ok=True)


def _curl(url, ua=UA_API, timeout=60):
    for i in range(3):
        r = subprocess.run(["curl", "-s", "-m", str(timeout), "--compressed", "-L", "-A", ua, url],
                           capture_output=True).stdout
        if r:
            return r
        time.sleep(1.5)
    return b""


def get_json(url):
    return json.loads(_curl(url))


def filings(cik, forms=("10-K", "10-K405", "20-F")):
    j = get_json(f"https://data.sec.gov/submissions/CIK{int(cik):010d}.json")
    blocks = [j["filings"]["recent"]] + [get_json("https://data.sec.gov/submissions/" + f["name"])
                                          for f in j["filings"].get("files", [])]
    out = []
    for r in blocks:
        for i, f in enumerate(r["form"]):
            if f in forms:
                acc = r["accessionNumber"][i].replace("-", "")
                out.append(dict(form=f, filed=r["filingDate"][i], rep=r["reportDate"][i],
                                url=f"https://www.sec.gov/Archives/edgar/data/{int(cik)}/{acc}/{r['primaryDocument'][i]}"))
    return sorted(out, key=lambda x: x["filed"])


def text(url):
    """공시 본문을 글자만 남겨 캐시에 저장하고 돌려준다."""
    p = os.path.join(CACHE, re.sub(r"[^A-Za-z0-9]", "_", url)[-120:] + ".txt")
    if os.path.exists(p) and os.path.getsize(p) > 20000:
        return open(p, errors="ignore").read()
    s = _curl(url, UA, 120).decode("utf8", "ignore")
    s = re.sub(r"(?is)<(script|style).*?</\1>", "", s)
    s = re.sub(r"(?i)<br\s*/?>|</p>|</div>|</tr>|</li>|</h\d>", "\n", s)
    s = re.sub(r"(?s)<[^>]+>", " ", s)
    s = html.unescape(s)
    s = re.sub(r"[ \t\xa0]+", " ", s)
    s = re.sub(r"\n\s*\n+", "\n", s)
    open(p, "w").write(s)
    return s


def facts(cik):
    return get_json(f"https://data.sec.gov/api/xbrl/companyfacts/CIK{int(cik):010d}.json")


REV = ["Revenues", "RevenueFromContractWithCustomerExcludingAssessedTax", "SalesRevenueNet",
       "RevenueFromContractWithCustomerIncludingAssessedTax"]
OCF = ["NetCashProvidedByUsedInOperatingActivities"]
CAPEX = ["PaymentsToAcquirePropertyPlantAndEquipment", "PaymentsToAcquireProductiveAssets",
         "PaymentsForCapitalImprovements", "PaymentsToAcquireOtherPropertyPlantAndEquipment"]
SBC = ["ShareBasedCompensation", "AllocatedShareBasedCompensationExpense"]
RD = ["ResearchAndDevelopmentExpense", "ResearchAndDevelopmentExpenseExcludingAcquiredInProcessCost"]
FORMS = ("10-K", "10-K/A", "20-F")


def series(f, tags, upto="9999-12-31"):
    """연간(약 1년) 값. 태그가 여러 개면 앞 태그를 우선하고 빠진 해를 뒤 태그로 채운다."""
    res = {}
    for t in tags:
        d = f["facts"].get("us-gaap", {}).get(t)
        if not d:
            continue
        cur = {}
        for x in d["units"].get("USD", []):
            if x.get("form") not in FORMS or "start" not in x or x["filed"] > upto:
                continue
            s = datetime.date.fromisoformat(x["start"]); e = datetime.date.fromisoformat(x["end"])
            if not 340 <= (e - s).days <= 380:
                continue
            if x["end"] not in cur or x["filed"] > cur[x["end"]][1]:
                cur[x["end"]] = (x["val"], x["filed"])
        for k, v in cur.items():
            res.setdefault(k, v[0])
    return dict(sorted(res.items()))


def inst(f, tags, upto="9999-12-31"):
    res = {}
    for t in tags:
        d = f["facts"].get("us-gaap", {}).get(t)
        if not d:
            continue
        cur = {}
        for x in d["units"].get("USD", []):
            if x.get("form") not in FORMS or x["filed"] > upto:
                continue
            if x["end"] not in cur or x["filed"] > cur[x["end"]][1]:
                cur[x["end"]] = (x["val"], x["filed"])
        for k, v in cur.items():
            res.setdefault(k, v[0])
    return dict(sorted(res.items()))


def shares(f, upto):
    d = f["facts"].get("dei", {}).get("EntityCommonStockSharesOutstanding")
    if d:
        rows = [x for x in d["units"]["shares"] if x.get("form") in FORMS and x["filed"] <= upto]
        if rows:
            mx = max(x["filed"] for x in rows)
            return sum({x["end"] + str(x["val"]): x["val"] for x in rows if x["filed"] == mx}.values()), "표지 주식 수"
    for tg in ("WeightedAverageNumberOfSharesOutstandingBasic", "CommonStockSharesOutstanding"):
        d = f["facts"].get("us-gaap", {}).get(tg)
        if d:
            rows = [x for x in d["units"]["shares"] if x["filed"] <= upto and x.get("form") in FORMS]
            if rows:
                e = max(x["end"] for x in rows)
                return max(x["val"] for x in rows if x["end"] == e), "가중평균 주식 수"
    return None, None


def price(sym, date):
    """date 이하의 마지막 거래일 종가(분할 반영). (날짜, 값) 또는 None."""
    d = datetime.date.fromisoformat(date)
    p1 = int(datetime.datetime(d.year, d.month, d.day).timestamp()) - 86400 * 10
    r = _curl(f"https://query1.finance.yahoo.com/v8/finance/chart/{sym}?period1={p1}&period2={p1 + 86400 * 14}&interval=1d", "Mozilla/5.0", 40)
    try:
        j = json.loads(r)["chart"]["result"][0]
    except Exception:
        return None
    best = None
    for t, c in zip(j["timestamp"], j["indicators"]["quote"][0]["close"]):
        dd = datetime.date.fromtimestamp(t)
        if dd <= d and c:
            best = (str(dd), c)
    return best


def split_factor(sym, date):
    """date 이후 누적 주식 분할 배수(그날의 주식 수에 곱하면 오늘 기준)."""
    d = datetime.date.fromisoformat(date)
    p1 = int(datetime.datetime(d.year, d.month, d.day).timestamp())
    r = _curl(f"https://query1.finance.yahoo.com/v8/finance/chart/{sym}?period1={p1}&period2={p1 + 86400 * 365 * 12}&interval=1mo&events=split", "Mozilla/5.0", 40)
    try:
        ev = json.loads(r)["chart"]["result"][0].get("events", {}).get("splits", {})
    except Exception:
        return 1.0
    f = 1.0
    for v in ev.values():
        f *= v["numerator"] / v["denominator"]
    return f


def implied_growth(ev, base, r=0.09, tg=0.03, n=10):
    """10년 동안 연 g로 커지고 그 뒤 tg로 영구 성장한다고 할 때 기업가치와 같아지는 g."""
    if base <= 0:
        return None

    def pv(g):
        s = 0.0; f = base
        for t in range(1, n + 1):
            f *= 1 + g
            s += f / (1 + r) ** t
        return s + f * (1 + tg) / (r - tg) / (1 + r) ** n
    lo, hi = -0.5, 3.0
    if pv(lo) > ev:
        return lo
    if pv(hi) < ev:
        return hi
    for _ in range(60):
        m = (lo + hi) / 2
        if pv(m) < ev:
            lo = m
        else:
            hi = m
    return (lo + hi) / 2
