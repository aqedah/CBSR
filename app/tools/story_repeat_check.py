# 스토리 카드에서 말씀 상자(인용) 구절을 제목·설명이 다시 옮겼는지 찾습니다.
# 원칙: docs/CBSR_스토리QT_통합원고작성원칙.md A000 '카드 한 장에 같은 말은 한 번' (2026-12-07)
# 쓰는 법: python3 app/tools/story_repeat_check.py [시작날 끝날]   예) 1 365, 또는 sera
import json,re,sys,os
F=os.path.join(os.path.dirname(__file__),'..','ux','story_cards.json')
def n(t): return re.sub(r'[^가-힣A-Za-z0-9]','',t or '')
def lcs(a,b):
  best=0; prev=[0]*(len(b)+1)
  for i in range(1,len(a)+1):
    cur=[0]*(len(b)+1)
    for j in range(1,len(b)+1):
      if a[i-1]==b[j-1]:
        cur[j]=prev[j-1]+1; best=max(best,cur[j])
    prev=cur
  return best
def check(A):
  out=[]
  for i,c in enumerate(A.get('cards',[])):
    qs=[x['q'][0] for x in c.get('b',[]) if isinstance(x,dict) and x.get('q')]
    if c.get('big'): qs.append(c['big'])
    body=' '.join(x for x in c.get('b',[]) if isinstance(x,str))
    for q in qs:
      nq,L=n(q),lcs(n(q),n(body)); title=len(n(c.get('h','')))>=6 and n(c.get('h','')) in nq  # 짧은 낱말(갈대 상자 등)은 제목으로 써도 됨
      if L>=20 or (L>=8 and L>=0.7*len(nq)): out.append((i,c.get('lab',''),L,len(nq),title))
      elif title: out.append((i,c.get('lab',''),0,len(nq),True))  # 제목만 구절과 같음
  return out
if __name__=='__main__':
  S=json.load(open(F)); a=sys.argv[1:]
  keys=[k for k in S if not k.startswith('_')]
  if a and a[0]=='sera': keys=[k for k in keys if k.startswith('sera')]
  elif len(a)==2: keys=[k for k in keys if k.isdigit() and int(a[0])<=int(k)<=int(a[1])]
  tot=0
  for k in sorted(keys,key=lambda x:(not x.isdigit(),int(x) if x.isdigit() else 0,x)):
    A=(S[k] or {}).get('A') if isinstance(S[k],dict) else None
    if not A: continue
    r=check(A)
    for i,lab,L,ln,t in r: print(f'{k}일 카드{i} {lab} — '+(f'설명이 말씀 상자 {L}/{ln}자를 다시 옮김' if L else '제목이 말씀 상자 구절과 같음')+(' · 제목도 같은 구절' if t and L else '')); tot+=1
  print('고칠 카드',tot)
