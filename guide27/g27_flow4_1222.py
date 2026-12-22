# 사무엘상부터 오늘의 흐름을 물음판으로(글은 g27_flow4_data.py). 예전 글은 qt[날].old1222f['guide.today']
# 되돌리기: python3 guide27/g27_flow4_1222.py back
import json,sys,time,re,os
sys.path.insert(0,os.path.dirname(__file__)); from g27_flow4_data import FLOW
P='app/site_src/guide_qt.json'; d=json.load(open(P)); q=d['qt']; now=int(time.time()*1000)
back=len(sys.argv)>1 and sys.argv[1]=='back'
for n,t in FLOW.items():
    x=q[str(n)]; g=x['guide']
    if back:
        o=x.get('old1222f',{}).get('guide.today')
        if o is not None: g['today']=o; x.pop('old1222f',None)
    else:
        x.setdefault('old1222f',{}).setdefault('guide.today',g['today']); g['today']=t
    x['u']=now if isinstance(x.get('u'),int) else str(now)
open(P,'w').write(json.dumps(d,ensure_ascii=False,indent=1))
for n,t in FLOW.items():
    qs=re.findall(r'\?\(',t); sents=re.split(r'(?<=[.?)])\s',t)
    print(n,len(t),'물음',len(qs))
