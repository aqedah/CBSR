# -*- coding: utf-8 -*-
"""12-26 13:16 목사님: "창세기 10-11장은 흐름과 묵상이 일치합니까?" → 13:18 "고치세요."
흐름에 '이름'이 없고 족보가 묵상에서 쓰이지 않던 것을 고침. '오늘 만난 하나님' 둘째 물음은 '더 깊이'와 답이 겹쳐 바꿈.
python3 g27_day4_1226.py / back(예전 값 qt['4'].old1226d)"""
import json,os,sys,time
Q=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); x=D['qt']['4']
FLOW='탑을 쌓은 사람들의 이름은 한 명도 적혀 있지 않습니다. 이야기는 셈의 족보를 따라 아브람에게 닿습니다(11:10, 26). 그런데 아브람의 아내 사래에게는 자식이 없습니다(11:30). 이름을 내려던 사람들의 일은 어떻게 되고, 하나님의 말씀은 어떻게 이루어지는지 따라가 보세요.'
ASK='**탑을 쌓던 사람들이 만난 하나님은 어떤 분이십니까?** **→ 사람들이 흩어진 뒤, 하나님은 셈의 자손을 누구에게까지 이어 주셨습니까?(11:10, 26)**'
if 'back' in sys.argv:
    o=x.pop('old1226d'); x['guide']['today']=o['today']; x['v27']['god'][1]=o['god']
else:
    x.setdefault('old1226d',{'today':x['guide']['today'],'god':x['v27']['god'][1]})
    p=x['guide']['today'].split('\n'); assert len(p)==2
    x['guide']['today']=p[0]+'\n'+FLOW; x['v27']['god'][1]=ASK
x['u']=int(time.time()*1000)
open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
