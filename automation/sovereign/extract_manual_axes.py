#!/usr/bin/env python3
"""수기 5축 스냅샷 생성기 — `src/lens_data.js`·`src/app.js`·`src/scores_snapshot.json`에서
파이프라인용 `manual_axes.json`을 뽑는다.

읽는 것만 한다. 숫자를 지어내지 않는다. 판정 규칙은 `docs/philosophy.md` §2와
`src/app.js`의 같은 이름 함수에서 그대로 가져온다(아래 각 함수 주석에 원본 위치).
규칙이 바뀌면 이 파일의 규칙도 함께 고쳐야 한다 — 스냅샷은 생성 시점 기준이다.

    python3 -m automation.sovereign.extract_manual_axes

출력: `automation/sovereign/manual_axes.json`
  {"meta": {...}, "tickers": {티커: {축: {"status", "why", "src", ...}}}}

기본 범위는 현행 `verdicts.json` 80종 + `--extra`로 지정한 종목(기본 ONDS,
퍼널에서 빠졌지만 회귀 픽스처에 있음)이다. 수기 판정 전체가 필요하면
`--all`을 쓴다. 범위를 좁히는 이유는 스냅샷을 사람이 검토할 수 있게 하기
위해서다. 퍼널이 바뀌어 새 종목이 들어오면 추출기를 다시 돌린다.

매핑 규칙(요약 — 자세한 근거는 `docs/manual_axes_coverage_2026-12-10.md`):
- network: N8 스냅샷 백분위. 75↑ 확인, 0 초과·75 미만 부분확인, 0이면 그래프 밖 →
  미확인(`src/app.js` NET_OK·`netAccessAll`의 outside 정의).
- secret: claim이 철학 가점. screen이 out/hold이면 분모에서 제외 → not_computed로
  기록하고, screen이 in일 때만 claim 상태를 쓴다.
- para: a·b·c 3칸 모두 있으면 확인, 1~2칸 부분확인. 조립·M&A 내러티브만으로
  3칸을 채운 곳은 부분확인 상한(`paraAxisSt`). SLOT_PRIMARY 종목은 1차 출처가
  없으면 확인→부분확인(`gateConfirm`).
- lead: RULES.md "리더 = 판뒤집기 창업자만". 판뒤집기 창업자(Musk·Huang·Karp·
  Luckey)가 이끄는 회사만 FOUNDER 판정을 점수로 쓰고, 그 밖은 FOUNDER 판정이
  있어도 리더 0점이다. 0점은 전용 상태 "0점"(값 0.0, 분모 포함)으로 기록한다.
  확인된 약함인 "불리"와 라벨이 다르다(수학은 같다). `src/app.js`
  `leadAxisFromFounder`·`score8`의 zero 처리와 같은 수학이다.
- ai: AIACC st를 그대로 쓴다.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(__file__).resolve().with_name("manual_axes.json")

# `src/app.js`와 같은 값이다. app.js에서 읽어오지 않고 여기에 적는 이유는
# 스냅샷 생성 규칙을 한 파일에서 볼 수 있게 하기 위해서다. 바뀌면 app.js와
# 함께 고친다.
LEAD_FLIP_CO = {"spacex", "palantir", "nvidia", "tesla", "anduril"}
LEAD_FLIP_ALSO = {"neuralink", "boring", "erebor"}
PARA_BOARD_FLIP = {"spacex", "palantir", "nvidia", "tesla", "anduril"}
# src/app.js PARA_ASSEMBLY_RE와 같은 패턴이다.
PARA_ASSEMBLY_RE = re.compile(
    r"Systems-of-Systems|조립한다고|조립\(|인수 집중|을 붙이|를 붙임|M&A|acquisition spree",
    re.I,
)
NET_OK = 75

# src/app.js isPrimarySrc와 같은 분류다. 1차 출처 = 정부·SEC 공시, 회사 IR·보도.
_PRIMARY_RE = re.compile(
    r"sec\.gov|usaspending|\.mil\b|defense\.gov|sam\.gov|\.gov/|\.gov$|energy\.gov"
    r"|nasa\.gov|federalregister|govinfo|congress\.gov|dart\.fss|opendart|kind\.krx"
)
_SECONDARY_RE = re.compile(
    r"wikipedia|techcrunch|reuters|bloomberg|cnbc|wsj|ft\.com|forbes|businessinsider"
    r"|wired|theinformation|axios|semafor|breakingdefense|defensenews|defensescoop"
    r"|spacenews|theverge|nytimes|washingtonpost|joongang|koreajoongang|chosun|hankyung"
    r"|mk\.co|yna\.co|news1|newsis|bbc\.|cnn\.|yahoo\.|marketwatch|seekingalpha|barrons"
    r"|investopedia|medium\.com|substack|twitter\.|https?://x\.com|youtube|reddit"
)
_COMPANY_RE = re.compile(
    r"investor|newsroom|/news/|news\.|/press|prnewswire|businesswire|globenewswire"
    r"|/ir/|/ir\b|ir\.|redcatholdings|bigbear\.ai|palladyneai|/investors"
    r"|samsungsemiconductor\.com|skhynix\.com|anduril\.com|voyagertechnologies\.com"
    r"|nebius\.com|centrusenergy\.com|asml\.com|samsung\.com/global|hadrian\.co"
    r"|substrate\.com|anellophotonics\.com|openlightphotonics\.com|generalcatalyst\.com"
    r"|towersemi\.com|armada\.ai|x-energy\.com|varda\.com|nominal\.io|figure\.ai"
    r"|saronic\.com|gevernova\.com|generalmatter\.com|archer\.com"
)


WHY_MAX = 220  # 스냅샷 why는 표시용 짧은 근거다. 전문은 원본 파일에 있다.


def short_why(text: str) -> str:
    """why를 표시용 길이로 줄인다. 전문은 src 링크와 원본 파일에 있다."""
    text = (text or "").strip()
    if len(text) <= WHY_MAX:
        return text
    cut = text[:WHY_MAX].rsplit(" ", 1)[0]
    return cut + " …"


def src_kind(u: str | None) -> str:
    if not u:
        return "none"
    u = str(u)
    if not re.match(r"https?://", u):
        return "nonurl"
    if _PRIMARY_RE.search(u):
        return "primary_gov"
    if _SECONDARY_RE.search(u):
        return "secondary"
    if _COMPANY_RE.search(u):
        return "company"
    return "other"


def is_primary_src(u: str | None) -> bool:
    return src_kind(u) in {"primary_gov", "company", "company_pr_wire"}


# ────────────────────────────────────────────────────────── JS 텍스트 읽기

def _js_string(s: str, i: int) -> tuple[str, int]:
    """i가 가리키는 따옴표에서 시작하는 JS 문자열을 읽는다."""
    q = s[i]
    j = i + 1
    out = []
    while j < len(s):
        ch = s[j]
        if ch == "\\" and j + 1 < len(s):
            out.append(s[j + 1])
            j += 2
            continue
        if ch == q:
            return "".join(out), j + 1
        out.append(ch)
        j += 1
    raise ValueError("unterminated string")


def parse_js_object(body: str) -> dict:
    """`key:{...}, key:'...', ...` 형태의 JS 객체 본문을 dict로 읽는다.

    값은 중첩 객체(dict)·문자열(str)·null만 다룬다. 다른 리터럴이 나오면
    원문을 그대로 문자열로 둔다.
    """
    out: dict = {}
    i, n = 0, len(body)
    while i < n:
        m = re.compile(r"\s*([A-Za-z0-9_]+)\s*:").match(body, i)
        if not m:
            i += 1
            continue
        key = m.group(1)
        i = m.end()
        while i < n and body[i] in " \t":
            i += 1
        if i >= n:
            break
        if body[i] == "{":
            depth, j, q = 0, i, None
            while j < n:
                ch = body[j]
                if q:
                    if ch == "\\":
                        j += 2
                        continue
                    if ch == q:
                        q = None
                else:
                    if ch in "'\"":
                        q = ch
                    elif ch == "{":
                        depth += 1
                    elif ch == "}":
                        depth -= 1
                        if depth == 0:
                            break
                j += 1
            out[key] = parse_js_object(body[i + 1:j])
            i = j + 1
        elif body[i] in "'\"":
            val, i = _js_string(body, i)
            out[key] = val
        elif body.startswith("null", i):
            out[key] = None
            i += 4
        else:
            m2 = re.compile(r"[^,}\n]+").match(body, i)
            out[key] = m2.group(0).strip() if m2 else ""
            i = m2.end() if m2 else i + 1
        while i < n and body[i] in " \t\r\n,":
            i += 1
    return out


def js_table(src: str, name: str) -> dict:
    """`const NAME = {...};` 블록을 dict로 읽는다."""
    m = re.search(r"const %s\s*=\s*\{" % re.escape(name), src)
    if not m:
        return {}
    start = m.end() - 1
    depth, j, q = 0, start, None
    while j < len(src):
        ch = src[j]
        if q:
            if ch == "\\":
                j += 2
                continue
            if ch == q:
                q = None
        else:
            if ch in "'\"":
                q = ch
            elif ch == "{":
                depth += 1
            elif ch == "}":
                depth -= 1
                if depth == 0:
                    break
        j += 1
    return parse_js_object(src[start + 1:j])


def js_set(src: str, name: str) -> set:
    m = re.search(r"const %s\s*=\s*new Set\(\[(.*?)\]\)" % re.escape(name), src, re.S)
    if not m:
        return set()
    return set(re.findall(r"'([A-Za-z0-9_]+)'", m.group(1)))


# ────────────────────────────────────────────────────────── 축별 판정

def para_status(cid: str, pa: dict, compound: dict, slot_primary: set) -> dict:
    """src/app.js paraAxisSt + gateConfirm과 같은 판정."""
    cnt = sum(1 for k in ("a", "b", "c") if pa.get(k))
    if cnt == 3:
        st = "확인"
    elif cnt:
        st = "부분확인"
    else:
        st = "미확인"
    blob = "".join(str(pa.get(k) or "") for k in ("a", "b", "c")) + str(
        compound.get(cid) or ""
    )
    if st == "확인" and cid not in PARA_BOARD_FLIP and PARA_ASSEMBLY_RE.search(blob):
        st = "부분확인"
        note = "조립·M&A 내러티브만으로 3칸을 채워 부분확인 상한"
    else:
        note = ""
    if st == "확인" and cid in slot_primary and not is_primary_src(pa.get("src")):
        st = "부분확인"
        note = "1차 출처 없어 부분확인"
    if cnt:
        why = (
            "기술 변화: " + (pa.get("a") or "미확인")
            + " · 산업 경제·유통 변화: " + (pa.get("b") or "미확인")
            + " · 단계: " + (pa.get("c") or "미확인")
        )
    else:
        why = "기술 변화·산업 경제 변화·단계 모두 미확인"
    if note:
        why += " · " + note
    return {"status": st, "why": short_why(why), "src": pa.get("src"),
            "late": pa.get("k") == "late", "filled": cnt}


def secret_status(se: dict) -> dict:
    """src/app.js evOf의 secret 규칙과 같다. claim만 철학 가점, screen이
    out/hold이면 분모에서 제외한다."""
    screen = se.get("screen") or "hold"
    claim = se.get("claim") or "미확인"
    if screen in {"out", "hold"}:
        why = se.get("why") or ""
        suffix = " → 철학 분모 제외"
        if not why.endswith("분모 제외"):
            why = why + suffix if why else "철학 분모 제외"
        return {"status": "not_computed",
                "why": short_why("비밀 스크린 %s — %s" % (
                    "밖" if screen == "out" else "보류", why)),
                "src": se.get("src"), "claim": claim, "screen": screen}
    return {"status": claim, "why": short_why(se.get("why") or ""),
            "src": se.get("src"), "claim": claim, "screen": screen}


def _dil_penalty(cid: str, dil: dict, dil_fin: dict) -> str | None:
    """src/app.js dilLeadPenalty와 같다. 인수 대가만으로 된 희석은 감점이 아니다."""
    if cid in dil_fin:
        return dil_fin[cid] or None
    t = dil.get(cid) or ""
    if not t:
        return None
    if re.search(r"인수.*희석|주식 대가|어닝아웃|earnout", t, re.I) and not re.search(
        r"ATM|워런트|warrant|유상증자|going concern|전환사채|수시", t
    ):
        return None
    return t


def lead_status(cid: str, fo: dict, dil: dict, dil_fin: dict,
                slot_primary: set) -> dict:
    """src/app.js leadAxisFromFounder와 같은 판정. 판뒤집기 창업자가 아니면
    리더 0점으로, 전용 상태 "0점"(값 0.0, 분모 포함)을 쓴다. "불리"(확인된
    약함)와 라벨이 다르다."""
    dl = _dil_penalty(cid, dil, dil_fin)
    if cid not in LEAD_FLIP_CO and cid not in LEAD_FLIP_ALSO:
        why = ("리더 0점: 판뒤집기급 창업자가 아님 — FOUNDER 판정(%s) 있음. "
               "RULES.md 리더 규칙(판뒤집기 창업자만 점수). · %s"
               % (fo.get("st") or "미확인", fo.get("why") or ""))
        if dl:
            why += " · 희석 감시: " + dl
        return {"status": "0점", "why": short_why(why), "src": fo.get("src"),
                "founder_st": fo.get("st")}
    if cid == "anduril":
        st = "확인"
        why = "Palmer Luckey 공동창업(Oculus 판뒤집기 후 Anduril) · " + (fo.get("why") or "")
    else:
        st = fo.get("st") or "미확인"
        if st == "확인" and cid in slot_primary and not is_primary_src(fo.get("src")):
            st = "부분확인"
            why = (fo.get("why") or "") + " · 1차 출처 없어 부분확인"
        else:
            why = fo.get("why") or ""
        if fo.get("st") == "확인" and cid not in LEAD_FLIP_CO:
            st = "부분확인"
            why = (fo.get("why") or "") + " · CEO·창업자만으로는 리더 확인 불가 · 판뒤집기 실증 창업자급만 확인"
    if dl and st != "불리":
        if st == "확인":
            st = "부분확인"
            why += " · 희석 감점: " + dl
        elif st == "부분확인":
            st = "불리"
            why += " · 희석 감점: " + dl
    return {"status": st, "why": short_why(why), "src": fo.get("src"),
            "founder_st": fo.get("st")}


def network_status(cid: str, n8: int | None, snapshot_as_of: str) -> dict | None:
    """N8 스냅샷 백분위 → 상태. 스냅샷에 없으면 None(미확인, 기록 안 함)."""
    if n8 is None:
        return None
    if n8 <= 0:
        return {"status": "not_computed",
                "why": "N8 0 — 핵심 8노드와 닿는 독립 경로 없음(그래프 밖). "
                       "스냅샷 %s 기준." % snapshot_as_of,
                "src": None, "n8": 0}
    st = "확인" if n8 >= NET_OK else "부분확인"
    return {"status": st,
            "why": "핵심 8노드 근접도(N8) %d (스냅샷 %s 기준)" % (n8, snapshot_as_of),
            "src": None, "n8": n8}


# ────────────────────────────────────────────────────────── 생성

def build(only: set | None = None) -> dict:
    lens = (ROOT / "src" / "lens_data.js").read_text(encoding="utf-8")
    app = (ROOT / "src" / "app.js").read_text(encoding="utf-8")
    data = (ROOT / "src" / "data.js").read_text(encoding="utf-8")
    snap = json.loads((ROOT / "src" / "scores_snapshot.json").read_text(encoding="utf-8"))
    snap_as_of = snap.get("as_of") or ""
    companies = snap.get("companies") or {}

    para = js_table(lens, "PARA")
    secret = js_table(lens, "SECRET")
    founder = js_table(lens, "FOUNDER")
    aiacc = js_table(lens, "AIACC")
    dil = js_table(lens, "DIL")
    compound = js_table(lens, "COMPOUND")
    dil_fin = js_table(app, "DIL_FIN")
    slot_primary = js_set(app, "SLOT_PRIMARY")

    id2tk = {}
    for cid, tk in re.findall(
        r"\{id:'([A-Za-z0-9_]+)',name:'[^']*',tk:'([A-Za-z0-9]+)'", data
    ):
        id2tk[cid] = tk

    tickers: dict[str, dict] = {}
    skipped_unmapped = sorted(
        {*para, *secret, *founder, *aiacc} - set(id2tk)
    )
    for cid in sorted({*para, *secret, *founder, *aiacc, *companies}):
        tk = id2tk.get(cid)
        if not tk:
            continue
        if only is not None and tk not in only:
            continue
        entry: dict = {}
        if cid in para:
            entry["para"] = para_status(cid, para[cid], compound, slot_primary)
        if cid in secret:
            entry["secret"] = secret_status(secret[cid])
        if cid in founder:
            entry["lead"] = lead_status(cid, founder[cid], dil, dil_fin, slot_primary)
        if cid in aiacc:
            a = aiacc[cid]
            entry["ai"] = {"status": a.get("st") or "미확인",
                           "why": short_why(a.get("why") or ""),
                           "src": a.get("src")}
        if cid in companies:
            net = network_status(cid, companies[cid].get("n8"), snap_as_of)
            if net is not None:
                entry["network"] = net
        # app.js의 '미확인'은 파이프라인의 not_computed와 같다(분모에서 제외).
        # '미확인' 상태가 스냅샷에 그대로 들어가면 안 된다.
        for ax in entry.values():
            if ax.get("status") == "미확인":
                ax["status"] = "not_computed"
        # not_computed만 있는 종목은 스냅샷에 넣지 않는다(파이프라인 기본값과 같다).
        if entry and any(a.get("status") != "not_computed" for a in entry.values()):
            tickers[tk] = entry

    return {
        "meta": {
            "generated_by": "automation/sovereign/extract_manual_axes.py",
            "scope": ("all mapped tickers" if only is None else
                      "verdicts.json tickers + extra: " + ", ".join(sorted(only))),
            "sources": {
                "lens_data": "src/lens_data.js (PARA·SECRET·FOUNDER·AIACC·DIL·COMPOUND)",
                "network": "src/scores_snapshot.json (N8 백분위, as_of %s)" % snap_as_of,
                "id_map": "src/data.js (id → tk)",
                "rules": "src/app.js (paraAxisSt·gateConfirm·secretMeta·leadAxisFromFounder·"
                         "dilLeadPenalty·NET_OK) + docs/philosophy.md §2 + RULES.md 리더 규칙",
            },
            "note": "lead '0점'은 확인된 약함(불리)이 아니라 리더 0점(판뒤집기 창업자 아님)이다. "
                    "값 0.0·분모 포함으로 불리와 수학은 같고 라벨만 다르다.",
            "skipped_unmapped_ids": skipped_unmapped,
        },
        "tickers": tickers,
    }


def main(argv: list[str] | None = None) -> int:
    import argparse

    ap = argparse.ArgumentParser(description="수기 5축 스냅샷 생성기")
    ap.add_argument("--all", action="store_true",
                    help="매핑되는 수기 판정 전체를 담는다(기본은 현행 80종 + extra)")
    ap.add_argument("--extra", default="ONDS",
                    help="verdicts.json 밖에 있어도 담을 티커(쉼표 구분)")
    a = ap.parse_args(argv)
    if a.all:
        payload = build(None)
    else:
        verdicts = json.loads(
            (ROOT / "sovereign-os-tenbagger" / "auto" / "verdicts.json")
            .read_text(encoding="utf-8"))
        only = set(verdicts.get("verdicts") or {})
        only |= {t.strip().upper() for t in a.extra.split(",") if t.strip()}
        payload = build(only)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=1) + "\n",
                   encoding="utf-8")
    n = len(payload["tickers"])
    axes = sum(len(v) for v in payload["tickers"].values())
    print(f"wrote {OUT} — {n} tickers, {axes} axis entries")
    if payload["meta"]["skipped_unmapped_ids"]:
        print("skipped (no ticker mapping):",
              ", ".join(payload["meta"]["skipped_unmapped_ids"]))
    return 0


if __name__ == "__main__":
    sys.exit(main())
