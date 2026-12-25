# -*- coding: utf-8 -*-
"""도구마다 표시 하나(12-25 목사님: "물결 밑줄, 동그라미, 형광펜 등은 한 가지 도구에 하나로 통일하세요").
글자에 하는 표시 일곱: 대조 물결 밑줄 · 반복 동그라미 · 열쇠말 형광펜 · 약속 밑줄 · 후렴 두 줄 밑줄 · 틀 괄호 · 서술 공식 네모. 나머지 도구는 여백에 그 도구의 기호.
1월 31일치는 본문에 맞게 도구도 다시 정함(JAN). '절정'은 뺌(목사님: 점층·전환과 겹침) → CLI.
관찰·찾기·더 깊이에 그린 낱말([[w…]] 등)도 새 표시로 같이 바꿈. 예전 값은 old_1225mk.json.   python3 g27_strokes_1225.py [back]"""
import json,os,re,sys,time,gzip,base64
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/'); Q=A+'site_src/guide_qt.json'
raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); q=D['qt']; now=int(time.time()*1000)
OF=os.path.join(os.path.dirname(os.path.abspath(__file__)),'old_1225mk.json'); OLDV={}
def save(): open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
if 'back' in sys.argv:
    OLDV=json.load(open(OF,encoding='utf-8'))
    for n in range(1,366):
        v=q[str(n)]; o=OLDV.get(str(n))
        if o:
            v['v27']['marks']=o['marks']; v['guide']['find']=o['gfind']; v['obs']['q']=o['q']; v['u']=now
            for k in ('find','link'):
                if o[k] is not None: v['v27'][k]=o[k]
    save(); os.remove(OF); sys.exit()
assert not os.path.exists(OF),'이미 넣음(먼저 back)'
T={x.split(' ')[-1] if x[0]!='[' else '틀':x for x in '⇔ 대조,◆ 반복,● 열쇠말,[ ] 틀,↗ 점층,?! 아이러니,▲ 전환,ⓘ 해설,∽ 전형장면,♪ 후렴,∞ 약속,! 명령,↑ 기도,☞ 호명,※ 상징,∥ 평행,≒ 비유'.split(',')}
T.update({'서술 공식':'¶ 서술 공식','수사적 질문':'¿ 수사적 질문','말씀 공식':'“” 말씀 공식'})
NM={b:a for a,b in T.items()}
ST={'대조':('물결 밑줄','w'),'반복':('동그라미','o'),'열쇠말':('형광펜','h'),'약속':('밑줄','l'),'후렴':('두 줄 밑줄','d'),'틀':('괄호','b'),'서술 공식':('네모','s')}
END={'물결 밑줄':('{물결 밑줄}을 그으세요','{물결 밑줄}을 그어 보세요'),'동그라미':('{동그라미} 쳐보세요',)*2,'형광펜':('{형광펜}으로 칠하세요','{형광펜}으로 칠해 보세요'),'밑줄':('{밑줄}을 그으세요','{밑줄}을 그어 보세요'),
 '두 줄 밑줄':('{두 줄 밑줄}을 그으세요',)*2,'괄호':('{괄호}를 치세요','{괄호}를 쳐 보세요'),'네모':('{네모}를 치세요','{네모}를 쳐 보세요')}
