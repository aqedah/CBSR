# 2026-12-11 목사님: 23일 열쇠말이 왜 둘인가. 13:19(요셉의 유골)는 서술자가 "이는 요셉이 … 맹세하게 하였음이라"고 까닭을 덧붙인 곳이라 ⓘ 해설로. 여러 번 돌려도 같음.
import json
P='../app/site_src/guide_qt.json'
d=json.load(open(P,encoding='utf8')); D=d['qt']['23']; v=D['v27']
assert '13:19' in v['marks'][2]['text'] and '13:19' in v['looks'][2]['text'] and '13:19' in D['obs']['pair'][2][1]
v['marks'][2]['tool']='ⓘ 해설'; v['looks'][2]['tool']='ⓘ 해설'; D['obs']['pair'][2][0]='ⓘ 해설'
if D['guide'].get('find')=='● 열쇠말 ◆ 반복': D['guide']['find']='● 열쇠말 ◆ 반복 ⓘ 해설'
json.dump(d,open(P,'w',encoding='utf8'),ensure_ascii=False,indent=1); print('고침')
