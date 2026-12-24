# -*- coding: utf-8 -*-
"""1/18 적용 물음 (12-25 06:18 목사님): "'나의 낯선 일'은 대체 뭔가요? 무슨 말인지 모르겠네."  예전 값은 qt['18'].old1225a.   python3 g27_day18_1225.py [back]"""
import json,os,sys,time
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
raw=open(F,encoding='utf-8').read(); D=json.loads(raw); x=D['qt']['18']
if 'back' in sys.argv: x['apply']=x.pop('old1225a')
else:
    x.setdefault('old1225a',x['apply'])
    a='두려워서 망설이고 있는 나의 낯선 일은 무엇입니까?'; assert a in x['old1225a']
    x['apply']=x['old1225a'].replace(a,'두려워서 시작하지 못하고 망설이는 일은 무엇입니까?')
x['u']=int(time.time()*1000); open(F,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
