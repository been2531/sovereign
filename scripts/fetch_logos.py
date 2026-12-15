#!/usr/bin/env python3
"""누락 노드 로고를 Wikidata(P154 공식 로고) → Wikimedia Commons 에서 내려받는다.
라이선스가 공개(Public domain/CC0/CC BY/CC BY-SA/Apache/MIT) 인 파일만 받고, 아니면 건너뛰어 배지 폴백에 남긴다.
사용: python3 scripts/fetch_logos.py picks.json   (picks.json = {노드id: "Qxxxx"})
결과: assets/logos/<id>.(svg|png), src/logos.json 항목, assets/logos/SOURCES.md 행 추가, /tmp/lg/fetch_report.json"""
import json, os, re, sys, time, signal, urllib.request, urllib.parse, urllib.error, struct
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = {'User-Agent': 'tnd-dashboard/1.0 (research dashboard; github been2531/thiel-network-dashboard)'}
OK_LIC = re.compile(r'public domain|pd[- ]|cc0|cc[- ]by|apache|mit license|no restrictions|attribution', re.I)
BAD_LIC = re.compile(r'non-?commercial|\bnc\b|fair use|all rights reserved', re.I)
def get(u, raw=False):
    for i in range(8):
        try:
            time.sleep(1.2)
            d = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read()
            return d if raw else json.loads(d)
        except urllib.error.HTTPError as e:
            if e.code == 429: time.sleep(8 * (i + 1)); continue
            raise
    raise Exception('429')
def clean_svg(b):
    t = b.decode('utf8', 'ignore')
    t = re.sub(r'@media\s*\(prefers-color-scheme:\s*dark\)\s*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}', '', t)
    return t
def svg_aspect(t):
    m = re.search(r'viewBox="\s*([-\d.eE]+)[ ,]+([-\d.eE]+)[ ,]+([\d.eE]+)[ ,]+([\d.eE]+)"', t)
    if m: return float(m.group(3)) / float(m.group(4))
    w = re.search(r'<svg[^>]*\swidth="([\d.]+)', t); h = re.search(r'<svg[^>]*\sheight="([\d.]+)', t)
    return float(w.group(1)) / float(h.group(1)) if w and h else None
def png_aspect(b):
    w, h = struct.unpack('>II', b[16:24]); return w / h
def main(picks):
    logos = json.load(open(f'{ROOT}/src/logos.json'))
    rep = {}; rows = []
    def _to(*a): raise TimeoutError('item timeout')
    signal.signal(signal.SIGALRM, _to)
    for nid, q in picks.items():
        if nid in logos and os.path.exists(f"{ROOT}/assets/logos/{logos[nid]['f']}"): rep[nid] = 'have'; continue
        signal.alarm(75)
        try:
            c = get(f'https://www.wikidata.org/w/api.php?action=wbgetentities&format=json&props=claims&ids={q}')['entities'][q]['claims']
            fn = None
            for p in ('P154', 'P8972', 'P2910'):
                v = [s['mainsnak']['datavalue']['value'] for s in c.get(p, []) if s['mainsnak'].get('datavalue')]
                if v: fn = v[0]; break
            if not fn: rep[nid] = 'no-logo-claim'; continue
            info = get('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url|extmetadata|mime|size&titles=' + urllib.parse.quote('File:' + fn))
            pg = list(info['query']['pages'].values())[0]['imageinfo'][0]
            md = pg['extmetadata']; lic = md.get('LicenseShortName', {}).get('value', '')
            if BAD_LIC.search(lic) or not OK_LIC.search(lic): rep[nid] = f'license-skip:{lic}'; continue
            mime = pg['mime']; url = pg['url']
            if mime == 'image/svg+xml':
                t = clean_svg(get(url, True)); a = svg_aspect(t)
                if '<image' in t and 'data:' not in t: rep[nid] = 'svg-external-image'; continue
                f = nid + '.svg'; open(f'{ROOT}/assets/logos/{f}', 'w').write(t)
            elif mime == 'image/png':
                b = get(url, True); a = png_aspect(b); f = nid + '.png'; open(f'{ROOT}/assets/logos/{f}', 'wb').write(b)
            else: rep[nid] = 'mime:' + mime; continue
            logos[nid] = {'f': f, 'a': round(a or 1, 3)}
            page = 'https://commons.wikimedia.org/wiki/File:' + urllib.parse.quote(fn.replace(' ', '_'))
            rows.append(f'| {nid} | {f} | {page} | {lic} |')
            rep[nid] = f'ok:{f}:{lic}:a={a:.2f}'
        except Exception as e:
            rep[nid] = 'err:' + str(e)[:80]
        signal.alarm(0)
        print(nid, rep[nid], flush=True)
        json.dump(logos, open(f'{ROOT}/src/logos.json', 'w'), ensure_ascii=False, separators=(',', ':'))
        if rows:
            with open(f'{ROOT}/assets/logos/_new_rows.tmp', 'a') as fh: fh.write('\n'.join(rows) + '\n')
            rows.clear()
    json.dump(logos, open(f'{ROOT}/src/logos.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    tmp = f'{ROOT}/assets/logos/_new_rows.tmp'
    if os.path.exists(tmp):
        rows = open(tmp).read().strip().split('\n'); os.remove(tmp)
        with open(f'{ROOT}/assets/logos/SOURCES.md', 'a') as fh: fh.write('\n## 추가 수집 (Wikidata P154 → Commons, scripts/fetch_logos.py)\n\n| 키 | 파일 | 출처 | 라이선스 표기 |\n|---|---|---|---|\n' + '\n'.join(rows) + '\n')
    os.makedirs('/tmp/lg', exist_ok=True); json.dump(rep, open('/tmp/lg/fetch_report.json', 'w'), ensure_ascii=False, indent=1)
if __name__ == '__main__': main(json.load(open(sys.argv[1])))
