#!/usr/bin/env python3
"""숨은 층 신호의 숫자 부분을 SEC 자료에서 뽑는다.
각 회사의 최근 연차보고서와 약 4년 전 연차보고서를 받아
 - 사람이 고른 낱말의 등장 횟수 (TERMS)
 - 연구개발·설비투자 매출 비율, 영업권/총자산 (XBRL 재무 자료)
 - XBRL 부문 항목 이름의 변화
를 out/hidden_facts.json 에 저장한다.

실행:  python3 scripts/hidden_layer/facts.py [id ...]
"""
import sys, os, re, json, datetime
sys.path.insert(0, os.path.dirname(__file__))
import sec
from companies import CO, HL_SET, TERMS

OUT = os.path.join(os.path.dirname(__file__), "out"); os.makedirs(OUT, exist_ok=True)


def count(txt, term):
    return len(re.findall(r"(?<![a-z])" + re.escape(term) + r"(?:s|es)?(?![a-z])", txt, flags=re.I))


def members(txt):
    return set(re.findall(r"[a-z]{6,}(?:segment|business)member", txt.lower()))


def near(d, flt):
    ks = [k for k in d if k <= flt and k > f"{int(flt[:4]) - 1}-00"]
    return ks[-1] if ks else None


def one(cid):
    sym, cik = CO[cid]
    ks = sec.filings(cik)
    if not ks:
        return None
    new = ks[-1]
    tgt = datetime.date.fromisoformat(new["filed"]).replace(year=int(new["filed"][:4]) - 4)
    old = min(ks, key=lambda k: abs((datetime.date.fromisoformat(k["filed"]) - tgt).days))
    r = dict(id=cid, tk=sym, new=new, old=old)
    tn, to = sec.text(new["url"]), sec.text(old["url"])
    r["terms"] = {t: [count(to, t), count(tn, t)] for t in TERMS.get(cid, [])}
    mo, mn = members(to), members(tn)
    r["seg_new"], r["seg_gone"] = sorted(mn - mo)[:6], sorted(mo - mn)[:6]
    try:
        f = sec.facts(cik)
        rev = sec.series(f, sec.REV); rd = sec.series(f, sec.RD); cp = sec.series(f, sec.CAPEX)
        gw = sec.inst(f, ["Goodwill"]); asset = sec.inst(f, ["Assets"])
        e1, e0 = near(rev, new["filed"]), near(rev, old["filed"])
        if not e1 or not e0:
            raise ValueError("매출 없음")
        ratio = lambda d, e: d[e] / rev[e] if d.get(e) is not None and rev.get(e) else None
        pct = lambda a, b: a / b if a and b else None
        r["xbrl"] = dict(fy_new=e1, fy_old=e0, rev_new=rev[e1], rev_old=rev[e0],
                         rd_new=ratio(rd, e1), rd_old=ratio(rd, e0), cx_new=ratio(cp, e1), cx_old=ratio(cp, e0),
                         gw_new=pct(gw.get(e1), asset.get(e1)), gw_old=pct(gw.get(e0), asset.get(e0)),
                         capex_new=cp.get(e1), capex_old=cp.get(e0))
    except Exception as e:
        r["xbrl"] = None
    return r


if __name__ == "__main__":
    ids = sys.argv[1:] or HL_SET
    res = {}
    for c in ids:
        try:
            res[c] = one(c)
        except Exception as e:
            res[c] = dict(id=c, err=str(e)[:80])
        x = res[c] or {}
        print(c, (x.get("old") or {}).get("rep"), (x.get("new") or {}).get("rep"), x.get("terms"), flush=True)
    json.dump(res, open(os.path.join(OUT, "hidden_facts.json"), "w"), ensure_ascii=False, indent=1)
