# -*- coding: utf-8 -*-
"""12-25 20:58 목사님: "한 본문에 여러 도구에는 예수님 말씀 중에서 예로 들어볼래요?" → 13쪽 보기 사 1:2–3을 마 11:25–29로. 되돌리기는 git."""
import json,os,re,time
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/'); Q=A+'guide_qt.json'
N={'exhead':'한 본문에 여러 도구: 마 11:25–29','exlines':'''☞ 호명|"천지의 주재이신 아버지여"(11:25). 아버지를 부르십니다.
☆ 찬송|"나타내심을 감사하나이다"(11:25). 아버지가 하신 일을 높이십니다.
⇔ 대조|"숨기시고"와 "나타내심을"(11:25). 슬기 있는 자들과 어린 아이들이 맞섭니다.
! 명령|"다 내게로 오라"(11:28), "나의 멍에를 메고 내게 배우라"(11:29)
∞ 약속|"내가 너희를 쉬게 하리라"(11:28). 오는 사람에게 약속하십니다.'''}
raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); f=D['qt']['f0']; f.update(N); f['_u']=int(time.time()*1000)
open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
p=A+'guide.html'; s=open(p,encoding='utf-8').read()
for k,v in N.items():
    m=re.search(r'^( '+k+r':)("(?:[^"\\]|\\.)*")',s,re.M); s=s[:m.start(2)]+json.dumps(v,ensure_ascii=False)+s[m.end(2):]
open(p,'w',encoding='utf-8').write(s)
