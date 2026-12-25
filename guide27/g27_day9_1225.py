# -*- coding: utf-8 -*-
"""1/9(창 22–24장) 적용에 이삭의 기도를 더함 (12-25 09:52 목사님이 주신 문장: "이삭은 리브가를 만나기 전에 먼저 기도했습니다(24:63).")
화살표 물음은 저물 때 들에 나간 이삭(24:63)을 따라 때와 곳을 정하게. 기도문도 여기에 맞춤. 예전 값 qt['9'].old1225i.   python3 g27_day9_1225.py [back]"""
import json,os,sys,time
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
raw=open(F,encoding='utf-8').read(); D=json.loads(raw); x=D['qt']['9']
def sub(s,a,b): assert s.count(a)==1,a; return s.replace(a,b)
x.setdefault('old1225i',{k:x[k] for k in ('apply','pray')}); x.update(x['old1225i'])
if 'back' in sys.argv: del x['old1225i']
else:
    x['apply']=sub(x['apply'],'먼저 믿고 대답했습니다(22:8).','먼저 믿고 대답했습니다(22:8). 이삭은 리브가를 만나기 전에 먼저 기도했습니다(24:63).')
    x['apply']=sub(x['apply'],'그 일을 두고 하나님께 드릴 믿음의 고백을 나의 말로 적어보세요.','그 일을 두고 언제 어디에서 기도할지 적어보세요.')
    x['pray']=sub(x['pray'],'믿음으로 고백하게 하소서.','먼저 기도하게 하소서.')
x['u']=int(time.time()*1000); open(F,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
print(x['apply'],'\n',x['pray'])
