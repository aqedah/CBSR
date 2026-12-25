# -*- coding: utf-8 -*-
"""12-25 목사님: "서술자는 성경 저자로 바꾸세요", 비유·상징은 도구가 아니므로 뺌 → 대화 도구 여덟 가지. 되돌리기는 git."""
import json,os,re,time
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/'); Q=A+'guide_qt.json'
raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); q=D['qt']; now=int(time.time()*1000)
def rep(o):
    if isinstance(o,dict): return {k:(v if k.startswith('old') else rep(v)) for k,v in o.items()}
    if isinstance(o,list): return [rep(x) for x in o]
    return o.replace('서술자','성경 저자') if isinstance(o,str) else o
v=q['26']; m=v['v27']['marks'][0]; assert '비유' in m['tool']; m['tool']='⇔ 대조'
a='여백에 {표 ≒} 표를 해 보세요.'; assert a in m['text']; m['text']=m['text'].replace(a,'{물결 밑줄}을 그어 보세요.')
v['obs']['q']=v['obs']['q'].replace('[[m≒ ','[[w'); v['v27']['link']=v['v27']['link'].replace('[[m≒ ','[[w'); v['guide']['find']=v['guide']['find'].replace('≒ 비유','⇔ 대조'); v['u']=now
for x in q['3']['v27']['more']:
    if '상징' in x['tool']: x['tool']='∞ 약속'; q['3']['u']=now
f=q['f0']
def cut(s): return '\n'.join(l for l in s.split('\n') if not re.match(r'(≒ 비유|※ 상징)\|',l))
f['dsyms']=cut(f['dsyms'])
def gen(s):
    s=s.replace('※ 상징 · ≒ 비유 · ♪ 후렴','⇔ 대조 · ♪ 후렴').replace(' · ≒ 비유','')
    return '\n'.join(re.sub(r'^묵시\|([^|]*)\|',r'묵시|환상과 상징으로 보여 줍니다. 상징은 **본문이 풀어 준 뜻부터** 봅니다.|',l) for l in s.split('\n'))
f['genres']=gen(f['genres'])
def exl(s): return s.replace('≒ 비유|"소는 그 임자를 알고 나귀는 그 주인의 구유를 알건마는"(1:3)','⇔ 대조|"소는 그 임자를 알고 … 이스라엘은 알지 못하고"(1:3). 짐승과 백성을 비교합니다.')
f['exlines']=exl(f['exlines'])
for k in list(q):
    n=rep(q[k])
    if n!=q[k]: n['_u' if k=='f0' else 'u']=now; q[k]=n
f=q['f0']; f['_u']=now
assert '비유' not in f['genres']+f['exlines']+f['dsyms']
open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
p=A+'guide.html'; s=open(p,encoding='utf-8').read()
def fld(n,fn):
    global s; m=re.search(r'^( '+n+r':)("(?:[^"\\]|\\.)*")',s,re.M); s=s[:m.start(2)]+json.dumps(fn(json.loads(m[2])),ensure_ascii=False)+s[m.end(2):]
fld('dsyms',cut); fld('dsmarks',lambda x:'\n'.join(l for l in x.split('\n') if not re.match('비유|상징',l))); fld('genres',gen); fld('exlines',exl)
fld('dshead',lambda x:'대화를 읽는 여덟 가지 도구'); fld('dspnote',lambda x:'⇔ 대조, ◆ 반복, ● 열쇠말, [ ] 틀, ▲ 전환, ?! 아이러니는 이야기와 말 모두에서 씁니다.')
s=s.replace('서술자가 끼어듦','저자가 끼어듦').replace('서술자','성경 저자')
def one(a,b):
    global s; assert s.count(a)==1,(a[:50],s.count(a)); s=s.replace(a,b)
one("cut=5, part=","cut=Math.ceil(L.length/2), part=")
one("const add=Math.min(sl/n,1.6);","const add=sl/n; /* 12-25 목사님: 도구를 줄여 아래가 비어 → 남는 자리를 끝까지 고르게 나눠 두 쪽 아래 끝을 맞춤 */")
one("{표 ※}</button><button type=\"button\">{표 ∥}</button><button type=\"button\">{표 ≒}","{표 ∥}")
one(".tp27 .td{font-size:8.5pt;line-height:1.5;margin-top:0.6mm!important",".tp27 .td{font-size:8.7pt;line-height:1.5;margin-top:0.7mm!important")
one('.tp27 .tm,.tp27 .te{font-family:"Noto Sans KR",sans-serif;font-size:7.8pt;line-height:1.5;color:#333;margin-top:0.4mm!important}','.tp27 .tm,.tp27 .te{font-family:"Noto Sans KR",sans-serif;font-size:7.9pt;line-height:1.5;color:#333;margin-top:0.4mm!important}')
open(p,'w',encoding='utf-8').write(s)
for p in ('tool_detail.md','../template3.html'):
    s=open(A+p,encoding='utf-8').read(); s=s.replace('서술자의 정보·판단','성경 저자의 정보·판단') if 'temp' in p else s.replace('서술자','성경 저자'); open(A+p,'w',encoding='utf-8').write(s)
