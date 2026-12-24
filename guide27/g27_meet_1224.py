# -*- coding: utf-8 -*-
"""나의 묵상 둘째 칸 '오늘 만난 하나님'을 새로 씀 (12-24 목사님).
"오늘 본문에서 나타나는 하나님은 -하시는 분이십니다"라고 고백하고 이유를 적는 칸. 원칙: docs/CBSR_2027_오늘만난하나님_작성원칙_2026-12-24.md
글은 god/m01.txt … (날|장절|대표 구절|물음). 구절은 개역개정(app/bible.b64)과 글자 그대로 대조함.
  python3 g27_meet_1224.py [back]   예전 값은 qt[날].old1224g
작업실에서 고친 날은 txt와 달라지므로 다시 돌리기 전에 확인."""
import base64,glob,gzip,json,os,re,sys,time
H=os.path.dirname(os.path.abspath(__file__)); A=os.path.join(H,'../app/'); F=A+'site_src/guide_qt.json'
B=json.loads(gzip.decompress(base64.b64decode(open(A+'bible.b64').read())))
html=open(A+'site_src/guide.html',encoding='utf-8').read(); PLAN={p['no']:p for p in json.JSONDecoder().raw_decode(html[html.index('const PLAN=')+11:])[0]}
BK={n:i for i,n in enumerate('창세기 출애굽기 레위기 민수기 신명기 여호수아 사사기 룻기'.split())}
raw=open(F,encoding='utf-8').read(); D=json.loads(raw); Q=D['qt']; now=int(time.time()*1000); n=0; back='back' in sys.argv
# 적용이 둘째 칸과 겹치던 날
AP={'7':('바뀌지 않을 것 같은 사람이나 곳 하나를 골라 어떻게 기도하겠습니까?','아브라함처럼 포기하지 않고 기도해 줄 사람은 누구입니까?'),
    '3':('하나님의 신실하심을 기억하며 다시 붙들 약속은','다시 붙들 약속은'),
    '24':('나를 가장 두렵게 하는 것은 무엇이며, 그 앞에서 내가 기억할 하나님의 일 한 가지는 무엇입니까?** **→ 하나님이 하신 그 일을 한 줄로 적어 두고, 두려운 마음이 들 때 소리 내어 읽어 보세요.','나를 가장 두렵게 하는 것은 무엇입니까?** **→ 두려운 마음이 들 때 읽을 수 있게 14:14를 휴대폰에 적어 두세요.')}
HOW=('lab1|오늘 만난 하나님|본문에서 만난 하나님을 지금 어떻게 믿는지 적습니다','lab1|오늘 만난 하나님|하나님은 어떤 분이신지, 왜 그런지 적습니다')
HW=('이스라엘(32:28). 놓지 않고 매달리는 나를 뿌리치지 않으시고, 날이 새도록 함께 계시며 복 주신다.','두려워 매달리는 사람에게 새 이름을 주시는 / 야곱을 이스라엘이라 부르고 축복하셨다(32:28–29).')
def sub(o,k,a,b):
    global n
    if back: a,b=b,a
    if a in o[k]: o[k]=o[k].replace(a,b); return 1
    return 0
bad=[]
for f in sorted(glob.glob(H+'/god/m*.txt')):
    seen={}
    for l in open(f,encoding='utf-8').read().splitlines():
        d,ref,v,ask=l.split('|'); x=Q[d]; p=PLAN[int(d)]; c,s=map(int,ref.split(':'))
        b=BK[p['t'].split()[0]]; r=re.search(r'(\d+)(?:–(\d+))?[장편]',p['t']); lo,hi=int(r[1]),int(r[2] or r[1])
        if v not in B[b][c-1][s-1]: bad.append((d,'구절',ref))
        for m in re.finditer(r'(\d+):(\d+)',ref+' '+ask):
            if not(lo<=int(m[1])<=hi and int(m[2])<=len(B[b][int(m[1])-1])): bad.append((d,'범위',m[0]))
        for t in re.findall(r'"([^"]+)"',ask):
            if not any(t in B[b][int(m[1])-1][int(m[2])-1] for m in re.finditer(r'(\d+):(\d+)',ref+' '+ask)): bad.append((d,'인용',t))
        if ask.count('**')!=2: bad.append((d,'굵은 물음 하나',''))
        if ask in seen: bad.append((d,'같은 물음',seen[ask]))
        seen[ask]=d
        new=[f'{ref} "{v}"',ask]
        if back:
            if 'old1224g' in x: x['v27']['god']=x.pop('old1224g'); x['u']=now; n+=1
        elif x['v27'].get('god')!=new:
            x.setdefault('old1224g',x['v27'].get('god')); x['v27']['god']=new; x['u']=now; n+=1
