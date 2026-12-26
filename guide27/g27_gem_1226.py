# -*- coding: utf-8 -*-
"""1월 권을 제미나이가 청년처럼 써 보며 멈춘 곳(12-26) 가운데 개역개정과 대조해 추린 것. 근거: docs/gemini_write_1226/
python3 g27_gem_1226.py        넣기
python3 g27_gem_1226.py back   되돌리기(예전 값 qt[날].old1226m, f0.old1226m)"""
import json,os,sys,time
S=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/')
Q=S+'guide_qt.json'; raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); T=D['qt']
M1,M2=('v27','marks',0,'text'),('v27','marks',1,'text'); FIND,LINK,G0=('v27','find'),('v27','link'),('v27','god',1)
A=[('5',G0,'"천지의 주재"라고','"천지의 주재"(다스리는 주인)라고'),
('8',FIND,'(20:6)','(20:3, 6)'),
('10',LINK,'에서(25:34)를 [[o너와 함께 있어]] 하신 약속을 받은 이삭(26:3, 22)과 비교해','에서(25:34)와 [[o너와 함께 있어]] 하신 약속을 받은 이삭(26:3, 22)을 비교해'),   # 12-26 11:43 목사님이 쓰신 문장
('11',M1,'에서는 야곱이 자기에게 거듭 무엇을 했다고 말하는지 27:35–36에서','야곱이 어떻게 복을 빼앗았는지 이삭과 에서가 거듭 하는 말을 27:35–36에서'),
('22',M2,'하나님이 재앙으로 바로에게 무엇을 하겠다고 하시는지 9:14에서','하나님이 왜 바로에게 재앙을 내리시는지 9:14 끝에서'),
('27',LINK,'애굽에서 [[o나그네]]로 부르짖던 백성(2:23)을 22:22–23과 비교해 보세요. 하나님은 이제','애굽에서 [[o나그네]]였던 백성(22:21)도 부르짖었습니다(2:23). 22:22–23에서 하나님은 이제'),
('30',LINK,'34:9–10과','34:7, 9–10과'),
('f0',('syms',),' 다른 말로 번역된 곳에는 〈 〉 안에 원래 낱말을 적었습니다.','')]
HT=(' 〈 〉의 낱말은 그 옆에 작게 적습니다.','')   # guide.html symmarks 기본값
at=lambda x,p:x if not p else at(x[p[0]],p[1:])
def put(x,p,v): at(x,p[:-1])[p[-1]]=v
now=int(time.time()*1000); back='back' in sys.argv
g=open(S+'guide.html',encoding='utf-8').read()
if back:
    for k,x in T.items():
        if isinstance(x,dict) and 'old1226m' in x:
            for p,v in x.pop('old1226m'): put(x,p,v)
            x['_u' if k=='f0' else 'u']=now
    a='열쇠말|{형광펜}으로 칠합니다.'; assert g.count(a)==1; g=g.replace(a,a+HT[0])
else:
    for d,p,a,b in A:
        x=T[d]; v=at(x,p); assert v.count(a)==1,(d,p,v)
        x.setdefault('old1226m',[]).append([list(p),v]); put(x,p,v.replace(a,b)); x['_u' if d=='f0' else 'u']=now
    assert g.count(HT[0])==1,g.count(HT[0]); g=g.replace(*HT)
open(S+'guide.html','w',encoding='utf-8').write(g)
open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
