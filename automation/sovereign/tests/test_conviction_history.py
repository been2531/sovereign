# -*- coding: utf-8 -*-
"""확신도 % · 변동폭 · 테제 변동 이력 회귀 — 2026-12-11 사용자 확정 A안.

확정 내용
- 카드 표면은 `소액 30%`·`4단계` 같은 글자 라벨 대신 **확신도 %**(76점 배점표 계산값)와
  **이전 이벤트 대비 변동폭**(▲ 빨강 --up / ▼ 파랑 --down)만 보여준다.
- 확신도 %의 단일 원천은 priority.py 76점표다: pct = round(pr / 76 * 100, 1).
  채팅 예시에서 쓴 임의 가점(71.1% → 73.7% 같은)은 쓰지 않는다.
- 제외(하드컷)는 0.0% · CUT.
- `▶ 상세 근거` 안에 `📜 테제 변동 이력` 타임라인(날짜·이벤트·그날 %·변동폭·근거)이 붙는다.
"""
import importlib
import re
import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[3]
SOV = ROOT / "sovereign-os"
if str(SOV) not in sys.path:
    sys.path.insert(0, str(SOV))
if str(ROOT) not in sys.path:
    sys.path.insert(0, str(ROOT))

import priority as PR          # noqa: E402
import thesis_history as TH    # noqa: E402
import verdicts80 as V80       # noqa: E402


def _build():
    import build
    importlib.reload(V80)
    importlib.reload(PR)
    return importlib.reload(build)


def _rows():
    return PR.attach(V80.rows())


def _row(sym):
    for r in _rows():
        if r["t"] == sym:
            return r
    raise AssertionError("없는 종목: %s" % sym)


def _card(html, sym):
    m = re.search(r'<article class="card vcard" data-sym="%s".*?</article>' % sym, html, re.S)
    assert m, "카드 없음: %s" % sym
    return m.group(0)


def _surface(card):
    """카드 겉면(접힌 상세 근거 앞부분)만 — 라벨 제거 검사용."""
    return card.split("<details")[0]


# ---------------------------------------------------------------- 배점표 → %
def test_conviction_is_pr_over_76_one_decimal():
    assert PR.conviction_pct(0) == 0.0
    assert PR.conviction_pct(38) == 50.0
    assert PR.conviction_pct(46) == 60.5        # PL (12/12 영업현금 적자 전환 반영)
    assert PR.conviction_pct(51) == 67.1
    assert PR.conviction_pct(67) == 88.2        # PLTR
    assert PR.conviction_pct(76) == 100.0


def test_every_row_pct_equals_its_table_score():
    for r in _rows():
        want = 0.0 if r["grp"] == "cut" else round(r["pr"] / 76 * 100, 1)
        assert r["pct"] == want, (r["t"], r["pct"], r["pr"])
        assert 0.0 <= r["pct"] <= 100.0, r["t"]


def test_cut_group_is_zero_and_flagged():
    k = _row("KRMN")
    assert k["grp"] == "cut" and k["cut"] is True
    assert k["pct"] == 0.0
    assert round(k["pr"] / 76 * 100, 1) == 84.2   # 배점표로는 84.2지만 CUT은 0으로 둔다


def test_pl_is_60_5_not_the_chat_example():
    pl = _row("PL")
    assert (pl["pr"], pl["denom"]) == (46, 76)
    assert pl["pct"] == 60.5
    assert pl["pct"] != 73.7 and pl["pct"] != 71.1


# ---------------------------------------------------------------- 이력 스키마
def test_history_schema_and_delta_math():
    for t in TH.tickers():
        ev = TH.events(t)
        assert ev, t
        prev = None
        for e in ev:
            assert set(e) >= {"date", "event", "pct", "delta_pp", "summary"}, (t, e)
            assert re.fullmatch(r"\d{4}-\d{2}-\d{2}", e["date"]), (t, e["date"])
            assert e["summary"], (t, e["date"])
            if prev is None:
                assert e["delta_pp"] is None, (t, e["date"])
            else:
                assert e["delta_pp"] == round(e["pct"] - prev, 1), (t, e["date"])
            prev = e["pct"]


def test_history_last_value_is_current_conviction():
    """마지막 기록값 = 지금 배점표 계산값 — 이력과 뱃지가 어긋나지 않는다."""
    for t in TH.tickers():
        r = _row(t)
        assert TH.events(t)[-1]["pct"] == r["pct"], (t, TH.events(t)[-1]["pct"], r["pct"])


def test_pl_history_is_real_events_with_no_invented_gain():
    ev = TH.events("PL")
    assert [(e["date"], e["pct"]) for e in ev] == [("2026-12-08", 67.1), ("2026-12-11", 67.1),
                                                   ("2026-12-12", 60.5)]
    assert ev[1]["delta_pp"] == 0.0
    assert ev[1]["event"] == "Q3 FY27 어닝콜"
    assert "450.8M" in ev[1]["summary"] and "1B" in ev[1]["summary"]
    # 12/12는 10-Q로 영업현금 TTM이 적자로 바뀐 날 — 점수는 내려간다(임의 가점 없음).
    assert ev[2]["delta_pp"] == -6.6
    assert "-$2.1M" in ev[2]["summary"]
    # A안: 채팅 예시 숫자는 기록에도 없다.
    joined = " ".join(e["summary"] for e in ev)
    assert "73.7" not in joined and "71.1" not in joined


