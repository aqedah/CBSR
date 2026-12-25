# -*- coding: utf-8 -*-
"""12-25 20:56 목사님: "찬송에는 유명한 본문이 있죠. 에베소서 1:3나 출애굽기 18:10" → ☆ 찬송의 보기를 두 본문으로(높이는 말 + 까닭), 그림 글자도 '찬송하리로다'.
343일(엡 1–3장)의 반복 "안에서"를 찬송 1:3으로. 되돌리기는 git."""
import json,os,re,time
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/'); Q=A+'guide_qt.json'
raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); q=D['qt']; now=int(time.time()*1000); H='☆ 찬송'
v=q['343']; m=[m for m in v['v27']['marks'] if '"안에서"' in m['text']]; assert len(m)==1
m[0]['tool']=H; m[0]['text']='바울은 하나님이 우리에게 무엇을 주셨다고 높입니까? 1:3에서 "찬송하리로다"를 찾아 여백에 {표 ☆} 표를 하세요.'
v['guide']['find']=' '.join(y['tool'] for y in v['v27']['marks']); v['u']=now
L=H+'|하나님을 높이고 감사하는 말입니다. 그 까닭이 흔히 뒤따릅니다. **하나님이 무엇을 하셨다고 높이는지** 봅니다.|출 18:10 "여호와를 찬송하리로다" · 엡 1:3 "찬송하리로다 하나님".'
def dsy(s): assert H+'|' in s; return '\n'.join(L if l.startswith(H+'|') else l for l in s.split('\n'))
f=q['f0']; f['dsyms']=dsy(f['dsyms']); f['_u']=now
open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
p=A+'guide.html'; s=open(p,encoding='utf-8').read()
m=re.search(r'^( dsyms:)("(?:[^"\\]|\\.)*")',s,re.M); s=s[:m.start(2)]+json.dumps(dsy(json.loads(m[2])),ensure_ascii=False)+s[m.end(2):]
i=s.index('const TDG27=')+12; d,k=json.JSONDecoder().raw_decode(s[i:]); g=d['찬송']; r=re.search(r'<rect x="([\d.]+)"([^>]*?)width="([\d.]+)"',g); print(r[0])
c=float(r[1])+float(r[3])/2; g=g.replace(r[0],f'<rect x="{c-6.6:.1f}"{r[2]}width="13.2"').replace('송축하라','찬송하리로다'); d['찬송']=g
s=s[:i]+json.dumps(d,ensure_ascii=False)+s[i+k:]; open(p,'w',encoding='utf-8').write(s)