sym=lambda t:T[t].rsplit(t,1)[0].strip()
def end(t,jan): return END[ST[t][0]][jan]+'.' if t in ST else '여백에 {표 %s} 표를 %s.'%(sym(t),'해 보세요' if jan else '하세요')
def code(t): return ST[t][1] if t in ST else 'm'+sym(t)+' '
# 1월: 날 → (첫 표시 도구, 둘째 표시 도구)
JAN={1:'대조 대조',2:'대조 반복',3:'반복 약속',4:'열쇠말 반복',5:'대조 약속',6:'약속 열쇠말',7:'점층 해설',8:'전형장면 반복',9:'열쇠말 열쇠말',10:'해설 반복',11:'열쇠말 약속',12:'반복 반복',13:'열쇠말 열쇠말',
 14:'명령 명령',15:'반복 전환',16:'틀 수사적_질문',17:'열쇠말 전환',18:'약속 약속',19:'대조 대조',20:'대조 전환',21:'수사적_질문 약속',22:'열쇠말 열쇠말',23:'열쇠말 약속',24:'대조 대조',25:'대조 열쇠말',26:'비유 말씀_공식',
 27:'반복 약속',28:'열쇠말 약속',29:'반복 열쇠말',30:'아이러니 전환',31:'열쇠말 해설'}
# 도구가 두 자리를 봐야 하는 날은 장절도 함께(물음은 그대로)
FIX={(16,0):('39:2에서','39:2와 39:23에서'),(27,0):('22:21에서','22:21과 23:9에서'),(29,0):('두 보석에 무엇을 새기라고 하시는지 28:9에서','두 보석과 흉패에 누구의 이름을 새기라고 하시는지 28:9와 28:29에서')}
# 한쪽 끝만 있는 '틀'은 서술자의 말이므로 해설로, 절정은 본문에 맞는 도구로
CLI={(285,'17:5'):'열쇠말',(289,'27:51'):'전환',(295,'15:39'):'열쇠말',(304,'23:34'):'기도',(326,'28:31'):'열쇠말',(336,'15:55'):'수사적 질문',(79,'9:56'):'해설',(127,'9:1'):'해설'}
# 기계로 바꾸면 어색한 문장
HAND={(112,'18:24'):'갈멜 산에서 누가 응답합니까? 18:24, 26, 29, 37에서 "응답"을 찾아 {형광펜}으로 칠하고, 38–39절에서 결과를 확인하세요.',
 (66,'30:11'):'말씀은 어디에 있지 않고 어디에 있습니까? 30:12의 "하늘에 있는 것이 아니니"와 30:14의 "네 입에 있으며"에 {물결 밑줄}을 그으세요.',
 (77,'4:8'):'바락은 무엇을 조건으로 붙이고, 드보라는 무엇이라 답합니까? 4:8과 4:9에서 찾아 {물결 밑줄}을 그으세요.',
 (51,'25:1'):'축복 바로 뒤에 백성은 무엇을 합니까? 25:1–3에서 찾아 여백에 {표 ▲} 표를 하세요.',
 (110,'12:28'):'여로보암이 금송아지 앞에서 한 말이 어디서 들은 말인지 12:28을 찾아 여백에 {표 ∽} 표를 하고, 출 32:4와 비교해 보세요.',
 (218,'53:4'):'누구의 것을 누가 졌습니까? 53:4–6에서 "우리의", "그가", "그는"을 찾아 {물결 밑줄}을 그으세요.',
 (180,'80:3'):'후렴에서 하나님을 부르는 이름이 어떻게 커집니까? 80:3, 7, 19의 첫머리를 찾아 여백에 {표 ↗} 표를 하세요.',
 (191,'139:7'):'다윗은 139:7에서 무엇을 묻습니까? 그 물음을 찾아 여백에 {표 ¿} 표를 하세요.'}
B=json.loads(gzip.decompress(base64.b64decode(open(A+'bible.b64').read())))
def eul(s):  # 앞 말 끝 받침에 맞춘 을/를
    c=[x for x in s if '가'<=x<='힣' or x.isdigit()][-1]; b=(ord(c)-0xAC00)%28 if '가'<=c else c in '013678'
    return '을' if b else '를'
