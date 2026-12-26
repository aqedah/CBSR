#!/usr/bin/env python3
"""12-26 18:22 목사님: "예상 답을 서문에도 넣으세요. 길이가 넘치면 적절히 요약해서 넣으세요. '천지의 주재'는 굳이 말을 안 풀어도 됩니다."
쓰는 법 견본(1/16) 손글씨의 '더 깊이' 답을 기대하는 답을 줄인 글로, 1/5 물음의 괄호 풀이를 뺀다.
쓰기: python3 guide27/g27_hw16b_1226.py [back]"""
import json,sys,time,os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
O='종일 때도 왕 앞에서도 하나님을 먼저 생각했다. / 하나님이 어디서나 함께 계신 줄 알았기 때문이다.'
N='종일 때는 하나님께 죄지을 수 없다 했고, 왕에게는 하나님이 답하신다고 했다. 요셉은 언제나 하나님을 먼저 생각했다.'
G,H='"천지의 주재"(다스리는 주인)라고','"천지의 주재"라고'
if 'back' in sys.argv: O,N,G,H=N,O,H,G
raw=open(P,encoding='utf-8').read(); D=json.loads(raw); T=D['qt']; now=int(time.time()*1000)
f=T['f1']; assert O in f['hw']; f['hw']=f['hw'].replace(O,N); f['_u']=now
g=T['5']['v27']['god']; assert G in g[1]; g[1]=g[1].replace(G,H); T['5']['u']=now
open(P,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
