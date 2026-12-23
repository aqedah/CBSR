# 2026-12-23 1권 물음 제미나이 감수(앱의 개역개정 본문을 붙여 넣고 확인하게 함)에서 받은 것 열세 곳.
#  예전 값은 qt[날].old1223b. `python3 guide27/g27_ans2_1223.py back` 으로 되돌림.
import json,sys,time,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); QT=f'{R}/app/site_src/guide_qt.json'
C=[ # 날, 칸(link 또는 표시 번호), 예전, 새
 (3,'link','8:20과 9:15를','8:20–21과 9:15를'),
 (4,'link','9:1과 11:6을','9:1과 11:4를'),
 (5,'link','13:11과 13:15를','13:10–11과 13:14–15를'),
 (6,1,'하나님이 거듭 세우시겠다고 하시는 "언약"을','하나님이 아브라함에게 거듭 말씀하시는 "언약"을'),
 (6,3,'에서 새 이름을 찾아','에서 옛 이름과 새 이름을 찾아'),
 (9,3,'하나님이 이삭을 어떻게 세 번 겹쳐 부르시는지','하나님이 이삭을 가리키는 말을 어떻게 세 번 겹치시는지'),
 (17,1,'42:23에서','42:21–23에서'),
 (17,'link','44:34와 45:1을','44:33–34와 45:1을'),
 (18,'link','26:2와 46:4를','26:2와 46:3–4를'),
 (21,'link','4:10과 4:12를','3:11–12와 4:10–12를'),
 (25,2,'16:4, 16, 18에서','16:4와 16:16에서'),
 (26,'link','20:2와 20:3을','19:4–5와 20:2–3을'),
 (28,'link','25:8을','25:8–9를'),
]
raw=open(QT,encoding='utf-8').read(); d=json.loads(raw); q=d.get('qt',d); now=int(time.time()*1000)
back=len(sys.argv)>1 and sys.argv[1]=='back'; n=0
for no,k,a,b in C:
    x=q[str(no)]; o,key=(x['v27'],'link') if k=='link' else (x['v27']['marks'][k-1],'text'); p=f'{k}'
    if back:
        old=x.get('old1223b',{})
        if p in old:
            o[key]=old.pop(p); n+=1; x['u']=now
            if not old: x.pop('old1223b')
        continue
    if b in o[key]: continue
    assert o[key].count(a)==1,(no,k,o[key])
    x.setdefault('old1223b',{})[p]=o[key]; o[key]=o[key].replace(a,b); x['u']=now; n+=1; print(no,k,o[key])
ind=1 if '\n ' in raw[:200] else None
open(QT,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=ind,separators=None if ind else (',',':'))+('\n' if raw.endswith('\n') else ''))
print('고친 칸',n)
