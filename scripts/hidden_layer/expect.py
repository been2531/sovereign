#!/usr/bin/env python3
"""EXPECT: 지금 가격에 담긴 앞으로 10년 성장률(역산)과 지난 실제 성장률을 나란히 놓는다.
점수·순위·구간에 넣지 않는다. 투자 권유가 아니다.

실행:  python3 scripts/hidden_layer/expect.py [기준일 YYYY-MM-DD] [id ...]
출력:  scripts/hidden_layer/out/expect.json

방법 (미리 정해 둔 값, 검증되지 않음)
1) 시가총액 = 기준일 종가 x 주식 수(최근 10-K 표지, 분할 반영)
2) 기업가치 = 시가총액 + 차입 - 현금과 단기투자 (최근 10-K)
3) 벌어들이는 힘 = 영업현금흐름 - 설비투자 - 주식보상비
   - 매출이 한 해 25% 넘게 줄어든 적이 있으면(경기 탐) 최근 10년 평균 마진 x 최근 매출
4) 할인율 9%, 10년 뒤 영구 성장 3%로 두고, 기업가치와 같아지는 연 성장률 g를 푼다
5) 비교 기준 = 지난 3년 매출 연평균 성장률(경기 탐 회사는 10년)
6) 위치 = g / max(기준, 3%).  0.5 미만 낮음, 1.5 이하 보통, 초과 높음
빈칸: 벌어들이는 힘이 0 이하, 금융, 설비투자가 매출의 절반 이상, 자료 부족,
      최근 결산이 12개월보다 오래됨, 분사로 과거 매출을 같은 기준으로 볼 수 없음
"""
import sys, json, os, statistics, datetime
sys.path.insert(0, os.path.dirname(__file__))
import sec
from companies import CO, FINANCIAL, STRUCTURAL

OUT = os.path.join(os.path.dirname(__file__), "out")
os.makedirs(OUT, exist_ok=True)
DISCOUNT, TERM_G, YEARS = 0.09, 0.03, 10


def cagr(a, b, n):
    if a is None or b is None or a <= 0 or b <= 0 or n <= 0:
        return None
    return (b / a) ** (1 / n) - 1


