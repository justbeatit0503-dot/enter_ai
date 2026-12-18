#!/usr/bin/env python3
"""ENTER 카드뉴스 빌더.

사용법:
    python3 build.py <spec.json> <out_dir>

spec.json 하나 = 시리즈 한 편(보통 4장). out_dir 에 cards.html 을 만들고
render.js 로 <id>-<n>.png (1080×1350) 와 contact.png(미리보기 한 장)를 만든다.
spec 형식은 references/spec.md 참고.
"""
import json, pathlib, shutil, subprocess, sys, html as _html

SKILL = pathlib.Path(__file__).resolve().parent.parent
ASSETS = SKILL / 'assets'
CAST = {
    'gpt':    ('GPT',    '#3FAE6E'),
    'claude': ('Claude', '#EE8435'),
    'gemini': ('Gemini', '#8A6CFF'),
    'grok':   ('Grok',   '#2B2540'),
}
POSES = ('walk', 'class', 'cheer')


def fail(msg):
    sys.exit(f'[spec 오류] {msg}')


def who_ok(w):
    if w not in CAST:
        fail(f'캐릭터 "{w}" 없음. 가능: {", ".join(CAST)}')
    return w


def img(who, pose='walk', cls='', style=''):
    who_ok(who)
    if pose not in POSES:
        fail(f'포즈 "{pose}" 없음. 가능: {", ".join(POSES)}')
    return f'<img class="ch {cls}" style="{style}" src="assets/chars/{pose}-{who}.webp" alt="">'


def bubble(who, text, cls='', style=''):
    n, c = CAST[who_ok(who)]
    return f'<div class="bub {cls}" style="--c:{c};{style}"><b>{n}</b>{text}</div>'


def fix_assets(s):
    # 메시지 안의 asset:examples/draw.webp → 실제 경로
    return s.replace('asset:', 'assets/')


def mock(m, mini=False):
    label = _html.escape(m.get('label', 'AI 채팅'))
    note = _html.escape(m.get('note', '예시 화면'))
    rows = []
    for role, t in m.get('msgs', []):
        if role not in ('me', 'ai'):
            fail(f'메시지 역할은 me/ai 만 가능: {role}')
        tag = '나' if role == 'me' else 'AI'
        rows.append(f'<div class="m {role}"><small>{tag}</small>{fix_assets(t)}</div>')
    bar = f'<div class="mbar"><i></i><i></i><i></i><span>{label}</span><em>{note}</em></div>'
    if m.get('sources'):  # NotebookLM 같은 "소스 + 채팅" 2단 화면
        src = ''.join(f'<p>{s}</p>' for s in m['sources'])
        return (f'<div class="mock nb">{bar}<div class="nbody"><div class="src"><small>소스</small>{src}</div>'
                f'<div class="chat">{"".join(rows)}</div></div></div>')
    return f'<div class="mock{" mini" if mini else ""}">{bar}<div class="mbody">{"".join(rows)}</div></div>'


def presenter(p):
    return (f'<div class="pres">{img(p["who"], p.get("pose", "walk"))}'
            f'{bubble(p["who"], p["text"], "l")}</div>')


def cta(c):
    crew = ''.join(img(w, 'cheer') for w in CAST)
    small = f'<span>{c.get("small", "ENTER 신규 부원 모집 · 프로필 링크")}</span>'
    return f'<div class="cta"><div class="crew">{crew}</div><p>{c["text"]}<br>{small}</p></div>'


def head(card):
    num = f'<span class="num">{card["num"]}</span>' if card.get('num') else ''
    lead = f'<p>{card["lead"]}</p>' if card.get('lead') else ''
    return f'<div class="head">{num}<h2>{card["title"]}</h2>{lead}</div>'


