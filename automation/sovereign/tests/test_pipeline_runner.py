"""차분·리포트·자동 갱신기 시험 (네트워크 없음)."""
import json
from pathlib import Path

from automation.sovereign import pipeline_runner as runner
from automation.sovereign import sovereign_scorer as s


def V(ticker, verdict, stage=3):
    return {"ticker": ticker, "verdict": verdict, "rank": s.RANK[verdict], "stage": stage,
            "score": 50, "moat": {"score": 50}, "moat_type": "core_tech", "moat_label": "핵심 기술·부품",
            "sector_tags": [], "action": "관찰·대기", "name": ticker, "market": "US",
            "needs_review": [], "moat_badge": None}


def test_diff_classifies_every_move():
    prev = {"A": V("A", "관찰"), "B": V("B", "소액 선점 30%"), "C": V("C", "풀매수 가능"),
            "D": V("D", "관찰"), "E": V("E", "관찰")}
    new = {"A": V("A", "소액 선점 30%"),          # 승급
           "B": V("B", "관찰"),                   # 강등
           "C": V("C", "제외"),                   # 하드 컷
           "D": V("D", "관찰"),                   # 그대로
           "F": V("F", "관찰")}                   # 신규
    d = runner.diff_verdicts(prev, new)
    assert d["upgraded"] == ["A"]
    assert d["downgraded"] == ["B"]
    assert d["cut"] == ["C"]
    assert d["unchanged"] == ["D"]
    assert d["new"] == ["F"]
    assert d["out_of_scope"] == ["E"]


def test_report_is_three_to_five_lines():
    prev = {"A": V("A", "관찰")}
    new = {"A": V("A", "풀매수 가능"), "B": V("B", "관찰"), "C": V("C", "제외")}
    summary = s.summarize(new, "2026-12-10")
    diff = runner.diff_verdicts(prev, new)
    text = runner.render_report(summary, diff, prev, new)
    lines = text.splitlines()
    assert 3 <= len(lines) <= 5
    assert "2026-12-10" in lines[0] and "풀매수 가능 1" in lines[0]
    assert "승급 1" in lines[1]
    assert "투자 권유" in lines[-1]


def test_first_run_report(facts):
    new = {t: s.score_company(facts(t)) for t in ("onds", "powl")}
    summary = s.summarize(new, "2026-12-10")
    diff = runner.diff_verdicts({}, new)
    text = runner.render_report(summary, diff, {}, new)
    assert "첫 스냅샷" in text
    assert 3 <= len(text.splitlines()) <= 5


def test_overlay_overrides_and_records_fields():
    f = {"ticker": "ONDS", "facts_source": []}
    out = runner.apply_overlay(f, {"ONDS": {"top_customer_pct": 0.42,
                                            "sources": [{"label": "10-Q", "url": "u"}],
                                            "as_of": "2026-12-09"}})
    assert out["top_customer_pct"] == 0.42
    assert "top_customer_pct" in out["overlay"]["fields"]
    assert out["sources"][0]["url"] == "u"


