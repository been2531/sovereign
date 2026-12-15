#!/usr/bin/env python3
"""out/hidden_facts.json, out/expect.json, coding.py 를 합쳐 src/lens_data.js 안에
HIDDEN, HIDDEN_RETEST, ORIGIN, EXPECT 표를 넣는다. (표시 전용. 점수·구간·순위에 쓰지 않는다.)

실행:  python3 scripts/hidden_layer/build.py   그 뒤  python3 src/build.py
다시 실행하면 같은 자리의 블록만 바뀐다.
"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from companies import CO, HL_SET
import coding

ROOT = os.path.dirname(os.path.dirname(HERE))
LENS = os.path.join(ROOT, "src", "lens_data.js")
F = json.load(open(os.path.join(HERE, "out", "hidden_facts.json")))
E = json.load(open(os.path.join(HERE, "out", "expect.json")))
ASOF = "2026-10-04"
SIG = ["글", "공시 구조", "선투자", "인접 인수", "잠금", "초기 후원"]
CFACTS = "https://data.sec.gov/api/xbrl/companyfacts/CIK%010d.json"


def pc(x):
    return "-" if x is None else f"{x * 100:.0f}%"


def terms_text(t):
    return ", ".join(f"{k} {a}→{b}회" for k, (a, b) in t.items())


def s3_mech(x):
    b = x.get("xbrl")
    if not b:
        return "미확인", "재무 자료(XBRL)에서 매출 비율을 구하지 못했다.", ""
    if b["rev_old"] is None or b["rev_old"] < 1e8:
        return "미확인", "4년 전 매출이 작아 비율이 의미 없어 계산하지 않았다.", CFACTS % CO[x["id"]][1]
    if b["rev_new"] < 0.9 * b["rev_old"]:
        return "미확인", "매출이 줄어 비율만 오른 것이라 보지 않았다. 연구개발 %s→%s, 설비투자 %s→%s." % (
            pc(b["rd_old"]), pc(b["rd_new"]), pc(b["cx_old"]), pc(b["cx_new"])), CFACTS % CO[x["id"]][1]
    d = []
    for o, n in ((b["rd_old"], b["rd_new"]), (b["cx_old"], b["cx_new"])):
        if o is not None and n is not None:
            d.append(n - o)
    m = max(d) if d else None
    parts = []
    if b["rd_old"] is not None and b["rd_new"] is not None:
        parts.append(f"연구개발 {pc(b['rd_old'])}→{pc(b['rd_new'])}")
    if b["cx_old"] is not None and b["cx_new"] is not None:
        parts.append(f"설비투자 {pc(b['cx_old'])}→{pc(b['cx_new'])}")
    if m is None:
        return "미확인", "비교할 연구개발·설비투자 값이 한쪽 해에 없다.", CFACTS % CO[x["id"]][1]
    t = "매출 대비 " + ", ".join(parts) + "."
    st = "확인" if m >= 0.05 else ("부분확인" if m >= 0.03 else "미확인")
    if st == "미확인":
        t += " 3%p 이상 오르지 않았다."
    return st, t, CFACTS % CO[x["id"]][1]


def s4_mech(x):
    b = x.get("xbrl")
    src = CFACTS % CO[x["id"]][1]
    if not b or b["gw_new"] is None or b["gw_old"] is None:
        return "미확인", "영업권 자료를 비교하지 못했다.", src
    d = b["gw_new"] - b["gw_old"]
    t = f"영업권이 총자산의 {pc(b['gw_old'])}에서 {pc(b['gw_new'])}로 달라졌다."
    if d >= 0.05:
        return "부분확인", t + " 무엇을 샀는지는 읽지 않았다.", src
    return "미확인", t + " 5%p 이상 늘지 않았다.", src


def hidden_for(cid):
    x = F.get(cid)
    if not x or x.get("err") or not x.get("new"):
        return None
    new = x["new"]["url"]; rd = READ_ = coding.READ.get(cid)
    rows = []
    # 1 글
    if rd and "s1" in rd and x["terms"]:
        st = rd["s1"][0]
        t = "고른 낱말 4년 전→최근: " + terms_text(x["terms"]) + "."
        if st == "미확인":
            t += " 새 층을 가리키는 낱말이 늘지 않았다."
        rows.append([SIG[0], st, t, new])
    else:
        rows.append([SIG[0], "미확인", "새 층 낱말을 이번에 고르지 않았다.", new])
    # 2 공시 구조
    rows.append([SIG[1], *( (rd["s2"][0], rd["s2"][1], new) if rd and "s2" in rd else ("미확인", "이번에 읽지 않았다.", new) )])
    # 3 선투자
    if cid == "apld":
        b = x["xbrl"]
        rows.append([SIG[2], "확인", "설비투자가 %.2f억 달러에서 %.1f억 달러로 늘었다. 매출이 작았던 해라 비율은 쓰지 않았다." % (b["capex_old"] / 1e8, b["capex_new"] / 1e8), CFACTS % CO[cid][1]])
    elif rd and "s3" in rd:
        rows.append([SIG[2], rd["s3"][0], rd["s3"][1], CFACTS % CO[cid][1]])
    else:
        rows.append([SIG[2], *s3_mech(x | {"id": cid})])
    # 4 인접 인수
    if rd and "s4" in rd:
        rows.append([SIG[3], rd["s4"][0], rd["s4"][1], new])
    else:
        rows.append([SIG[3], *s4_mech(x | {"id": cid})])
    # 5 잠금
    rows.append([SIG[4], *( (rd["s5"][0], rd["s5"][1], new) if rd and "s5" in rd else ("미확인", "이번에 읽지 않았다.", new) )])
    # 6 초기 후원
    o = coding.ORIGIN.get(cid)
    if o:
        best = sorted(o["items"], key=lambda i: ["확인", "부분확인", "미확인"].index(i[3]))[0]
        rows.append([SIG[5], best[3], f"{best[1]} {best[2]}. {best[4]}", best[5]])
    else:
        rows.append([SIG[5], "미확인", "연차보고서 본문에서 In-Q-Tel·Founders Fund·Thiel 언급을 찾지 못했다. 투자자 이름은 보통 연차보고서에 없다.", new])
    for r in rows:
        r[2] = r[2].replace("  ", " ")
    n = sum(1 for r in rows if r[1] == "확인")
    fo, fn = x["old"]["rep"][:4], x["new"]["rep"][:4]
    return dict(yrs=f"{fo}→{fn}", read=bool(rd), n=n, sig=rows)


def js(name, obj, comment=""):
    out = [comment, f"const {name}={{"]
    for k, v in obj.items():
        out.append(f" {json.dumps(k)}:{json.dumps(v, ensure_ascii=False, separators=(',', ':'))},")
    out.append("};")
    return "\n".join(out)


def pos_mark(r):
    if r is None:
        return None
    r = max(0.0, r)
    if r <= 0.5:
        return round(r / 0.5 / 3, 3)
    if r <= 1.5:
        return round(1 / 3 + (r - 0.5) / 1.0 / 3, 3)
    return round(min(1.0, 2 / 3 + (min(r, 3.0) - 1.5) / 1.5 / 3), 3)


def expect_for(cid):
    r = E.get(cid)
    if not r:
        return None
    if r.get("blank"):
        return dict(tk=r["tk"], blank=r["blank"], asof=r["asof"])
    g, own = r["g"] * 100, r["own"] * 100
    cyc = r.get("cyclical")
    word = {"낮음": "기대가 낮아 보임", "보통": "기대가 보통으로 보임", "높음": "기대가 높아 보임"}[r["pos"]]
    t = f"지금 가격에 담긴 앞으로 10년 성장률은 연 약 {g:.0f}%. 지난 {r['own_years']}년 실제 매출은 연 {own:.0f}%."
    if cyc:
        t += " 경기를 타는 업종이라 이익은 최근 10년 평균 마진으로 잡았다."
    return dict(
        tk=r["tk"], asof=r["asof"], px_date=r["price_date"], px=r["price"],
        px_src="공개 시세(Yahoo 차트, 단서 수준)", fin_src=r["filing"], fy_end=r["fy_end"], stale_months=r["stale_months"],
        g=round(g, 1), g_lo=round(r["g_lo"] * 100, 1), g_hi=round(r["g_hi"] * 100, 1),
        own=round(own, 1), own_years=r["own_years"], cyclical=bool(cyc),
        ratio=r["ratio"], pos=r["pos"], mark=pos_mark(r["ratio"]), word=word,
        ev="부분확인", ev_why="재무는 SEC 자료, 가격은 단서 수준, 기준선은 아직 검증하지 못함", line=t,
        range=f"할인율을 1%p 낮추면 {r['g_hi'] * 100:.0f}%, 높이면 {r['g_lo'] * 100:.0f}%")


HEADER = """/* HLX-BEGIN: 숨은 층 6신호(HIDDEN, HIDDEN_RETEST, ORIGIN)와 가격 대비 기대(EXPECT). 표시 전용. 점수·구간·순위에 쓰지 않는다.
   만든 스크립트: scripts/hidden_layer/ (README.md 참고). 직접 고치지 말고 스크립트를 다시 돌릴 것.
   화면 필드 명세
   HIDDEN[id] = {yrs:'2021→2025', read:true|false(5개 중 사람이 읽은 신호가 있나), n:확인 수(6개 중), sig:[[신호이름, 상태, 한 문장, 출처URL] x6]}
     신호 순서: 글, 공시 구조, 선투자, 인접 인수, 잠금, 초기 후원. 상태는 확인/부분확인/미확인.
     표시 제안: n>=3 인 회사만 상세에 한 문장과 출처 링크. 목록에는 작은 글자 하나. 순위·구간에는 영향 없음.
   HIDDEN_RETEST = Palantir 2003~2010 같은 6신호 재시험. rows 형식은 HIDDEN.sig와 같음.
   ORIGIN[id] = {items:[[종류, 누구, 언제, 상태, 한 문장, 출처]], early:{v:예|아니오|모름, st, t, src}} (비상장 포함)
   EXPECT[id] = 숫자 회사: {g:담긴 10년 성장률%, g_lo/g_hi:할인율 +-1%p일 때, own:지난 실제 매출 성장률%, own_years, pos:낮음|보통|높음,
      mark:0~1(선 위 위치, 낮음 0~0.33, 보통 0.33~0.67, 높음 0.67~1), word, line:한 문장, asof, px_date, px, px_src:단서 수준, fin_src, ev:부분확인}
      빈칸 회사: {blank:사유, tk, asof}. 표에 없는 회사(비상장·해외 공시·상장 4년 미만)는 아무것도 보이지 않는다.
   마커 아래에 asof 날짜와 px_src를 작은 글자로 같이 보여 줄 것. 투자 권유가 아니다. */"""


def main():
    hidden = {}
    for cid in HL_SET:
        h = hidden_for(cid)
        if h:
            hidden[cid] = h
    retest = dict(coding.RETEST)
    origin = coding.ORIGIN
    expect = {cid: v for cid in CO if (v := expect_for(cid))}
    blk = "\n".join([HEADER,
                     js("HIDDEN", hidden), "const HIDDEN_RETEST=" + json.dumps(retest, ensure_ascii=False, separators=(",", ":")) + ";",
                     js("ORIGIN", origin), js("EXPECT", expect), "/* HLX-END */\n"])
    s = open(LENS).read()
    s = re.sub(r"/\* HLX-BEGIN.*?/\* HLX-END \*/\n", "", s, flags=re.S)
    i = s.index("/* ECO-BEGIN")
    s = s[:i] + blk + s[i:]
    open(LENS, "w").write(s)
    nums = sum(1 for v in expect.values() if "pos" in v)
    print("HIDDEN", len(hidden), "ORIGIN", len(origin), "EXPECT", len(expect), "numbers", nums)
    print("n>=3:", {k: v["n"] for k, v in hidden.items() if v["n"] >= 3})
    print("all n:", {k: v["n"] for k, v in hidden.items()})
    write_docs(hidden, origin, expect, retest)



def write_docs(hidden, origin, expect, retest):
    D = os.path.join(ROOT, "docs", "evidence_sources.md")
    L = ["<!-- HLX-SOURCES-BEGIN -->", "---", "", "# 숨은 층 6신호와 가격 대비 기대 출처 (2026-10-04)", "",
         "> 표시 전용 표다. 점수·구간·순위에 쓰지 않고, 투자 권유가 아니다. 1차 출처(SEC 공시, 연방 계약 기록, 회사·In-Q-Tel 공식 발표)를 우선했고 언론·정리 사이트는 부분확인까지만 올렸다.",
         "> 판정 기준: 확인은 공시나 공식 기록에 사실로 적힌 것. 부분확인은 언론·정리 자료이거나 범위가 좁은 것. 미확인은 찾지 못했거나 이번에 읽지 않은 것이다.",
         "> 재현: `python3 scripts/hidden_layer/facts.py`, `expect.py`, `build.py` 순서로 돌린다. 자세한 단계는 scripts/hidden_layer/README.md.", "",
         "## 6번째 신호: 초기 후원 (ORIGIN)", ""]
    for cid, o in origin.items():
        L += [f"### {cid}", "", "| 축 | 주장 | URL | 열람일 | 판정 |", "|---|---|---|---|---|"]
        for k, who, when, st, t, src in o["items"]:
            L.append(f"| {k} | {who} {when}: {t} | {src} | 2026-10-04 | {st} |")
        e = o["early"]
        L.append(f"| 매출 전이었나 ({e['v']}) | {e['t']} | {e['src'] or '출처 없음'} | 2026-10-04 | {e['st']} |")
        L.append("")
    L += ["### Palantir 2003~2010 재시험 (HIDDEN_RETEST)", "", "| 신호 | 주장 | URL | 열람일 | 판정 |", "|---|---|---|---|---|"]
    for n, st, t, src in retest["rows"]:
        L.append(f"| {n} | {t} | {src or '출처 없음'} | 2026-10-04 | {st} |")
    L += ["", retest["note"], "", retest["sec_note"], "",
          "참고 주소: SEC 제출 목록 https://data.sec.gov/submissions/CIK0001321655.json 에서 Form D(REGDEX 포함)는 2005-03-22부터 2010년까지 열 건 넘게 있다. 종이 서류라 내용은 읽지 못했다(날짜만 확인).",
          "In-Q-Tel 소개: https://www.iqt.org/about", "",
          "## 5신호 표 (HIDDEN): 확인·부분확인 근거만 (미확인은 줄을 적지 않음)", ""]
    for cid, h in hidden.items():
        rows = [r for r in h["sig"] if r[1] != "미확인"]
        if not rows:
            continue
        L += [f"### {cid}", "", "| 축 | 주장 | URL | 열람일 | 판정 |", "|---|---|---|---|---|"]
        for n, st, t, src in rows:
            L.append(f"| {n} | {t} | {src} | 2026-10-04 | {st} |")
        L.append("")
    L += ["## 가격 대비 기대 (EXPECT)", "",
          "가격은 Yahoo Finance 차트 공개 주소(https://query1.finance.yahoo.com/v8/finance/chart/{티커})의 종가다. 비공식 자료라 단서 수준이다. 재무는 SEC 재무 자료(https://data.sec.gov/api/xbrl/companyfacts/CIK##########.json)와 아래 연차보고서다.", "",
          "| 회사 | 기준일 | 결과 | 연차보고서 URL | 판정 |", "|---|---|---|---|---|"]
    for cid, v in expect.items():
        if "pos" in v:
            L.append(f"| {cid} | {v['asof']} | 담긴 {v['g']:.0f}% / 실제 {v['own']:.0f}% / {v['pos']} | {v['fin_src']} | 부분확인 |")
    L += ["", "빈칸으로 둔 회사와 이유:", ""]
    for cid, v in expect.items():
        if "blank" in v:
            L.append(f"- {cid}: {v['blank']}")
    L += ["", "<!-- HLX-SOURCES-END -->", ""]
    t = open(D).read()
    t = re.sub(r"\n?<!-- HLX-SOURCES-BEGIN -->.*?<!-- HLX-SOURCES-END -->\n?", "\n", t, flags=re.S)
    i = t.index("<!-- R4-SOURCES-BEGIN -->")
    t = t[:i] + "\n".join(L) + "\n" + t[i:]
    open(D, "w").write(t)


if __name__ == "__main__":
    main()
