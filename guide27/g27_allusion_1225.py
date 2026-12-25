# -*- coding: utf-8 -*-
"""12-25 20:44 목사님: "암시는 상호텍스트성 안에서의 사용례입니다. allusion이라고 하죠. 가끔 echo로도." → ⋯ 암시 = 앞선 본문을 밝히지 않고 떠올리게 함(넌지시 알리기·빗대기가 아님).
305일 요 1:51 ← 창 28:12, 223일 렘 4:23 ← 창 1:2. 306일(요 3:14, 모세를 직접 말함)은 예전 대조로. 되돌리기는 git."""
import json,os,re,time
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/'); Q=A+'guide_qt.json'
raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); q=D['qt']; now=int(time.time()*1000); T='⋯ 암시'
for n,at,t,x in ((305,'2:19',T,'예수님의 말씀은 앞서 읽은 어느 밤을 떠올리게 합니까? 1:51에서 "오르락 내리락"을 찾아 여백에 {표 ⋯} 표를 하고, 창 28:12와 비교해 보세요.'),
  (306,'3:14','⇔ 대조','두 사람은 언제 예수님을 만납니까? 3:2의 "밤에"와 4:6의 "여섯 시쯤"에 {물결 밑줄}을 그으세요.'),
  (223,'4:5, 19',T,'예레미야가 본 땅은 성경의 어느 장면을 떠올리게 합니까? 4:23에서 "혼돈하고 공허하며"를 찾아 여백에 {표 ⋯} 표를 하고, 창 1:2와 비교해 보세요.')):
    v=q[str(n)]; m=[m for m in v['v27']['marks'] if at in m['text']]; assert len(m)==1,n; m[0]['tool']=t; m[0]['text']=x
    v['guide']['find']=' '.join(dict.fromkeys(y['tool'] for y in v['v27']['marks'])); v['u']=now
L=T+'|앞선 성경의 말이나 장면을, 어디서 왔는지 밝히지 않고 떠올리게 합니다. **어느 본문이 떠오르는지** 찾아 함께 읽습니다.|렘 4:23 "혼돈하고 공허하며" ← 창 1:2 · 요 1:51 "오르락 내리락" ← 창 28:12.'
def dsy(s): return '\n'.join(L if l.startswith(T+'|') else l for l in s.split('\n'))
def gen(s): return s if '⋯ 암시\n편지' in s else s.replace('※ 경고 · ¿ 수사적 질문\n편지','※ 경고 · ¿ 수사적 질문 · ⋯ 암시\n편지')
f=q['f0']; f['dsyms']=dsy(f['dsyms']); f['genres']=gen(f['genres']); f['_u']=now
open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
p=A+'guide.html'; s=open(p,encoding='utf-8').read()
def fld(n,fn):
    global s; m=re.search(r'^( '+n+r':)("(?:[^"\\]|\\.)*")',s,re.M); s=s[:m.start(2)]+json.dumps(fn(json.loads(m[2])),ensure_ascii=False)+s[m.end(2):]
fld('dsyms',dsy); fld('genres',gen)
i=s.index('const TDG27=')+12; d,k=json.JSONDecoder().raw_decode(s[i:])
X=lambda x,y,t,fs,c,w:f'<text x="{x}" y="{y}" font-size="{fs}" fill="{c}" font-weight="{w}" text-anchor="middle" font-family="Noto Sans KR">{t}</text>'
d['암시']=('<svg viewBox="0 0 15 13" width="15mm" height="13mm" class="dg"><rect x=".6" y="1" width="7.4" height="3.1" rx=".5" fill="none" stroke="#999" stroke-width=".3" stroke-dasharray=".6 .4"/>'+X(4.3,3.2,'앞 본문',1.8,'#777',700)
 +'<path d="M10.6 6.2C10.6 3.6 10 2.6 8.7 2.55M9.6 1.7L8.6 2.55L9.6 3.4" stroke="var(--main)" stroke-width=".35" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="6.7" width="8.4" height="3.1" rx=".5" fill="color-mix(in srgb,var(--main) 14%,#fff)" stroke="var(--main)" stroke-width=".35"/>'+X(10.2,8.9,'오늘 본문',1.8,'var(--main)',700)+X(7.5,12.5,'앞 본문이 떠오름',1.8,'#666',400)+'</svg>')
s=s[:i]+json.dumps(d,ensure_ascii=False)+s[i+k:]; open(p,'w',encoding='utf-8').write(s)