def test_run_end_to_end_writes_schema(facts, tmp_path, monkeypatch):
    cands = [{"ticker": "ONDS", "name": "Ondas", "market_cap": 2.3e9, "price": 4.0},
             {"ticker": "POWL", "name": "Powell", "market_cap": 5.8e9, "price": 159.0}]
    screen = {"market": "us", "universe_source": "test", "universe_size": 2,
              "growth_source": "test", "stats": {}, "candidates": cands}
    cin = tmp_path / "candidates.json"
    cin.write_text(json.dumps(screen), encoding="utf-8")

    fixtures = {"ONDS": facts("onds"), "POWL": facts("powl")}
    monkeypatch.setattr(runner, "build_facts",
                        lambda candidates, market, want_text=True, overlay=None, **kw: [fixtures[c["ticker"]] for c in candidates])

    res = runner.run(market="us", candidates_in=cin, out_dir=tmp_path / "out", write=True)
    payload = json.loads((tmp_path / "out" / "verdicts.json").read_text(encoding="utf-8"))
    feed = json.loads((tmp_path / "out" / "feed.json").read_text(encoding="utf-8"))

    assert payload["schema_version"] >= 2
    # #137 철학 게이트(2026-12-13): POWL fixture는 9축 62.5점·확인 2축이라 풀매수가
    # 소액으로 제한된다(philosophy_thin_gate). 게이트가 판정 경로에 실제로 걸린다는 증거다.
    assert payload["summary"]["counts"]["풀매수 가능"] == 0
    assert payload["verdicts"]["POWL"]["verdict"] == "소액 선점 30%"
    assert [c["code"] for c in payload["verdicts"]["POWL"]["caps"]
            if c["code"].startswith("philosophy")] == ["philosophy_thin_gate"]
    assert payload["verdicts"]["ONDS"]["verdict"] == "소액 선점 30%"
    for v in payload["verdicts"].values():
        assert v["moat_type"] in {"platform_os", "core_tech"}
        assert isinstance(v["moat_label"], str) and v["moat_label"]
        assert "tranches" in v and "needs_review" in v
        p = v["philosophy"]
        assert p["status"] in {"computed", "not_computed"}
        assert set(p["axis_scores"]) == set(s.AX_WEIGHTS)
        assert p["confirmed_count"] == sum(
            1 for a in p["axis_scores"].values() if a["status"] != "not_computed")
    # ONDS는 수기 스냅샷에 있어 5축이 붙는다: 기존 3축(dur·sos·gov) + 수기 5축.
    # 스냅샷이 없으면(직접 score_company만 부르면) confirmed_count는 3이다.
    assert payload["verdicts"]["ONDS"]["philosophy"]["confirmed_count"] == 8
    assert payload["verdicts"]["ONDS"]["philosophy"]["score"] == 56.2
    assert payload["verdicts"]["ONDS"]["philosophy"]["axis_scores"]["ai"]["status"] == "확인"
    assert payload["run_meta"]["manual_axes"]["attached"] == 1  # ONDS만 스냅샷에 있음
    assert payload["verdicts"]["POWL"]["philosophy"]["axis_scores"]["gov"]["status"] == "확인"
    assert feed["verdicts"] and "moat_type" in feed["verdicts"][0]
    for item in feed["verdicts"]:
        assert "philosophy_status" in item and "philosophy_confirmed" in item
        assert "philosophy_score" in item and "philosophy_interval" in item
        assert "valuation_ps" in item and "valuation_tier" in item
        assert "valuation_cap" in item
        assert item["valuation_tier"] in {"unknown", "normal", "stretched", "extreme"}
    by_ticker = {i["ticker"]: i for i in feed["verdicts"]}
    assert by_ticker["ONDS"]["valuation_tier"] == "normal"  # P/S 약 7배
    assert by_ticker["POWL"]["valuation_tier"] == "normal"  # P/S 약 4.6배
    assert (tmp_path / "out" / "report_2026-12-10.md").exists() or any(
        (tmp_path / "out").glob("report_*.md"))
    assert res["summary"]["total"] == 2


def test_run_marks_ps_extreme_in_feed_and_report(facts, tmp_path, monkeypatch):
    # P/S 50배↑와 100배↑는 verdict가 같아도(관찰 상한) tier·cap으로 구분한다.
    extreme = facts("onds")
    extreme["market_cap"] = 40_000_000_000.0  # TTM 매출 약 3.3억 → P/S 약 121배
    cands = [{"ticker": "ONDS", "name": "Ondas",
              "market_cap": 40_000_000_000.0, "price": 4.0}]
    screen = {"market": "us", "universe_source": "test", "universe_size": 1,
              "growth_source": "test", "stats": {}, "candidates": cands}
    cin = tmp_path / "candidates.json"
    cin.write_text(json.dumps(screen), encoding="utf-8")
    monkeypatch.setattr(runner, "build_facts",
                        lambda candidates, market, want_text=True, overlay=None, **kw: [extreme])

    res = runner.run(market="us", candidates_in=cin, out_dir=tmp_path / "out", write=True)
    feed = json.loads((tmp_path / "out" / "feed.json").read_text(encoding="utf-8"))
    item = feed["verdicts"][0]
    assert item["valuation_tier"] == "extreme"
    assert item["valuation_cap"] == "valuation_extreme"
    assert item["valuation_ps"] and item["valuation_ps"] >= 100
    assert res["verdicts"]["ONDS"]["verdict"] == "관찰"
    assert "P/S 100배↑ 극단 1종(ONDS)" in res["report"]


