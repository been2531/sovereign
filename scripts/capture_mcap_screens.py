#!/usr/bin/env python3
"""Ranking + portfolio 시총 column screenshots (1440x900, light + dark)."""
import os
import sys
from playwright.sync_api import sync_playwright

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
URL = "file://" + os.path.abspath(os.path.join(ROOT, "index.html"))
OUT = os.environ.get("PF_SHOT_DIR", "/opt/cursor/artifacts")
PORT = os.environ.get("PF_SERVE_PORT", "5180")


def shot(page, path):
    os.makedirs(os.path.dirname(path) or ".", exist_ok=True)
    page.screenshot(path=path, full_page=False)
    print("wrote", path)


def main():
    base = f"http://127.0.0.1:{PORT}/" if "--live" in sys.argv else URL
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--no-sandbox", "--allow-file-access-from-files"])
        for theme, suffix in (("light", "light"), ("dark", "dark")):
            ctx = b.new_context(viewport={"width": 1440, "height": 900}, color_scheme=theme)
            ctx.add_init_script(
                f"try{{localStorage.setItem('tn-theme','{theme}');"
                "localStorage.removeItem('tn-pf-v1');"
                "localStorage.removeItem('tn-pf-v1-rel-palantir');"
                "localStorage.removeItem('tn-pf-v1-rel-ondas');"
                "}catch(e){}"
            )
            pg = ctx.new_page()
            pg.goto(base)
            pg.wait_for_function("window.__ready===true")
            pg.wait_for_timeout(1200)
            pg.evaluate("__dbg.setView('ranking')")
            pg.wait_for_timeout(900)
            shot(pg, os.path.join(OUT, f"ranking-mcap-{suffix}.png"))
            pg.evaluate("__dbg.setView('portfolio')")
            pg.wait_for_timeout(800)
            shot(pg, os.path.join(OUT, f"portfolio-mcap-{suffix}.png"))
            ctx.close()
        b.close()


if __name__ == "__main__":
    main()
