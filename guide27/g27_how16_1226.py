# -*- coding: utf-8 -*-
"""12-26 11:06 목사님: "이 책을 쓰는 법의 샘플은 1/16으로 해보세요." → 1월 권 쓰는 법 견본을 13일에서 16일로, 손글씨 보기도 새로. 되돌리기는 git."""
import json,os,time
Q=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); f=D['qt']['f1']
f['howno']=16
f['hwk']='\n'.join(['39:21 여호와께서 요셉과 함께 하시고 그에게 인자를 더하사','감옥에 내려간 날에도 하나님은 요셉을 떠나지 않으셨다. 나도 이 말씀을 붙들고 싶다.'])
f['hw']='\n'.join(['듣지 않았고, 함께 있지도 않았다(39:10).',
 '아무도 없는 집에서도 그 앞에서 죄를 지을 수 없는 분(39:9). / 꿈을 풀어 편안한 대답을 하시는 분(41:16).',
 '종일 때도 옥에 있을 때도 함께하시는 분이시다. / 앞으로 하실 일을 꿈으로 보이시고, 그 뜻도 알게 하셨다.',
 '잘될 때. 일이 풀리면 내가 잘해서 된 줄 안다. / "오늘 발표가 잘 끝난 것도 하나님이 도우신 덕분입니다."',
 '하나님, 요즘 일이 잘 풀리니 기도가 짧아졌습니다. 잘될 때에도 주님을 먼저 찾게 하소서.'])
f['_u']=int(time.time()*1000)
open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
