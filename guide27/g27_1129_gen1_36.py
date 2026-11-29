# 11-29 목사님: 창 1–36장을 이어 읽은 GPT 정리를 참고해, 이미 있는 눈여겨볼 것에 긴 이야기의 연결 한 문장씩을 더함(지면 안에서).
# g27_w02.py·g27_w03.py → to_guide_qt.py를 다시 돌리면 지워지므로 그 뒤에 이 파일을 한 번 더 돌립니다. 다시 돌려도 같습니다.
import json, os, time
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app', 'site_src', 'guide_qt.json')
d = json.load(open(P, encoding='utf8')); Q = d['qt']; U = int(time.time() * 1000)
def add(n, tool, key, extra):
    for l in Q[str(n)]['v27']['looks']:
        if l['tool'] == tool and key in l['text']:
            if extra not in l['text']: l['text'] = l['text'].rstrip() + ' ' + extra
            Q[str(n)]['u'] = U; return
    raise SystemExit(f'{n} {tool} {key} 없음')
add(2, '◆ 반복', '죽었더라', '에녹에게만 이 말이 없습니다(5:24).')
add(4, '◆ 반복', '흩어짐을 면하자', '"우리 이름을 내고"(11:4)는 12:2 "네 이름을 창대하게"로 이어집니다.')
add(13, '● 열쇠말', '대면하여', '33:11의 "예물"은 원문에서 〈복〉입니다. 형에게서 빼앗은 복을 이제 형에게 건넵니다.')
add(14, '⇔ 대조', '34:30', '아들들은 "속여"(34:13) 대답합니다. 야곱이 아버지를 속인 그 말입니다(27:35).')
add(14, '◆ 반복', '벧엘로 부르십니다', '35:29에서는 야곱을 죽이리라던 에서(27:41)와 야곱이 함께 아버지를 장사합니다.')
for l in Q['7']['v27']['looks']:
    if l['tool'] == '▲ 전환' and '19:29' in l['text']: l['tool'] = 'ⓘ 해설'; Q['7']['u'] = U
json.dump(d, open(P, 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('ok')
