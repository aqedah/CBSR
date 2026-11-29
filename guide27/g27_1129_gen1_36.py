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

# 11-29 목사님: 12:1과 22:2는 같은 명령(가라)으로 아브라함 이야기를 감싸는 틀. 개역개정이 "가라"와 "가서"로 달리 옮겨 〈 〉로 이음.
d = json.load(open(P, encoding='utf8')); Q = d['qt']
v = Q['9']['v27']
v['marks'] = [m for m in v['marks'] if m['tool'] != '[ ] 틀']
v['marks'].insert(0, dict(tool='[ ] 틀', rep=False, text='아브라함 이야기는 어떤 명령으로 열리고 닫힙니까? 12:1과 22:2에서 찾아 {괄호}를 치세요.'))
v['looks'] = [l for l in v['looks'] if l['tool'] != '[ ] 틀']
v['looks'].insert(0, dict(ck=True, tool='[ ] 틀', text='12:1 "떠나 … 가라", 22:2 "모리아 땅으로 가서"〈가라〉. 원문은 같은 명령입니다. 처음에는 아버지 집을 떠나라, 끝에는 약속의 아들을 데리고 가라 하십니다.'))
# 자리가 모자라 점층(22:2 부르는 말)은 뺌. 해설이 "한 걸음씩 좁혀 부르십니다(22:2)"로 이미 다룸.
v['marks'] = [m for m in v['marks'] if m['tool'] != '↗ 점층']
v['looks'] = [l for l in v['looks'] if l['tool'] != '↗ 점층']
for m in v['marks']:
    if m['tool'] == '● 열쇠말': m['rep'] = True
Q['9']['u'] = int(time.time() * 1000)
json.dump(d, open(P, 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('9일 틀')

# 11-29 목사님: 창세기 전체(BHS 대조) GPT 정리에서 개역개정 낱말로도 이어지는 연결 둘을 더함(19일 50:15↔27:41 '미워하여'는 자리가 없어 뺌).
d = json.load(open(P, encoding='utf8')); Q = d['qt']; U = int(time.time() * 1000)
add(2, '◆ 반복', '어디 있느냐', '가인의 "지키는 자"(4:9)는 사람에게 동산을 "지키게"(2:15) 하신 그 말입니다.')
add(3, '⇔ 대조', '어려서부터 악함', '"보신즉 땅이 부패하였으니"(6:12)는 "보시니 보시기에 심히 좋았더라"(1:31)와 원문에서 같은 꼴입니다.')
json.dump(d, open(P, 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('창세기 전체 셋')
