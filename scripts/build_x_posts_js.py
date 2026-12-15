#!/usr/bin/env python3
"""research/x_network.json → src/x_posts_auto.js (런타임 X API 호출 없음).

최근 포스트는 관찰·신호용. 점수·철학 축 자동 반영 금지.
Usage: python3 scripts/build_x_posts_js.py
"""
from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "research" / "x_network.json"
OUT = ROOT / "src" / "x_posts_auto.js"


def slim_item(it: dict) -> dict:
    pm = it.get("public_metrics") or {}
    return {
        "id": it.get("id"),
        "created_at": it.get("created_at"),
        "text": (it.get("text") or "")[:280],
        "url": it.get("url"),
        "likes": pm.get("like_count"),
        "impressions": pm.get("impression_count"),
    }


def main():
    if not SRC.exists():
        raise SystemExit(f"missing {SRC}")
    raw = json.loads(SRC.read_text())
    nodes = raw.get("nodes") or {}
    posts = raw.get("posts") or {}
    summary = raw.get("summary") or {}

    by_id = {}
    for nid, blob in posts.items():
        meta = nodes.get(nid) or {}
        items = blob.get("items") or []
        username = blob.get("username") or meta.get("username")
        entry = {
            "username": username,
            "confidence": meta.get("confidence"),
            "profile": f"https://x.com/{username}" if username else None,
            "items": [slim_item(x) for x in items[:5]],
            "empty": len(items) == 0,
        }
        if meta.get("note"):
            entry["note"] = meta["note"]
        by_id[nid] = entry

    payload = {
        "as_of": (raw.get("fetched_at") or "")[:10],
        "note": "research/x_network.json offline. X=신호만 · 점수·랭킹 미반영 · 철학 확인 자동 금지.",
        "summary": {
            "posts_accounts": summary.get("posts_fetched_accounts"),
            "with_items": sum(1 for v in by_id.values() if v.get("items")),
            "unmatched_nodes": summary.get("unmatched"),
            "credits_remaining_usd": summary.get("credits_remaining_usd"),
        },
        "byId": by_id,
        "signals": raw.get("signals") or {},
        "influencers": raw.get("influencers") or {},
    }
    body = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    OUT.write_text(
        "/* X posts snapshot. scripts/build_x_posts_js.py 가 생성. 수동 편집 말 것. */\n"
        f"const X_POSTS={body};\n"
    )
    print(f"wrote {OUT.relative_to(ROOT)} · {len(by_id)} accounts · {payload['summary']['with_items']} with posts")


if __name__ == "__main__":
    main()
