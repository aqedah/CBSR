# -*- coding: utf-8 -*-
"""나의 묵상 둘째 칸 '오늘 만난 하나님'과 셋째 칸 '적용'을 1–365일 한 줄기로 씀 (12-24 목사님).
구절 본문은 지면에 싣지 않고 물음 끝에 장절만 안내하고, 적용은 그 성품을 받아 시작함. 원칙: docs/CBSR_2027_오늘만난하나님_작성원칙_2026-12-24.md
글은 god/m01.txt … m12.txt:  날|장절|굵은 물음|이유 안내|답(고백;이유)|적용 물음|→ 문장|적용 앞 문장
  이유 안내는 12-24 밤부터 지면에 싣지 않음(목사님 "세 줄만 남기고 … 빼세요. 질문이 명확하면 적을 답도 명확합니다"). 답을 써 볼 때 무엇을 볼지 적어 두는 자리로만 남김.
  답은 지면에 싣지 않음(답 써 보기 표에만). → 문장과 앞 문장은 비우거나 '='이면 예전 것 그대로, '-'이면 뺌.
  python3 g27_meet_1224.py [back]   예전 값은 qt[날].old1224g(둘째 칸), old1224a(적용)
  python3 g27_meet_1224.py show     고치지 않고 합친 글만 보여 줌
작업실에서 고친 날은 txt와 달라지므로 다시 돌리기 전에 확인."""
import base64,glob,gzip,json,os,re,sys,time
H=os.path.dirname(os.path.abspath(__file__)); A=os.path.join(H,'../app/'); F=A+'site_src/guide_qt.json'
B=json.loads(gzip.decompress(base64.b64decode(open(A+'bible.b64').read())))
html=open(A+'site_src/guide.html',encoding='utf-8').read(); PLAN={p['no']:p for p in json.JSONDecoder().raw_decode(html[html.index('const PLAN=')+11:])[0]}
AB='창 출 레 민 신 수 삿 룻 삼상 삼하 왕상 왕하 대상 대하 스 느 에 욥 시 잠 전 아 사 렘 애 겔 단 호 욜 암 옵 욘 미 나 합 습 학 슥 말 마 막 눅 요 행 롬 고전 고후 갈 엡 빌 골 살전 살후 딤전 딤후 딛 몬 히 약 벧전 벧후 요일 요이 요삼 유 계'.split()
FN='창세기 출애굽기 레위기 민수기 신명기 여호수아 사사기 룻기 사무엘상 사무엘하 열왕기상 열왕기하 역대상 역대하 에스라 느헤미야 에스더 욥기 시편 잠언 전도서 아가 이사야 예레미야 예레미야애가 에스겔 다니엘 호세아 요엘 아모스 오바댜 요나 미가 나훔 하박국 스바냐 학개 스가랴 말라기 마태복음 마가복음 누가복음 요한복음 사도행전 로마서 고린도전서 고린도후서 갈라디아서 에베소서 빌립보서 골로새서 데살로니가전서 데살로니가후서 디모데전서 디모데후서 디도서 빌레몬서 히브리서 야고보서 베드로전서 베드로후서 요한일서 요한이서 요한삼서 유다서 요한계시록'.split()
raw=open(F,encoding='utf-8').read(); D=json.loads(raw); Q=D['qt']; now=int(time.time()*1000); n=0; back='back' in sys.argv; show='show' in sys.argv
# 1월에 먼저 고쳤던 적용 → back 때 처음 글로 돌아가게
AP={'7':('바뀌지 않을 것 같은 사람이나 곳 하나를 골라 어떻게 기도하겠습니까?','아브라함처럼 포기하지 않고 기도해 줄 사람은 누구입니까?'),
    '3':('하나님의 신실하심을 기억하며 다시 붙들 약속은','다시 붙들 약속은'),
    '24':('나를 가장 두렵게 하는 것은 무엇이며, 그 앞에서 내가 기억할 하나님의 일 한 가지는 무엇입니까?** **→ 하나님이 하신 그 일을 한 줄로 적어 두고, 두려운 마음이 들 때 소리 내어 읽어 보세요.','나를 가장 두렵게 하는 것은 무엇입니까?** **→ 두려운 마음이 들 때 읽을 수 있게 14:14를 휴대폰에 적어 두세요.')}
HOW=('lab1|오늘 만난 하나님|본문에서 만난 하나님을 지금 어떻게 믿는지 적습니다','lab1|오늘 만난 하나님|물음에 적힌 절을 보고, 하나님이 어떤 분이신지 내 말로 적습니다')
HOW1='lab1|오늘 만난 하나님|하나님은 어떤 분이신지, 왜 그런지 적습니다'  # 12-24 저녁에 넣었던 설명
HW=('이스라엘(32:28). 놓지 않고 매달리는 나를 뿌리치지 않으시고, 날이 새도록 함께 계시며 복 주신다.','두려워 매달리는 사람에게 새 이름을 주시는 / 야곱을 이스라엘이라 부르고 축복하셨다(32:28–29).')
HW1B='매달리는 야곱에게 새 이름을 주셨다. 하나님은 복 주시는 분이시다.'  # 1권 견본 셋째 줄: 빈 줄 셋에 고백 한두 문장
def sub(o,k,a,b):
    global n
    if back: a,b=b,a
    if a in o[k]: o[k]=o[k].replace(a,b); return 1
    return 0
