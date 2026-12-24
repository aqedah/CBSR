# 2026-12-24 목사님: 나의 묵상 둘째 칸 제목을 「하나님의 성품」에서 「오늘 만난 하나님」으로. 책머리(f0) 설명을 맞춤. `back` 으로 되돌림.
import json,sys,time,os
QT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/app/site_src/guide_qt.json'
raw=open(QT,encoding='utf-8').read(); d=json.loads(raw); f=d['qt']['f0']; now=int(time.time()*1000); n=0
for k,a,b in (('howcap','오늘 본문에서 만난 하나님의 성품을 적으십시오.','오늘 본문에서 만난 하나님을 적으십시오.'),
              ('steps','본문 관찰, 하나님의 성품, 적용','본문 관찰, 오늘 만난 하나님, 적용'),
              ('hcalR','lab1|하나님의 성품|본문에서 만난 하나님의 성품 한 가지와, 그 하나님을 지금 내가 어떻게 믿는지 적습니다','lab1|오늘 만난 하나님|본문에서 만난 하나님을 지금 어떻게 믿는지 적습니다'),
              ('hcalR','찾기는 본문에서 찾아 적고, 잇기는 까닭을 생각해 적습니다','찾기는 본문에서 찾고, 잇기는 까닭을 생각해 적습니다')):   # 끝줄에 한 글자만 남던 것
    if 'back' in sys.argv: a,b=b,a
    if a in f[k]: f[k]=f[k].replace(a,b); n+=1
if n: f['_u']=type(f.get('_u',now))(now)
open(QT,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else '')); print('고친 칸',n)
