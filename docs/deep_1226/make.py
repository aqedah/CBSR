# -*- coding: utf-8 -*-
"""'더 깊이' 물음 GPT 감수 묶음: python3 make.py → 0.txt (지시문 + 날마다 지면 글 + 적힌 절과 앞뒤 한 절)"""
import os,re
H=os.path.dirname(os.path.abspath(__file__)); P=os.path.join(H,'../gpt_review_1226/make.py')
src=open(P,encoding='utf-8').read(); g={'__file__':P,'__name__':'gpt1'}
import sys; sys.argv=sys.argv[:1]+["/dev/null"]  # 저쪽은 PDF 글을 받지만 여기서는 쓰지 않음
exec(compile(src[:src.rindex('\nmain()')],P,'exec'),g)
rd,B,Q,PLAN,rng,refs,AB=(g[k] for k in 'rd B Q PLAN rng refs AB'.split())
cl=lambda s:re.sub(r'\*\*','',re.sub(r'\[\[(?:m\S+ |[wohlbd])([^\]]*)\]\]',r'《\1》',s))
o=rd(H+'/head.txt'); keep=[]
for d in range(1,32):
    q=Q[str(d)]; v=q['v27']; b0=rng(PLAN[d]['t'])[0][0]
    if 'old1226cmp' not in q:
        if '비교해 보세요' in v['link']: keep.append(f"1/{d} ({PLAN[d]['t']}): {cl(v['link'])}")
        continue
    end=re.split(r'(?<=[.?)]) ',q['guide']['today'])[-1]; god=v['god'][1].replace('?**',f"?({v['god'][0]})**",1)
    S=set()
    for t in (q['obs']['q'],v['find'],q['old1226cmp'],v['link'],god,q['apply']):
        for b,c,w in refs(cl(t),b0):
            for k in (w-1,w,w+1):
                if 1<=k<=len(B[b][c-1]): S.add((b,c,k))
    o+=(f"\n## 1/{d} ({PLAN[d]['t']}) {q['sub']}\n흐름 끝 물음: {end}\n설명: {cl(q['obs']['q'])}\n찾기: {cl(v['find'])}\n"
        f"더 깊이(지금): {cl(q['old1226cmp'])}\n더 깊이(고친): {cl(v['link'])}\n오늘 만난 하나님: {cl(god)}\n적용: {cl(q['apply'])}\n[개역개정]\n"
        +'\n'.join(f'{AB[b]} {c}:{k} {B[b][c-1][k-1]}' for b,c,k in sorted(S))+'\n')
o+='\n## 비교로 남겨 둔 9일\n'+'\n'.join(keep)+'\n'
open(H+'/0.txt','w',encoding='utf-8').write(o); print(len(o),len(keep))
