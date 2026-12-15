# 12-15 제미나이 여호수아–룻기(68–84일) 흐름·말뜻 감수 가운데 받은 것
import json,time
P='../app/site_src/guide_qt.json'
FIX={
('69','today'):[('여리고는 엿새의 행진과 나팔과 외침 끝에 무너집니다(6:20).','여리고는 이레 동안의 행진과 나팔과 외침 끝에 무너집니다(6:15–16, 20).')],
('80','word'):[("첫소리를 '시'로 내면 에브라임 사람임이 드러났습니다(12:6).","첫소리 '쉬'를 내지 못하고 \"십볼렛\"이라 하면 에브라임 사람임이 드러났습니다(12:6).")],
}
d=json.load(open(P,encoding='utf-8')); NOW=int(time.time()*1000)
for (day,k),rs in FIX.items():
    x=d['qt'][day]; t=x['guide'][k]
    for a,b in rs:
        if b in t: continue
        assert t.count(a)==1,(day,k,a); t=t.replace(a,b)
    if t!=x['guide'][k]: x['guide'][k]=t; x['u']=NOW; print(day,k)
json.dump(d,open(P,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
