# 12-15 제미나이 출애굽기(20–31일) 흐름 감수 중 받은 것. (감수는 물음판 이전 목록으로 했으므로 지금 글에 남은 것만)
import json,time
P='../app/site_src/guide_qt.json'
FIX={
22:[('재앙마다 "알리라"는 말이 붙습니다(7:5, 17; 9:14).','재앙 앞에서 "알리라", "알게 하리라"는 말이 거듭 붙습니다(7:5, 17; 9:14).')],
23:[('그 피를 문에 바르라 하십니다.','그 피를 문에 바르라 하십니다(12:7).')],
25:[('바다를 건넌 지 한 달,','애굽을 떠난 지 한 달,')],
}
d=json.load(open(P,encoding='utf-8')); NOW=int(time.time()*1000)
for day,rs in FIX.items():
    x=d['qt'][str(day)]; t=x['guide']['today']
    for a,b in rs:
        if b in t: continue
        assert t.count(a)==1,(day,a); t=t.replace(a,b)
    if t!=x['guide']['today']: x['guide']['today']=t; x['u']=NOW; print(day,len(t.replace(chr(10),'')))
json.dump(d,open(P,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
