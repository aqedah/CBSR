# -*- coding: utf-8 -*-
"""2월(32–59일) 하루 글과 '날마다 읽는 해설'을 1월에서 정한 원칙대로 새로 씀.
2026-12-28 목사님: "가이드북 2월도 채웁시다. 책머리는 생략합니다. 부록과 해설은 넣습니다."
글: guide27/feb/d*.txt. 날마다 핵심·표시 둘·흐름 두 문단·관찰·찾기·더 깊이·오늘 만난 하나님·적용·기도·(직접 써 본) 답·해설 세 문단.
  한 줄은 "이름: 글". 표시는 "도구 | 글 | 성경에서 표시할 말 | 장절". 하나님은 "장절 | 첫 물음 | 둘째 물음". 적용은 "본문 | 물음 | → 한 걸음".
  '그대로'라고 적은 칸은 앞 글을 그대로 둠(37일 적용·기도: 목사님이 정하신 글).
  제목·말뜻·장면·그림·성경 전체로·해설 끝 문장(하나님은 …분입니다)은 앞의 것을 그대로 씀.
큰따옴표 인용과 표시할 말은 app/bible.b64(개역개정)와 대조하고, 하나라도 어긋나면 넣지 않음.
python3 g27_feb_1228.py [-n 살피기만] [back 되돌림]   예전 값은 qt[날].old1228f"""
import json,os,re,sys,time,glob,copy,gzip,base64
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); QF=R+'/app/site_src/guide_qt.json'
s=open(R+'/guide27/g27_christ2_1224.py',encoding='utf-8').read()
exec(s[s.index("K='창 출"):s.index('C={}; miss=[]')])   # K, F, PLAN, B, refs()
KEEP='그대로'; AMEN=' 예수님의 이름으로 기도합니다. 아멘.'
raw=open(QF,encoding='utf-8').read(); D=json.loads(raw); q=D['qt']; now=int(time.time()*1000)
bare=lambda t:re.sub(r'\[\[(?:m\S+ |[a-z])|\]\]|\*\*','',t)
def verses(no,t): return ' '.join(x[2] for x in refs(no,t))
def load():
    out={}
    for p in sorted(glob.glob(R+'/guide27/feb/d*.txt')):
        for no,b in re.findall(r'^## (\d+)\n([\s\S]*?)(?=^## |\Z)',open(p,encoding='utf-8').read(),re.M):
            e={'표시':[]}
            for l in b.strip().split('\n'):
                k,v=l.split(': ',1)
                if k=='표시': e[k].append([x.strip() for x in v.split(' | ')])
                else: assert k not in e,(no,k); e[k]=v.strip()
            assert int(no) not in out,no; out[int(no)]=e
    return out
bad=[]; note=lambda *a:bad.append(a)
def build(no,e,x):
    v=x['v27']; tail=re.search(r'(하나님은 [^.]*분입니다\.)\s*$',x['note'])[1]
    n=dict(today=e['흐름']+'\n'+e['흐름2'],q=e['관찰'],find=e['찾기'],link=e['깊이'],marks=[{'tool':m[0],'text':m[1]} for m in e['표시']],
      note='\n'.join([e['해설1'],e['해설2'],e['해설3'],tail]),gfind=' '.join(m[0] for m in e['표시']))
    g,a,b=[t.strip() for t in e['하나님'].split(' | ')]; n['god']=[g,f'**{a}** **→ {b}**']
    if e['적용']==KEEP: n['apply']=x['apply']
    else: a,b,c=[t.strip() for t in e['적용'].split(' | ')]; n['apply']=f'{a} **{b}** **→ {c}**'
    n['pray']=x['pray'] if e['기도']==KEEP else e['기도']+AMEN
    return n
def check(no,e,n):
    assert len(e['표시'])==2,no
    for t,tx,w,r in e['표시']:
        if w not in verses(no,'('+r+')'): note(no,'표시할 말',w,r)
        if not re.search(r'\{[^}]+\}',tx): note(no,'표시 꼴',tx)
        if not refs(no,'('+'; '.join(re.findall(r'(?:[출레] )?\d+:[\d–, ]*\d',tx))+')'): note(no,'표시 장절',tx)
    for k in ('today','q','find','link','god','apply','pray','note'):
        t=n[k] if k!='god' else f'({n[k][0]}) {n[k][1]}'
        if k=='apply' and e['적용']==KEEP: continue
        b=bare(t)
        if b.count('"')%2: note(no,k,'따옴표')
        for w in re.finditer(r'"([^"]+)"',b):
            r=re.search(r'\([^()]*\d+:[^()]*\)',b[w.end():]) or re.search(r'\([^()]*\d+:[^()]*\)',b)
            if not r or w[1] not in verses(no,r[0]): note(no,k,'인용',w[1],r and r[0])
        for w in re.findall(r'\([^()]*\d+:[^()]*\)',b):
            try: assert refs(no,w)
            except Exception as ex: note(no,k,'장절',w,repr(ex))
        for w in '견주 맞대 되풀이 끝맺 서술자'.split():
            if w in b: note(no,k,'쓰지 않는 말',w)
    L=dict(흐름=len(n['today']),관찰=len(bare(n['q'])),찾기=len(n['find']),깊이=len(re.sub(r'\([^()]*\)','',bare(n['link']))),둘째=len(n['god'][1].split('→')[1])-3,해설=len(n['note']),적용=len(bare(n['apply'])))
    lim=dict(흐름=(250,345),깊이=(0,86),둘째=(0,48),해설=(480,560))
    print(no,L,'' if all(a<=L[k]<=b for k,(a,b) in lim.items()) else '  <-- '+' '.join(k for k,(a,b) in lim.items() if not a<=L[k]<=b))
KEYS=('today','q','find','link','marks','note','gfind','god','apply','pray')
def grab(x): v=x['v27']; return dict(today=x['guide']['today'],gfind=x['guide'].get('find'),q=x['obs']['q'],find=v.get('find'),link=v.get('link'),marks=v['marks'],god=v['god'],note=x['note'],apply=x['apply'],pray=x['pray'])
def put(x,n):
    v=x['v27']; x['guide']['today']=n['today']; x['guide']['find']=n['gfind']; x['obs']['q']=n['q']; v['find']=n['find']; v['link']=n['link']; v['marks']=n['marks']; v['god']=n['god']
    x['note']=n['note']; x['apply']=n['apply']; x['pray']=n['pray']; x['u']=now
c=0
if 'back' in sys.argv:
    for no in range(32,60):
        x=q[str(no)]
        if 'old1228f' in x: put(x,x.pop('old1228f')); c+=1
else:
    E=load(); assert sorted(E)==list(range(32,60)),sorted(E)
    for no,e in sorted(E.items()):
        x=q[str(no)]; n=build(no,e,x); check(no,e,n)
        if grab(x)!=n:
            old=x.get('old1228f') or copy.deepcopy(grab(x)); put(x,n); x['old1228f']=old; c+=1
for b in bad: print('!!',*b)
if bad: sys.exit(f'맞지 않는 곳 {len(bad)} — 넣지 않음')
if '-n' not in sys.argv: open(QF,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
print('고친 날',c)
