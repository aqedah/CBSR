# volNN.md를 지시문을 붙인 세 묶음(앞 보름, 뒤 보름, 견본·부록)으로 나눔 → parts/NN_1|2|3.md
import re,os
H=os.path.dirname(os.path.abspath(__file__)); os.makedirs(H+'/parts',exist_ok=True)
I=open(H+'/00_instructions.md',encoding='utf8').read().strip().replace('첨부한 파일은','아래 붙인 글은').replace('파일에 붙인','원고 끝에 붙인')
I=I[:I.index('한꺼번에 하면')]
for v in range(1,13):
    s=open(f'{H}/vol{v:02d}.md',encoding='utf8').read()
    i=s.index("\n---\n\n# %d권 '이 책 쓰는 법'"%v); days=re.split(r'\n---\n(?=\n## \d+일)',s[:i])[1:]; n=(len(days)+1)//2
    for k,(b,w) in enumerate([(days[:n],None),(days[n:],None),([s[i:]],"'이 책 쓰는 법' 견본 손글씨와 부록")],1):
        if w is None: a=[re.search(r'## (\d+)일',x)[1] for x in b]; w=f'{a[0]}–{a[-1]}일'
        t=f"[{v}권({v}월) 감수 {k}/3 · {w}]\n\n{I}이번 범위는 {v}권의 {w}입니다. 하나도 건너뛰지 말고 차례로 살펴 주십시오.\n\n===== 여기부터 원고 =====\n"+'\n---\n'.join(b)+'\n\n===== 원고 끝 ====='
        open(f'{H}/parts/{v:02d}_{k}.md','w',encoding='utf8').write(t); print(v,k,w,len(t))
