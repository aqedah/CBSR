# 12-12 목사님: 37일 적용이 히 9:12를 읽으라고 하므로 그 본문을 작은 글씨로 붙임(적용 원고에서 줄을 바꾼 뒷부분이 작은 글씨로 찍힘)
# 지면: 구절 두 줄이 들어가는 만큼 적용의 쓸 줄을 3→2로(작업대 규칙), 그래도 한 줄 넘쳐 '염소의 머리에'를 해설과 같은 '염소 머리에'로 줄임
import json
P='../app/site_src/guide_qt.json'
d=json.load(open(P,encoding='utf-8')); q=d['qt']['37']
V='히 9:12 염소와 송아지의 피로 하지 아니하고 오직 자기의 피로 영원한 속죄를 이루사 단번에 성소에 들어가셨느니라'
a=q['apply'].split('\n')[0].rstrip().replace('아론은 염소의 머리에 두 손을 얹고','아론은 염소 머리에 두 손을 얹고')
assert a.startswith('아론은 염소 머리에 두 손을 얹고') and a.endswith('그리스도의 피로 죄를 용서받았음을 감사하세요.**'),a
new=a+'\n'+V
if q['apply']!=new:
    q['apply']=new; json.dump(d,open(P,'w',encoding='utf-8'),ensure_ascii=False,indent=1); print('37일 적용에 히 9:12 본문을 붙임')
else: print('이미 반영됨')
