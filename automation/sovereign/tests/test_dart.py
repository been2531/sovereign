"""DART corpCode.xml 매핑·재무 조회와 run_meta 시장별 보존 시험 (네트워크 없음).

2026-12-10 실전 실행에서 한국 영업현금흐름이 항상 비었고 보고서에는 'DART 키 없음'으로
찍혔다. 원인은 `company.json`에 `stock_code`를 넘긴 것(그 API의 필수 인자는 corp_code)이라
키가 있어도 조회가 실패했다. 여기서는 실제 응답 모양(ZIP / 오류 XML / JSON status)을
그대로 흉내내 매핑·조회·원인 구분·시장별 run_meta 보존을 고정한다.
"""
import io
import json
import zipfile

import pytest

from automation.sovereign import http, pipeline_runner as runner, sources
from automation.sovereign import sovereign_scorer as scorer

CORPCODE_XML = """<?xml version="1.0" encoding="UTF-8"?>
<result>
  <list>
    <corp_code>00126380</corp_code>
    <corp_name>삼성전자</corp_name>
    <corp_eng_name>Samsung Electronics Co., Ltd.</corp_eng_name>
    <stock_code>005930</stock_code>
    <modify_date>20250102</modify_date>
  </list>
  <list>
    <corp_code>00164779</corp_code>
    <corp_name>HPSP</corp_name>
    <stock_code>403870</stock_code>
    <modify_date>20240630</modify_date>
  </list>
  <list>
    <corp_code>00164742</corp_code>
    <corp_name>제주반도체</corp_name>
    <stock_code>080220</stock_code>
    <modify_date>20231229</modify_date>
  </list>
  <list>
    <corp_code>00456789</corp_code>
    <corp_name>비상장회사</corp_name>
    <stock_code> </stock_code>
    <modify_date>20240101</modify_date>
  </list>
</result>
"""

KEY_ERROR_XML = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
                 '<result><status>010</status><message>등록되지 않은 인증키입니다.</message></result>')


def _zip_bytes(xml_text: str = CORPCODE_XML, name: str = "CORPCODE.xml") -> bytes:
    buf = io.BytesIO()
    with zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as zf:
        zf.writestr(name, xml_text)
    return buf.getvalue()


@pytest.fixture(autouse=True)
def _dart_env(monkeypatch, tmp_path):
    """키가 있는 상태로 시작하고, 매핑 메모리·파일 캐시를 시험마다 초기화한다."""
    monkeypatch.setattr(sources, "DART_KEY", "test-key-0000", raising=False)
    monkeypatch.setattr(sources, "_CORP_MAP", None, raising=False)
    monkeypatch.setattr(sources, "CORP_MAP_PATH", tmp_path / "dart_corpcode.json", raising=False)
    yield


def test_parse_corp_code_xml_maps_listed_companies_only():
    m = sources.parse_corp_code_xml(CORPCODE_XML)
    assert m["005930"]["corp_code"] == "00126380"
    assert m["403870"]["name"] == "HPSP"
    assert "" not in m                      # 비상장(주식코드 없음)은 담지 않는다
    assert len(m) == 3


def test_corp_map_downloads_zip_once_and_caches(monkeypatch):
    calls = []

    def fake_fetch_bytes(url, **kw):
        calls.append(url)
        return _zip_bytes()

    monkeypatch.setattr(http, "fetch_bytes", fake_fetch_bytes)
    first = sources.dart_corp_map()
    second = sources.dart_corp_map()
    assert first is second                      # 런 안에서는 메모리 캐시
    assert len(calls) == 1
    assert "corpCode.xml" in calls[0]
    assert sources.CORP_MAP_PATH.exists()       # 다음 런을 위한 임시파일 캐시
    assert "test-key-0000" not in sources.CORP_MAP_PATH.read_text(encoding="utf-8")

    # 메모리를 비워도 파일 캐시로 다시 받지 않는다
    monkeypatch.setattr(sources, "_CORP_MAP", None)
    assert sources.dart_corp_map()["080220"]["corp_code"] == "00164742"
    assert len(calls) == 1


def test_corp_map_key_error_says_key_invalid_not_missing(monkeypatch):
    monkeypatch.setattr(http, "fetch_bytes", lambda url, **kw: KEY_ERROR_XML.encode("utf-8"))
    with pytest.raises(sources.DartUnavailable) as e:
        sources.dart_corp_map()
    assert e.value.status == "key_invalid"
    assert e.value.dart_code == "010"


def test_corp_map_network_failure_is_unreachable(monkeypatch):
    def boom(url, **kw):
        raise http.FetchError(url, None, "timeout")

    monkeypatch.setattr(http, "fetch_bytes", boom)
    with pytest.raises(sources.DartUnavailable) as e:
        sources.dart_corp_map()
    assert e.value.status == "unreachable"


def test_missing_stock_code_is_mapping_missing(monkeypatch):
    monkeypatch.setattr(http, "fetch_bytes", lambda url, **kw: _zip_bytes())
    with pytest.raises(sources.DartUnavailable) as e:
        sources.dart_corp_code("999999")
    assert e.value.status == "mapping_missing"
    assert "999999" in e.value.dart_message
    assert sources.dart_corp_code("403870") == "00164779"


