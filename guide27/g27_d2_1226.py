#!/usr/bin/env python3
"""12-26 19:20 목사님(1/2 '더 깊이'): "칸이 부족하니 물결밑줄친 부분은 빼고 '하나님의 말씀(2:17)과 뱀의 말(3:4)'로 축약하여 글씨를 적는 부분을 한 줄 더 넣으세요."
쓰기: python3 guide27/g27_d2_1226.py [back]"""
import json,sys,time,os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
O='과 [[w결코 죽지 아니하리라]] 한 뱀의 말(3:4)은'; N='과 뱀의 말(3:4)은'
if __name__=='__main__':
    raw=open(P,encoding='utf-8').read(); D=json.loads(raw); x=D['qt']['2']; a,b=(N,O) if 'back' in sys.argv else (O,N)
    assert x['v27']['link'].count(a)==1; x['v27']['link']=x['v27']['link'].replace(a,b); (x['v27'].pop('dln',None) if 'back' in sys.argv else x['v27'].update(dln=3)); x['u']=int(time.time()*1000)
    open(P,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
