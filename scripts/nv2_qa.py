#!/usr/bin/env python3
"""network-v2 QA : 기능별 동작 + 레이아웃 단언(경계 상자·겹침·넘침) + 다크/라이트 캡처.
사용: /tmp/pwenv/bin/python scripts/nv2_qa.py [출력폴더]   (playwright 필요)
이미지를 눈으로 볼 수 없으므로 '보이는 요소의 경계 상자'를 숫자로 검사한다."""
import sys, os, json
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.expanduser('~/ai-workspace/tnd-shots/v2')
os.makedirs(OUT, exist_ok=True)
URL = 'file://' + ROOT + '/index.html'
FAILS = []; NOTES = []
def ok(c, m):
    if not c: FAILS.append(m)
    print(('  ok  ' if c else '  FAIL ') + m)
RECT = """(sel)=>{const e=typeof sel==='string'?document.querySelector(sel):sel;if(!e)return null;const r=e.getBoundingClientRect();
  const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||(r.width===0&&r.height===0))return null;
  return {x0:r.left,y0:r.top,x1:r.right,y1:r.bottom,w:r.width,h:r.height}}"""
def rect(pg, sel): return pg.evaluate(RECT, sel)
def hit(a, b, m=0): return a and b and a['x0'] < b['x1']+m and a['x1'] > b['x0']-m and a['y0'] < b['y1']+m and a['y1'] > b['y0']-m
def inside(a, b, m=1): return a and b and a['x0'] >= b['x0']-m and a['x1'] <= b['x1']+m and a['y0'] >= b['y0']-m and a['y1'] <= b['y1']+m
def center(pg, nid):
    """노드 중심의 화면 좌표(데이터 좌표 × 줌) — bbox 중심은 뱃지·펄스 때문에 어긋날 수 있다."""
    return pg.evaluate("""(id)=>{const n=window.__dbg.nodes.find(x=>x.id===id);const e=document.querySelector('.node[data-id="'+id+'"]');if(!n||!e)return null;
      const t=d3.zoomTransform(document.querySelector('#gsvg')),r=document.querySelector('#gsvg').getBoundingClientRect();return {x:r.left+n.x*t.k+t.x,y:r.top+n.y*t.k+t.y,disp:getComputedStyle(e).display}}""", nid)
def click_node(pg, nid):
    """노드 중심에서 elementFromPoint 로 실제 그 노드가 맞는지 확인하고, 가려졌으면 주변 점을 찾아 클릭.
    전체 화면이 영역 카드일 때는 그 카드 또는 selectNode 로 같은 선택을 연다."""
    if pg.evaluate("document.querySelector('#v-network').classList.contains('af-board')"):
        how = pg.evaluate("""(id)=>{const b=document.querySelector('#afBoard .afc[data-id="'+id+'"]');if(b){b.click();return 'card'}window.__dbg.selectNode(id,{fromClick:true});return 'sel'}""", nid)
        assert how, nid + ' 선택 실패'
        pg.wait_for_timeout(450)
        return
    c = center(pg, nid); assert c and c['disp'] != 'none', nid + ' 안 보임'
    pt = pg.evaluate("""([id,x,y])=>{const ok=(a,b)=>{const e=document.elementFromPoint(a,b);const n=e&&e.closest('.node');return !!n&&n.dataset.id===id};
      if(ok(x,y))return [x,y];for(const r of [4,8,12,16,22])for(let a=0;a<8;a++){const px=x+r*Math.cos(a*Math.PI/4),py=y+r*Math.sin(a*Math.PI/4);if(ok(px,py))return [px,py]}return null}""", [nid, c['x'], c['y']])
    assert pt, nid + ' 클릭 지점 가려짐'
    pg.mouse.click(pt[0], pt[1]); pg.wait_for_timeout(450)
def kval(pg): return pg.evaluate("d3.zoomTransform(document.querySelector('#gsvg')).k")
def poke(pg, sel):
    vis = pg.evaluate("""(s)=>{const e=document.querySelector(s);if(!e)return false;const c=getComputedStyle(e);const r=e.getBoundingClientRect();return c.display!=='none'&&c.visibility!=='hidden'&&r.width>0}""", sel)
    if vis: pg.click(sel)
    else: pg.evaluate("(s)=>document.querySelector(s).click()", sel)
def zoom_to(pg, target):
    for _ in range(14):
        k = kval(pg)
        if abs(k-target)/target < .12: break
        poke(pg, '#zi' if k < target else '#zo'); pg.wait_for_timeout(420)
    pg.wait_for_timeout(300)
