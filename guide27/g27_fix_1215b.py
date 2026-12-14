# 12-15 목사님: 6일(1/6, 창 15–17장) 적용에서 "그 기도를 두고 하나님을 믿는다는 것은 무엇을 하는 것입니까"가 잘 이해되지 않는다고 하심.
# 물음을 하나로 줄이고, 누가 무엇을 하는지 바로 보이게 함(성품 물음의 '오래 기다려 온 기도'와 같은 말로 이음). "→" 실천 문장은 그대로.
# 같은 날 목사님 말씀으로 3단계 지면이 "→" 실천 문장을 다시 싣는다(guide.html pageR3).
# 목사님 작업대가 새 글을 받도록 그 날의 u를 지금 시각으로 올림. python3 g27_fix_1215b.py
import json,time,os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','app','site_src','guide_qt.json')
FIX=[
 (6,'apply',
  '**이번 주에 다시 하나님께 드릴 기도 한 가지는 무엇이며, 그 기도를 두고 하나님을 믿는다는 것은 무엇을 하는 것입니까?**',
  '**응답을 오래 기다려 온 기도 가운데, 이번 주에 내가 하나님을 믿고 다시 드릴 기도 한 가지는 무엇입니까?**'),
 # "→" 문장을 다시 실으면서 본 것: 한자어 수는 아라비아 숫자로(12-11 결정). 73일은 이미 '첫 10분'.
 (72,'apply','오늘 삼십 분을 떼어','오늘 30분을 떼어'),
 (127,'apply','아침의 첫 십 분을','아침의 첫 10분을'),
]
d=json.load(open(P,encoding='utf-8')); now=int(time.time()*1000); n=0
for day,key,old,new in FIX:
    e=d['qt'][str(day)]; cur=e[key]
    if old not in cur:
        assert new in cur,(day,key,cur); continue
    assert cur.count(old)==1,(day,key)
    e[key]=cur.replace(old,new); e['u']=now; n+=1
    print(f'{day}일 {key}: {e[key]}')
if n: json.dump(d,open(P,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('고친 곳',n)
