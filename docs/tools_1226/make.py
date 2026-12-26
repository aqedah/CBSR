# GPT 감수 자료 만들기: python3 docs/tools_1226/make.py → 1.txt(1–10일) 2.txt(11–20일) 3.txt(21–31일)
import json,os
H=os.path.dirname(os.path.abspath(__file__)); A=H+'/../../app'
Q=json.load(open(A+'/site_src/guide_qt.json',encoding='utf-8'))['qt']; D=json.load(open(A+'/tools_day/jan.json',encoding='utf-8'))
cut=('속마음','침묵','생략')
defs=[l.replace('**','') for k in ('syms','dsyms') for l in Q['f0'][k].split('\n') if l.strip() and l.split('|')[0].split(' ',1)[-1].strip() not in cut]
head=open(H+'/head.txt',encoding='utf-8').read().replace('@@도구@@','\n'.join('- '+x.replace('|',' / ') for x in defs))
for i,(a,z) in enumerate(((1,10),(11,20),(21,31)),1):
    o=[head]
    for n in range(a,z+1):
        q=Q[str(n)]; b='창' if n<20 else '출'
        o.append(f'\n===== {n}일 ({b}) =====\n[오늘의 흐름] '+' '.join(q['guide']['today'].replace('**','').split())+'\n[오늘의 도구]')
        for t,x,R,g in D[str(n)]:
            o.append(f'- {t}{" (가이드북)" if g else ""}: '+', '.join(f"{b} {':'.join(k.split('-')[1:])} “{' … '.join(w)}”" for k,w in R.items())+f'\n  물음: {x}')
    open(f'{H}/{i}.txt','w',encoding='utf-8').write('\n'.join(o)+'\n'); print(i,len('\n'.join(o)))
