# 3권(155–205일) 원고를 옮긴 뒤 손보는 것. 다시 돌려도 같음. 순서: g27_v3_wNN.py와 to_guide_qt.py 뒤, 맨 끝.
import json,os
R=os.path.dirname(os.path.abspath(__file__)); P=os.path.join(R,'..','app','site_src','guide_qt.json')
J=json.load(open(P)); Q=J['qt']
def S(n,path,old,new):
    o=Q[str(n)]
    *ks,last=path
    for k in ks: o=o[k]
    if isinstance(o[last],str) and new in o[last]: return
    if isinstance(o[last],str) and old in o[last]: o[last]=o[last].replace(old,new)
# 12-11 목사님: 욥의 가정은 가정임을 알 수 있게(14:13–15는 '주께서 … 하시면'을 그려 보는 말)
S(158,['note'],'14:15에서 욥은 주께서 부르시면 대답하겠다고 합니다. 하나님은 손으로 지으신 사람을 기다리시는 분입니다.',
  '그리고 주께서 진노를 거두시는 날을 그려 보며, 그날 주께서 부르시면 대답하겠다고 합니다(14:13–15). 욥이 그려 본 하나님은 손으로 지으신 사람을 기다리시는 분입니다.')
S(158,['god'],'하나님은 손으로 지으신 사람을 기다리시는 분입니다.','욥이 그려 본 하나님은 손으로 지으신 사람을 기다리시는 분입니다.')
S(158,['v27','god',0],'14:15 욥은 주께서 손으로 지으신 것을 어떻게 하시리라고 말합니까?','14:15 욥은 그날이 오면 주께서 손으로 지으신 것을 어떻게 하시리라고 그려 봅니까?')
S(158,['sub'],'소발의 질책 — 욥: 내가 하나님과 변론하리라','소발의 질책, 하나님과 변론하려는 욥')
json.dump(J,open(P,'w'),ensure_ascii=False,indent=1); print('v3 fix')
