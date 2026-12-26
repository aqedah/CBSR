# -*- coding: utf-8 -*-
"""'더 깊이' 서술형 감수 묶음: python3 make.py → 1.txt(1–16일) 2.txt(17–31일)"""
import os,re,sys
H=os.path.dirname(os.path.abspath(__file__)); P=os.path.join(H,'../gpt_review_1226/make.py')
src=open(P,encoding='utf-8').read(); g={'__file__':P,'__name__':'gpt1'}
sys.argv=sys.argv[:1]+["/dev/null"]
exec(compile(src[:src.rindex('\nmain()')],P,'exec'),g)
rd,B,Q,PLAN,rng,refs,AB=(g[k] for k in 'rd B Q PLAN rng refs AB'.split())
sys.path.insert(0,os.path.join(H,'../../guide27')); from g27_deeper_1226 import A
cl=lambda s:re.sub(r'\*\*','',re.sub(r'\[\[(?:m\S+ |[wohlbd])([^\]]*)\]\]',r'《\1》',s))
for n,(a,z) in enumerate(((1,16),(17,31)),1):
    o=rd(H+'/head.txt').replace('@@',f'1월 {a}일부터 {z}일까지')
    for d in range(a,z+1):
        q=Q[str(d)]; v=q['v27']; b0=rng(PLAN[d]['t'])[0][0]
        end=re.split(r'(?<=[.?)]) ',q['guide']['today'])[-1]; god=v['god'][1].replace('?**',f"?({v['god'][0]})**",1); S=set()
        for t,near in ((q['obs']['q'],0),(v['find'],0),(v['link'],1),(god,0),(q['apply'],0)):
            for b,c,w in refs(cl(t),b0):
                for k in range(w-near,w+near+1):
                    if 1<=k<=len(B[b][c-1]): S.add((b,c,k))
        o+=(f"\n## 1/{d} (읽는 본문: {PLAN[d]['t']}) {q['sub']}\n흐름 끝 문장: {end}\n설명: {cl(q['obs']['q'])}\n찾기: {cl(v['find'])}\n"
            f"더 깊이: {cl(v['link'])}\n"+(f"기대하는 답: {A[d][1]}\n" if d in A else '')+f"오늘 만난 하나님: {cl(god)}\n적용: {cl(q['apply'])}\n[개역개정]\n"
            +'\n'.join(f'{AB[b]} {c}:{k} {B[b][c-1][k-1]}' for b,c,k in sorted(S))+'\n')
    open(f'{H}/{n}.txt','w',encoding='utf-8').write(o); print(n,len(o))