def vis_nodes(pg):
    return pg.evaluate("""()=>{const o={co:0,pe:0,hub:0};document.querySelectorAll('#gsvg .node').forEach(n=>{if(getComputedStyle(n).display==='none')return;const c=n.firstElementChild;const op=c?+getComputedStyle(c).opacity:1;if(op<.5)return;
      if(n.classList.contains('n-pe'))o.pe++;else if(n.classList.contains('n-co'))o.co++;else o.hub++});return o}""")
def common_layout(pg, tag):
    st = rect(pg, '#stage'); gp = rect(pg, '.gp')
    board = pg.evaluate("document.querySelector('#v-network').classList.contains('af-board')")
    if board:
        ab = rect(pg, '#afBoard')
        ok(ab is not None and inside(ab, st, 2), f'{tag}: 영역 카드가 스테이지 안')
    else:
        parts = {k: rect(pg, s) for k, s in [('time', '#nvTime'), ('chain', '#nvChain'), ('legend', '#legend'), ('ghint', '#ghint'), ('plbar', '#plbar')]}
        ok(parts['time'] is not None and inside(parts['time'], st), f'{tag}: 시간 막대가 스테이지 안에 있음')
        for a, b in [('time', 'legend'), ('time', 'chain'), ('chain', 'legend'), ('time', 'ghint'), ('chain', 'ghint')]:
            ok(not hit(parts[a], parts[b], 2), f'{tag}: {a}와 {b} 겹치지 않음')
        if parts['chain']:
            ok(inside(parts['chain'], st), f'{tag}: 경로 막대가 스테이지 안')
            ok(pg.evaluate("(()=>{const e=document.querySelector('#nvChain');return e.scrollWidth<=e.clientWidth+1})()"), f'{tag}: 경로 막대 한 줄, 가로 넘침 없음')
            ok(pg.evaluate("(()=>{const e=document.querySelector('#nvChain');return e.getBoundingClientRect().height<=40})()"), f'{tag}: 경로 막대 높이 한 줄(≤40px)')
        ok(rect(pg, '#nvTime')['y0'] > st['y0']+st['h']*0.6, f'{tag}: 시간 막대는 스테이지 아래쪽')
    ok(not pg.evaluate("!!document.querySelector('#nvStrip')"), f'{tag}: 숨은 접점 줄 없음')
def drawer_open(pg, want):
    shut = pg.evaluate("document.querySelector('#v-network').classList.contains('drw-shut')")
    if shut == want: pg.click('#drwTog'); pg.wait_for_timeout(700)
def shot(pg, name, theme):
    pg.screenshot(path=f'{OUT}/{name}-{theme}.png'); NOTES.append(f'{OUT}/{name}-{theme}.png')
