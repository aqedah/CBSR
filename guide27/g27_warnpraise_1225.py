# -*- coding: utf-8 -*-
"""12-25 목사님: 비유·상징을 뺀 자리에 대화 도구 두 가지를 더함(추천: ※ 경고 — 약속의 짝, ☆ 찬양 — 기도의 짝). 다시 열 가지. 되돌리기는 git."""
import json,os,re,time
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/'); Q=A+'guide_qt.json'
raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); q=D['qt']; now=int(time.time()*1000)
W,P='※ 경고','☆ 찬양'
for n,at,t in ((43,'4:15',W),(206,'5:8',W),(212,'28:1',W),(287,'23:13',W),(207,'6:3',P),(361,'4:11',P)):
    v=q[str(n)]; m=[m for m in v['v27']['marks'] if at in m['text']]; assert len(m)==1,(n,len(m)); m=m[0]
    m['tool']=t; m['text'],k=re.subn(r'\{(동그라미|두 줄 밑줄)\}.*$','여백에 {표 %s} 표를 하세요.'%t[0],m['text']); assert k==1
    v['guide']['find']=' '.join(dict.fromkeys(x['tool'] for x in v['v27']['marks'])); v['u']=now
NEW=[W+'|그대로 두면 닥칠 일을 알리는 말입니다. 돌이키게 하려는 말이기도 합니다. **누구에게, 왜, 무엇이 닥친다고 하는지** 봅니다.|신 8:19 "너희가 반드시 멸망할 것이라" · 사 5:8 "화 있을진저".',
     P+'|하나님을 높이고 감사하는 말입니다. **하나님이 어떤 분이시라고, 무엇을 하셨다고 높이는지** 봅니다.|출 15:2 "내가 그를 찬송할 것이요" · 시 145:3 "여호와는 위대하시니".']
def dsy(s): return s if '경고|' in s else s+'\n'+'\n'.join(NEW)
def gen(s): return s.replace('∥ 평행 · ♪ 후렴 · ↑ 기도','∥ 평행 · ♪ 후렴 · ↑ 기도 · ☆ 찬양').replace('“” 말씀 공식 · ∞ 약속 · ¿','“” 말씀 공식 · ∞ 약속 · ※ 경고 · ¿').replace('⇔ 대조 · ♪ 후렴','※ 경고 · ♪ 후렴 · ☆ 찬양')
f=q['f0']; f['dsyms']=dsy(f['dsyms']); f['genres']=gen(f['genres']); f['_u']=now
open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
p=A+'guide.html'; s=open(p,encoding='utf-8').read()
def fld(n,fn):
    global s; m=re.search(r'^( '+n+r':)("(?:[^"\\]|\\.)*")',s,re.M); s=s[:m.start(2)]+json.dumps(fn(json.loads(m[2])),ensure_ascii=False)+s[m.end(2):]
fld('dsyms',dsy); fld('genres',gen); fld('dshead',lambda x:'대화를 읽는 열 가지 도구')
fld('dsmarks',lambda x:x+'\n경고|여백에 {표 ※} 표를 합니다.\n찬양|여백에 {표 ☆} 표를 합니다.')
i=s.index('const TDG27=')+12; d,k=json.JSONDecoder().raw_decode(s[i:])
d['경고']=d['약속'].replace('…하리라','화 있을진저').replace('누구에게, 무엇을','누구에게, 왜').replace('x="3.2" y="6.8" width="8.6"','x="1.6" y="6.8" width="11.8"')
d['찬양']=d['기도'].replace('…하소서','송축하라').replace('무엇을 구하나','왜 높이나')
s=s[:i]+json.dumps(d,ensure_ascii=False)+s[i+k:]
a='<button type="button">{표 ∥}</button>'; assert s.count(a)==1; s=s.replace(a,a+'<button type="button">{표 ※}</button><button type="button">{표 ☆}</button>')
open(p,'w',encoding='utf-8').write(s)
p=A+'../build_site.py'; s=open(p,encoding='utf-8').read(); assert s.count('명령|약속|기도|')==2; s=s.replace('명령|약속|기도|','명령|약속|경고|기도|찬양|'); open(p,'w',encoding='utf-8').write(s)
