# 12-15 목사님: 오늘의 흐름을 "내러티브 플롯을 따라가면서 질문을 던지며 성경 본문을 직접 읽어보고 싶게" 바꿈(1권 1–84일).
#  12-14 원칙의 '흐름에 물음표 물음을 넣지 않음'을 바꾼 것. 원칙 문서: docs/CBSR_2027_오늘의흐름_작성원칙_2026-12-15.md
#  바로 앞 글(3단계 평서판)은 qt[날].old3['guide.today'], 그 앞 5단계 글은 old5에 그대로 둠.
#  쓰는 법: cd guide27 && python3 g27_flow_q_1215.py        되돌리기: python3 g27_flow_q_1215.py back
import json,time,sys,re
P='../app/site_src/guide_qt.json'
FLOW={}
exec(open('g27_flow_q_data.py',encoding='utf-8').read())
if __name__=='__main__':
    d=json.load(open(P,encoding='utf-8')); q=d['qt']; NOW=int(time.time()*1000); n=0
    back=len(sys.argv)>1 and sys.argv[1]=='back'
    for day,txt in FLOW.items():
        x=q[str(day)]
        if back:
            o=x.get('old3',{}).get('guide.today')
            if o and x['guide']['today']!=o: x['guide']['today']=o; x['u']=NOW; n+=1
            continue
        if x['guide']['today']==txt: continue
        assert re.search(r'까요\?\(\D*\d+:\d+',txt), day
        o=x.setdefault('old3',{})
        if 'guide.today' not in o: o['guide.today']=x['guide']['today']
        x['guide']['today']=txt; x['u']=NOW; n+=1
    json.dump(d,open(P,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print('되돌린 날:' if back else '흐름을 바꾼 날:',n)
