#!/usr/bin/env python3
"""Refresh src/prices.js last/hi52/dd52 and analyst mean target (tgt) from Yahoo.

Uses the same endpoints as serve.py (chart v8 + quoteSummary financialData).
Preserves existing mcap/ps/evrev/fpe fields; only updates market fields + tgt.
"""
from __future__ import annotations

import importlib.util
import json
import os
import re
import sys
import time
from datetime import date

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
PRICES_PATH = os.path.join(ROOT, "src", "prices.js")


def load_serve():
    path = os.path.join(ROOT, "serve.py")
    spec = importlib.util.spec_from_file_location("tn_serve", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)  # type: ignore
    return mod


def load_prices_js():
    text = open(PRICES_PATH, encoding="utf-8").read()
    m = re.search(r"const PRICES=(\{[\s\S]*\});\s*$", text)
    if not m:
        raise SystemExit("PRICES blob not found in prices.js")
    prices = json.loads(m.group(1))
    asof_m = re.search(r"const AS_OF=(\{[^}]+\});", text)
    asof = {}
    if asof_m:
        for km in re.finditer(r'(\w+):"([^"]+)"', asof_m.group(1)):
            asof[km.group(1)] = km.group(2)
    return text, prices, asof


def write_prices_js(prices: dict, asof: dict, ui_date: str):
    hdr = (
        f"/* prices: 전 종목 {ui_date} 종가(Yahoo chart). "
        "적정(tgt)=Yahoo 애널리스트 평균 목표가(financialData.targetMeanPrice) · 없으면 —. "
        "코어 종목의 시총 · P/S · EV/매출 · PER은 기존 스냅샷 유지. fPE/EV·S 교차검증 안 됨(미확인) */\n"
    )
    for k, v in list(prices.items()):
        if v.get("tgtN") is not None:
            v["n"] = v["tgtN"]
    body = hdr + "const AS_OF=" + json.dumps(asof, ensure_ascii=False) + ";\n"
    body += "const PRICES=" + json.dumps(prices, ensure_ascii=False) + ";\n"
    open(PRICES_PATH, "w", encoding="utf-8").write(body)


def main():
    serve = load_serve()
    _, prices, asof = load_prices_js()
    syms = sorted(prices.keys())
    ui_date = date.today().isoformat()
    ok = fail = 0
    for i, sym in enumerate(syms):
        if i:
            time.sleep(0.12)
        try:
            q = serve.quotes_for([sym]).get(sym) or {}
        except Exception as e:
            print(f"WARN {sym}: {e}", file=sys.stderr)
            fail += 1
            continue
        rec = prices[sym]
        if q.get("ok") and q.get("last") is not None:
            rec["last"] = q["last"]
            rec["date"] = ui_date
            if q.get("hi52") is not None:
                rec["hi52"] = q["hi52"]
            if q.get("dd52") is not None:
                rec["dd52"] = q["dd52"]
            ok += 1
        else:
            fail += 1
        if q.get("tgt") is not None and q.get("tgt") > 0:
            rec["tgt"] = q["tgt"]
            rec["tgtSrc"] = "yahoo-financialData"
            if q.get("tgtN") is not None:
                rec["tgtN"] = q["tgtN"]
                rec["n"] = q["tgtN"]
            if q.get("rec"):
                rec["rec"] = q["rec"]
    for k in ("coreUS", "coreKR", "bio", "ui"):
        asof[k] = ui_date
    write_prices_js(prices, asof, ui_date)
    print(f"refresh_prices_snapshot: {ok} ok, {fail} fail, {len(syms)} symbols → {PRICES_PATH}")


if __name__ == "__main__":
    main()
