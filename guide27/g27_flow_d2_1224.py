# -*- coding: utf-8 -*-
"""1월 2일 '오늘의 흐름'을 본문 차례(3→4→5장)대로 다시 씀 (12-24 목사님 세부검토)
예전 글: "그때마다 하나님이 먼저 찾아오십니다"라고 했으나 5장에는 그런 일이 없고, 5:5 뒤에 3:9로 되돌아갔음.
python3 g27_flow_d2_1224.py [back]   예전 값은 qt['2'].old1224f"""
import json,os,sys,time
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
NEW=('뱀은 여자에게 "결코 죽지 아니하리라"고 합니다(3:4). 열매를 먹은 두 사람은 나무 사이에 숨습니다(3:8). 하나님은 숨은 사람을 부르십니다(3:9).\n'
'동산 밖에서는 가인이 동생을 죽입니다(4:8). 벌을 받은 가인은 자기도 죽임을 당할까 두려워합니다. 하나님은 그에게 무엇을 주셨을까요?(4:15)\n'
'5장에서는 이름마다 같은 말로 끝나다가 에녹에게서 끊깁니다. 에녹에게는 무슨 일이 있었을까요?(5:24) 뱀의 말이 맞았는지 차례로 읽어 보세요.')
raw=open(F,encoding='utf-8').read(); D=json.loads(raw); q=D['qt']['2']
if 'back' in sys.argv:
    q['guide']['today']=q.pop('old1224f')
else:
    q.setdefault('old1224f',q['guide']['today']); q['guide']['today']=NEW
q['u']=int(time.time()*1000)
ind=1 if raw.startswith('{\n ') else None
open(F,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=ind,separators=None if ind else (',',':'))+('\n' if raw.endswith('\n') else ''))
print(len(NEW))