def test_no_key_is_key_missing(monkeypatch):
    monkeypatch.setattr(sources, "DART_KEY", "")
    with pytest.raises(sources.DartUnavailable) as e:
        sources.dart_corp_code("005930")
    assert e.value.status == "key_missing"


def test_parse_dart_financials_extracts_ocf_and_period():
    payload = {"status": "000", "list": [
        {"account_nm": "영업활동현금흐름", "thstrm_amount": "1,234,567"},
        {"account_nm": "매출액", "thstrm_amount": "9,000,000"},
        {"account_nm": "현금및현금성자산", "thstrm_amount": "500,000"},
        {"account_nm": "자본금", "thstrm_amount": "1"},
    ]}
    out = sources.parse_dart_financials(payload, 2025, "11011")
    assert out["ocf_ytd"] == {"period": "2025-12-31", "val": 1234567.0}
    assert out["revenue_ytd"] == 9000000.0
    assert out["cash"] == 500000.0
    assert "자본금" not in str(out)


def test_dart_ocf_sends_corp_code_and_falls_back_to_ofs(monkeypatch):
    """company.json처럼 stock_code를 보내면 안 되고, 연결(CFS)이 없으면 별도(OFS)로 본다."""
    monkeypatch.setattr(http, "fetch_bytes", lambda url, **kw: _zip_bytes())
    urls = []

    def fake_fetch_json(url, **kw):
        urls.append(url)
        if "bsns_year=2025" in url and "reprt_code=11011" in url and "fs_div=OFS" in url:
            return {"status": "000", "list": [
                {"account_nm": "영업활동으로 인한 현금흐름", "thstrm_amount": "2,500"}]}
        return {"status": "013", "message": "조회된 데이타가 없습니다."}

    monkeypatch.setattr(http, "fetch_json", fake_fetch_json)
    out = sources.dart_ocf("403870", 2025, "11011")
    assert out["corp_code"] == "00164779"
    assert out["fs_div"] == "OFS"
    assert out["ocf_ytd"] == {"period": "2025-12-31", "val": 2500.0}
    assert "corp_code=00164779" in urls[0]
    assert "stock_code" not in " ".join(urls)          # DART 재무 API는 stock_code를 받지 않는다
    assert "crtfc_key=test-key-0000" in urls[0]
    assert len(urls) == 2                              # CFS 013 → OFS 한 번


def test_dart_ocf_key_invalid_stops_querying(monkeypatch):
    monkeypatch.setattr(http, "fetch_bytes", lambda url, **kw: _zip_bytes())
    calls = []

    def fake_fetch_json(url, **kw):
        calls.append(url)
        return {"status": "011", "message": "사용할 수 없는 키입니다."}

    monkeypatch.setattr(http, "fetch_json", fake_fetch_json)
    with pytest.raises(sources.DartUnavailable) as e:
        sources.dart_ocf("005930", 2025, "11011")
    assert e.value.status == "key_invalid"
    assert len(calls) == 1                             # 키 문제면 더 두드리지 않는다


def test_kr_facts_record_dart_reason(monkeypatch):
    """DART 실패 이유가 facts['dart']에 남고, 판정의 검토 항목이 그 코드를 그대로 쓴다."""
    monkeypatch.setattr(sources, "naver_financials", lambda code, name="": {
        "ticker": code, "name": name, "market": "KR", "as_of": "2026-09-30",
        "revenue_q": [{"period": "2026-09-30", "val": 1e11}],
        "operating_income_q": [{"period": "2026-09-30", "val": 1e10}],
        "net_income_q": [{"period": "2026-09-30", "val": 8e9}],
        "ocf_q": [], "facts_source": ["naver_finance"]})

    def mapping_missing(code, year=None):
        raise sources.DartUnavailable("mapping_missing", f"{code} 없음")

    monkeypatch.setattr(sources, "dart_ocf", mapping_missing)
    cand = {"ticker": "123456", "name": "가상회사", "price": 10000, "market_cap": 1e12}
    facts = runner.fetch_kr_facts(cand)
    assert facts["dart"]["status"] == "mapping_missing"
    assert any("mapping_missing" in g for g in facts["data_gaps"])

    v = scorer.score_company(facts)
    codes = {r["code"] for r in v["needs_review"]}
    assert "dart_corp_mapping_missing" in codes
    assert "dart_key_missing" not in codes              # 원인을 뭉개지 않는다
    assert "ocf_unknown" in codes


def test_kr_facts_key_missing_is_not_a_data_gap(monkeypatch):
    monkeypatch.setattr(sources, "naver_financials", lambda code, name="": {
        "ticker": code, "name": name, "market": "KR", "revenue_q": [], "facts_source": []})

    def no_key(code, year=None):
        raise sources.DartUnavailable("key_missing", "DART_API_KEY 없음")

    monkeypatch.setattr(sources, "dart_ocf", no_key)
    facts = runner.fetch_kr_facts({"ticker": "005930", "name": "삼성전자"})
    assert facts["dart"]["status"] == "key_missing"
    assert not any("key_missing" in g for g in facts["data_gaps"])
    codes = {r["code"] for r in scorer.score_company(facts)["needs_review"]}
    assert "dart_key_missing" in codes


