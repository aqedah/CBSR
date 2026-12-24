# -*- coding: utf-8 -*-
"""'잇기' → '더 깊이' (12-24 목사님, 누가복음 24장 견본). 지면 이름은 guide.html·앱 코드에 있고, 여기서는 책머리 설명 한 줄만.  python3 g27_deeper_1224.py [back]"""
import json,os,sys,time
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
raw=open(F,encoding='utf-8').read(); D=json.loads(raw); o=D['qt']['f0']
A=('찾기는 본문에서 찾고, 잇기는 까닭을 생각해 적습니다','찾기는 본문에서 찾고, 더 깊이는 표시한 말을 이어 생각해 적습니다'); a,b=A[::-1] if 'back' in sys.argv else A
if a in o['hcalR']:
    o['hcalR']=o['hcalR'].replace(a,b); o['_u']=int(time.time()*1000); open(F,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else '')); print('고침')