def test_second_run_reports_upgrade(facts, tmp_path, monkeypatch):
    # 1회차: OCF를 지워 소액으로. 종목은 ANET fixture를 쓴다 — 9축 100점·확인 3축이라
    # 철학 게이트(#137)를 통과해 2회차에 풀매수까지 올라갈 수 있다(POWL fixture는 확인 2축이라
    # 게이트가 소액에 묶는다: test_pipeline_runner의 end-to-end 시험이 그 상태를 검사한다).
    weak = facts("anet")
    weak["ocf_q"] = [{"period": p, "val": -5.0} for p in ("2025-12-31", "2026-03-31", "2026-06-30", "2026-09-30")]
    strong = facts("anet")
    cands = [{"ticker": "ANET", "name": "Arista", "market_cap": 2.44e11, "price": 193.32}]
    screen = {"market": "us", "universe_source": "t", "universe_size": 1, "growth_source": "t",
              "stats": {}, "candidates": cands}
    cin = tmp_path / "c.json"
    cin.write_text(json.dumps(screen), encoding="utf-8")
    out = tmp_path / "out"

    monkeypatch.setattr(runner, "build_facts", lambda *a, **k: [weak])
    r1 = runner.run(market="us", candidates_in=cin, out_dir=out, write=True)
    assert r1["verdicts"]["ANET"]["verdict"] == "소액 선점 30%"

    monkeypatch.setattr(runner, "build_facts", lambda *a, **k: [strong])
    r2 = runner.run(market="us", candidates_in=cin, out_dir=out, previous=out / "verdicts.json", write=True)
    assert r2["verdicts"]["ANET"]["verdict"] == "풀매수 가능"
    assert r2["diff"]["upgraded"] == ["ANET"]
    assert "승급 1" in r2["report"]


def test_no_write_and_no_telegram(tmp_path, monkeypatch):
    cands = [{"ticker": "X", "name": "X Co", "market_cap": 1e9, "price": 5.0}]
    screen = {"market": "us", "candidates": cands, "stats": {}}
    cin = tmp_path / "c.json"
    cin.write_text(json.dumps(screen), encoding="utf-8")
    monkeypatch.setattr(runner, "build_facts", lambda *a, **k: [{"ticker": "X", "market": "US",
                                                               "revenue_q": [], "ocf_q": []}])
    monkeypatch.delenv("TELEGRAM_BOT_TOKEN", raising=False)
    res = runner.run(market="us", candidates_in=cin, out_dir=tmp_path / "none", write=False, telegram=True)
    assert res["summary"]["total"] == 1
    assert not (tmp_path / "none").exists()


def test_sec_facts_keep_candidate_ticker(monkeypatch):
    """SEC companyfacts는 ticker를 빈 문자열로 준다 — 후보 티커를 덮어쓰면 안 된다.

    2026-12-10 실전 실행에서 companyfacts 경로를 탄 미국 40종이 전부 '?' 한 건으로
    합쳐졌다(score_many가 verdicts[v['ticker']]로 키를 잡기 때문).
    """
    from automation.sovereign import sources

    monkeypatch.setattr(sources, "sec_companyfacts", lambda cik: {
        "ticker": "", "cik": cik, "market": "US", "as_of": None,
        "revenue_q": [], "ocf_q": [], "facts_source": ["sec_companyfacts"]})
    monkeypatch.setattr(sources, "yahoo_shares", lambda ticker: [])

    def _no_text(cik):
        raise sources.SourceUnavailable("text blocked")

    monkeypatch.setattr(sources, "sec_latest_filing_text", _no_text)

    cand = {"ticker": "KROS", "name": "Keros Therapeutics, Inc.", "cik": 1664710,
            "price": 12.86, "market_cap": 252369450.0, "sector_tags": [],
            "moat_role": "finished"}
    facts = runner.fetch_us_facts(cand, want_text=True)
    assert facts["ticker"] == "KROS"
    assert facts["name"] == "Keros Therapeutics, Inc."


def test_sec_facts_do_not_merge_distinct_tickers(monkeypatch):
    """두 종목이 한 키로 합쳐지지 않는지 score_many까지 확인한다."""
    from automation.sovereign import sources, sovereign_scorer as scorer

    monkeypatch.setattr(sources, "sec_companyfacts", lambda cik: {
        "ticker": "", "cik": cik, "market": "US", "as_of": None,
        "revenue_q": [], "ocf_q": [], "facts_source": ["sec_companyfacts"]})
    monkeypatch.setattr(sources, "yahoo_shares", lambda ticker: [])
    monkeypatch.setattr(sources, "sec_latest_filing_text",
                        lambda cik: (_ for _ in ()).throw(sources.SourceUnavailable("x")))

    rows = [runner.fetch_us_facts({"ticker": t, "name": t, "cik": cik, "price": 10.0,
                                   "market_cap": 1e9, "sector_tags": [], "moat_role": "finished"},
                                  want_text=False)
            for t, cik in (("KROS", 1664710), ("NRIX", 1549595))]
    verdicts = scorer.score_many(rows)
    assert set(verdicts) == {"KROS", "NRIX"}