def run(theme, vw, vh, shots):
    tag = f'{theme} {vw}x{vh}'
    print(f'== {tag}')
    errs = []
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': vw, 'height': vh}, color_scheme=theme)
        pg.on('pageerror', lambda e: errs.append('PAGE ' + str(e)))
        pg.on('console', lambda m: errs.append(m.text) if m.type == 'error' and 'api/quotes' not in m.text else None)
        pg.add_init_script(f"try{{localStorage.setItem('tn-theme','{theme}')}}catch(e){{}}")
        pg.goto(URL); pg.wait_for_function('window.__ready===true'); pg.wait_for_timeout(1800)
        ok(pg.evaluate('document.documentElement.dataset.theme') == theme, f'{tag}: 테마 {theme}')
        # --- 구조: 새 필터 칩/스위치 없음, #pathb 없음, 새 컨트롤은 ▶+연도
        ok(pg.evaluate("document.querySelectorAll('#chips .chip').length") == 2, f'{tag}: 상단은 미확인·라벨만, 영역 8곳은 오른쪽 버튼')
        ok(pg.evaluate("!document.querySelector('#pathb') && !document.querySelector('#nvChain')"), f'{tag}: 경로 기능(버튼·막대) 없음')
        ok(pg.evaluate("document.querySelector('#nvPlay').textContent")=='▶', f'{tag}: ▶ 버튼')
        cls = pg.evaluate("[document.querySelector('#nvPlay').className,document.querySelector('#nvYrLab').className]")
        ok(all('chip' in c for c in cls), f'{tag}: ▶·연도가 기존 chip 스타일 사용')
        # 첫 화면 = 영역 하나(옅은 면). 원 8개는 옆에, 한꺼번에 켜지 않음
        ok(pg.evaluate('window.__dbg.NV.bubMode===false'), f'{tag}: 기본 화면은 거품을 한꺼번에 켜지 않음')
        ok(pg.evaluate("document.querySelectorAll('#gsvg path.reg.on').length===1"), f'{tag}: 기본 채움은 영역 하나')
        nb = pg.evaluate("document.querySelectorAll('#afRail button').length")
        ok(nb == 8, f'{tag}: 옆 원 8개 ({nb})')
        if 'home' in shots: shot(pg, '01-home-area', theme)
        pg.evaluate('window.__dbg.zoomK(window.__dbg.homeK()*1.2)'); pg.wait_for_timeout(1100)
        base_k = kval(pg)
        common_layout(pg, tag + ' 홈')
        v = vis_nodes(pg); NOTES.append(f'{tag} 홈 k={base_k:.2f} 보이는 노드 {v}')
        ok(v['co'] > 30, f'{tag}: 중간 단계 = 기업 보임({v["co"]})'); ok(v['pe'] <= 14, f'{tag}: 중간 단계에서는 핵심 인물만({v["pe"]}명)')
        if 'home' in shots: shot(pg, '01-home-mid', theme)
        # --- 1. 노드 클릭 패널
        click_node(pg, 'anduril'); drawer_open(pg, True)
        dh = pg.evaluate("""()=>({ring:!!document.querySelector('#drawer .rgg'),radar:!!document.querySelector('#drawer .rd8'),ego:!!document.querySelector('#drawer .d-blk svg'),chips:document.querySelectorAll('#drawer .kc').length,foldOpen:document.querySelector('#drawer details.d-more')?.open,qInFold:!!document.querySelector('#drawer details.d-more .nv-q')})""")
        ok(dh['ring'] and dh['radar'] and dh['ego'] and dh['chips'] == 3, f'{tag}: 패널에 링·레이더·관계도·핵심 숫자 3개 {dh}')
        ok(dh['foldOpen'] is False and dh['qInFold'], f'{tag}: 「자세히」는 닫혀 있고 이끄는 사람/영향받은 곳은 그 안에 있음')
        pg.evaluate("document.querySelector('#drawer details.d-more').open=true"); pg.wait_for_timeout(200)
        q = pg.evaluate("""()=>{const q=document.querySelector('#drawer .nv-q');if(!q)return null;return {heads:[...q.querySelectorAll('.nv-qh b')].map(b=>b.textContent),rows:q.querySelectorAll('.nv-row').length,dots:q.querySelectorAll('.nv-row .nv-dot').length,over:[...q.querySelectorAll('.nv-row')].filter(r=>r.scrollWidth>r.clientWidth+1).length}}""")
        ok(q is not None, f'{tag}: 기업 클릭 → 패널 표시'); 
        if q:
            ok(q['heads'] == ['이끄는 사람', '영향받은 곳'], f'{tag}: 두 구역 이름 {q["heads"]}')
            ok(q['rows'] >= 2 and q['rows'] == q['dots'], f'{tag}: 모든 행에 신뢰 점 ({q["rows"]})'); ok(q['over'] == 0, f'{tag}: 행 넘침 없음')
            dr = rect(pg, '#drawer'); qr = rect(pg, '#drawer .nv-q')
            ok(qr['x0'] >= dr['x0']-1 and qr['x1'] <= dr['x1']+1, f'{tag}: 패널이 드로어 안 가로')
            rows = pg.evaluate("[...document.querySelectorAll('#drawer .nv-row')].map(r=>{const b=r.getBoundingClientRect();return [b.top,b.bottom]})")
            ok(all(rows[i][0] >= rows[i-1][1]-1 for i in range(1, len(rows))), f'{tag}: 행끼리 겹침 없음')
        common_layout(pg, tag + ' 패널'); 
        if 'panel' in shots: shot(pg, '02-node-panel-company', theme)
        drawer_open(pg, False)
        click_node(pg, 'palantir')   # anduril 과 직접 연결된 이웃 → 일반 선택(경로 아님)
        ok(pg.evaluate('window.__dbg.state.sel.id==="palantir"'), f'{tag}: 이웃 노드 클릭 = 일반 선택')
        pg.evaluate("window.__dbg.selectNode('ff',{})"); pg.wait_for_timeout(300); drawer_open(pg, True)   # 허브 패널
        pg.evaluate("(()=>{const d=document.querySelector('#drawer details.d-more');if(d)d.open=true})()"); pg.wait_for_timeout(200)
        hq = pg.evaluate("({ego:!!document.querySelector('#drawer .d-blk svg'),chips:document.querySelectorAll('#drawer .kc').length,fold:!!document.querySelector('#drawer details.d-more')})")
        ok(hq['ego'] and hq['chips'] >= 2 and hq['fold'], f'{tag}: 허브(FF) 패널 = 관계도 + 핵심 숫자 + 자세히 {hq}')
        if 'panel' in shots: shot(pg, '02-node-panel-hub', theme)
        drawer_open(pg, False)
        # --- 2. 빈 곳 클릭 → 선택 해제
        pg.mouse.click(*[rect(pg, '#stage')[k] + 6 for k in ('x0', 'y0')]); pg.wait_for_timeout(300)
        ok(pg.evaluate('!window.__dbg.state.sel'), f'{tag}: 빈 곳 클릭 → 선택 해제')
        click_node(pg, 'neuralink'); click_node(pg, 'erebor')
        ok(pg.evaluate('window.__dbg.state.sel.id==="erebor" && !document.querySelector("#nvChain")'), f'{tag}: 두 노드를 연달아 눌러도 경로는 만들어지지 않음(마지막 노드만 선택)')
        pg.mouse.click(*[rect(pg, '#stage')[k] + 6 for k in ('x0', 'y0')]); pg.wait_for_timeout(250)
        # --- 3. 숨은 접점 줄은 두지 않는다
        ok(pg.evaluate("!document.querySelector('#nvStrip')"), f'{tag}: 숨은 접점 줄 없음')
        common_layout(pg, tag + ' 접점')
        # --- 4. 시간 재생
        cnt = lambda: pg.evaluate("[...document.querySelectorAll('#gsvg .node')].filter(n=>getComputedStyle(n).display!=='none').length")
        series = {}
        for y in (1999, 2005, 2017, 2024):
            pg.evaluate(f"(()=>{{const r=document.querySelector('#nvYr');r.value={y};r.dispatchEvent(new Event('input',{{bubbles:true}}))}})()"); pg.wait_for_timeout(350)
            series[y] = cnt()
        pg.evaluate("(()=>{const r=document.querySelector('#nvYr');r.value=2026;r.dispatchEvent(new Event('input',{bubbles:true}))})()"); pg.wait_for_timeout(350)
        series[2026] = cnt()
        NOTES.append(f'{tag} 연도별 보이는 노드 {series}')
        vs = list(series.values()); ok(all(vs[i] <= vs[i+1] for i in range(len(vs)-1)) and vs[0] < vs[-1], f'{tag}: 연도 따라 노드 단조 증가 {series}')
        ex = pg.evaluate("[document.querySelector('#nvEx').textContent,document.querySelector('#nvEx').title]")
        ok(ex[0].startswith('제외') and int(ex[0].split()[1]) > 0, f'{tag}: 제외 개수 표시 "{ex[0]}"')
        for y, nm in ((2005, 'a'), (2017, 'b')):
            pg.evaluate(f"(()=>{{const r=document.querySelector('#nvYr');r.value={y};r.dispatchEvent(new Event('input',{{bubbles:true}}))}})()"); pg.wait_for_timeout(700)
            lin = pg.evaluate("document.querySelectorAll('#gsvg .nvlin').length")
            NOTES.append(f'{tag} {y}년 계보 점선 {lin}개')
            common_layout(pg, f'{tag} {y}년')
            if 'time' in shots: shot(pg, f'05-time-{y}', theme)
        # 재생 버튼
        pg.evaluate("window.__dbg.NV.step=250")
        poke(pg, '#nvPlay'); pg.wait_for_timeout(1500)
        y1 = pg.evaluate('window.__dbg.NV.year'); pl = pg.evaluate('window.__dbg.NV.playing')
        ok(pl and y1 is not None and y1 > 1998, f'{tag}: ▶ 재생 중 연도 {y1}')
        poke(pg, '#nvPlay'); pg.wait_for_timeout(300); ok(pg.evaluate('!window.__dbg.NV.playing'), f'{tag}: 다시 눌러 멈춤')
        pg.evaluate("(()=>{const r=document.querySelector('#nvYr');r.value=2026;r.dispatchEvent(new Event('input',{bubbles:true}))})()"); pg.wait_for_timeout(300)
        # --- 5. 자동 줌
        for nm, tk in (('far', .5), ('close', 1.9)):
            if nm == 'far': poke(pg, '#zr'); pg.wait_for_timeout(1000)
            else: zoom_to(pg, tk)
            k = kval(pg); v = vis_nodes(pg)
            bub = pg.evaluate("[...document.querySelectorAll('#gsvg .nvb')].map(g=>{const r=(g.querySelector('circle')||g).getBoundingClientRect();return {t:g.textContent,x0:r.left,y0:r.top,x1:r.right,y1:r.bottom,d:getComputedStyle(g.parentNode).display,o:+getComputedStyle(g.parentNode).opacity}})")
            NOTES.append(f'{tag} 줌 {nm} k={k:.2f} 노드 {v} 거품 {len([x for x in bub if x["o"]>.5])}')
            st = rect(pg, '#stage')
            if nm == 'far':
                shown = [x for x in bub if x['d'] != 'none' and x['o'] > .5]
                ok(len(shown) == 4, f'{tag}: 접힌 운용사는 4곳 ({len(shown)} {[x["t"] for x in shown]})')
                ok(all('Thiel' not in x['t'] and 'Musk' not in x['t'] and 'Huang' not in x['t'] and 'Karp' not in x['t'] for x in shown), f'{tag}: 사람 허브는 거품이 아님')
                ok(pg.evaluate("document.querySelectorAll('#afRail button').length===8"), f'{tag}: 멀리 = 옆 원 8개')
                ok(pg.evaluate("document.querySelectorAll('#gsvg path.reg.on').length===1"), f'{tag}: 초기화 후 채움은 한 곳')
                rail = pg.evaluate("""()=>{const st=document.querySelector('#stage').getBoundingClientRect();return [...document.querySelectorAll('#afRail button')].every(b=>{const r=b.getBoundingClientRect();return r.left>=st.left-1&&r.right<=st.right+1&&r.top>=st.top-1&&r.bottom<=st.bottom+1})}""")
                ok(rail, f'{tag}: 옆 원이 스테이지 안')
                if 'zoom' in shots: shot(pg, '06-zoom-far', theme)
            else:
                ok(v['pe'] >= 5 and v['co'] > 10, f'{tag}: 가까이 = 사람 노드 {v["pe"]} + 기업 {v["co"]}')
                badges = pg.evaluate("[...document.querySelectorAll('#gsvg .node .bdg')].filter(b=>getComputedStyle(b).opacity>.5&&getComputedStyle(b.parentNode).display!=='none').length")
                NOTES.append(f'{tag} 가까이 근거 배지 {badges}')
                ok(badges >= 1, f'{tag}: 가까이에서 근거 배지 보임 ({badges})')
                if 'zoom' in shots: shot(pg, '06-zoom-close', theme)
        zoom_to(pg, base_k)
        poke(pg, '#zr'); pg.wait_for_timeout(500)
        # --- 범례를 펼쳐도 시간 막대와 겹치지 않음
        lg_shut = pg.evaluate("document.querySelector('#legend').classList.contains('shut')")
        if lg_shut: poke(pg, '#lgt'); pg.wait_for_timeout(400)
        common_layout(pg, tag + ' 범례 펼침')
        if 'legend' in shots: shot(pg, '07-legend-open', theme)
        if lg_shut: poke(pg, '#lgt'); pg.wait_for_timeout(300)
        # --- 계보 화면에서는 계보 트리가 위에 덮임(시간 막대가 뚫고 나오지 않음)
        pg.click('#lens button[data-l=lineage]'); pg.wait_for_timeout(600)
        cov = pg.evaluate("(()=>{const t=document.querySelector('#nvTime').getBoundingClientRect();const e=document.elementFromPoint(t.left+t.width/2,t.top+t.height/2);return !!e&&!!e.closest('#lineage')})()")
        ok(cov, f'{tag}: 계보 화면에서 시간 막대가 트리 위로 튀어나오지 않음')
        if 'lineage' in shots: shot(pg, '08-lineage-view', theme)
        pg.click('#lens button[data-l=lineage]'); pg.wait_for_timeout(500)
        ok(not errs, f'{tag}: 콘솔·페이지 오류 없음 {errs[:2]}')
        b.close()
if __name__ == '__main__':
    only = {'home', 'panel', 'contact', 'time', 'zoom', 'legend', 'lineage'}
    for theme in ('dark', 'light'):
        run(theme, 1440, 900, only)
        run(theme, 1280, 800, set())
    print('\n--- 메모'); [print(' ', n) for n in NOTES]
    print('\nFAILS:', len(FAILS)); [print('  -', f) for f in FAILS]
    sys.exit(1 if FAILS else 0)
