# -*- coding: utf-8 -*-
"""권 끝 부록 '날마다 읽는 해설' (12-24 목사님 카드 "해설만 싣기": 지면에서 뺀 해설 note를 미주처럼).
해설 글은 qt[날].note 그대로 쓰고, 여기서는 책머리 '나의 묵상' 설명에 해설을 언제 보는지만 더함.
쪽 짜임은 guide.html의 NOTE27(권마다 한 쪽에 며칠씩)·pNote.
  python3 g27_notes_1224.py [back]"""
import json,os,sys,time
F=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/site_src/guide_qt.json')
raw=open(F,encoding='utf-8').read(); D=json.loads(raw); o=D['qt']['f0']; back='back' in sys.argv
A=('내 기도를 쓴 다음에 **함께 드리는 기도**를 읽습니다.','내 기도를 쓴 다음에 **함께 드리는 기도**를 읽고, 책 끝 부록의 **해설**과 견주어 봅니다.')
a,b=A[::-1] if back else A
if b not in o['steps27']:
    assert o['steps27'].count(a)==1; o['steps27']=o['steps27'].replace(a,b); o['_u']=int(time.time()*1000)
    open(F,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else '')); print('고침')
