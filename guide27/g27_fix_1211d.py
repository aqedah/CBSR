# 2026-12-11 목사님: 30일 눈여겨볼 것(◆ 반복, 누가 인도해 냈는가)이 잘 이해되지 않음. 같은 말 "인도하여 낸"을 보이고, 말하는 사람마다 누구를 넣는지 풀어 씀. 여러 번 돌려도 같음.
import json
P='../app/site_src/guide_qt.json'
a='누가 인도해 냈는지를 두고 말이 엇갈립니다. 백성은 모세가(32:1), 송아지를 두고는 이 신이 인도했다 하고(32:4), 여호와와 모세는 서로 상대의 백성이라 부릅니다(32:7, 11).'
b='같은 말 "인도하여 낸"이 네 번 나오는데, 인도한 이가 말할 때마다 바뀝니다. 백성은 모세라 하고(32:1), 송아지 앞에서는 "너의 신"이라 합니다(32:4). 여호와는 모세에게 "네가 … 인도하여 낸 너의 백성"이라 하시고(32:7), 모세는 "주의 백성"이라 되돌려 드립니다(32:11).'
d=json.load(open(P,encoding='utf8')); n=[0]
def w(o):
    it=o.items() if isinstance(o,dict) else enumerate(o)
    for k,v in list(it):
        if isinstance(v,str) and a in v: o[k]=v.replace(a,b); n[0]+=1
        elif isinstance(v,(dict,list)): w(v)
w(d['qt']['30'])
json.dump(d,open(P,'w',encoding='utf8'),ensure_ascii=False,indent=1); print('고침',n[0])
