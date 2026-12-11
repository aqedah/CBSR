# 2026-12-11 목사님: 21일 ⓘ 해설 "…여호와를 알지 못한다던 바로(5:2)와 다릅니다."가 잘 이해되지 않음. 바로와 백성이 듣지 않는 까닭을 나란히 풀어 씀. 여러 번 돌려도 같음.
import json
P='../app/site_src/guide_qt.json'
a='백성도 모세의 말을 듣지 않습니다. 서술자는 그 까닭을 "마음의 상함과 가혹한 노역"이라 밝힙니다(6:9). 여호와를 알지 못한다던 바로(5:2)와 다릅니다.'
b='바로도 백성도 모세의 말을 듣지 않습니다. 바로는 "여호와가 누구이기에" 하며 거절했고(5:2), 백성은 "마음의 상함과 가혹한 노역"으로 듣지 못했습니다(6:9). 듣지 않는 까닭이 서로 다릅니다.'
d=json.load(open(P,encoding='utf8')); n=[0]
def w(o):
    it=o.items() if isinstance(o,dict) else enumerate(o)
    for k,v in list(it):
        if isinstance(v,str) and a in v: o[k]=v.replace(a,b); n[0]+=1
        elif isinstance(v,(dict,list)): w(v)
w(d['qt']['21'])
if not n[0] and b not in json.dumps(d['qt']['21'],ensure_ascii=False).replace('\\"','"'): raise SystemExit('21 못 찾음')
json.dump(d,open(P,'w',encoding='utf8'),ensure_ascii=False,indent=1); print('고침',n[0])