def test_untried_dart_is_not_reported_as_key_missing():
    facts = {"ticker": "005930", "name": "삼성전자", "market": "KR", "revenue_q": [],
             "ocf_q": [], "facts_source": []}
    codes = {r["code"] for r in scorer.score_company(facts)["needs_review"]}
    assert "dart_unchecked" in codes
    assert "dart_key_missing" not in codes


# ────────────────────────────────────────────── 시장별 universe·run_meta 보존

def _verdict(ticker, verdict, market="US"):
    return {"ticker": ticker, "verdict": verdict, "rank": scorer.RANK[verdict], "stage": 3,
            "score": 50, "moat": {"score": 50}, "moat_type": "core_tech", "moat_label": "핵심 기술·부품",
            "sector_tags": [], "action": "관찰·대기", "name": ticker, "market": market,
            "needs_review": [], "moat_badge": None}


def _screen(market, cands, growth_source):
    return {"market": market, "universe_source": "test", "universe_size": len(cands),
            "growth_source": growth_source, "stats": {}, "candidates": cands}


def test_run_meta_and_universe_survive_the_other_market(tmp_path, monkeypatch):
    out = tmp_path / "out"
    us_c = [{"ticker": "ONDS", "name": "Ondas", "market_cap": 2e9, "price": 4.0}]
    kr_c = [{"ticker": "005930", "name": "삼성전자", "market_cap": 5e14, "price": 70000}]
    us_in = tmp_path / "us.json"
    kr_in = tmp_path / "kr.json"
    us_in.write_text(json.dumps(_screen("us", us_c, "SEC frames")), encoding="utf-8")
    kr_in.write_text(json.dumps(_screen("kr", kr_c, "naver")), encoding="utf-8")

    facts = {
        "ONDS": {"ticker": "ONDS", "name": "Ondas", "market": "US", "revenue_q": [], "ocf_q": [],
                 "facts_source": ["sec_companyfacts"]},
        "005930": {"ticker": "005930", "name": "삼성전자", "market": "KR", "revenue_q": [],
                   "ocf_q": [], "facts_source": ["naver_finance"],
                   "dart": {"status": "ok", "corp_code": "00126380"}},
    }
    monkeypatch.setattr(runner, "build_facts", lambda cands, market, want_text=True, overlay=None, **kw:
                        [facts[c["ticker"]] for c in cands])

    runner.run(market="us", candidates_in=us_in, out_dir=out, write=True)
    runner.run(market="kr", candidates_in=kr_in, out_dir=out, write=True)

    payload = json.loads((out / "verdicts.json").read_text(encoding="utf-8"))
    assert set(payload["verdicts"]) == {"ONDS", "005930"}          # 판정은 둘 다 남는다
    assert payload["market"] == "kr"                                # 최상위는 마지막 실행
    assert payload["universe"]["partial"] is True                   # 한국은 부분 스캔
    assert payload["run_meta"]["market_label"] == "한국"

    by = payload["by_market"]
    assert set(by) == {"us", "kr"}
    assert by["us"]["universe"]["partial"] is False                 # 미국의 partial이 지워지지 않았다
    assert by["us"]["run_meta"]["market_label"] == "미국"
    assert by["us"]["run_summary"]["total"] == 1
    assert by["kr"]["universe"]["partial"] is True
    assert by["kr"]["run_summary"]["total"] == 1


def test_old_single_market_file_is_migrated_into_by_market(tmp_path, monkeypatch):
    out = tmp_path / "out"
    out.mkdir(parents=True)
    (out / "verdicts.json").write_text(json.dumps({
        "schema_version": 2, "market": "us", "as_of": "2026-12-09",
        "universe": {"partial": False, "source": "sec+nasdaq"},
        "run_meta": {"market_label": "미국", "with_overlay": True},
        "run_summary": {"total": 8, "counts": {}, "core": [], "small": [], "review_needed": []},
        "verdicts": {"ONDS": _verdict("ONDS", "소액 선점 30%")},
    }), encoding="utf-8")

    kr_c = [{"ticker": "005930", "name": "삼성전자"}]
    kr_in = tmp_path / "kr.json"
    kr_in.write_text(json.dumps(_screen("kr", kr_c, "naver")), encoding="utf-8")
    monkeypatch.setattr(runner, "build_facts", lambda cands, market, want_text=True, overlay=None, **kw: [
        {"ticker": c["ticker"], "name": c["name"], "market": "KR", "revenue_q": [], "ocf_q": []}
        for c in cands])

    runner.run(market="kr", candidates_in=kr_in, out_dir=out, write=True)
    payload = json.loads((out / "verdicts.json").read_text(encoding="utf-8"))
    assert payload["by_market"]["us"]["universe"]["partial"] is False
    assert payload["by_market"]["us"]["run_meta"]["with_overlay"] is True
    assert "ONDS" in payload["verdicts"] and "005930" in payload["verdicts"]
