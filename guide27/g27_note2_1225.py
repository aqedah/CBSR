# -*- coding: utf-8 -*-
"""부록 '날마다 읽는 해설'을 새 '오늘의 흐름'에 따라 더 자세히 다시 씀.
12-25 18:35 목사님: "부록의 해설은 더 자세히 풀어서 넣어도 되겠습니다. … 새로 짠 가이드북 **오늘의 흐름** 플롯에 따라 해설을 다시 작성하세요."
12-25 19:07 "650자는 좀 기네요. 500-550자 안팎으로" · 19:12 "점검.md의 플롯, 신학, 적용을 해설도 따라가게"(docs/gemini_plot_1225/결과.md). 제미나이 검토 자료는 docs/gemini_note_1225/.
글: guide27/note/<달>.txt ("## 날번호" 다음 줄부터 문단). '하나님은 …분입니다' 끝 문장은 앞 해설의 것을 그대로 붙임(글에 직접 적으면 그것을 씀).
흐름의 장면 차례대로 쓰고, 표시·찾기·더 깊이의 답과 흐름 끝 물음의 답이 글 안에 있게 함. 하루 세 문단, 끝 문장까지 500–550자(12-25 19:07 목사님).
python3 g27_note2_1225.py 01 [back] [-n]   예전 값 qt[날].old1225note, 따옴표 인용은 바로 뒤 장절의 개역개정과 대조"""
import json,os,re,sys,time,gzip,base64
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); QF=R+'/app/site_src/guide_qt.json'
s=open(R+'/guide27/g27_christ2_1224.py',encoding='utf-8').read()
exec(s[s.index("K='창 출"):s.index('C={}; miss=[]')])   # refs(): 장절을 개역개정에서 찾음
raw=open(QF,encoding='utf-8').read(); D=json.loads(raw); q=D['qt']; n=bad=0
for m in [a for a in sys.argv[1:] if a.isdigit()]:
    for no,t in re.findall(r'^## (\d+)\n([\s\S]*?)(?=^## |\Z)',open(R+f'/guide27/note/{m}.txt',encoding='utf-8').read(),re.M):
        x=q[no]; t=t.strip()
        if 'back' in sys.argv:
            if 'old1225note' in x: x['note']=x.pop('old1225note'); x['u']=int(time.time()*1000); n+=1
            continue
        old=x.get('old1225note',x['note']); g=re.search(r'(?:^|[.?!"”)] )([^.?!]*분입니다\.|하나님은 [^.?!]*이십니다\.)\s*$',old)
        if not re.search(r'(분입니다|이십니다)\.$',t): t+='\n'+g.group(1).strip()
        assert t.count('"')%2==0,no
        for w in re.finditer(r'"([^"]+)"',t):   # 인용마다 그 뒤에 처음 나오는 장절과 대조
            r=re.search(r'\([^()]*\d+:[^()]*\)',t[w.end():])
            if not r or w.group(1) not in ' '.join(x[2] for x in refs(int(no),r.group(0))): bad+=1; print('인용',no,w.group(1),r and r.group(0))
        for w in re.findall(r'\([^()]*\d+:[^()]*\)',t):
            if not refs(int(no),w): bad+=1; print('장절',no,w)
        if '-n' in sys.argv: print(no,len(t)-len(g.group(1) if g else ''))
        if x['note']!=t: x.setdefault('old1225note',x['note']); x['note']=t; x['u']=int(time.time()*1000); n+=1
if bad: sys.exit(f'맞지 않는 곳 {bad} — 넣지 않음')
if '-n' not in sys.argv: open(QF,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
print('고친 날',n)