def test_main_tickers_have_history():
    for t in ("PL", "PLTR", "ONDS", "KRMN"):
        assert len(TH.events(t)) >= 2, t


# ---------------------------------------------------------------- 카드 표면
def test_badge_shows_pct_and_colored_delta():
    b = _build()
    pl = _card(b.pane_pass(), "PL")
    assert '<b class="cvt">60.5<i>%</i></b>' in pl
    assert '<span class="cvd down">▼ -6.6%p</span>' in pl         # 영업현금 적자 전환은 --down(파랑)
    pltr = _card(b.pane_leaders(), "PLTR")
    assert '<b class="cvt">98.7<i>%</i></b>' in pltr
    assert '<span class="cvd up">▲ +10.5%p</span>' in pltr       # 상승은 --up(빨강)
    krmn = _card(b.pane_pass(), "KRMN")
    assert '<b class="cvt cut">CUT<i>0%</i></b>' in krmn
    # 12/12 재판정에서는 점수가 안 움직였다 — 직전 변화(12/11 -63.2%p)는 이력에 남는다.
    assert '<span class="cvd flat">─ 0.0%p</span>' in krmn
    assert '<i class="down">-63.2%p</i>' in krmn                   # 이력 안 12/11 하락은 --down(파랑)


def test_old_labels_left_the_card_surface():
    b = _build()
    for sym in ("PL", "PLTR", "ONDS", "KRMN"):
        html = b.pane_pass() + b.pane_leaders()
        surf = _surface(_card(html, sym))
        assert 'class="jd' not in surf, sym
        assert "단계" not in surf, sym          # '4단계' 글자 라벨은 표면에서 사라졌다
        assert "소액 30%" not in surf, sym


def test_cut_card_has_no_percent_badge():
    b = _build()
    surf = _surface(_card(b.pane_pass(), "KRMN"))
    assert "CUT" in surf
    assert "84.2" not in surf                   # 배점표 점수는 CUT 카드에 노출하지 않는다


# ---------------------------------------------------------------- 타임라인
def test_timeline_rendered_inside_detail():
    b = _build()
    card = _card(b.pane_pass(), "PL")
    assert "📜 테제 변동 이력" in card
    assert card.count('class="tl-i"') == 3
    assert "12/12" in card and "12/11" in card and "12/08" in card
    for txt in ("10-Q 반영 — 영업현금 적자 전환", "Q3 FY27 어닝콜", "전수조사 편입"):
        assert txt in card
    # 최신이 위
    assert card.index("10-Q 반영") < card.index("Q3 FY27 어닝콜")


def test_stock_without_history_gets_today_baseline():
    b = _build()
    card = _card(b.pane_pass(), "STDN") if "STDN" in b.pane_pass() else _card(b.pane_pass(), "FLY")
    assert "📜 테제 변동 이력" in card
    assert "자동 판정" in card
    assert "기준" in card


# ---------------------------------------------------------------- CSS·모델
def test_up_down_colors_defined_in_light_and_dark():
    tpl = (SOV / "index.template.html").read_text(encoding="utf-8")
    root = tpl.split("@media (prefers-color-scheme:dark)")[0]
    dark = tpl.split("@media (prefers-color-scheme:dark)")[1]
    assert "--up:" in root and "--down:" in root
    assert "--up:" in dark and "--down:" in dark
    assert ".cvd.up{color:var(--up)" in tpl
    assert ".cvd.down{color:var(--down)" in tpl


def test_model_carries_conviction_and_history():
    b = _build()
    m = b._model()["stocks"]
    assert m["PL"]["pct"] == 60.5
    assert [e["date"] for e in m["PL"]["hist"]] == ["2026-12-08", "2026-12-11", "2026-12-12"]
    assert m["KRMN"]["cut"] is True and m["KRMN"]["pct"] == 0.0
    assert m["ANET"]["pct"] == 97.4


def test_model_growth_is_a_ratio_not_percent():
    """JS는 growth(비율)×100으로 %를 만든다 — 배점표 percent가 섞이면 +155900%가 된다."""
    m = _build()._model()["stocks"]
    for sym, s in m.items():
        g = s.get("growth")
        if g is None:
            continue
        assert abs(g) < 1000, (sym, g)
    assert round(m["ONDS"]["growth"] * 100) == 1559      # +1,559%(비율 15.59)
    assert round(m["PL"]["growth"] * 100) == 32


def test_built_index_html_has_badge_and_timeline():
    html = (SOV / "index.html").read_text(encoding="utf-8")
    assert "{{" not in html
    assert '<b class="cvt">67.1<i>%</i></b>' in html
    assert "📜 테제 변동 이력" in html
    assert "function convLine" in html and "function timeline" in html
