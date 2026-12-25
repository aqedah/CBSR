# -*- coding: utf-8 -*-
"""12-26 08:03 목사님이 카드에서 "약속 16:10으로 바꾸기" 고르심 → 1/6 둘째 표시를 열쇠말 "고통"(16:11)에서 약속 16:10으로. 되돌리기는 git."""
import json,os,time
Q=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); v=D['qt']['6']; w=v['v27']; m=w['marks'][1]
assert '16:11' in m['text'] and w['link'].count('[[h고통]]')==1
m.update(tool='∞ 약속',text='여호와의 사자가 하갈의 씨를 얼마나 많게 하겠다고 하는지 16:10에서 찾아 {밑줄}을 그어 보세요.')
w['link']=w['link'].replace('[[h고통]]','고통'); v['guide']['find']='∞ 약속'; v['u']=int(time.time()*1000)
open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
