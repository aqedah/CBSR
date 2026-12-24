# 2026-12-24 목사님이 전한 청년 답변(기도가 잘 안 적힘 · 묵상 질문이 낯섦 · 이유 줄이 모자람)에 맞춘 책머리 설명.
#  지면은 guide.html dist27(줄 나누기)·pageR3·pray3. `back` 으로 되돌림.
import json,sys,time,os
QT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/app/site_src/guide_qt.json'
raw=open(QT,encoding='utf-8').read(); d=json.loads(raw); q=d['qt']; now=int(time.time()*1000); n=0
CH=[('keep|마음에 남은 말씀|읽고 나서 바로 적는 한 절과 이유','keep|마음에 남은 말씀|읽고 나서 바로 적는 한 절과 이유. 긴 말씀은 마음에 닿은 데만 옮깁니다'),
    ('lab3|오늘의 기도|내 말로 먼저 쓰고, 함께 드리는 기도를 읽습니다','lab3|오늘의 기도|지금 내 마음과 구하는 것을 내 말로 씁니다. 그다음 함께 드리는 기도를 읽습니다')]
if 'back' in sys.argv: CH=[(b,a) for a,b in CH]
for k in ['f0']+[f'f{i}' for i in range(1,13)]:
    for f in ('hcalL','hcalR'):
        t=q[k].get(f)
        if not t: continue
        v='\n'.join(dict(CH).get(l,l) for l in t.split('\n'))
        if v!=t: q[k][f]=v; q[k]['_u']=type(q[k].get('_u',now))(now); n+=1
open(QT,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else '')); print('고친 칸',n)