APX=re.compile(r'(.*?)\s*\*\*([^*]+)\*\*\s*\*\*→ ([^*]+)\*\*(.*)',re.S)
def rng(t):
    o=[]
    for s in t.split(' · '):
        b,r=s.split(' ',1); r=r.replace('편','').replace('장','')
        for x in re.split(r'[,·]\s*',r):
            a,_,z=x.partition('–'); o.append((FN.index(b),int(a),int(z or a)))
    return o
def refs(t,b0):
    """글 속 장절 → (책, 장, 절) 목록"""
    o=[]; b=b0
    for m in re.finditer(r'(?:([가-힣]{1,2}) )?(\d+):(\d+)((?:[–, ]+\d+(?!:|\d))*)',t):
        b=AB.index(m[1]) if m[1] in AB else b0; vs=[int(m[3])]
        for s,k in re.findall(r'([–,]) ?(\d+)',m[4]): vs+=list(range(vs[-1]+1,int(k)+1)) if s=='–' else [int(k)]
        o+=[(b,int(m[2]),v) for v in vs]
    return o
bad=[]
for f in sorted(glob.glob(H+'/god/m*.txt')):
    seen={}
    for l in open(f,encoding='utf-8').read().splitlines():
        c=l.split('|')+['','']; d,ref,ask,why,ans,ap,act,pre=c[:8]; x=Q[d]; rs=rng(PLAN[int(d)]['t'])
        if back:
            for k,g in (('old1224g',0),('old1224a',1)):
                if k in x:
                    if g: x['apply']=x.pop(k)
                    else: x['v27']['god']=x.pop(k)
                    x['u']=now; n+=1
            continue
        base=x.get('old1224a',x['apply']); base=base.replace(*AP[d]) if d in AP else base; m=APX.fullmatch(base); assert m,(d,base)
        pre={'':m[1],'=':m[1],'-':''}.get(pre,pre); act={'':m[3],'=':m[3],'-':''}.get(act,act)
        god=[ref,f'**{ask}**']; new=' '.join(s for s in (pre,f'**{ap}**',f'**→ {act}**' if act else '') if s)+m[4]
        b0=AB.index(ref.split()[0]) if ref.split()[0] in AB else rs[0][0]; R=refs(ref+' ; '+why+' ; '+pre+' ; '+act,b0)
        for b,ch,v in R:
            if not any(b==q and a<=ch<=z for q,a,z in rs) and not (d=='37' and b==AB.index('히')): bad.append((d,'범위',ch,v))
            elif not(ch<=len(B[b]) and v<=len(B[b][ch-1])): bad.append((d,'없는 절',ch,v))
        for t in re.findall(r'"([^"]+)"',why+pre):
            for q in t.split(' … '):
                if not any(q.rstrip('.,') in B[b][ch-1][v-1] for b,ch,v in R): bad.append((d,'인용',q))
        if not re.search(r'어떤 분이',ask): bad.append((d,'물음 꼴',ask))
        if ask+ref in seen: bad.append((d,'같은 물음',seen[ask+ref]))
        seen[ask+ref]=d
        if show: print(f'{d} {ask}({ref})\n   답 {ans}\n   적 {new}'); continue
        if x['v27'].get('god')!=god: x.setdefault('old1224g',x['v27'].get('god')); x['v27']['god']=god; x['u']=now; n+=1
        if x['apply']!=new:
            if 'old1224a' not in x: x['old1224a']=x['apply'].replace(AP[d][1],AP[d][0]) if d in AP else x['apply']
            x['apply']=new; x['u']=now; n+=1
if bad:
    for b in bad: print('!!',*b)
    if not show: sys.exit(1)
if show: sys.exit()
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
if HOW1 in Q['f0']['hcalR']: Q['f0']['hcalR']=Q['f0']['hcalR'].replace(HOW1,HOW[1]); Q['f0']['_u']=now; n+=1
for k,f,(a,b) in (('f0','hcalR',HOW),('f1','hw',HW)):
    if sub(Q[k],f,a,b): Q[k]['_u']=now; n+=1
