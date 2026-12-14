# 12-15 1권을 3단계 틀로 바꾼 뒤, 오늘의 흐름을 목사님이 12-14 밤에 주신 원칙으로 다시 씀.
#  원칙: 요약이 아니라 줄기(긴장과 해소, 감싸는 구조) · 주어는 하나님 · 강조점은 장절과 함께 그대로 말함 ·
#        흐름에 물음표 물음을 넣지 않음 · 필요하면 문단을 나눔(원고에서는 줄바꿈) · 맺는 말만 "…따라가 보세요/읽어 보세요".
#  흐름의 강조점은 그날 ② 표시와 ③ 찾기·잇기가 가리키는 곳과 같게 잡음. 장절은 개역개정(app/bible.b64)으로 확인.
#  예전 글은 qt[날].old5['guide.today']에 남김(g27_frame3_1215.py back 으로 함께 되돌아감).
import json,time,copy,sys
P='../app/site_src/guide_qt.json'
FLOW={}
exec(open('g27_flow3_data.py',encoding='utf-8').read())
if __name__=='__main__':
    d=json.load(open(P,encoding='utf-8')); q=d['qt']; NOW=int(time.time()*1000); n=0
    for day,txt in FLOW.items():
        x=q[str(day)]
        if x['guide']['today']==txt: continue
        assert '?' not in txt, day
        o=x.setdefault('old5',{})
        if 'guide.today' not in o: o['guide.today']=x['guide']['today']
        x['guide']['today']=txt; x['u']=NOW; n+=1
    json.dump(d,open(P,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print('흐름을 바꾼 날:',n,'· 지금까지',len(FLOW),'일')
