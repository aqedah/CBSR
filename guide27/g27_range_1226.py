#!/usr/bin/env python3
"""12-26 17:31 목사님: "1/4 본문은 10-11장인데 더 깊이에서 9:1을 다루는게 맞나요?"
'더 깊이' 물음의 답이 그날 본문 밖에 있던 세 날(4·20·31)을 그날 본문 안에서 답하게 고친다.
쓰기: python3 guide27/g27_range_1226.py [back]"""
import json,sys,time,os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
A={
4:'[[h우리 이름]]을 내려던 사람들의 성읍은 어떤 이름을 얻었습니까?(11:9) 하나님이 그들을 [[o온 지면에]] 흩으신 일(11:8)과 이어서 적어 보세요.',
20:'[[w더욱 번성]]하던 백성(1:12)은 고된 노동으로 부르짖습니다(2:23). 하나님은 누구와 세우신 언약을 [[m▲ 기억]]하셨습니까?(2:24)',
31:'금 고리를 빼어 아론에게 가져가던 백성이(32:3) 이제 예물을 [[mⓘ 남]]도록 드립니다(36:7). 모세가 그만두게 할 때까지 백성은 예물을 어떻게 가져왔습니까?(36:3, 5)',
}
raw=open(P,encoding='utf-8').read(); D=json.loads(raw); T=D['qt']; now=int(time.time()*1000)
if 'back' in sys.argv:
    for x in T.values():
        if isinstance(x,dict) and 'old1226rng' in x: x['v27']['link']=x.pop('old1226rng'); x['u']=now
else:
    for d,t in A.items():
        x=T[str(d)]; assert 'old1226rng' not in x,d
        x['old1226rng']=x['v27']['link']; x['v27']['link']=t; x['u']=now
open(P,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