def calc(cid, asof):
    sym, cik = CO[cid]
    r = dict(id=cid, tk=sym, asof=asof, blank=None)
    if cid in FINANCIAL:
        r["blank"] = "금융업이라 고객 돈이 섞여 있어 계산하지 않음"; return r
    f = sec.facts(cik)
    fl = [x for x in sec.filings(cik) if x["filed"] <= asof]
    if not fl:
        r["blank"] = "SEC 10-K를 찾지 못함"; return r
    last = fl[-1]; upto = last["filed"]
    r["filing"] = last["url"]; r["fy_end"] = last["rep"]
    months = (datetime.date.fromisoformat(asof) - datetime.date.fromisoformat(last["rep"])).days / 30.4
    r["stale_months"] = round(months, 1)
    if cid in STRUCTURAL:
        r["blank"] = STRUCTURAL[cid]; return r
    if months > 12:
        r["blank"] = "최근 결산이 12개월보다 오래돼 계산하지 않음"; return r
    rev = sec.series(f, sec.REV, upto)
    ocf = sec.series(f, sec.OCF, upto); cpx = sec.series(f, sec.CAPEX, upto); sbc = sec.series(f, sec.SBC, upto)
    ends = [e for e in rev if e <= last["rep"]]
    if len(ends) < 4 or last["rep"] not in rev:
        r["blank"] = "매출 4년치 자료가 없음"; return r
    e0 = ends[-1]
    r["rev"] = rev[e0]
    yoy = [rev[ends[i]] / rev[ends[i - 1]] - 1 for i in range(max(1, len(ends) - 10), len(ends)) if rev[ends[i - 1]] > 0]
    worst = min(yoy) if yoy else 0
    r["worst_yoy"] = round(worst, 3)
    cyc = worst <= -0.25
    r["cyclical"] = cyc
    n_own = 10 if cyc else 3
    n_own = min(n_own, len(ends) - 1)
    r["own"] = cagr(rev[ends[-1 - n_own]], rev[e0], n_own)
    r["own_years"] = n_own
    if e0 not in ocf or e0 not in cpx:
        r["blank"] = "현금흐름 또는 설비투자 자료가 없음"; return r
    s0 = sbc.get(e0, 0)
    fcf = ocf[e0] - cpx[e0] - s0
    r.update(ocf=ocf[e0], capex=cpx[e0], sbc=s0, fcf_adj=fcf)
    if cpx[e0] >= 0.5 * rev[e0]:
        r["blank"] = "설비투자가 매출의 절반 이상이라 지금 번 돈으로 계산하지 않음"; return r
    base = fcf
    if cyc:
        ms = [(ocf[e] - cpx.get(e, 0) - sbc.get(e, 0)) / rev[e] for e in ends[-10:] if e in ocf and rev[e] > 0]
        med = statistics.median(ms)
        r["median_margin"] = round(med, 3)
        base = med * rev[e0]
    if base <= 0:
        r["blank"] = "주식보상비까지 빼면 벌어들이는 힘이 0 이하"; return r
    px = sec.price(sym, asof)
    sh, shsrc = sec.shares(f, asof)
    if not px or not sh:
        r["blank"] = "가격 또는 주식 수를 얻지 못함"; return r
    pdate, pv = px
    # 표지 주식 수는 제출일 기준이므로 그 뒤 분할만 곱한다
    sf = sec.split_factor(sym, upto)
    mcap = pv * sh * sf
    cash, cash_tags = None, None
    one = sec.inst(f, ["CashCashEquivalentsAndShortTermInvestments"], upto).get(e0)
    if one is not None:
        cash, cash_tags = one, ["CashCashEquivalentsAndShortTermInvestments"]
    else:
        base_c = sec.inst(f, ["CashAndCashEquivalentsAtCarryingValue"], upto).get(e0)
        if base_c is None:
            base_c = sec.inst(f, ["CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents"], upto).get(e0)
            cash_tags = ["CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents"]
        else:
            cash_tags = ["CashAndCashEquivalentsAtCarryingValue"]
        if base_c is not None:
            cash = base_c
            for t in ("ShortTermInvestments", "MarketableSecuritiesCurrent", "AvailableForSaleSecuritiesDebtSecuritiesCurrent"):
                v = sec.inst(f, [t], upto).get(e0)
                if v:
                    cash += v; cash_tags.append(t)
    debt, debt_tags = None, None
    for chain in (["LongTermDebt"], ["LongTermDebtNoncurrent", "LongTermDebtCurrent"],
                  ["DebtLongtermAndShorttermCombinedAmount"],
                  ["LongTermDebtAndCapitalLeaseObligationsIncludingCurrentMaturities"],
                  ["LongTermDebtAndCapitalLeaseObligations", "LongTermDebtCurrent"],
                  ["ConvertibleNotesPayable"], ["LongTermDebtFairValue"], ["ShortTermBorrowings"]):
        vals = [sec.inst(f, [t], upto).get(e0) for t in chain]
        if vals[0] is not None:
            debt = sum(v or 0 for v in vals); debt_tags = chain; break
    if cash is None:
        r["blank"] = "현금 자료를 읽지 못함"; return r
    if debt is None:
        debt = 0; debt_tags = ["없음(태그 없음, 0으로 둠)"]
    evv = mcap + debt - cash
    r.update(price_date=pdate, price=round(pv, 2), shares=sh, shares_src=shsrc, split_factor=sf,
             mcap=mcap, cash=cash, debt=debt, cash_tags=cash_tags, debt_tags=debt_tags, ev=evv)
    if evv <= 0:
        r["blank"] = "현금이 시가총액보다 커서 계산하지 않음"; return r
    g = sec.implied_growth(evv, base, DISCOUNT, TERM_G, YEARS)
    r["g"] = g
    r["g_hi"] = sec.implied_growth(evv, base, DISCOUNT - 0.01, TERM_G, YEARS)  # 할인율 1%p 낮출 때
    r["g_lo"] = sec.implied_growth(evv, base, DISCOUNT + 0.01, TERM_G, YEARS)  # 할인율 1%p 높일 때
    if r["own"] is None:
        r["blank"] = "지난 성장률을 구할 수 없음"; return r
    ratio = g / max(r["own"], 0.03)
    r["ratio"] = round(ratio, 2)
    r["pos"] = "낮음" if ratio < 0.5 else ("보통" if ratio <= 1.5 else "높음")
    return r


if __name__ == "__main__":
    asof = sys.argv[1] if len(sys.argv) > 1 else "2026-10-02"
    ids = sys.argv[2:] or [c for c in CO if c not in ("tsmc", "asml", "nokia", "inkt", "tem", "sndk")]
    path = os.path.join(OUT, "expect.json")
    res = json.load(open(path)) if sys.argv[2:] and os.path.exists(path) else {}
    for c in ids:
        try:
            res[c] = calc(c, asof)
        except Exception as e:
            res[c] = dict(id=c, tk=CO[c][0], asof=asof, blank="계산 중 오류: " + str(e)[:60])
        x = res[c]
        print(c, x.get("pos"), x.get("g") and round(x["g"], 3), x.get("own") and round(x["own"], 3), x.get("blank") or "", flush=True)
    json.dump(res, open(path, "w"), ensure_ascii=False, indent=1)
