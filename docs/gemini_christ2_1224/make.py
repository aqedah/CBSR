# '성경 전체로' 365일 제미나이 검토 묶음: 원칙 + 날마다 흐름·물음·글 + 가리키는 절(개역개정, 신약은 앞뒤 한 절).
import re,json,sys,os,io,contextlib
D=os.path.dirname(os.path.abspath(__file__)); R=os.path.dirname(os.path.dirname(D))
src=open(R+'/guide27/g27_christ2_1224.py',encoding='utf-8').read(); src=src[:src.index('C={}; miss=[]')]
g={'__file__':R+'/guide27/x.py'}; exec(src,g); refs,K,F,B,PLAN=(g[k] for k in ('refs','K','F','B','PLAN'))
Q=json.load(open(R+'/app/site_src/guide_qt.json',encoding='utf-8'))['qt']
HEAD='''청년용 성경 통독 묵상집의 '성경 전체로' 글을 검토해 주세요. 그날 본문이 예수님께 어떻게 이어지는지 두세 문장으로 적는 칸입니다. 성경을 처음 읽는 청년도 읽습니다. 이번 묶음은 {a}부터 {z}까지 {n}일입니다.

[작성 원칙]
1. 그날 본문의 핵심에서 출발한다. 눈에 띄는 낱말이나 곁가지에서 출발하지 않는다.
2. 핵심이 같은 신약 말씀(신약을 읽는 날은 핵심이 같은 구약 말씀)을 고른다.
3. 둘을 묶는 고리가 글 안에 보인다. 두 일을 나란히 놓기만 하지 않는다.
4. 주어는 하나님과 예수님이다. 인물을 본받자는 교훈으로 끝내지 않는다.
5. '오늘 찾을 것'의 답을 먼저 말하지 않는다. (흐름과 겹치는 것은 괜찮음)
6. 두세 문장, 100자 안팎.
7. 억지로 잇지 않는다. 신약 말씀의 앞뒤 뜻을 지키고, 구약의 정결·속죄를 용서로 바꿔 말하지 않는다.

[개역개정 확인]
기억으로 판단하지 말고 날마다 붙인 개역개정에서 그 절을 읽고 판단하세요. 붙인 본문에 없는 절을 제안할 때는 장절 뒤에 '확인 필요'라고 쓰세요. 지적할 때는 근거가 된 말을 붙인 본문 글자 그대로 적으세요.

[답하는 틀] 날마다 한 줄씩, {n}일을 하나도 빠뜨리지 말고 적으세요. "나머지는 문제없음"으로 묶지 마세요.
날짜 | 오늘 본문의 핵심(짧게) | 둘을 묶는 고리(짧게) | 판정: 이어짐·약함·억지·뜻틀림 가운데 하나
판정이 '이어짐'이 아니면 바로 아랫줄에 "까닭: …"과 "고친 글: …"을 적으세요.
처음 읽는 청년이 "둘이 무슨 상관이지?" 하고 묻겠으면 약함입니다. 후하게 보지 마세요. 다만 더 좋게 다듬자는 제안과 칭찬은 적지 마세요.
'''
def day(n):
    p=PLAN[n]; x=Q[str(n)]; v=x['v27']; t=x['obs']['christ'].split(' ',1)[1]
    s=f"\n## {p['m']}월 {p['d']}일 ({p['t']})\n오늘의 흐름: {x['guide']['today']}\n오늘 찾을 것: {v['find']} {v['link']}\n**성경 전체로: {t}**\n가리키는 절:\n"; seen=set()
    for b,lab,_ in refs(n,t):
        r=re.search(r'(\d+):([\d–, ]+)$',lab); c=int(r[1]); vs=set()
        for a in r[2].split(','):
            y=[int(k) for k in re.findall(r'\d+',a)]; vs|=set(range(y[0],y[-1]+1))
        if b>=39: vs|={i+k for i in list(vs) for k in (-1,1)}
        for i in sorted(vs):
            if 1<=i<=len(B[b][c-1]) and (b,c,i) not in seen: seen.add((b,c,i)); s+=f"- {K[b]} {c}:{i} {B[b][c-1][i-1]}\n"
    return s
P=[]
for n in range(1,366):
    s=day(n)
    if not P or n==32 or (n>32 and P[-1][1]+len(s)>26000): P.append([[],0,''])
    P[-1][0].append(n); P[-1][1]+=len(s); P[-1][2]+=s
for i,(ds,k,s) in enumerate(P,1):
    f=lambda n:f"{PLAN[n]['m']}월 {PLAN[n]['d']}일"
    t=HEAD.format(a=f(ds[0]),z=f(ds[-1]),n=len(ds))+s
    open(f'{D}/p{i:02d}.txt','w',encoding='utf-8').write(t); print(i,f(ds[0]),f(ds[-1]),len(ds),len(t))
