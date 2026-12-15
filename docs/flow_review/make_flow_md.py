# 1권(1–84일) '오늘의 흐름' 감수용 목록 만들기
# 쓰는 법: python3 make_flow_md.py guide_qt.json guide.html bible.b64 출력.md
import json, re, sys, base64, gzip, datetime
qt_path, html_path, bib_path, out = sys.argv[1:5]
Q = json.load(open(qt_path))['qt']
html = open(html_path, encoding='utf-8').read()
PLAN = json.loads(re.search(r'const PLAN=(\[[^;]*\])', html).group(1))
B = json.loads(gzip.decompress(base64.b64decode(open(bib_path).read())))
NAMES = "창세기 출애굽기 레위기 민수기 신명기 여호수아 사사기 룻기 사무엘상 사무엘하 열왕기상 열왕기하 역대상 역대하 에스라 느헤미야 에스더 욥기 시편 잠언 전도서 아가 이사야 예레미야 예레미야애가 에스겔 다니엘 호세아 요엘 아모스 오바댜 요나 미가 나훔 하박국 스바냐 학개 스가랴 말라기 마태복음 마가복음 누가복음 요한복음 사도행전 로마서 고린도전서 고린도후서 갈라디아서 에베소서 빌립보서 골로새서 데살로니가전서 데살로니가후서 디모데전서 디모데후서 디도서 빌레몬서 히브리서 야고보서 베드로전서 베드로후서 요한일서 요한이서 요한삼서 유다서 요한계시록".split()
ABB = "창 출 레 민 신 수 삿 룻 삼상 삼하 왕상 왕하 대상 대하 스 느 에 욥 시 잠 전 아 사 렘 애 겔 단 호 욜 암 옵 욘 미 나 합 습 학 슥 말 마 막 눅 요 행 롬 고전 고후 갈 엡 빌 골 살전 살후 딤전 딤후 딛 몬 히 약 벧전 벧후 요일 요이 요삼 유 계".split()
AB = {a: i for i, a in enumerate(ABB)}
WD = "월화수목금토일"
DASH = '[–-]'

def verses(bk, c1, v1, c2, v2):
    out = []
    c, v = c1, v1
    while (c, v) <= (c2, v2):
        try:
            out.append((c, v, B[bk][c-1][v-1]))
        except IndexError:
            if c < c2: c, v = c+1, 1; continue
            break
        v += 1
        if c < c2 and v > len(B[bk][c-1]): c, v = c+1, 1
    return out

def cites(text, dbk):
    res = []
    for grp in re.findall(r'\(([^()]*\d+:\d+[^()]*)\)', text):
        bk, ch = dbk, None
        for part in re.split(r'\s*[;,]\s*', grp):
            part = part.strip()
            m = re.match(r'^([가-힣]{1,2})\s+(.*)$', part)
            if m and m.group(1) in AB: bk = AB[m.group(1)]; part = m.group(2)
            m = re.match(rf'^(\d+):(\d+)(?:{DASH}(\d+)(?::(\d+))?)?$', part)
            if m:
                ch = int(m.group(1)); v1 = int(m.group(2))
                if m.group(4): c2, v2 = int(m.group(3)), int(m.group(4))
                elif m.group(3): c2, v2 = ch, int(m.group(3))
                else: c2, v2 = ch, v1
                res.append((bk, ch, v1, c2, v2)); ch = c2; continue
            m = re.match(rf'^(\d+)(?:{DASH}(\d+))?$', part)
            if m and ch:
                v1 = int(m.group(1)); v2 = int(m.group(2) or v1)
                res.append((bk, ch, v1, ch, v2))
    return res

def label(bk, c1, v1, c2, v2):
    s = f"{ABB[bk]} {c1}:{v1}"
    if (c2, v2) != (c1, v1): s += f"–{v2}" if c2 == c1 else f"–{c2}:{v2}"
    return s

L = []
L.append("# 2027 가이드북 1권 '오늘의 흐름' 감수 목록 (1–84일)\n")
L.append("만든 날 2026-12-15 · 원고 aqedah/cbsr `source` 가지 `app/site_src/guide_qt.json`의 `qt[날].guide.today` (12-15 물음판) · 바로 앞 글은 `qt[날].old3['guide.today']`\n")
L.append("- 날마다 **새 흐름**(감수 대상), 글자 수(띄어쓰기 포함), **적힌 장절의 개역개정 본문**, **바로 앞의 흐름**(물음을 넣기 전 글, 대조용, 감수 대상 아님)을 적었습니다.")
L.append("- 새 흐름이 두 문단으로 나뉜 날은 지면에서도 그 자리에서 문단이 나뉩니다(원고의 줄바꿈).")
L.append("- 장절 본문은 개역개정에서 그대로 옮겼습니다. 여러 절에 걸친 곳은 앞뒤만 싣고 가운데를 '…'로 줄였습니다.\n")
L.append("\n## 한눈에 보기\n")
L.append("| 날 | 날짜 | 본문 | 글자 수 | 문단 |")
L.append("|---|---|---|---|---|")
for d in range(1, 85):
    p = PLAN[d-1]; t = Q[str(d)]['guide']['today']; n = len(t.replace(chr(10), ''))
    mark = '' if n <= 340 else ' ⚠'
    L.append(f"| {d} | {p['m']}/{p['d']} | {p['t']} | {n}{mark} | {t.count(chr(10))+1} |")
L.append("\n⚠ 표시는 길이 기준(340자 이하)을 넘은 날입니다.")
for d in range(1, 85):
    p = PLAN[d-1]; q = Q[str(d)]
    t = q['guide']['today']
    old = q.get('old3', {}).get('guide.today', '') or q.get('old5', {}).get('guide.today', '')
    dt = datetime.date(2027, p['m'], p['d'])
    first = p['t'].split('·')[0].strip().split()[0]
    dbk = NAMES.index(first)
    L.append(f"\n---\n\n## {d}일 · {p['m']}월 {p['d']}일({WD[dt.weekday()]}) · {p['t']}\n")
    if p.get('sub'): L.append(f"소제목: {p['sub']}  ")
    L.append(f"글자 수: {len(t.replace(chr(10), ''))}자 · 문단 {t.count(chr(10))+1}개\n")
    L.append("**새 흐름**\n")
    for para in t.split('\n'): L.append("> " + para + "\n>")
    L[-1] = L[-1][:-2]
    L.append("\n**적힌 장절 (개역개정)**\n")
    seen = set()
    for c in cites(t, dbk):
        if c in seen: continue
        seen.add(c)
        vs = verses(*c)
        if not vs: L.append(f"- {label(*c)}: (본문을 찾지 못함)"); continue
        if len(vs) > 4: vs = vs[:2] + [None] + vs[-1:]
        body = " ".join("…" if x is None else f"[{x[0]}:{x[1]}] {x[2]}" for x in vs)
        L.append(f"- **{label(*c)}** {body}")
    if old:
        L.append("\n**바로 앞의 흐름 (대조용)**\n")
        for para in old.split('\n'): L.append("> " + para)
open(out, 'w', encoding='utf-8').write("\n".join(L) + "\n")
print("ok", out)
