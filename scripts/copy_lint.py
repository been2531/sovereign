#!/usr/bin/env python3
"""문구 린트 — 화면에 실제로 나오는 글(모든 탭·툴팁·범례·상세 패널·계보 + 데이터 본문)에서
내부 용어와 AI 말투 표현이 남았는지 찾는다. 하나라도 남으면 종료코드 1.
사용: python3 scripts/copy_lint.py [--list]   (규칙 이름은 RULES.md의 AUTO 항목과 같다)
   (playwright 필요)"""
import sys,os,re,collections
from playwright.sync_api import sync_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'..','index.html'))
# ── 규칙 이름 → 금지 패턴. 실패하면 규칙 이름과 걸린 글을 그대로 찍는다. RULES.md의 AUTO 항목과 이름이 같다.
L=lambda w:r'(?<![A-Za-z])'+w+r'(?![A-Za-z])'
RULES={
 '내부 용어 금지':[L('adj'),L('[sS]o[sS]'),L('para'),r'st:\s*sub',L('observe'),r'isObserve\w*',r'관찰 노드',r'앵커',r'관찰→',r'게이트',r'커버리지',L('derived'),
   L('Anchor'),L('Build')+r'(?! II)(?!-)',L('Secret')+r'(?! Cloud)',r'2촌',r'1촌',L('[hH]ub'),L('alias'),L('via'),L('[lL]ens'),r'렌즈',L('cat'),L('DIL'),L('SBC'),r'CapEx',L('OTA'),L('MSRA'),L('HALEU'),
   L('[gG]ate'),L('Coverage'),L('COND'),L('claim'),L('N8')],
 '코드 값 노출 금지':[r'undefined',r'\bNaN\b',r'\[object',r'\bnull\b'],
 'AI 말투 금지':[r'를 통해',r'을 통해',r'통해서',r'에 기여',r'핵심적',r'다양한',r'혁신적',r'시너지',r'극대화',r'도모',r'뿐만 아니라',r'이를 바탕으로',r'중요한 역할',r'종합적',r'포괄적',r'원활',r'견인',r'발판',r'선도적',r'획기적',r'강력한',r'탁월',r'최적의',r'구축하',r'제공합니다',r'것으로 보입니다',r'수 있습니다',r'할 수 있도록',r'기반으로 한',r'~?에 있어서',r'[가-힣] — [가-힣A-Za-z(]',
   r'혁명',r'새로운 시대',r'심도 있',r'면밀히',r'주목할 만',r'눈여겨'],
 '가나다 문구 금지':[r'가나다'],
 '묶음 설명줄 금지':[r'\d+\s*묶음\s*·',r'같은 묶음',r'묶음 안',r'묶음 순',r'\d+(?:\.\d+)?\s*~\s*\d+(?:\.\d+)?\s*점\s*·\s*\d+\s*곳'],
 '기업명 옆 괄호 별칭 금지':[r'\(\s*[Vv]ia\b[^)]*\)',r'\((?!별칭)[^)]{0,30} 경유\)'],
}
ROOT=os.path.join(os.path.dirname(__file__),'..')
STATIC_FILES=['src/app.js','src/network_v2.js','src/body.html']
STATIC_RULES=['가나다 문구 금지','묶음 설명줄 금지','기업명 옆 괄호 별칭 금지']
def _strip_comments(txt):
    txt=re.sub(r'/\*.*?\*/',lambda m:'\n'*m.group(0).count('\n'),txt,flags=re.S)
    txt=re.sub(r'<!--.*?-->',lambda m:'\n'*m.group(0).count('\n'),txt,flags=re.S)
    return re.sub(r'(^|[\s;,{}()])//[^\n]*',r'\1',txt)
def static_scan():
    """src 소스의 한글이 든 줄에서 주석을 빼고 금지 패턴을 찾는다(렌더 검사가 못 보는 숨은 분기용)."""
    out=[]
    for f in STATIC_FILES:
        p=os.path.join(ROOT,f)
        if not os.path.exists(p):continue
        for i,line in enumerate(_strip_comments(open(p,encoding='utf-8').read()).split('\n'),1):
            if not re.search('[가-힣]',line):continue
            for rule in STATIC_RULES:
                for pat in RULES[rule]:
                    m=re.search(pat,line)
                    if m:out.append((rule,f,i,line.strip()[max(0,m.start()-30):m.end()+30]))
    return out
