#!/usr/bin/env python3
"""Local static server + free Yahoo quote proxy (no API key).

- Chart: last / chg / 52w (TTL 60s)
- quoteSummary financialData: analyst mean target (TTL 1h)
Quotes are delayed/exchange-last prints — not a paid real-time feed.
Browser cannot call Yahoo directly (CORS/rate limits), so /api/quotes proxies.
Analyst targets are Yahoo consensus means — not this dashboard's fair-value model.
"""
import http.server, socketserver, webbrowser, os, sys, threading, json, urllib.request, urllib.error, urllib.parse, time, http.cookiejar, subprocess

_ROOT = os.path.dirname(os.path.abspath(__file__))
os.chdir(_ROOT)


def _resolve_sec_ua():
    """SEC EDGAR contact User-Agent: SEC_UA env, else optional untracked .sec_ua.local (one line)."""
    direct = (os.environ.get("SEC_UA") or "").strip()
    if direct:
        return direct
    for name in (".sec_ua.local", "sec_ua.local"):
        path = os.path.join(_ROOT, name)
        try:
            with open(path, encoding="utf-8") as f:
                for line in f:
                    line = line.strip()
                    if line and not line.startswith("#"):
                        return line
        except OSError:
            continue
    return ""


def _refresh_worker():
    script = os.path.join(_ROOT, "scripts", "startup_refresh.sh")
    if not os.path.isfile(script):
        return
    env = os.environ.copy()
    ua = _resolve_sec_ua()
    if ua:
        env["SEC_UA"] = ua
    timeout = int(os.environ.get("STARTUP_REFRESH_TIMEOUT_SEC", "0"))  # 0 = no limit
    try:
        subprocess.run(
            ["bash", script],
            cwd=_ROOT,
            env=env,
            timeout=timeout or None,
            check=False,
        )
    except subprocess.TimeoutExpired:
        print("[refresh] timed out — still serving last saved data", file=sys.stderr)
    except Exception as e:
        print(f"[refresh] WARN: {e} — still serving last saved data", file=sys.stderr)


def _startup_data_refresh():
    if os.environ.get("SKIP_STARTUP_REFRESH") == "1":
        return
    script = os.path.join(_ROOT, "scripts", "startup_refresh.sh")
    if not os.path.isfile(script):
        return
    print("[refresh] background API update started (reload the page when it finishes)", file=sys.stderr)
    threading.Thread(target=_refresh_worker, name="startup-refresh", daemon=True).start()

port = int(sys.argv[1]) if len(sys.argv) > 1 else 5173

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36"
CACHE_TTL = 60  # chart seconds
TARGET_TTL = 3600  # analyst target seconds
_cache = {"t": 0, "by": {}, "tgt": {}, "mcap": {}}
_lock = threading.Lock()
_yj = {"crumb": None, "t": 0, "cj": http.cookiejar.CookieJar()}
_yj_lock = threading.Lock()


def _opener():
    return urllib.request.build_opener(urllib.request.HTTPCookieProcessor(_yj["cj"]))


def _req(url, accept="*/*"):
    return urllib.request.Request(
        url,
        headers={
            "User-Agent": UA,
            "Accept": accept,
            "Accept-Language": "en-US,en;q=0.9",
            "Origin": "https://finance.yahoo.com",
            "Referer": "https://finance.yahoo.com/",
        },
    )


def _yahoo_read(url, accept="*/*", timeout=15):
    opener = _opener()
    with opener.open(_req(url, accept), timeout=timeout) as r:
        return r.read().decode("utf-8", "replace")


def _ensure_crumb(force=False):
    now = time.time()
    with _yj_lock:
        if not force and _yj["crumb"] and now - _yj["t"] < 1800:
            return _yj["crumb"]
    # Warm cookies via a quote page, then getcrumb
    try:
        _yahoo_read("https://finance.yahoo.com/quote/PLTR/", accept="text/html,application/xhtml+xml", timeout=20)
    except Exception:
        pass
    crumb = _yahoo_read("https://query2.finance.yahoo.com/v1/test/getcrumb", accept="text/plain").strip()
    if not crumb or "<" in crumb or len(crumb) > 40:
        raise RuntimeError("yahoo crumb failed")
    with _yj_lock:
        _yj["crumb"] = crumb
        _yj["t"] = time.time()
    return crumb


def _raw(v):
    if v is None:
        return None
    if isinstance(v, dict):
        return v.get("raw", v.get("fmt"))
    return v


