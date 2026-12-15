# 1권(1–84일) 말뜻 감수용 목록 만들기
# 쓰는 법: python3 make_word_md.py guide_qt.json guide.html bible.b64 출력.md
import sys, os, json, datetime
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'flow_review'))
qt_path, html_path, bib_path, out = sys.argv[1:5]
src = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'flow_review', 'make_flow_md.py'), encoding='utf-8').read().split("L = []")[0]
sys.argv = ['x', qt_path, html_path, bib_path, out]
exec(src)
L = ["# 2027 가이드북 1권 '말뜻' 감수 목록 (1–84일)\n",
     "만든 날 2026-12-15 · 원고 aqedah/cbsr `source` 가지 `app/site_src/guide_qt.json`의 `qt[날].guide.word`\n",
     "- 날마다 **말뜻**(감수 대상), 글자 수, 말뜻에 적힌 장절의 **개역개정 본문**, 그날의 **오늘의 흐름**(말뜻이 어느 자리에 기대는지 보라고 실음, 감수 대상 아님)을 적었습니다.",
     "- 말뜻 꼴: `낱말(원어, 한글 음역) — 풀이(장절)`. 지면에서는 한 줄(약 55자), 많아야 두 줄입니다.\n"]
for d in range(1, 85):
    p = PLAN[d-1]; q = Q[str(d)]
    w = q['guide'].get('word', '')
    dt = datetime.date(2027, p['m'], p['d'])
    dbk = NAMES.index(p['t'].split('·')[0].strip().split()[0])
    L.append(f"\n---\n\n## {d}일 · {p['m']}월 {p['d']}일({WD[dt.weekday()]}) · {p['t']}\n")
    L.append(f"**말뜻** ({len(w)}자)\n\n> {w if w else '(비어 있음)'}\n")
    cs = []
    for c in cites(w, dbk):
        if c in cs: continue
        cs.append(c); vs = verses(*c)
        if not vs: L.append(f"- {label(*c)}: (본문을 찾지 못함)"); continue
        if len(vs) > 4: vs = vs[:2] + [None] + vs[-1:]
        L.append(f"- **{label(*c)}** " + " ".join("…" if x is None else f"[{x[0]}:{x[1]}] {x[2]}" for x in vs))
    L.append("\n**오늘의 흐름 (참고)**\n")
    for para in q['guide']['today'].split('\n'): L.append("> " + para)
open(out, 'w', encoding='utf-8').write("\n".join(L) + "\n")
print("ok", out)
