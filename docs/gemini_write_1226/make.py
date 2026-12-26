# -*- coding: utf-8 -*-
"""1월 권 '써 보며 막히는 곳' 제미나이 감수 묶음: python3 make.py <1월 권 PDF의 pdftotext -layout 글> → 1–7.txt"""
import os,sys,re
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/../gpt_review_1226'); sys.dont_write_bytecode=True
import importlib.util
sp=importlib.util.spec_from_file_location('gm',H+'/../gpt_review_1226/make.py'); M=importlib.util.module_from_spec(sp)
exec(compile(open(sp.origin,encoding='utf-8').read().rsplit('main()',1)[0],sp.origin,'exec'),M.__dict__)
rd=M.rd; head=rd(H+'/head.txt'); fr=rd(H+'/front.txt')
for n,(x,y) in enumerate([(1,5),(6,10),(11,14),(15,18),(19,22),(23,27),(28,31)],1):
    o=head.replace('{A}',str(x)).replace('{Z}',str(y))
    if n==1: o+=fr+'\n'.join(f"--- {i-1}쪽 ---\n"+re.sub(r' {3,}','   ',re.sub(r'\n\s*\n+','\n',p)).strip() for i,p in enumerate(M.pages[:19]) if i and p.strip())+'\n'
    o+='\n[날마다의 가이드북 글과 통독 본문]\n'
    for d in range(x,y+1):
        t,ch=M.day(d); V=''
        for b,c1,c2 in M.rng(M.PLAN[d]['t']):
            for c in range(c1,c2+1): V+=f"{M.AB[b]} {c}장\n"+' '.join(f'{v} {s}' for v,s in enumerate(M.B[b][c-1],1))+'\n'
        R=M.rng(M.PLAN[d]['t']); b0=R[0][0]; q=M.Q[str(d)]; v=q['v27']; inr=lambda r:any(r[0]==b and c1<=r[1]<=c2 for b,c1,c2 in R)
        # 물음과 표시가 가리키는 앞날 본문
        X=[]
        for z in [q['obs']['q'],v['find'],v['link'],v['god'][0],v['god'][1],q['apply']]+[m['text'] for m in v['marks']]:
            X+=[r for r in M.refs(z,b0) if not inr(r) and r not in X]
        P='\n'.join(f'{M.AB[b]} {c}:{w} {M.B[b][c-1][w-1]}' for b,c,w in X)
        if P: print(d,[(M.AB[b],c,w) for b,c,w in X])
        o+=f"\n## {d}일 ({M.PLAN[d]['t']})\n[가이드북 글]\n{t}\n[통독 본문]\n{V}"+(f"[앞날에 읽은 본문에서 가리키는 절]\n{P}\n" if P else '')+f"[성경 전체로에 나오는 절]\n{M.cross(ch,b0)}\n"
    open(f'{H}/{n}.txt','w',encoding='utf-8').write(o); print(n,len(o))
