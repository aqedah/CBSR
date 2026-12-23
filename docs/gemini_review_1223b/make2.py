# 2–12권(32–365일) 물음 감수 묶음. parts.json = [{days, head, ranges:[[책,장,장]…]}] — 본문은 app/bible.b64에서 붙임.
import json,re,sys,os
R=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
sys.path.insert(0,R+'/guide27/ax2'); import axlib
src=open(R+'/docs/gemini_review_1222/make.py').read()
FULL=re.search(r"FULL='([^']+)'",src)[1].split(); ns={'re':re,'FULL':FULL}
exec(src[src.index('def books'):src.index('def refs')],ns); books=ns['books']
B=axlib.bible(); D=json.load(open(sys.argv[1])); Q=json.load(open(R+'/app/site_src/guide_qt.json'))['qt']
HEAD='''2027 성경통독 가이드북 {a}–{z}일의 물음을 감수해 주세요.

[가장 먼저 지킬 것 — 개역개정 확인]
1. 성경 본문을 기억으로 떠올려 판단하지 마세요. 이 글 뒤에 붙인 개역개정 본문(CBSR 앱에 실린 글)에서 그 절을 찾아 읽고 판단하세요.
2. 지적할 때마다 근거가 된 낱말을 붙인 본문 글자 그대로 적으세요. "본문에 없다"고 하려면 그 절을 한 번 더 찾아 읽으세요.
3. 붙인 본문에 없는 절은 판단하지 마세요. 다른 번역이나 기억으로 대신하지 마세요.

[왜 감수하나]
청년들이 비슷한 묵상지를 써 보고 "적힌 절을 읽어도 답할 수 없다"고 했습니다. 성경을 처음 읽는 청년의 자리에서 보아 주세요.

[지적할 것 — 이 네 가지만]
가. 표시·찾기: 적힌 절에 답이 없다. 또는 따옴표 안의 말이 그 절에 없다.
나. 표시: 여러 절을 묶었는데 그 가운데 다른 답을 주는 절이 있다.
다. 잇기: "○장 ○절을 보며 생각해 보세요"의 그 절에 답의 실마리가 없다. 이때는 실마리가 있는 절을 붙인 본문에서 찾아 주세요.
라. 물음이 전제하는 사실이 본문과 다르다.

[지적하지 말 것]
문체, 표시 방법({{번호 A A}}, {{괄호}}, 도구 이름은 책 앞에 설명이 있습니다), 〈 〉 안의 원어 뜻풀이, 신학 해설, 더 좋게 다듬자는 제안, 칭찬.

[답하는 틀] 문제가 있는 것만 한 줄씩: 날 | 칸 | 가·나·다·라 | 무엇이 문제인가 | 장절과 그 절의 말 | 고칠 문장
맨 끝에 문제없는 날의 번호를 적어 주세요.
'''
# 실제로 보낸 '답하는 틀'(문제만 적으라 하면 모두 '문제없음'이라고 답해서 바꿈)
HEAD=HEAD[:HEAD.index('[답하는 틀]')]+'''[답하는 틀 — 반드시 날마다 직접 답을 써 보세요]
먼저 성경을 처음 읽는 청년이 되어, 적힌 절만 읽고 물음에 답해 보세요. 그래야 답할 수 없는 물음이 드러납니다.
날마다 아래 세 줄을 빠짐없이 적으세요. "문제없음"으로 묶지 마세요.
○일 잇기 | 적힌 절만 읽고 쓴 답 한 문장(근거 낱말을 따옴표로) | 판정: 충분 / 부족 | 부족하면 실마리가 있는 절과 그 낱말
○일 찾기·성품 | 답이 적힌 절에 있으면 "있음", 없으면 어디에 있는지
○일 표시 | 표시마다 적힌 절을 하나씩 열어 보고, 답이 없거나 다른 답을 주는 절만 적기. 없으면 "맞음"
판정은 엄격하게 하세요. 적힌 절에 없는 내용을 미루어 짐작해야 답이 나오면 "부족"입니다.
'''
sys.argv.append('60')
exec(src[src.index('def refs'):src.index('miss=[]')],{**ns,'BK':axlib.BK,'re':re},ns); refs=ns['refs']; ns['refs'].__globals__.update(BK=axlib.BK)
CTX=2; P=[]; cur=None
for p in D['PLAN']:
    n=p['no']
    if n<int(sys.argv[2]): continue
    v=Q[str(n)]['v27']; bs=books(p['t'])
    t=f"\n## {n}일 — 읽을 본문 {p['t']}\n"+''.join(f"표시{i}: {m['tool']} {m['text']}\n" for i,m in enumerate(v['marks'],1))+f"찾기: {v['find']}\n잇기: {v['link']}\n성품: {v['god'][0]}\n"
    V=set()
    for b,c,x,y in refs(t.split('\n',2)[2],bs):
        for i in range(x-CTX,min(y,x+30)+CTX+1):
            if c<=len(B[b]) and 1<=i<=len(B[b][c-1]): V.add((b,c,i))
    V=sorted(V); size=len(t)+sum(len(B[b][c-1][i-1])+7 for b,c,i in V)
    if cur is None or cur['size']+size>21000: cur={'days':[n,n],'size':0,'items':[]}; P.append(cur)
    cur['days'][1]=n; cur['size']+=size; cur['items'].append([t,V])
json.dump({'full':FULL,'head':HEAD,'parts':P},open('parts2.json','w'),ensure_ascii=False,separators=(',',':'))
print(len(P),[(c['days'],c['size']) for c in P])
