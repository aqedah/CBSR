# -*- coding: utf-8 -*-
"""1/5(창 12–14장) 롯이 바라본 땅의 표현만 '물이 넉넉'에서 '애굽 땅과 같은'으로 바꿈 (12-25 목사님).
06:08 말씀: "애굽에 대한 강조는 13장에서 롯이 바라본 땅에 대한 표현의 강조이지, 1/5 자체를 애굽에 초점을 맞추라는 이야기는 아닙니다."
그래서 하루 전체를 애굽 중심으로 바꾼 PR 116은 되돌리고 첫 표시, 관찰 한 문장, 해설 한 문장만 고침.
예전 값은 qt['5'].old1225.   python3 g27_day5_1225.py [back]"""
import json,os,sys,time,copy
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
raw=open(F,encoding='utf-8').read(); D=json.loads(raw); x=D['qt']['5']; K=('guide','obs','v27','note')
x.setdefault('old1225',{k:copy.deepcopy(x[k]) for k in K})
for k in K: x[k]=copy.deepcopy(x['old1225'][k])
def sub(s,a,b): assert s.count(a)==1,a; return s.replace(a,b)
if 'back' in sys.argv: del x['old1225']
else:
    x['v27']['marks'][0]['text']='롯이 바라본 땅이 어느 나라 땅과 같았는지 13:10에서 찾아 {물결 밑줄}을 그어 보세요.'
    x['obs']['q']=sub(x['obs']['q'],'[[w물이 넉넉]]한 땅을','[[w애굽 땅]]과 같은 땅을')
    x['note']=sub(x['note'],'물이 넉넉해서 여호와의 동산 같았지요(13:10).','여호와의 동산 같고 애굽 땅과 같았지요(13:10).')
x['u']=int(time.time()*1000); open(F,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