def _fetch_mcap(sym):
    """Yahoo quoteSummary price.marketCap (USD or listing currency)."""
    crumb = _ensure_crumb(False)
    url = (
        "https://query2.finance.yahoo.com/v10/finance/quoteSummary/"
        + urllib.parse.quote(sym, safe=".")
        + "?modules=price&crumb="
        + urllib.parse.quote(crumb)
    )
    try:
        data = json.loads(_yahoo_read(url, accept="application/json"))
    except urllib.error.HTTPError as e:
        if e.code in (401, 403):
            crumb = _ensure_crumb(True)
            url = (
                "https://query2.finance.yahoo.com/v10/finance/quoteSummary/"
                + urllib.parse.quote(sym, safe=".")
                + "?modules=price&crumb="
                + urllib.parse.quote(crumb)
            )
            data = json.loads(_yahoo_read(url, accept="application/json"))
        else:
            raise
    res = (data.get("quoteSummary") or {}).get("result") or []
    if not res:
        return {"ok": False, "error": "no result"}
    pr = res[0].get("price") or {}
    mcap = _raw(pr.get("marketCap"))
    if mcap is None:
        return {"ok": False, "error": "no mcap"}
    try:
        mcap = float(mcap)
    except Exception:
        return {"ok": False, "error": "bad mcap"}
    return {"ok": True, "mcap": mcap, "currency": pr.get("currency"), "source": "yahoo-price"}


def _fetch_target(sym):
    """Yahoo financialData.targetMeanPrice (analyst consensus mean)."""
    crumb = _ensure_crumb(False)
    url = (
        "https://query2.finance.yahoo.com/v10/finance/quoteSummary/"
        + urllib.parse.quote(sym, safe=".")
        + "?modules=financialData&crumb="
        + urllib.parse.quote(crumb)
    )
    try:
        data = json.loads(_yahoo_read(url, accept="application/json"))
    except urllib.error.HTTPError as e:
        if e.code in (401, 403):
            crumb = _ensure_crumb(True)
            url = (
                "https://query2.finance.yahoo.com/v10/finance/quoteSummary/"
                + urllib.parse.quote(sym, safe=".")
                + "?modules=financialData&crumb="
                + urllib.parse.quote(crumb)
            )
            data = json.loads(_yahoo_read(url, accept="application/json"))
        else:
            raise
    res = (data.get("quoteSummary") or {}).get("result") or []
    if not res:
        err = ((data.get("quoteSummary") or {}).get("error") or {}).get("description") or "no result"
        return {"ok": False, "error": err}
    fd = res[0].get("financialData") or {}
    tgt = _raw(fd.get("targetMeanPrice"))
    if tgt is None:
        return {"ok": False, "error": "no target"}
    try:
        tgt = float(tgt)
    except Exception:
        return {"ok": False, "error": "bad target"}
    n = _raw(fd.get("numberOfAnalystOpinions"))
    try:
        n = int(n) if n is not None else None
    except Exception:
        n = None
    return {
        "ok": True,
        "tgt": round(tgt, 4) if tgt < 1000 else round(tgt, 2),
        "tgtMed": _raw(fd.get("targetMedianPrice")),
        "tgtN": n,
        "rec": fd.get("recommendationKey"),
        "source": "yahoo-financialData",
    }


def _fetch_one(sym):
    url = (
        "https://query1.finance.yahoo.com/v8/finance/chart/"
        + urllib.parse.quote(sym, safe=".")
        + "?interval=1d&range=1y"
    )
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    with urllib.request.urlopen(req, timeout=12) as r:
        data = json.loads(r.read().decode("utf-8", "replace"))
    res = (data.get("chart") or {}).get("result") or []
    if not res:
        err = ((data.get("chart") or {}).get("error") or {}).get("description") or "no result"
        return {"symbol": sym, "ok": False, "error": err}
    meta = res[0].get("meta") or {}
    last = meta.get("regularMarketPrice")
    if last is None:
        last = meta.get("chartPreviousClose") or meta.get("previousClose")
    hi52 = meta.get("fiftyTwoWeekHigh")
    lo52 = meta.get("fiftyTwoWeekLow")
    prev = meta.get("chartPreviousClose") or meta.get("previousClose")
    chg = meta.get("regularMarketChange")
    chgPct = meta.get("regularMarketChangePercent")
    if chgPct is None and last is not None and prev:
        chgPct = (last - prev) / prev * 100.0
        chg = last - prev
    dd52 = None
    if last is not None and hi52:
        try:
            dd52 = round((last / float(hi52) - 1.0) * 100.0, 1)
        except Exception:
            dd52 = None
    ts = meta.get("regularMarketTime")
    mcap = meta.get("marketCap")
    if mcap is None:
        mcap = meta.get("regularMarketMarketCap")
    return {
        "symbol": sym,
        "ok": True,
        "last": last,
        "mcap": mcap,
        "prev": prev,
        "chg": chg,
        "chgPct": round(chgPct, 2) if chgPct is not None else None,
        "hi52": hi52,
        "lo52": lo52,
        "dd52": dd52,
        "currency": meta.get("currency"),
        "exchange": meta.get("fullExchangeName") or meta.get("exchangeName"),
        "marketTime": ts,
        "source": "yahoo-chart",
    }


