# -*- coding: utf-8 -*-
"""부록 GPT 감수 묶음: python3 make.py <1월 권 PDF에서 뽑은 글(pdftotext -layout)> → 0.txt(지시문·성막 아홉 쪽·마치며), 1–7.txt(통독 본문과 해설)
본문과 하루 글을 읽는 부분은 ../gpt_review_1226/make.py 의 것을 그대로 쓴다."""
import os,re,sys
H=os.path.dirname(os.path.abspath(__file__)); P=os.path.join(H,'../gpt_review_1226/make.py')
src=open(P,encoding='utf-8').read(); g={'__file__':P,'__name__':'gpt1'}
exec(compile(src[:src.rindex('\nmain()')],P,'exec'),g)
rd,B,Q,PLAN,rng,refs,AB,pages,t27=(g[k] for k in 'rd B Q PLAN rng refs AB pages t27'.split())
ix={a:b for b,a in (AB.items() if isinstance(AB,dict) else enumerate(AB))}
def text(b,c,vs=None):
    V=B[b][c-1]; vs=vs or range(1,len(V)+1)
    return f'{AB[b]} {c}장\n'+' '.join(f'{v} {V[v-1]}' for v in vs)
def tab():
    "성막 쪽이 근거로 삼은 본문: 출 25–31장, 35–40장 전체와 다른 책의 해당 절"
    L=[text(ix['출'],c) for c in [25,26,27,28,29,30,31,35,36,37,38,40]]
    for a,c,x,y in [('레',1,1,17),('레',4,22,26),('레',6,8,13),('레',16,2,19),('레',16,34,34),('레',24,1,9),('민',1,50,53),('민',2,1,34),('민',3,21,39),('민',4,4,33),('민',7,3,9),('민',7,89,89),('민',9,15,23),('민',10,11,28),('민',10,33,33),('민',17,8,10),('출',16,32,34),('창',3,22,24),('수',18,1,1),('삼상',21,4,6),('왕상',8,1,6),('대하',1,3,6),('시',141,2,2),('마',12,3,4),('마',27,50,51),('눅',1,8,10),('요',1,14,14),('롬',3,24,25),('히',9,1,12),('히',10,19,20),('계',1,20,20),('계',8,3,4),('계',21,3,3),('창',1,1,1),('창',3,8,8),('창',12,1,3),('출',2,23,25)]:
        L.append(text(ix[a],c,range(x,y+1)))
    return '\n'.join(L)
def pg(i,name): return f'--- {name} ---\n'+re.sub(r' {3,}','   ',re.sub(r'\n\s*\n+','\n',pages[i])).strip()
def main():
    o=rd(H+'/head.txt')+'\n[부록 글]\n'+'\n'.join(pg(i,f'{i-1}쪽') for i in range(81,90))+'\n'+pg(106,'105쪽')+'\n'+pg(107,'뒤표지')+'\n\n[개역개정 본문]\n'+tab()+'\n'
    open(H+'/0.txt','w',encoding='utf-8').write(o); print(0,len(o))
    for n,(x,y) in enumerate([(1,5),(6,10),(11,14),(15,18),(19,22),(23,27),(28,31)],1):
        o=rd(H+'/batch.txt').replace('{A}',str(x)).replace('{Z}',str(y))
        for d in range(x,y+1):
            q=Q[str(d)]; v=q['v27']; R=rng(PLAN[d]['t']); V='\n'.join(text(b,c) for b,c1,c2 in R for c in range(c1,c2+1))
            inn={(b,c) for b,c1,c2 in R for c in range(c1,c2+1)}
            ot=[]
            for b,c,w in refs(q['note'],R[0][0]):
                if (b,c) not in inn and (b,c,w) not in ot: ot.append((b,c,w))
            X='\n'.join(f'{AB[b]} {c}:{w} {B[b][c-1][w-1]}' for b,c,w in ot) or '없음'
            end=re.split(r'(?<=[.?)]) ',q['guide']['today'])[-1]
            G=v['god']; god=G[1].replace('?**',f'?({G[0]})**',1)
            o+=t27(f"\n## {d}일 ({PLAN[d]['t']}) {q['sub']}\n[통독 본문]\n{V}\n[해설이 가져온 다른 구절]\n{X}\n[지면의 물음]\n흐름 끝 물음: {end}\n찾기: {v['find']}\n더 깊이: {v['link']}\n오늘 만난 하나님: {god}\n[해설]\n{q['note']}\n")
        open(f'{H}/{n}.txt','w',encoding='utf-8').write(o); print(n,x,y,len(o))
main()