# 쓰는 법 견본(책머리)의 손글씨: 셋째 줄 = 고백 / 이유, 넷째 줄 = 적용. 새 물음에 맞춤. 예전 값은 f[달].old1224hw
HWS={2:('모세의 잘못도 그냥 넘기지 않으셨다. 하나님은 거룩하신 분이시다.', "수련회 찬양 준비. 끝나고 사람들이 '수고했다'고 말해 주기를 바랐다."),
 3:('다시 양식을 주셨다. 하나님은 자기 백성을 돌보시는 분이시다.', "회사 동기 ○○. 이사 준비로 지쳤다는데 '힘내'라는 말만 했다. 토요일에 짐 싸는 일을 돕고 싶다."),
 4:('가루와 기름이 떨어지지 않았다. 하나님은 먹여 살리시는 분이시다.', '언니 ○○. 야근이 몇 주째 이어져 저녁을 거른다. 목요일에 국을 끓여 간다.'),
 5:('종 다윗을 위하여 성을 지키셨다. 하나님은 구원하시는 분이시다.', '전세 문제로 온 문자. 보증금을 돌려받지 못할까 봐 밤에 자꾸 깬다.'),
 6:('전쟁에 능하신 여호와라고 한다. 하나님은 강하고 능하신 분이시다.', '아버지께 서운한 마음. 말해도 달라지지 않을 것 같아 닫아 두었다.'),
 7:('아버지가 자식을 대하듯 하신다. 하나님은 나를 불쌍히 여기시는 분이시다.', '작년에 수술을 잘 마치게 하신 일. 무서워 떨 때 함께 기도해 줄 ○○ 집사님을 보내 주셨다.'),
 8:('사랑한다고 하셨다. 하나님은 나를 보배롭게 여기시는 분이시다.', "새로 온 직원 ○○. 실수했을 때 내가 '전에도 말했잖아요'라고 했다."),
 9:('니느웨의 12만여 명을 아끼셨다. 하나님은 미운 사람도 아끼시는 분이시다.', '나를 빼고 승진한 ○○. 축하한다고 말했지만 속으로는 화가 났다.'),
 10:('달려와 목을 안으셨다. 하나님은 돌아오는 나를 반기시는 분이시다.', "'아버지, 돌아온 ○○를 보고도 못 본 척했습니다.' 나는 큰아들과 닮았다."),
 11:('이방인에게도 성령을 주셨다. 하나님은 마음을 아시는 분이시다.', "처음 온 ○○. '왜 주일마다 안 나와요' 하고 물어서, 출석을 멍에로 지웠다."),
 12:('착한 일을 시작하셨다. 하나님은 시작한 일을 끝까지 이루시는 분이시다.', '찬양팀 섬기는 일. ○○와 부딪혀 그만두고 싶었다. 처음에는 함께 찬양하는 것이 기뻐서 시작했다.')}
# 1권 견본(13일)은 넷째 줄만 바꿈
HW4={1:'동생 ○○. 설에 말다툼을 하고 서로 자존심을 세우느라 연락을 끊었다.'}
# 첫 줄(찾기 답)은 쓰는 줄이 하나라, 두 줄이 되면 '잇기' 물음과 겹쳐 찍힘 → 한 줄에 드는 길이로
HW1={2:'믿지 않고, 하나님의 거룩함을 나타내지 않았다(20:12).',5:'홀로 하나님이신 분(19:15). 구원해 달라고 구한다(19:19).',
 6:'깨끗한 손, 청결한 마음, 허탄한 뜻과 거짓 맹세가 없음(24:4).',7:'사하심, 고치심, 속량하심, 관을 씌우심, 만족하게 하심.',
 12:'기도와 간구로(4:6). 하나님의 평강이 지키신다(4:7).'}
for k,v in HWS.items():
    o=Q[f'f{k}']
    if back:
        if 'old1224hw' in o: o['hw']=o.pop('old1224hw'); o['_u']=now; n+=1
        continue
    h=o['hw'].split('\n'); w=[HW1.get(k,h[0]),h[1]]+list(v)+h[2+len(v):]; w='\n'.join(w)
    if o['hw']!=w: o.setdefault('old1224hw',o['hw']); o['hw']=w; o['_u']=now; n+=1
for k,v in HW4.items():
    o=Q[f'f{k}']
    if back:
        if 'old1224hw' in o: o['hw']=o.pop('old1224hw'); o['_u']=now; n+=1
        continue
    h=o['hw'].split('\n'); w='\n'.join(h[:2]+[HW1B,v]+h[4:])
    if o['hw']!=w: o.setdefault('old1224hw',o['hw']); o['hw']=w; o['_u']=now; n+=1
# 책머리 설명: 적용 칸이 숙제에서 '한 걸음 더 들어가는 물음'으로 바뀜(12-24 목사님)
HC=('이번 주의 일이나 사람 하나를 골라 할 일을 적습니다','이번 주의 일이나 사람 하나를 적고, 화살표 물음에도 짧게 답합니다')
for k in ['f']+[f'f{i}' for i in range(13)]:
    o=Q.get(k) or {}; w=o.get('hcalR')
    if isinstance(w,str):
        v=w.replace(*(HC[::-1] if back else HC))
        if v!=w: o['hcalR']=v; o['_u']=now; n+=1
open(F,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else '')); print('고친 칸',n)
