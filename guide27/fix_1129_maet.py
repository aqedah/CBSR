# 11-29 목사님: '맺다'는 '열매 맺다'로 더 많이 쓰이는 말이라, 문장이나 글을 마무리한다는 뜻의 '맺다'를 '끝나다/끝내다'로 바꿈.
import json, os, glob, time
H = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(H, '..', 'app', 'site_src')
R = [('냄새니라\\"로 거듭 맺습니다', '냄새니라\\"로 거듭 끝납니다'), ('냄새니라"로 거듭 맺습니다', '냄새니라"로 거듭 끝납니다'),
 ('같은 맺음말이 레위기를 닫습니다', '같은 마지막 말이 레위기를 닫습니다'),
 ('이같이 갚으셨다고 맺습니다', '이같이 갚으셨다고 말하며 이야기를 끝냅니다'),
 ('로 맺지요', '로 끝나지요'),
 ('앞서 한 말을 확인하며 맺습니다', '앞서 한 말을 확인하며 끝냅니다'),
 ('얻으니라\\"로 맺습니다', '얻으니라\\"로 끝납니다'), ('얻으니라"로 맺습니다', '얻으니라"로 끝납니다'),
 ('헛되지 않다고 맺습니다', '헛되지 않다는 말로 끝냅니다'),
 ('부활 이야기를 오늘의 수고로 맺습니다', '부활 이야기를 오늘의 수고로 끝냅니다'),
 ('헛되지 않다는 말로 맺을까요', '헛되지 않다는 말로 끝낼까요'),
 ('그날을 바라보며 맺습니다', '그날을 바라보며 끝납니다'),
 ('함께 있으리라고 맺습니다', '함께 있으리라는 말로 끝냅니다'),
 ('송영으로 맺습니다', '찬송으로 끝냅니다'), ('찬송으로 맺습니다', '찬송으로 끝냅니다'),
 ('끝은 어떻게 맺을까요', '끝은 어떻게 날까요'), ('찬송으로 맺을까요', '찬송으로 끝낼까요')]
U = int(time.time() * 1000)
for f in ['guide_qt.json', 'trial26_qt.json']:
    P = os.path.join(S, f); d = json.load(open(P, encoding='utf8'))
    for k, x in d['qt'].items():
        s = json.dumps(x, ensure_ascii=False); t = s
        for a, b in R: t = t.replace(a, b)
        if t != s:
            x = json.loads(t); x['_u' if k == 'f0' else 'u'] = U; d['qt'][k] = x; print(f, k)
    json.dump(d, open(P, 'w', encoding='utf8'), ensure_ascii=False, indent=1)
fs = glob.glob(os.path.join(H, '*.py')) + glob.glob(os.path.join(H, 'sera', '*.py')) + [os.path.join(S, 'guide.html'), os.path.join(S, 'trial26.html')] + glob.glob(os.path.join(H, '..', 'docs', 'CBSR_도구23*.md'))
for f in fs:
    if f.endswith('fix_1129_maet.py'): continue
    s = open(f, encoding='utf8').read(); t = s
    for a, b in R: t = t.replace(a, b)
    if t != s: open(f, 'w', encoding='utf8').write(t); print('원고', os.path.basename(f))
