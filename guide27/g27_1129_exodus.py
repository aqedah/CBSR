# 11-29 목사님: 출애굽기 전체를 이어 읽은 GPT 정리(섬김·앎·들음·가운데 거하심)를 참고해, 이미 있는 눈여겨볼 것에 긴 연결 한 문장씩을 더함.
# 주 원고 → to_guide_qt.py를 다시 돌리면 지워지므로 그 뒤에 이 파일을 한 번 더 돌립니다. 다시 돌려도 같습니다.
import json, os, time
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app', 'site_src', 'guide_qt.json')
d = json.load(open(P, encoding='utf8')); Q = d['qt']; U = int(time.time() * 1000)
def add(n, tool, key, extra):
    for l in Q[str(n)]['v27']['looks']:
        if l['tool'] == tool and key in l['text']:
            if extra not in l['text']: l['text'] = l['text'].rstrip() + ' ' + extra
            Q[str(n)]['u'] = U; return
    raise SystemExit(f'{n} {tool} {key} 없음')
def new(n, tool, text):
    v = Q[str(n)]['v27']
    if not any(l['text'] == text for l in v['looks']): v['looks'].append(dict(ck=False, tool=tool, text=text)); Q[str(n)]['u'] = U
add(20, '◆ 반복', '더욱 번성', '바로가 "더 많게 되면"(1:10) 하고 막으려던 바로 그 일입니다.')
new(21, 'ⓘ 해설', '백성도 모세의 말을 듣지 않습니다. 서술자는 그 까닭을 "마음의 상함과 가혹한 노역"이라 밝힙니다(6:9). 여호와를 알지 못한다던 바로(5:2)와 다릅니다.')
add(24, '◆ 반복', '여호와인 줄', '"여호와가 누구이기에"(5:2) 하던 바로 앞에서, 백성은 "여호와여 … 주와 같은 자가 누구니이까"(15:11) 노래합니다.')
add(25, '◆ 반복', '날마다', '16:4 "날마다"는 5:13 "그 날의 일을 그 날에"와 원문이 같은 말입니다. 애굽에서는 채워야 할 일이, 광야에서는 받는 양식이 됩니다.')
add(31, '⇔ 대조', '다른 마음', '모임도 "모여"(32:1)에서 "온 회중을 모으고"(35:1)로 바뀝니다.')
add(32, '◆ 반복', '명령하신 대로', '"역사를 마치니"(40:33)는 창 2:2 "마치시니"를 떠올리게 합니다.')
# 25일: 자리 때문에 비표시 눈여겨볼 것(16:3 고기 가마)은 빼고 5:13 연결을 남김
Q['25']['v27']['looks'] = [l for l in Q['25']['v27']['looks'] if not (l['tool'] == '⇔ 대조' and '16:3' in l['text'])]
json.dump(d, open(P, 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('ok')