def test_fetch_us_facts_attaches_gov_evidence_and_network(monkeypatch):
    """감사 후속 4번: PoR 신호가 gov_evidence로 남고, N8이 facts에 붙는다."""
    from automation.sovereign import sources

    monkeypatch.setattr(sources, "sec_companyfacts", lambda cik: {
        "ticker": "", "cik": cik, "market": "US", "as_of": "2026-09-30",
        "revenue_q": [], "ocf_q": [], "facts_source": ["sec_companyfacts"]})
    monkeypatch.setattr(sources, "yahoo_shares", lambda ticker: [])
    monkeypatch.setattr(sources, "sec_latest_filing_text", lambda cik: {
        "text_scanned": True, "going_concern_doubt": False,
        "program_of_record": True, "por_signals": ["program of record"],
        "atm_or_shelf": True, "atm_remaining": 50.0,
        "backlog_usd": 613_000_000.0, "backlog_basis": "backlog was $613 million",
        "form": "10-Q", "filed": "2026-11-12",
        "url": "https://www.sec.gov/Archives/edgar/data/1646188/x.htm"})

    cand = {"ticker": "ONDS", "name": "Ondas", "cik": 1646188, "price": 4.0,
            "market_cap": 2.3e9, "sector_tags": [], "moat_role": "finished"}
    facts = runner.fetch_us_facts(cand, want_text=True)
    assert facts["gov_evidence"]["por_signals"] == ["program of record"]
    assert facts["gov_evidence"]["form"] == "10-Q"
    assert facts["atm_remaining"] == 50.0
    assert facts["backlog_usd"] == 613_000_000.0
    assert facts["network_n8"]["n8"] == 34.3  # data/network_n8.json 실측값
    assert facts["network_n8"]["outside"] is False


def test_fetch_us_facts_without_graph_entry_has_no_network(monkeypatch):
    """그래프에 없는 종목은 network_n8 키 자체가 없다 → network 축 not_computed."""
    from automation.sovereign import sources

    monkeypatch.setattr(sources, "sec_companyfacts", lambda cik: {
        "ticker": "", "cik": cik, "market": "US", "as_of": None,
        "revenue_q": [], "ocf_q": [], "facts_source": ["sec_companyfacts"]})
    monkeypatch.setattr(sources, "yahoo_shares", lambda ticker: [])
    monkeypatch.setattr(sources, "sec_latest_filing_text",
                        lambda cik: (_ for _ in ()).throw(sources.SourceUnavailable("x")))

    facts = runner.fetch_us_facts({"ticker": "KROS", "name": "Keros", "cik": 1664710,
                                   "price": 12.86, "market_cap": 252369450.0,
                                   "sector_tags": [], "moat_role": "finished"},
                                  want_text=True)
    assert "network_n8" not in facts
    assert "gov_evidence" not in facts


def test_fetch_kr_facts_dart_disclosure_sources(monkeypatch):
    """감사 후속 6번: DART 키가 있으면 최근 공시 원문 링크가 sources에 붙는다."""
    from automation.sovereign import sources

    monkeypatch.setattr(sources, "naver_financials", lambda code, name="": {
        "ticker": code, "name": name, "market": "KR", "as_of": "2026-09-30",
        "revenue_q": [{"period": "2026-09-30", "val": 100.0}],
        "operating_income_q": [], "net_income_q": [], "ocf_q": [],
        "facts_source": ["naver_finance"]})
    monkeypatch.setattr(sources, "dart_ocf", lambda code, year=None, reprt_code=None, **k: {
        "corp_code": "00126380", "ocf_ytd": {"period": "2026-09-30", "val": 10.0},
        "bsns_year": 2026, "reprt_code": "11014", "fs_div": "CFS"})
    monkeypatch.setattr(sources, "dart_latest_disclosures", lambda code, **k: [
        {"label": "DART 사업보고서 2026-03-31",
         "url": "https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260331001234"}])

    facts = runner.fetch_kr_facts({"ticker": "267260", "name": "HD현대일렉트릭",
                                   "price": 100000.0, "market_cap": 1e13,
                                   "sector_tags": [], "moat_role": "finished"})
    urls = [s["url"] for s in facts["sources"]]
    assert any("dart.fss.or.kr/dsaf001/main.do?rcpNo=20260331001234" in u for u in urls)
    assert "dart_disclosures" in facts["facts_source"]
    assert facts["dart_sources"] == {"status": "ok", "count": 1}


