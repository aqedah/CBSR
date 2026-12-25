# -*- coding: utf-8 -*-
"""책머리 도구를 많이 쓰는 차례로 놓음(12-25 목사님: "빈도 순으로 도구를 정렬하세요").
2027 원고 1–365일 '성경 읽기' 표시 횟수 → 같으면 눈여겨볼 것 횟수 → 그래도 같으면 있던 차례.
아이러니는 '세 가지' 상자가 있는 오른쪽 쪽에 함께 있도록 횟수가 같은 점층 뒤에 둠. 화면에서 뺀 속마음·침묵·생략은 맨 뒤."""
import json,os,re,time
from collections import Counter
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/')
raw=open(A+'guide_qt.json',encoding='utf-8').read(); D=json.loads(raw); q=D['qt']; c=Counter(); l=Counter()
nm=lambda t:re.sub(r'^(\[ \]|\S+)\s+','',t.strip())
for k,v in q.items():
    if k.isdigit():
        for m in v['v27'].get('marks') or []: c[nm(m['tool'])]+=1
        for m in (v['v27'].get('looks') or [])+(v['v27'].get('more') or []): l[nm(m['tool'])]+=1
OUT=('속마음','침묵','생략')
def order(s):
    L=s.split('\n'); n=lambda x:nm(x.split('|')[0]); K=lambda x:(n(x) in OUT,-c[n(x)],n(x)=='아이러니',-l[n(x)])
    return '\n'.join(sorted(L,key=K))
f=q['f0']; f['syms'],f['dsyms']=order(f['syms']),order(f['dsyms']); f['_u']=int(time.time()*1000)
open(A+'guide_qt.json','w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
s=open(A+'guide.html',encoding='utf-8').read()
for name in('syms','dsyms'):
    m=re.search(r'^( '+name+r':)("(?:[^"\\]|\\.)*")',s,re.M); s=s[:m.start(2)]+json.dumps(order(json.loads(m[2])),ensure_ascii=False)+s[m.end(2):]
open(A+'guide.html','w',encoding='utf-8').write(s)
for x in(f['syms'],f['dsyms']): print([(nm(t.split('|')[0]),c[nm(t.split('|')[0])],l[nm(t.split('|')[0])]) for t in x.split('\n')])
