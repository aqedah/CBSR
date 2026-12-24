# -*- coding: utf-8 -*-
"""1/6(창 15–17장) 성경 전체로 (12-25 목사님): "시편 147:4를 활용해 보세요. 히브리서 11:12도요."  예전 값은 qt['6'].old1225c.   python3 g27_day6_1225.py [back]"""
import json,os,sys,time
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
raw=open(F,encoding='utf-8').read(); D=json.loads(raw); x=D['qt']['6']
if 'back' in sys.argv: x['obs']['christ']=x.pop('old1225c')
else:
    x.setdefault('old1225c',x['obs']['christ'])
    x['obs']['christ']='약속 아브람이 셀 수 없던 별을(15:5) 하나님은 세시고 "다 이름대로" 부르십니다(시 147:4). 죽은 자와 같은 한 사람에게서 "하늘의 허다한 별"처럼 많은 후손이 났습니다(히 11:12). 예수님께 속한 우리도 그 별들 가운데 있습니다(갈 3:29).'
x['u']=int(time.time()*1000); open(F,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
