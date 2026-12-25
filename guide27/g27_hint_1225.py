# -*- coding: utf-8 -*-
"""12-25 20:36 목사님: "경고와 암시를 넣습니다." → ☆ 찬양을 빼고 ⋯ 암시. 207·361일은 예전 도구로. 요 2:19(305일)·3:14(306일)에 암시를 씀. 되돌리기는 git."""
import json,os,re,time
H=os.path.dirname(os.path.abspath(__file__)); A=os.path.join(H,'../app/site_src/'); Q=A+'guide_qt.json'
raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); q=D['qt']; now=int(time.time()*1000); T='⋯ 암시'
def fin(n):
    v=q[str(n)]; v['guide']['find']=' '.join(dict.fromkeys(x['tool'] for x in v['v27']['marks'])); v['u']=now
for n,t,s in ((207,'◆ 반복','{동그라미} 쳐보세요.'),(361,'♪ 후렴','{두 줄 밑줄}을 그으세요.')):
    m=[m for m in q[str(n)]['v27']['marks'] if m['tool']=='☆ 찬양']; assert len(m)==1; m[0]['tool']=t; m[0]['text']=m[0]['text'].replace('여백에 {표 ☆} 표를 하세요.',s); fin(n)
for n,at,x in ((305,'1:39, 46','예수님이 자기 몸을 무엇에 빗대어 말씀하시는지 2:19에서 "이 성전"을 찾아 여백에 {표 ⋯} 표를 하세요.'),(306,'여섯 시쯤','예수님이 자기가 어떻게 되리라고 넌지시 알리시는지 3:14에서 "인자도 들려야 하리니"를 찾아 여백에 {표 ⋯} 표를 하세요.')):
    m=[m for m in q[str(n)]['v27']['marks'] if at in m['text']]; assert len(m)==1; m[0]['tool']=T; m[0]['text']=x; fin(n)
L=T+'|드러내어 말하지 않고 넌지시 알리는 말입니다. 앞선 말씀을 떠올리게도 합니다. **무엇을 떠올리게 하는지, 무엇을 미리 알리는지** 봅니다.|요 2:19 "너희가 이 성전을 헐라" · 요 3:14 "모세가 광야에서 뱀을 든 것 같이".'
def dsy(s): return '\n'.join(L if l.startswith('☆ 찬양|') else l for l in s.split('\n'))
def gen(s): return s.replace(' · ↑ 기도 · ☆ 찬양',' · ↑ 기도').replace('※ 경고 · ♪ 후렴 · ☆ 찬양','※ 경고 · ⋯ 암시 · ♪ 후렴')
f=q['f0']; f['dsyms']=dsy(f['dsyms']); f['genres']=gen(f['genres']); f['_u']=now; assert '찬양|' not in f['dsyms']
open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
p=A+'guide.html'; s=open(p,encoding='utf-8').read()
def fld(n,fn):
    global s; m=re.search(r'^( '+n+r':)("(?:[^"\\]|\\.)*")',s,re.M); s=s[:m.start(2)]+json.dumps(fn(json.loads(m[2])),ensure_ascii=False)+s[m.end(2):]
fld('dsyms',dsy); fld('genres',gen); fld('dsmarks',lambda x:x.replace('찬양|여백에 {표 ☆}','암시|여백에 {표 ⋯}'))
i=s.index('const TDG27=')+12; d,k=json.JSONDecoder().raw_decode(s[i:]); d.pop('찬양')
X=lambda x,y,t,fs,c,w:f'<text x="{x}" y="{y}" font-size="{fs}" fill="{c}" font-weight="{w}" text-anchor="middle" font-family="Noto Sans KR">{t}</text>'
d['암시']=('<svg viewBox="0 0 15 13" width="15mm" height="13mm" class="dg"><rect x="1.4" y="1.6" width="5" height="3.1" rx=".5" fill="color-mix(in srgb,var(--main) 14%,#fff)" stroke="var(--main)" stroke-width=".35"/>'+X(3.9,3.85,'성전',1.9,'var(--main)',700)
 +'<path d="M6.9 4.6L8.7 6.2" stroke="var(--main)" stroke-width=".4" stroke-dasharray=".5 .4" fill="none"/><rect x="8.2" y="6.5" width="5.4" height="3.1" rx=".5" fill="none" stroke="#999" stroke-width=".3" stroke-dasharray=".6 .4"/>'+X(10.9,8.75,'몸',1.9,'#888',700)+X(7.5,12.5,'넌지시 알림',1.9,'#666',400)+'</svg>')
s=s[:i]+json.dumps(d,ensure_ascii=False)+s[i+k:]
s=s.replace('{표 ☆}</button>','{표 ⋯}</button>'); open(p,'w',encoding='utf-8').write(s)
p=A+'../build_site.py'; s=open(p,encoding='utf-8').read(); assert s.count('기도|찬양|')==2; open(p,'w',encoding='utf-8').write(s.replace('기도|찬양|','기도|암시|'))
