#!/usr/bin/env python3
"""다크 테마를 차분한 팔레트로: 기존 다크 토큰(:root) 중 채도 높은 색을, 라이트 토큰이 정한 '허용 hue'로 옮기고
채도를 낮춘 값으로 재정의한다(밝기·알파는 유지, 글로우 그림자 알파는 절반). 결과를 src/style.css 의 DARKCALM 블록에 쓴다.
사용: python3 scripts/gen_dark_calm.py  (style.css 의 다른 부분은 건드리지 않는다)"""
import re,colorsys,os,sys
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P=os.path.join(ROOT,'src','style.css')
css=open(P,encoding='utf-8').read()
START='/*@DARKCALM*/';END='/*@/DARKCALM*/'
if START in css: css=css[:css.index(START)]+css[css.index(END)+len(END):].lstrip('\n')
lines=css.split('\n')
def block(start_pat):
    for i,l in enumerate(lines):
        if l.startswith(start_pat):
            j=i
            while lines[j].strip()!='}' : j+=1
            return i,j
    raise SystemExit('no '+start_pat)
d0,d1=block(':root{\n'.strip()+'') if False else (None,None)
# dark tokens: 두 번째 ':root{' 블록(테마 토큰) / light: ':root[data-theme="light"]{--g-7d8ca1'
idx=[i for i,l in enumerate(lines) if l==':root{']
di=idx[0]; dj=di
while lines[dj]!='}': dj+=1
li=[i for i,l in enumerate(lines) if l.startswith(':root[data-theme="light"]{--g-7d8ca1')][0]; lj=li
while lines[lj]!='}': lj+=1
tok=lambda ls:dict(re.findall(r'(--[\w-]+):([^;]+);',' '.join(ls)))
D=tok(lines[di+1:dj]); L=tok([lines[li].split('{',1)[1]]+lines[li+1:lj])
def parse(v):
    v=v.strip()
    m=re.match(r'#([0-9a-fA-F]{6})$',v)
    if m: h=m.group(1); return [int(h[i:i+2],16) for i in (0,2,4)]+[1.0]
    m=re.match(r'#([0-9a-fA-F]{3})$',v)
    if m: h=m.group(1); return [int(c*2,16) for c in h]+[1.0]
    m=re.match(r'rgba?\(([^)]*)\)',v)
    if m:
        p=[x.strip() for x in m.group(1).split(',')]; return [float(p[0]),float(p[1]),float(p[2]),float(p[3]) if len(p)>3 else 1.0]
    return None
def hls(c): r,g,b=[x/255 for x in c[:3]]; h,l,s=colorsys.rgb_to_hls(r,g,b); return h*360,s,l
def fmt(rgb,a):
    r,g,b=[max(0,min(255,round(x))) for x in rgb]
    return '#%02x%02x%02x'%(r,g,b) if a>=.999 else 'rgba(%d,%d,%d,%s)'%(r,g,b,('%.3f'%a).rstrip('0').rstrip('.'))
out=[];n=0
for k,v in D.items():
    c=parse(v)
    if not c: continue
    h,s,l=hls(c)
    if s<.30 or l<.14 or l>.95: continue       # 중립·아주 어두운 바탕·거의 흰 글자는 그대로
    lc=parse(L.get(k,'')) if k in L else None
    th=h
    if lc:
        lh,ls,ll=hls(lc)
        if ls>=.14: th=lh                       # 라이트가 정한 허용 hue 로
        else: s=.0                              # 라이트가 중립으로 보낸 색 → 다크도 중립
    ns=0.0 if (lc and hls(lc)[1]<.14) else min(s*.5,.34)
    nl=l*(.96 if k.startswith('--t-') else 1)
    r,g,b=colorsys.hls_to_rgb(th/360,nl,ns)
    a=c[3]
    if k.startswith('--s-') : a=a*.45         # 글로우·그림자 번짐 절반 이하
    if k.startswith('--b-') and a<.5: a=a*.75  # 채색 바탕 은은하게
    out.append('%s:%s;'%(k,fmt((r*255,g*255,b*255),a))); n+=1
EXTRA='''--gold:var(--p-acc);--gold-t:var(--p-acc);--blue:var(--p-acc);--blue-t:var(--p-acc);--teal:var(--p-acc);--teal-t:var(--p-acc);
--green:var(--p-ok);--green-t:var(--p-ok);--violet:var(--p-n2);--violet-t:var(--p-n2);--red:var(--p-bad);--red-t:var(--p-bad);--amber:var(--p-warn);--amber-t:var(--p-warn);
--rg-thiel:#c79a6a;--rg-musk:#7f9fcb;--rg-huang:#7fb596;--rg-karp:#a496cc;--rg-ff:#b9ae6a;--rg-a16z:#c98aac;--rg-e8vc:#6fb0c0;--rg-baillie:#c98f90;
--nv-ok:var(--p-acc);--nv-pt:var(--p-accs);--nv-un:var(--p-n3);--nv-lin:var(--p-acc);
--sh1:0 8px 24px rgba(0,0,0,.34);--sh2:0 18px 44px rgba(0,0,0,.48);'''
out.append(EXTRA)
blk=START+'\n/* 다크도 차분한 팔레트: 중립 바탕 · 강조 1 · 상태 3 · 영역 8색은 낮은 채도. scripts/gen_dark_calm.py 가 생성 — 직접 고치지 말고 스크립트를 고친다. */\n:root:not([data-theme="light"]){\n'+'\n'.join(out)+'\n}\n'+END+'\n'
open(P,'w',encoding='utf-8').write(css.rstrip('\n')+'\n'+blk)
print('dark tokens remapped:',n,'of',len(D))