# ---------- card types ----------
def t_cover(card):
    chars = card.get('chars', [])
    if not 1 <= len(chars) <= 4:
        fail('cover.chars 는 1~4명')
    body = (f'<div class="cover"><p class="kick">{card["kick"]}</p><h1>{card["title"]}</h1>'
            f'<p class="sub">{card.get("sub", "")}</p></div>')
    if len(chars) >= 3:
        body += '<div class="line4">' + ''.join(img(c['who'], c.get('pose', 'walk')) for c in chars) + '</div>'
        bpos = 'right:96px;bottom:520px'
    elif len(chars) == 2:
        a, b = chars
        body += img(a['who'], a.get('pose', 'cheer'), 'big', 'left:90px;bottom:150px;height:420px')
        body += img(b['who'], b.get('pose', 'cheer'), 'big', 'right:90px;bottom:150px;height:420px')
        bpos = 'right:330px;bottom:560px'
    else:
        a = chars[0]
        body += img(a['who'], a.get('pose', 'cheer'), 'big', 'right:110px;bottom:150px;height:440px')
        bpos = 'right:430px;bottom:500px'
    if card.get('bubble'):
        b = card['bubble']
        body += bubble(b['who'], b['text'], 'r', bpos)
    return body


def t_tip(card):
    return head(card) + mock(card['mock']) + presenter(card['presenter'])


def t_duo(card):
    rows = []
    for r in card['rows']:
        n, c = CAST[who_ok(r['who'])]
        rows.append(f'''<div class="row" style="--c:{c}">
    <div class="who">{img(r["who"], r.get("pose", "walk"), "", "position:static;height:170px")}<span>{n}</span><small>{r.get("tag", "")}</small></div>
    <div class="what"><h3>{r["role"]}</h3>{mock(r["mock"], mini=True)}</div></div>''')
    if len(rows) != 2:
        fail('duo.rows 는 정확히 2개')
    return head(card) + '<div class="duo">' + ''.join(rows) + '</div>'


def t_save(card):
    items = ''.join(
        f'<div class="{"combo" if it.get("dark") else ""}"><small>{it["label"]}</small>{it["text"]}</div>'
        for it in card['items'])
    cls = 'save check' if card.get('check') else 'save'
    return head(card) + f'<div class="{cls}">{items}</div>' + (cta(card['cta']) if card.get('cta') else '')


def t_table(card):
    rows = ''.join(
        f'<div style="--c:{CAST[who_ok(r["who"])][1]}"><span>{r["text"]}</span><b>{CAST[r["who"]][0]}</b></div>'
        for r in card['rows'])
    tip = f'<p class="tip">{card["tip"]}</p>' if card.get('tip') else ''
    return head(card) + f'<div class="tbl">{rows}{tip}</div>' + (cta(card['cta']) if card.get('cta') else '')


TYPES = {'cover': t_cover, 'tip': t_tip, 'duo': t_duo, 'save': t_save, 'table': t_table}


def build(spec, out):
    sid, series, cards = spec['id'], spec['series'], spec['cards']
    total = len(cards)
    secs = []
    for i, card in enumerate(cards, 1):
        t = card.get('type')
        if t not in TYPES:
            fail(f'{i}장 type "{t}" 없음. 가능: {", ".join(TYPES)}')
        last = i == total
        nav = '' if last else '<span class="swipe">옆으로 넘기기 →</span>'
        secs.append(f'''<section class="card" id="{sid}-{i}">
  <header class="top"><span class="brand">ENTER<b>⏎</b></span><span class="sr">{series}</span><span class="pg">{i}/{total}</span></header>
  {TYPES[t](card)}
  <footer class="bot"><span>대학생 AI 연합동아리 ENTER</span>{nav}</footer>
</section>''')
    css = (ASSETS / 'card.css').read_text()
    doc = f'''<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Jua&family=JetBrains+Mono:wght@500;700&display=swap">
<style>{css}</style></head><body>{"".join(secs)}</body></html>'''
    out.mkdir(parents=True, exist_ok=True)
    # 자산을 out 안에 복사해 cards.html 이 어디서 열려도 그림이 보이게 한다
    for sub in ('chars', 'examples'):
        shutil.copytree(ASSETS / sub, out / 'assets' / sub, dirs_exist_ok=True)
    (out / 'cards.html').write_text(doc)
    return out / 'cards.html'


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    spec = json.loads(pathlib.Path(sys.argv[1]).read_text())
    out = pathlib.Path(sys.argv[2]).resolve()
    page = build(spec, out)
    print('HTML:', page)
    r = subprocess.run(['node', str(SKILL / 'scripts' / 'render.js'), str(page)])
    sys.exit(r.returncode)