def quotes_for(symbols):
    now = time.time()
    out, need = {}, []
    with _lock:
        if now - _cache["t"] > CACHE_TTL:
            _cache["by"].clear()
            _cache["t"] = now
        for s in symbols:
            hit = _cache["by"].get(s)
            if hit and now - hit.get("_cached", 0) <= CACHE_TTL:
                out[s] = {k: v for k, v in hit.items() if k != "_cached"}
            else:
                need.append(s)
    for i, s in enumerate(need):
        if i:
            time.sleep(0.12)
        try:
            q = _fetch_one(s)
        except Exception as e:
            q = {"symbol": s, "ok": False, "error": str(e)[:160]}
        q["_cached"] = time.time()
        with _lock:
            _cache["by"][s] = q
        out[s] = {k: v for k, v in q.items() if k != "_cached"}

    # Analyst mean targets (slower endpoint · longer cache)
    need_tgt = []
    with _lock:
        for s in symbols:
            hit = _cache["tgt"].get(s)
            if hit and now - hit.get("_cached", 0) <= TARGET_TTL:
                t = {k: v for k, v in hit.items() if k != "_cached"}
                if t.get("ok") and out.get(s, {}).get("ok"):
                    out[s]["tgt"] = t.get("tgt")
                    out[s]["tgtN"] = t.get("tgtN")
                    out[s]["rec"] = t.get("rec")
            else:
                need_tgt.append(s)
    for i, s in enumerate(need_tgt):
        if not out.get(s, {}).get("ok"):
            continue
        if i:
            time.sleep(0.15)
        try:
            t = _fetch_target(s)
        except Exception as e:
            t = {"ok": False, "error": str(e)[:160]}
        t["_cached"] = time.time()
        with _lock:
            _cache["tgt"][s] = t
        if t.get("ok"):
            out[s]["tgt"] = t.get("tgt")
            out[s]["tgtN"] = t.get("tgtN")
            out[s]["rec"] = t.get("rec")

    need_mcap = []
    with _lock:
        for s in symbols:
            hit = _cache["mcap"].get(s)
            if hit and now - hit.get("_cached", 0) <= TARGET_TTL:
                m = {k: v for k, v in hit.items() if k != "_cached"}
                if m.get("ok") and out.get(s, {}).get("ok"):
                    out[s]["mcap"] = m.get("mcap")
            elif out.get(s, {}).get("ok") and not out.get(s, {}).get("mcap"):
                need_mcap.append(s)
    for i, s in enumerate(need_mcap):
        if i:
            time.sleep(0.15)
        try:
            m = _fetch_mcap(s)
        except Exception as e:
            m = {"ok": False, "error": str(e)[:160]}
        m["_cached"] = time.time()
        with _lock:
            _cache["mcap"][s] = m
        if m.get("ok"):
            out[s]["mcap"] = m.get("mcap")
    return out


class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        if self.path.split("?")[0].startswith("/assets/"):
            self.send_header("Cache-Control", "public, max-age=3600")  # 로고·사진은 바뀌지 않으니 다시 받지 않는다
        else:
            self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
            self.send_header("Pragma", "no-cache")
        super().end_headers()

    def log_message(self, *a):
        pass

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        if parsed.path == "/api/quotes":
            qs = urllib.parse.parse_qs(parsed.query)
            raw = qs.get("symbols", [""])[0]
            book_raw = qs.get("book", [""])[0]
            book_first = []
            for part in book_raw.split(","):
                s = part.strip()
                if s and s not in book_first:
                    book_first.append(s)
            syms = list(book_first)
            for part in raw.split(","):
                s = part.strip()
                if s and s not in syms:
                    syms.append(s)
                if len(syms) >= 60:
                    break
            syms = syms[:60]
            if not syms:
                body = json.dumps({"ok": False, "error": "symbols required", "quotes": {}}).encode()
                self.send_response(400)
            else:
                try:
                    q = quotes_for(syms)
                    body = json.dumps(
                        {
                            "ok": True,
                            "asof": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                            "ttl_sec": CACHE_TTL,
                            "tgt_ttl_sec": TARGET_TTL,
                            "note": "Yahoo chart + 애널리스트 평균 목표가 · 무료·지연 가능 · 투자 권유 아님",
                            "quotes": q,
                        },
                        ensure_ascii=False,
                    ).encode("utf-8")
                    self.send_response(200)
                except Exception as e:
                    body = json.dumps({"ok": False, "error": str(e)[:200], "quotes": {}}).encode()
                    self.send_response(502)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        if parsed.path == "/api/health":
            body = b'{"ok":true,"quotes":"/api/quotes?symbols=PLTR,ACHR"}'
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)
            return
        return super().do_GET()


class Srv(socketserver.ThreadingMixIn, socketserver.TCPServer):
    # 화면 하나가 로고·사진 100여 장을 한꺼번에 요청한다. 한 줄씩만 받으면(대기열 5) 일부가 끊겨 깨진 그림으로 보였다.
    allow_reuse_address = True
    daemon_threads = True
    request_queue_size = 256


if __name__ == "__main__":
    _startup_data_refresh()
    with Srv(("127.0.0.1", port), H) as s:
        url = f"http://localhost:{port}/"
        print(f"Thiel Network Dashboard: {url}  (Ctrl+C to stop)")
        print(f"Quotes proxy: {url}api/quotes?symbols=PLTR,NVDA,ACHR,005930.KS")
        threading.Timer(0.6, lambda: webbrowser.open(url)).start()
        try:
            s.serve_forever()
        except KeyboardInterrupt:
            print("\nstopped")
