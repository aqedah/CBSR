# 오늘의 흐름을 물음판으로. 글은 데이터 파일(g27_flow5_data.py = 4월 …). 예전 글은 qt[날].old1222f['guide.today']
# 넣기: python3 guide27/g27_flow_apply.py g27_flow5_data    되돌리기: 끝에 back
import json,sys,time,re,os
sys.path.insert(0,os.path.dirname(__file__)); import importlib; FLOW=importlib.import_module(sys.argv[1]).FLOW
P='app/site_src/guide_qt.json'; d=json.load(open(P)); q=d['qt']; now=int(time.time()*1000)
back=sys.argv[-1]=='back'
for n,t in FLOW.items():
    x=q[str(n)]; g=x['guide']
    if back:
        o=x.get('old1222f',{}).get('guide.today')
        if o is not None: g['today']=o; x.pop('old1222f',None)
    else:
        x.setdefault('old1222f',{}).setdefault('guide.today',g['today']); g['today']=t
    x['u']=now if isinstance(x.get('u'),int) else str(now)
open(P,'w').write(json.dumps(d,ensure_ascii=False,indent=1))
for n,t in FLOW.items():   # 길이 340자, 물음 2개, 연달아 두지 않기
    S=[x for x in re.split(r'(?<=[.])\s|(?<=\))\s(?=\S)|\n',t) if x]; Q=['?(' in x for x in S]
    bad=[w for w,c in (('길이',len(t)>345),('물음수',not 1<=sum(Q)<=2),('연달아',any(a and b for a,b in zip(Q,Q[1:]))),('맺는말',not re.search(r'보세요\.$',t))) if c]
    print(n,len(t),sum(Q),*bad)
