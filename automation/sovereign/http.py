#!/usr/bin/env python3
"""호스트별 속도 제한·재시도·디스크 캐시를 붙인 작은 HTTP 클라이언트.

무인 실행에서 바깥 사이트를 두드리는 곳은 모두 이 파일을 거친다.
- 호스트마다 최소 간격을 지킨다(SEC 8건/초, 야후 1건/초 등).
- 429·5xx는 지수 백오프로 다시 시도한다.
- 같은 주소는 캐시에서 먼저 읽는다(드라이런 반복·CI 재실행 비용 절감).
"""
from __future__ import annotations

import gzip
import json
import os
import time
import urllib.error
import urllib.request
import zlib
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CACHE_DIR = Path(os.environ.get("SOVEREIGN_CACHE_DIR", ROOT / "automation" / "sovereign" / ".cache"))

# 초당 요청 수 상한. 사이트가 공지한 값보다 조금 느리게 간다.
HOST_GAP = {
    "data.sec.gov": 0.14,  # SEC 10건/초 → 7건/초
    "www.sec.gov": 0.14,
    "api.nasdaq.com": 0.25,
    "query1.finance.yahoo.com": 1.0,
    "query2.finance.yahoo.com": 1.0,
    "m.stock.naver.com": 0.2,
    "opendart.fss.or.kr": 0.25,
}

DEFAULT_UA = "thiel-network-dashboard research (been2531@users.noreply.github.com)"
BROWSER_UA = ("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
              "(KHTML, like Gecko) Chrome/120.0 Safari/537.36")
# 화면을 사람에게 보여 주는 사이트는 브라우저 UA를, SEC는 연락처가 든 UA를 쓴다.
BROWSER_HOSTS = {"api.nasdaq.com", "query1.finance.yahoo.com", "query2.finance.yahoo.com",
                 "m.stock.naver.com", "stock.naver.com"}
_last_call: dict[str, float] = {}

# 테스트에서 네트워크를 막기 위한 스위치. 호출을 기록만 하고 실패시킨다.
OFFLINE = os.environ.get("SOVEREIGN_OFFLINE") == "1"


class FetchError(RuntimeError):
    def __init__(self, url: str, status: int | None, detail: str = ""):
        self.url, self.status, self.detail = url, status, detail
        super().__init__(f"{status or 'ERR'} {url} {detail}".strip())


def _gap(host: str) -> float:
    return HOST_GAP.get(host, 0.3)


def _ua_for(url: str) -> str:
    from urllib.parse import urlparse

    host = urlparse(url).netloc
    return BROWSER_UA if host in BROWSER_HOSTS else (os.environ.get("SEC_UA") or DEFAULT_UA)


def _sleep_for_host(url: str) -> None:
    from urllib.parse import urlparse

    host = urlparse(url).netloc
    gap = _gap(host)
    wait = gap - (time.time() - _last_call.get(host, 0.0))
    if wait > 0:
        time.sleep(wait)
    _last_call[host] = time.time()


def _decode_bytes(raw: bytes, encoding: str) -> bytes:
    if encoding == "gzip":
        raw = gzip.decompress(raw)
    elif encoding == "deflate":
        raw = zlib.decompress(raw)
    return raw


def _decode(raw: bytes, encoding: str) -> str:
    return _decode_bytes(raw, encoding).decode("utf-8", errors="replace")


def _cache_path(url: str) -> Path:
    safe = "".join(c if c.isalnum() or c in "-._" else "_" for c in url)[-180:]
    return CACHE_DIR / f"{safe}.cache"


def fetch_text(
    url: str,
    *,
    headers: dict | None = None,
    timeout: int = 40,
    retries: int = 3,
    cache_ttl: int = 3600,
    ua: str | None = None,
) -> str:
    """GET 한 번. cache_ttl 초 안의 캐시가 있으면 그대로 돌려준다(0이면 캐시 안 씀)."""
    if cache_ttl > 0:
        p = _cache_path(url)
        if p.exists() and time.time() - p.stat().st_mtime < cache_ttl:
            return p.read_text(encoding="utf-8")

    if OFFLINE:
        raise FetchError(url, None, "offline mode")

    h = {
        "User-Agent": ua or _ua_for(url),
        "Accept-Encoding": "gzip, deflate",
    }
    if headers:
        h.update(headers)

    last: Exception | None = None
    for attempt in range(retries):
        _sleep_for_host(url)
        req = urllib.request.Request(url, headers=h)
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                text = _decode(r.read(), (r.headers.get("Content-Encoding") or "").lower())
            if cache_ttl > 0:
                try:
                    CACHE_DIR.mkdir(parents=True, exist_ok=True)
                    _cache_path(url).write_text(text, encoding="utf-8")
                except OSError:
                    pass
            return text
        except urllib.error.HTTPError as e:  # noqa: PERF203
            last = FetchError(url, e.code, e.reason or "")
            if e.code in (403, 404, 410):
                raise last
            if e.code == 429 or e.code >= 500:
                time.sleep(1.5 * (attempt + 1))
                continue
            raise last
        except (urllib.error.URLError, TimeoutError) as e:
            last = FetchError(url, None, str(e))
            time.sleep(1.0 * (attempt + 1))
    raise last or FetchError(url, None, "unknown")


