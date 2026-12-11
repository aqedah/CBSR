# 2026-12-11 목사님이 직접 쓴 서문(책머리 '성경, 어떻게 읽습니까?' 본문). 목사님 문장이므로 고치지 않고 그대로 넣음.
import json
P='../app/site_src/guide_qt.json'
T='''성경의 절반이 넘는 분량이 이야기입니다.
이야기는 교리를 요약해 놓은 글이 아닙니다. 누가 무엇을 했고 하나님이 어떻게 하셨는지를 장면으로 보여줍니다. 그래서 이야기는 이야기로 읽어야 합니다.

성경책을 펴고 소리내어 읽으세요.
성경책에 밑줄을 긋고 형광펜으로 표시하세요.
해마다 쌓이면 그 성경책이 평생 함께 가는 책이 됩니다.'''
d=json.load(open(P,encoding='utf8')); d['qt']['f0']['pbody']=T
json.dump(d,open(P,'w',encoding='utf8'),ensure_ascii=False,indent=1); print('넣음')
