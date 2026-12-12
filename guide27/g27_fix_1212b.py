# 12-12 목사님: 성품 낱말(attr) '용서하시는 하나님'을 '정결하게 하시는 하나님'으로 (37일 레 16–17장, 33일 레 4–7장)
#  까닭(12-11): 구약 제사 본문의 정결과 속죄를 '용서'로 바꿔 말하지 않음. 죄 용서는 그리스도 본문과 이음.
#  37일은 낱말이 나오는 16:30("너희를 정결하게 하리니")으로 절도 옮김. 33일은 속죄를 말하는 4:31 그대로.
#  이 칸은 작업대 원고에만 있고 지면과 앱에는 나오지 않음(앱은 app/traits/all.json과 qt_extra.js의 22가지를 따로 씀).
import json
P='../app/site_src/guide_qt.json'
d=json.load(open(P,encoding='utf-8')); qt=d['qt']; n=0
for no,old,new in (('37','용서하시는 하나님 · 17:11','정결하게 하시는 하나님 · 16:30'),('33','용서하시는 하나님 · 4:31','정결하게 하시는 하나님 · 4:31')):
    a=qt[no].get('attr')
    if a==new: continue
    assert a==old,(no,a)
    qt[no]['attr']=new; n+=1; print(no+'일 성품 낱말:',old,'→',new)
if n: json.dump(d,open(P,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
else: print('이미 반영됨')