def fetch_json(url: str, **kw) -> dict:
    headers = {"Accept": "application/json", **(kw.pop("headers", None) or {})}
    return json.loads(fetch_text(url, headers=headers, **kw))


def fetch_bytes(
    url: str,
    *,
    headers: dict | None = None,
    timeout: int = 60,
    retries: int = 2,
    cache_ttl: int = 0,
    ua: str | None = None,
) -> bytes:
    """바이너리 GET(ZIP 등). 텍스트 캐시와 섞이지 않게 '.bin' 파일로 캐시한다.

    캐시 파일 이름은 URL에서 만들므로, 키가 URL에 실리는 주소는 cache_ttl=0으로 두어
    키가 파일 이름에 남지 않게 한다.
    """
    p = _cache_path(url).with_suffix(".bin") if cache_ttl > 0 else None
    if p is not None and p.exists() and time.time() - p.stat().st_mtime < cache_ttl:
        return p.read_bytes()
    if OFFLINE:
        raise FetchError(url, None, "offline mode")

    h = {"User-Agent": ua or _ua_for(url), "Accept-Encoding": "gzip, deflate"}
    if headers:
        h.update(headers)

    last: Exception | None = None
    for attempt in range(retries):
        _sleep_for_host(url)
        req = urllib.request.Request(url, headers=h)
        try:
            with urllib.request.urlopen(req, timeout=timeout) as r:
                raw = _decode_bytes(r.read(), (r.headers.get("Content-Encoding") or "").lower())
            if p is not None:
                try:
                    CACHE_DIR.mkdir(parents=True, exist_ok=True)
                    p.write_bytes(raw)
                except OSError:
                    pass
            return raw
        except urllib.error.HTTPError as e:  # noqa: PERF203
            last = FetchError(url, e.code, e.reason or "")
            if e.code in (403, 404, 410):
                raise last
            if e.code == 429 or e.code >= 500:
                time.sleep(1.5 * (attempt + 1))
                continue
            raise last
        except (urllib.error.URLError, TimeoutError) as e:
            last = FetchError(url, None, str(e))
            time.sleep(1.0 * (attempt + 1))
    raise last or FetchError(url, None, "unknown")


def post_json(url: str, payload: dict, **kw) -> dict:
    """KRX 같은 POST 전용 주소용. 캐시는 payload까지 키에 넣는다."""
    import hashlib

    body = json.dumps(payload, sort_keys=True).encode()
    key = url + "#" + hashlib.sha1(body).hexdigest()
    cache_ttl = kw.pop("cache_ttl", 600)
    p = _cache_path(key)
    if cache_ttl > 0 and p.exists() and time.time() - p.stat().st_mtime < cache_ttl:
        return json.loads(p.read_text(encoding="utf-8"))
    if OFFLINE:
        raise FetchError(url, None, "offline mode")
    _sleep_for_host(url)
    req = urllib.request.Request(
        url, data=body, headers={"User-Agent": _ua_for(url),
                                 "Content-Type": "application/json; charset=UTF-8"}
    )
    with urllib.request.urlopen(req, timeout=kw.get("timeout", 40)) as r:
        data = json.loads(_decode(r.read(), (r.headers.get("Content-Encoding") or "").lower()))
    if cache_ttl > 0:
        try:
            CACHE_DIR.mkdir(parents=True, exist_ok=True)
            p.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
        except OSError:
            pass
    return data


def clear_cache() -> int:
    n = 0
    if CACHE_DIR.exists():
        for f in CACHE_DIR.glob("*.cache"):
            f.unlink(missing_ok=True)
            n += 1
    return n
