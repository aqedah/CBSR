# -*- coding: utf-8 -*-
"""1/26(출 19–20장) 지도를 넓혀 시내산이 어디쯤인지 보이게 (12-25 13:21 목사님: "1/26에서 사진에 보이는 시내산 위치는 잘 모르겠어요.")
13:22 목사님: "20:2에는 사랑하라는 말이 없는데요" → 성경 전체로를 20:2의 '종 되었던 집'과 만나는 로마서 6장으로.
예전 값 qt['26'].old1225map, old1225christ.   python3 g27_day26_1225.py [back]"""
import json,os,sys,time
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
raw=open(F,encoding='utf-8').read(); D=json.loads(raw); x=D['qt']['26']
x.setdefault('old1225map',dict(x['map'])); x.setdefault('old1225christ',x['obs']['christ'])
if 'back' in sys.argv: x['map']=x.pop('old1225map'); x['obs']['christ']=x.pop('old1225christ')
else:
    x['obs']['christ']='주제 십계명을 여는 20:2에서 하나님이 백성을 어디에서 인도하여 내셨는지 다시 보세요. 우리도 "죄의 종"이었으나(롬 6:17), 예수님이 십자가로 우리를 건지셨습니다(롬 6:6).'
    x['map']={'show':'애굽, 홍해, 가나안','emph':'시내산','route':'','cap':'애굽과 가나안 사이의 시내산'}
x['u']=int(time.time()*1000); open(F,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
# 산 이름은 붙여 쓴다는 규칙대로, 1월 지면에 남은 두 날(14·26)의 띄어 쓴 산 이름을 맞춤(인용 아님)
if 'back' not in sys.argv:
    for n,pairs in {'14':[('세일 산','세일산')],'26':[('시내 산','시내산')]}.items():
        y=D['qt'][n]
        for a,b in pairs:
            y['guide']['today']=y['guide']['today'].replace(a,b); y['obs']['q']=y['obs']['q'].replace(a,b)
        y['u']=int(time.time()*1000)
    open(F,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
