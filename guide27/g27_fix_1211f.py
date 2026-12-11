# 2026-12-11 목사님: 34일 잇기 "제물을 받고"가 어색함. 9:24 "사른지라"대로 '제물을 사르고'로. 여러 번 돌려도 같음.
import json
P='../app/site_src/guide_qt.json'
a='같은 불이 왜 한 번은 제물을 받고 한 번은 두 아들을 삼켰을까요?'
b='같은 불이 왜 한 번은 제물을 사르고 한 번은 두 아들을 삼켰을까요?'
d=json.load(open(P,encoding='utf8')); v=d['qt']['34']['v27']
if a in v['link']: v['link']=v['link'].replace(a,b); print('고침')
elif b not in v['link']: raise SystemExit('34 잇기 못 찾음')
json.dump(d,open(P,'w',encoding='utf8'),ensure_ascii=False,indent=1)