OLD={'물결 밑줄':'w','동그라미':'o'}; seen=[]
for n in range(1,366):
    v=q[str(n)]; V=v['v27']; M=V['marks']; jan=n<=31
    o={'marks':json.loads(json.dumps(M)),'gfind':v['guide'].get('find',''),'q':v['obs'].get('q',''),'find':V.get('find'),'link':V.get('link')}
    J=JAN[n].split() if jan else None; olds=[]
    for i,m in enumerate(M):
        t=J[i].replace('_',' ') if jan else NM.get(m['tool'])
        for (d,at),x in CLI.items():
            if d==n and at in m['text']: t=x
        assert t,(n,m)
        ks=re.findall(r'\{([^}]*)\}',m['text']); olds.append(ks[0] if ks else ''); x=m['text']; h=[y for (d,at),y in HAND.items() if d==n and at in x]
        if (n,i) in FIX: a,b=FIX[n,i]; assert a in x; x=x.replace(a,b)
        if h: x=h[0]
        elif not ks:
            x,k=re.subn(r'여백에 \*\*\?!\*\*를 적으세요\.$','여백에 {표 ?!} 표를 하세요.',x); assert k==1 and t=='아이러니',(n,m)
        elif len(ks)==1 and ks[0]==ST.get(t,('',))[0] and not jan: pass
        else:
            assert len(ks)==1,(n,x); pre,post=re.match(r'^(.*?)\s*\{[^}]*\}(.*)$',x,re.S).groups()
            assert re.fullmatch(r'(을|를|으로|로)?\s*(쳐보세요|그어 보세요|그으세요|칠하세요|묶어 보세요|치세요)\.',post.strip()),(n,x)
            e=end(t,jan); by=t in ('대조','반복','약속','후렴','틀','서술 공식')
            if pre.endswith('찾아'): pass
            elif re.search(r'[을를]$',pre): pre=pre[:-1]+'에' if by else pre+' 찾아'
            elif pre.endswith('에') and not by: pre=pre[:-1]; pre+=eul(pre)+' 찾아'
            elif pre.endswith('에'): pass
            else: assert 0,(n,x)
            x=pre+' '+e
        m['tool']=T[t]; m['text']=x
    # 관찰·찾기·더 깊이에 그린 낱말
    bk=0 if n<=19 else 1 if n<=31 else None
    def which(c,w):
        c_=[i for i,s in enumerate(olds) if OLD.get(s)==c]
        if len(c_)==1 and (len(M)==2 and olds[0]!=olds[1]) and jan: return c_[0]
        hit=[i for i,m in enumerate(M) if any(w in z or z in w for z in re.findall(r'"([^"]+)"',m['text']))]
        if len(hit)==1: return hit[0]
        if len(c_)==1: return c_[0]
        return None
    def inl(s):
        def r(mm):
            i=which(mm[1],mm[2])
            if i is None: seen.append((n,mm[0],olds,[m['text'] for m in M])); return mm[0]
            c=code(NM[M[i]['tool']]); return '[[%s%s]]'%(c,mm[2])
        return re.sub(r'\[\[([wo])([^\]]+)\]\]',r,s or '')
    v['obs']['q']=inl(o['q'])
    for k in ('find','link'):
        if o[k] is not None: V[k]=inl(o[k])
    v['guide']['find']=' '.join(dict.fromkeys(m['tool'] for m in M)) if jan or any(a['tool']!=b['tool'] for a,b in zip(M,o['marks'])) else o['gfind']
    if (M,v['guide']['find'],v['obs']['q'],V.get('find'),V.get('link'))!=(o['marks'],o['gfind'],o['q'],o['find'],o['link']): OLDV[str(n)]=o; v['u']=now
if '-n' in sys.argv or seen:
    for s in seen: print('못 정함',s)
    if '-n' in sys.argv:
        for n in range(1,366):
            o=OLDV.get(str(n))
            if o and n>31:
                for a,b in zip(o['marks'],q[str(n)]['v27']['marks']):
                    if a!=b: print(n,b['tool'],'|',b['text'][-62:])
    sys.exit()
q['f0']['_u']=now; save(); json.dump(OLDV,open(OF,'w',encoding='utf-8'),ensure_ascii=False); print('넣음')
