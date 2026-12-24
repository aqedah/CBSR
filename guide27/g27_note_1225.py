# -*- coding: utf-8 -*-
"""부록 해설에 남은 안심 문구·짐작하는 말 고침(259·291·300일). 목사님이 쓰지 말라고 하신 말투. 예전 값은 qt[날].old1225n.  python3 g27_note_1225.py [back]"""
import json,os,sys,time
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
raw=open(F,encoding='utf-8').read(); D=json.loads(raw); q=D['qt']
S={'259':[('숫자와 뿔의 뜻은 다 풀지 못해도 괜찮습니다. 다니엘도 다 깨닫지 못했습니다(8:27).','숫자와 뿔의 뜻은 다니엘도 다 깨닫지 못했습니다(8:27). 그러나 누가 영원히 다스리는지는 분명하지요(7:14).')],
'291':[('길에서 늦어진 시간이 야이로에게는 견디기 힘들었을 것입니다. 그러나 예수님은','예수님이 길에서 멈추신 사이에 야이로의 딸이 죽었다는 소식이 옵니다(5:35). 그러나 예수님은')],
'300':[('아버지가 계시니 쌓아 두지 않아도 됩니다.','우리에게 있어야 할 것을 아버지가 아시기 때문이지요(12:30).'),('기뻐하시는 아버지이십니다.','기뻐하시는 분입니다.')]}
for d,L in S.items():
    x=q[d]; x['note']=x.pop('old1225n',x['note'])
    if 'back' not in sys.argv:
        x['old1225n']=x['note']
        for a,b in L: assert x['note'].count(a)==1,(d,a); x['note']=x['note'].replace(a,b)
    x['u']=int(time.time()*1000)
open(F,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