def test_fetch_kr_facts_naver_fallback_when_no_dart_key(monkeypatch):
    """감사 후속 6번: DART 키가 없어도 네이버 증권 종목 링크는 붙는다(라벨 구분)."""
    from automation.sovereign import sources

    monkeypatch.setattr(sources, "naver_financials", lambda code, name="": {
        "ticker": code, "name": name, "market": "KR", "as_of": "2026-09-30",
        "revenue_q": [{"period": "2026-09-30", "val": 100.0}],
        "operating_income_q": [], "net_income_q": [], "ocf_q": [],
        "facts_source": ["naver_finance"]})
    monkeypatch.setattr(sources, "dart_ocf", lambda code, year=None, reprt_code=None, **k:
                        (_ for _ in ()).throw(
                            sources.DartUnavailable("key_missing", "DART_API_KEY 없음")))

    facts = runner.fetch_kr_facts({"ticker": "267260", "name": "HD현대일렉트릭",
                                   "price": 100000.0, "market_cap": 1e13,
                                   "sector_tags": [], "moat_role": "finished"})
    urls = [s["url"] for s in facts["sources"]]
    assert urls == ["https://m.stock.naver.com/domestic/stock/267260/total"]
    assert facts["sources"][0]["label"] == "네이버 증권 종목"
    assert facts["dart_sources"]["count"] == 0


def test_report_shows_exit_review():
    prev = {"A": V("A", "풀매수 가능")}
    new_a = V("A", "제외")
    new_a["exit_review"] = {"trigger": "hard_cut", "action": "exit_review",
                            "from": "풀매수 가능", "to": "제외",
                            "detail": ["going_concern"],
                            "note": "새 하드 컷 발생 → 청산 검토. 자동 매도가 아니다."}
    new = {"A": new_a}
    summary = s.summarize(new, "2026-12-10")
    diff = runner.diff_verdicts(prev, new)
    text = runner.render_report(summary, diff, prev, new)
    assert "청산 검토 1" in text
    assert "청산 검토 A(풀매수 가능→제외)" in text
    assert 3 <= len(text.splitlines()) <= 5


def test_build_facts_reads_facts_dir_before_network(tmp_path, monkeypatch):
    """facts_dir의 캐시로 네트워크 없이 같은 판정을 재현한다(재판정용)."""
    f = {"ticker": "PLTR", "name": "Palantir", "market": "US", "revenue_q": [],
         "facts_source": []}
    (tmp_path / "us_PLTR.json").write_text(json.dumps(f), encoding="utf-8")

    def boom(*a, **k):
        raise AssertionError("네트워크를 부르면 안 된다")

    monkeypatch.setattr(runner, "fetch_us_facts", boom)
    rows = runner.build_facts([{"ticker": "PLTR", "name": "Palantir Technologies Inc.",
                                "market_cap": 4.5e11, "price": 180.0}], "us", facts_dir=tmp_path)
    assert rows[0]["ticker"] == "PLTR"
    assert rows[0]["market_cap"] == 4.5e11        # 캐시에 없던 값은 후보에서 채운다
    assert rows[0]["price"] == 180.0


def test_run_unified_pool_includes_seeds(facts, tmp_path, monkeypatch):
    """통합 풀(기존 후보 + 시드)에서 시드가 대장주 층으로 판정되는지."""
    cands = [{"ticker": "ONDS", "name": "Ondas", "market_cap": 2.3e9, "price": 4.0},
             {"ticker": "PLTR", "name": "Palantir Technologies Inc.",
              "market_cap": 4.5e11, "price": 180.0, "seed": True}]
    screen = {"market": "us", "universe_source": "test", "universe_size": 2,
              "growth_source": "test", "stats": {}, "candidates": cands}
    cin = tmp_path / "candidates.json"
    cin.write_text(json.dumps(screen), encoding="utf-8")
    pltr = facts("powl")           # 시험용: powl 픽스처를 PLTR 자리로 쓴다(판정 경로만 본다)
    pltr = {**pltr, "ticker": "PLTR", "market_cap": 4.5e11}
    fixtures = {"ONDS": facts("onds"), "PLTR": pltr}
    monkeypatch.setattr(runner, "build_facts",
                        lambda candidates, market, want_text=True, overlay=None, **kw:
                        [fixtures[c["ticker"]] for c in candidates])
    res = runner.run(market="us", candidates_in=cin, out_dir=tmp_path / "out", write=True)
    assert set(res["verdicts"]) == {"ONDS", "PLTR"}
    assert res["verdicts"]["PLTR"]["verdict"] in s.RANK
