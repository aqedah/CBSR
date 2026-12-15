# 12-15 목사님 "둘다 실행하세요.": 24일(1/24)에 "→" 실천 문장을 넣고, 63일(3/4)의 "→" 문장을 바꿈.
# 24일: 3단계로 바꾸며 적용을 새로 써서 "→" 문장이 없었음(1권에서 이 하루). 물음의 '내가 기억할 하나님의 일'을 적어 두고 읽는 일로 이음.
# 63일: 예전 "→ 성경을 읽고 통독할 시간을 정해 보세요."는 물음(말씀을 곁에 두고 읽기 위해 무엇을 하겠습니까)의 답을 미리 말함.
#       17:19 "옆에 두고"를 그대로 받아, 오늘 할 첫 일 하나로 바꿈.
# 목사님 작업대가 새 글을 받도록 그 날의 u를 지금 시각으로 올림. python3 g27_fix_1215c.py
import json,time,os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','app','site_src','guide_qt.json')
FIX=[
 (24,'apply',
  '그 앞에서 내가 기억할 하나님의 일 한 가지는 무엇입니까?**',
  '그 앞에서 내가 기억할 하나님의 일 한 가지는 무엇입니까?** **→ 하나님이 하신 그 일을 한 줄로 적어 두고, 두려운 마음이 들 때 소리 내어 읽어 보세요.**'),
 (63,'apply',
  '**→ 성경을 읽고 통독할 시간을 정해 보세요.**',
  '**→ 오늘 성경책을 손이 닿는 자리에 놓아두는 것부터 해 보세요.**'),
]
d=json.load(open(P,encoding='utf-8')); now=int(time.time()*1000); n=0
for day,key,old,new in FIX:
    e=d['qt'][str(day)]; cur=e[key]
    if new in cur: continue          # 이미 반영됨(24일은 앞 글이 뒤 글 안에 들어 있어 이것을 먼저 봄)
    assert cur.count(old)==1,(day,key,cur)
    e[key]=cur.replace(old,new); e['u']=now; n+=1
    print(f'{day}일 {key}: {e[key]}')
if n: json.dump(d,open(P,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('고친 곳',n)