if bad: print(bad); sys.exit(1)
for d,(a,b) in AP.items():
    if sub(Q[d],'apply',a,b): Q[d]['u']=now; n+=1
# 1/7: "끝까지 들으시는", "아브라함의 간구로 롯이 살았다"는 본문에 없는 말(목사님) → 본문이 말한 것만
N7=[(('pray',),'끝까지 들으시는 하나님,','머뭇거리는 롯에게 자비를 더하신 하나님,'),
    (('pray',),'아브라함의 간구를 기억하신 하나님,','머뭇거리는 롯에게 자비를 더하신 하나님,'),
    (('note',),'하나님은 한 번도 노하지 않고 끝까지 들으십니다.','하나님은 그때마다 대답하십니다.'),
    (('note',),'그래도 하나님은 아브라함을 생각하셔서 롯을 그 엎으시는 중에서 내보내셨지요(19:29). 누군가를 위해 드린 기도는 그렇게 기억됩니다.','성이 무너지기 전, 롯은 머뭇거렸습니다. 그런데도 손을 잡혀 성 밖으로 나왔지요. 본문은 여호와께서 그에게 자비를 더하신 것이라고 말합니다(19:16).'),
    (('note',),'간구하는 사람의 말을 끝까지 들으시는 분입니다.','머뭇거리는 사람에게 자비를 더하시는 분입니다.'),
    (('note',),'간구하는 사람을 기억하시는 분입니다.','머뭇거리는 사람에게 자비를 더하시는 분입니다.'),
    (('god',),'간구하는 사람의 말을 끝까지 들으시는 분입니다.','머뭇거리는 사람에게 자비를 더하시는 분입니다.'),
    (('god',),'간구하는 사람을 기억하시는 분입니다.','머뭇거리는 사람에게 자비를 더하시는 분입니다.'),
    (('obs','christ'),'19:29를 다시 보세요. 롯은 다른 사람의 간구에 기대어 살았습니다. 우리에게도 간구하시는 분이 계십니다. 예수님이 하나님 우편에서 우리를 위하여 간구하십니다(롬 8:34).','아브라함은 여호와 앞에 서서 소돔을 두고 간구했습니다(18:22–23). 예수님은 하나님 우편에서 우리를 위하여 간구하십니다(롬 8:34).')]
for path,a,b in N7:
    o=Q['7']
    for k in path[:-1]: o=o[k]
    if path[-1] in o and sub(o,path[-1],a,b): Q['7']['u']=now; n+=1
for o in Q['7']['v27']['looks']:
    if sub(o,'text','멸망의 자리에서도 아브라함의 간구가 기억됩니다.','롯이 건짐받은 까닭을 본문은 이렇게 적습니다.'): n+=1
for o in Q['7']['obs']['pair']:
    if '간구가 기억됩니다' in o[1] and not back: o[1]=o[1].replace('멸망의 자리에서도 아브라함의 간구가 기억됩니다.','롯이 건짐받은 까닭을 본문은 이렇게 적습니다.'); n+=1
for k,f,(a,b) in (('f0','hcalR',HOW),('f1','hw',HW)):
    if sub(Q[k],f,a,b): Q[k]['_u']=now; n+=1
open(F,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else '')); print('고친 칸',n)
