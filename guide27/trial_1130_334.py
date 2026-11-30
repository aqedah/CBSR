# 11-30 목사님: 체험판 11/30(334일) 열쇠말에 14:17 "덕 세움"이 빠짐. 헬라어로 같은 말을 개역개정이 달리 옮긴 곳(13:4 "시기하지"〈사모하다〉, 젤로오)을 틀에 넣음.
import json, os, time
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'app', 'site_src', 'trial26_qt.json')
d = json.load(open(P, encoding='utf8')); q = d['qt']['334']; v = q['v27']
v['marks'][1]['text'] = '바울은 은사를 무엇을 위하여 쓰라고 합니까? 14:3, 4, 5, 12, 17, 26에서 덕을 세운다는 말을 찾아 {동그라미} 쳐보세요.'
v['looks'][2] = dict(ck=False, tool='[ ] 틀', text='12:31 "사모하라"가 14:1 "사모하되"로 다시 나옵니다. 그 사이 13:4 "시기하지"〈사모하지〉도 같은 말입니다. 은사를 사모하던 마음이 사랑 없이는 시기가 됩니다.')
q['obs']['pair'][2] = ['[ ] 틀', v['looks'][2]['text']]
q['u'] = int(time.time() * 1000)
json.dump(d, open(P, 'w', encoding='utf8'), ensure_ascii=False, indent=1); print('334 ok')
