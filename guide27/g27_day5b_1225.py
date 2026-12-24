# -*- coding: utf-8 -*-
"""1/5(창 12–14장) 감수 (12-25 06:47 목사님: "감수에서 1/5는 빠진거 같네요.")
묵상이 13장에만 머물러 14장까지 닿게 함. 아브람이 하나님을 부른 이름(14:22 천지의 주재)을 오늘 만난 하나님으로.
롯이 바라본 애굽 땅(13:10)과 '양보' 적용은 그대로. 카툰은 guide_cut.js day(5).   python3 g27_day5b_1225.py [back]   예전 값 qt['5'].old1225b"""
import json,os,sys,time,copy
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
raw=open(F,encoding='utf-8').read(); D=json.loads(raw); x=D['qt']['5']; K=('guide','obs','v27','note','god','pray')
def sub(s,a,b): assert s.count(a)==1,a; return s.replace(a,b)
x.setdefault('old1225b',{k:copy.deepcopy(x[k]) for k in K})
for k in K: x[k]=copy.deepcopy(x['old1225b'][k])
if 'back' in sys.argv: del x['old1225b']
else:
    x['guide']['today']=sub(x['guide']['today'],'좋은 땅을 내준 아브람에게 무엇이 남는지 따라가 보세요.','좋은 땅도, 소돔 왕의 물품도 마다한 아브람이 누구를 믿었는지 따라가 보세요(14:22–23).')
    x['obs']['q']=sub(x['obs']['q'],'롯은 눈을 들어 [[w애굽 땅]]과 같은 땅을 바라봅니다(13:10).','롯은 눈을 들어, 함께 다녀온 [[w애굽 땅]]과 같은 땅을 바라봅니다(13:1, 10).')
    v=x['v27']
    v['marks'][1]['text']='하나님은 아브람에게 보이는 땅을 어떻게 하겠다고 하시는지 13:15에서 찾아 {동그라미} 쳐보세요.'
    v['god']=['14:22','**아브람이 "천지의 주재"라고 부른 하나님은 어떤 분이십니까?** **→ 하나님은 싸우러 간 아브람에게 무엇을 해 주셨습니까?(14:20)**']
    x['god']='하나님은 하늘과 땅의 주인이시며, 약속하신 것을 친히 주시는 분입니다.'
    x['pray']=sub(x['pray'],'약속하신 것을 친히 주시는 하나님,','하늘과 땅의 주인이신 하나님,')
    x['note']='롯은 눈을 들어 요단 들판을 봅니다. 여호와의 동산 같고, 아브람과 함께 다녀온 애굽 땅과 같았지요(13:1, 10). 롯은 그 땅을 골랐고, 그의 장막은 소돔까지 옮겨 갑니다(13:12). 아브람은 먼저 고르지 않았습니다. 그러자 하나님이 아브람에게 "너는 눈을 들어 너 있는 곳에서" 동서남북을 바라보라고 하십니다(13:14). 뒤에 소돔 왕이 물품을 가지라고 하지만, 아브람은 실 한 오라기도 받지 않습니다(14:21–23). 그가 믿는 하나님은 천지의 주재, 곧 하늘과 땅의 주인이시기 때문입니다(14:22). 우리가 가진 것도 모두 그 하나님이 주셨지요. '+x['god']
x['u']=int(time.time()*1000); open(F,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