def corpus(pg):
    items=[]
    for v in ['network','ranking','portfolio','f13','darkhorse']:
        pg.evaluate("__dbg.setView('%s')"%v);pg.wait_for_timeout(500)
        items+=pg.evaluate("""(v)=>{const root=document.querySelector('#v-'+v),o=[];
          o.push([v+':text',root.textContent]);
          root.querySelectorAll('[title],[aria-label],[placeholder],[alt]').forEach(e=>['title','aria-label','placeholder','alt'].forEach(a=>{const t=e.getAttribute(a);if(t)o.push([v+':@'+a,t])}));
          root.querySelectorAll('svg title').forEach(e=>o.push([v+':svg-title',e.textContent]));return o}""",v)
    items+=pg.evaluate("""()=>{const o=[];['header','nav','footer','#legend','.foot','#tabs','body > div:not(.view)'].forEach(s=>document.querySelectorAll(s).forEach(e=>{o.push(['chrome:'+s,e.textContent]);e.querySelectorAll('[title],[aria-label]').forEach(x=>['title','aria-label'].forEach(a=>{const t=x.getAttribute(a);if(t)o.push(['chrome:@'+a,t])}))}));return o}""")
    # 네트워크: 모든 노드 선택 → 상세 패널(접힌 부분 포함) 글
    ids=pg.evaluate("__dbg.nodes.map(n=>n.id)")
    pg.evaluate("__dbg.setView('network')")
    for i in ids:
        pg.evaluate("__dbg.selectNode('%s',{})"%i)
        items+=pg.evaluate("""(i)=>{const d=document.querySelector('#drawer'),dc=d.cloneNode(true);dc.querySelectorAll('[data-quote]').forEach(q=>q.remove());const o=[['drawer:'+i,dc.textContent]];d.querySelectorAll('[title],[aria-label]').forEach(x=>['title','aria-label'].forEach(a=>{const t=x.getAttribute(a);if(t)o.push(['drawer:@'+i,t])}));return o}""",i)
    pg.evaluate("__dbg.setLineage(true)");pg.wait_for_timeout(300)
    items+=pg.evaluate("""()=>{const o=[['lineage',document.querySelector('#lineage').textContent]];document.querySelectorAll('#lineage [title]').forEach(x=>o.push(['lineage:@',x.getAttribute('title')]));return o}""")
    pg.evaluate("__dbg.setLineage(false)")
    # 랭킹 행을 하나씩 눌러 오른쪽 설명 글 모으기
    pg.evaluate("__dbg.setView('ranking')");pg.wait_for_timeout(500)
    n=pg.evaluate("document.querySelectorAll('#rtbl tbody tr.clk').length")
    for k in range(n):
        items+=pg.evaluate("""(k)=>{const r=document.querySelectorAll('#rtbl tbody tr.clk')[k];r.click();const s=document.querySelector('#rfoot');return s?[['rside:'+k,s.textContent]]:[]}""",k)
    items+=[('data:'+w,t) for w,t in pg.evaluate("__dbg.corpus()")]
    return items
def main():
    lst='--list' in sys.argv
    with sync_playwright() as p:
        b=p.chromium.launch(args=['--no-sandbox','--allow-file-access-from-files'],executable_path=os.environ.get('CHROME') or None);pg=b.new_page(viewport={'width':1440,'height':900})
        pg.goto(URL);pg.wait_for_function('window.__ready===true');pg.wait_for_timeout(1200)
        items=corpus(pg);b.close()
    seen=set();hits=collections.defaultdict(list)
    for w,t in items:
        t=re.sub(r'https?://\S+','',re.sub(r'\s+',' ',t))
        for rule,pats in RULES.items():
            for pat in pats:
                for m in re.finditer(pat,t):
                    ctx=t[max(0,m.start()-18):m.end()+18]
                    key=(rule,pat,ctx)
                    if key in seen:continue
                    seen.add(key);hits[(rule,pat)].append((w,ctx))
    static=static_scan()
    tot=sum(len(v) for v in hits.values())+len(static)
    print('검사한 글 %d덩어리 · 소스 줄 검사 · 남은 금지/군더더기 표현 %d곳'%(len(items),tot))
    for (rule,pat),v in sorted(hits.items(),key=lambda x:(x[0][0],-len(x[1]))):
        for w,c in v[:(len(v) if lst else 3)]:
            print('  ✗ [%s] %s  위치=%s  글: …%s…'%(rule,pat,w.split(':')[0]+':'+w.split(':')[-1][:14],c))
        if len(v)>3 and not lst:print('    … 같은 패턴 %d곳 더 (--list로 전부)'%(len(v)-3))
    for rule,f,ln,txt in static[:(len(static) if lst else 40)]:
        print('  ✗ [%s] 소스 %s:%d  글: %s'%(rule,f,ln,txt))
    if len(static)>40 and not lst:print('    … 소스 %d곳 더 (--list로 전부)'%(len(static)-40))
    sys.exit(1 if tot else 0)
if __name__=='__main__':main()
