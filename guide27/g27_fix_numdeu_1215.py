# 12-15 제미나이 민수기·신명기(42–67일) 흐름·말뜻 감수 가운데 받은 것(장절 보완)
import json,time
P='../app/site_src/guide_qt.json'
FIX={
('49','today'):[('따집니다(16:3). 그들은 어떻게 되었을까요?(16:31–33)','따집니다(16:2–3). 그들은 어떻게 되었을까요?(16:31–35)')],
('54','today'):[('건너가지 않게 해 달라고 합니다(32:5).','건너가지 않게 해 달라고 합니다(32:1, 4–5).')],
('59','today'):[('먹이신 까닭은 무엇이었을까요?(8:3)','먹이신 까닭은 무엇이었을까요?(8:2–3)')],
('61','today'):[('먹고 배부르게 할까요?(14:29)','먹고 배부르게 할까요?(14:28–29)')],
('49','word'):[('열두 지팡이를 냅니다(17:2–3).','열두 지팡이를 냅니다(17:2–3; 18:2).')],
}
d=json.load(open(P,encoding='utf-8')); NOW=int(time.time()*1000)
for (day,k),rs in FIX.items():
    x=d['qt'][day]; t=x['guide'][k]
    for a,b in rs:
        if b in t: continue
        assert t.count(a)==1,(day,k,a); t=t.replace(a,b)
    if t!=x['guide'][k]: x['guide'][k]=t; x['u']=NOW; print(day,k)
json.dump(d,open(P,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
