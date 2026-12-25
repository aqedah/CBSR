# -*- coding: utf-8 -*-
"""12-25: 경고·찬양을 더한 뒤 13·14쪽이 넘치지 않게 다듬음(두 번째 줄로 한두 글자만 넘어가던 글을 한 줄로)."""
import os,json,re,time
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/')
R=[('레 19:3 "나는 너희의 하나님 여호와이니라"','레 19:3 "나는 … 여호와이니라"'),('누구에게 하는 말인지 정해집니다.','누구에게 하는 말인지 봅니다.'),
 ('(1:2). 하늘과 땅을 증인으로 부릅니다.','(1:2). 하늘과 땅을 부릅니다.'),('이스라엘은 알지 못하고"(1:3). 짐승과 백성을 비교합니다.','이스라엘은 알지 못하고"(1:3)'),
 ('선지자가 하나님의 말씀을 전합니다.','하나님의 말씀을 전합니다.'),('도구는 한 구절 안에서도 겹칩니다. 두 절에서 다섯 가지가 보입니다.','')]
Q=A+'guide_qt.json'; raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); f=D['qt']['f0']
for k in ('dsyms','exlines','genres','exlead'):
    for a,b in R: f[k]=f[k].replace(a,b)
f['_u']=int(time.time()*1000); open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
p=A+'guide.html'; s=open(p,encoding='utf-8').read()
for k in ('dsyms','exlines','genres','exlead'):
    m=re.search(r'^( '+k+r':)("(?:[^"\\]|\\.)*")',s,re.M); x=json.loads(m[2])
    for a,b in R: x=x.replace(a,b)
    s=s[:m.start(2)]+json.dumps(x,ensure_ascii=False)+s[m.end(2):]
a='.gngrid.g27{gap:4.5mm;margin-top:3mm} .gngrid.g27 .gncard{padding:3.6mm 3.6mm}'; assert s.count(a)==1
s=s.replace(a,'.gngrid.g27{gap:5mm;margin-top:3mm} .gngrid.g27 .gncard{padding:3.4mm 3.6mm}'); open(p,'w',encoding='utf-8').write(s)
