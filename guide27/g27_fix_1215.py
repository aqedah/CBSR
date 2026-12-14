# 12-15 목사님 "고치고": 6, 13, 48, 83일의 찾기·잇기를 새 오늘의 흐름의 강조점에 맞춤.
# 예전 값은 qt[날].old5 에 남김. python3 g27_fix_1215.py
import json,time,os
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','app','site_src','guide_qt.json')
FIX={
 '6':{'find':'16:16과 17:1에서 아브람의 나이를 찾아 적어 보세요. 그 사이에 몇 해가 지났습니까?',
      'link':'아들이 없는 긴 기다림 동안 하나님은 약속을 무엇으로 붙들어 주실까요? 15:18과 17:7을 보며 생각해 보세요.'},
 '13':{'find':'32:30에서 야곱은 그곳 이름을 무엇이라 부르고, 그 까닭을 무엇이라 말합니까?',
      'link':'야곱은 왜 형의 얼굴을 보고 하나님의 얼굴을 본 것 같다고 했을까요? 32:30과 33:10을 보며 생각해 보세요.'},
 '48':{'find':'15:2에서 하나님은 그 땅을 어떤 땅이라고 부르십니까?',
      'link':'40년을 떠돌리라는 판결(14:33–34) 바로 뒤에 하나님은 왜 들어갈 땅의 제사를 말씀하실까요? 15:2를 보며 생각해 보세요.'},
 '83':{'find':'21:25는 그때 사람들이 어떻게 행하였다고 말합니까?',
      'link':'사사기는 왜 이 어두운 이야기를 "왕이 없을 그 때에"(19:1)로 열고 같은 말(21:25)로 닫을까요? 두 구절을 보며 생각해 보세요.'},
}
d=json.load(open(P,encoding='utf-8')); now=int(time.time()*1000)
for n,f in FIX.items():
    e=d['qt'][n]; v=e['v27']; o=e.setdefault('old5',{})
    for k,t in f.items():
        if v.get(k)!=t:
            o.setdefault('v27.'+k,v.get(k)); v[k]=t
    e['u']=now
json.dump(d,open(P,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print('고친 날:',', '.join(FIX))
