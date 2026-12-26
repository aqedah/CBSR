# -*- coding: utf-8 -*-
"""12-26 12:11 목사님: 3쪽 서문의 제목·내용·서명을 지우고 딤후 3:16–17만 넣음(1–12권 공통). 제목(phead)이 비면 guide.html pPreface가 말씀 지면으로 그리고, 차례에서도 그 줄이 빠짐.
python3 g27_verse3_1226.py / back(예전 값 f0.old1226v)"""
import json,os,sys,time
Q=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); f=D['qt']['f0']
if 'back' in sys.argv: f.update(f.pop('old1226v'))
else:
    f.setdefault('old1226v',{k:f[k] for k in ('phead','pbody','psig')})
    f.update(phead='',pbody='\n'.join(['모든 성경은 하나님의 감동으로 된 것으로','교훈과 책망과 바르게 함과','의로 교육하기에 유익하니','이는 하나님의 사람으로 온전하게 하며','모든 선한 일을 행할 능력을','갖추게 하려 함이라']),psig='디모데후서 3:16–17')
f['_u']=int(time.time()*1000)
open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
