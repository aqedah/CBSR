# 2026-12-23 '성경 읽기' 표시: 질문이 다발로 나오지 않게 32–365일을 '~인지 …에서 찾아 …하세요' 한 문장으로 바꿈.
#  목사님: "이런식으로 질문을 남기지 마세요 … 핵심으로 남기고 싶은 것은 질문으로 처리하세요."
#  → 하루에 핵심 하나만 질문(아이러니·전환·대조가 있으면 그것, 없으면 대표 표시). 1–31일은 g27_ans_1223.py에서 손으로 고침.
#  예전 값은 qt[날].old1223. `python3 guide27/g27_marks_1223.py back` 으로 되돌림.
import json,re,sys,time,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); QT=f'{R}/app/site_src/guide_qt.json'
ADJ={'다릅':'다른','어떠합':'어떠한','같습':'같은','작습':'작은','아닙':'아닌','낫습':'나은','어떻습':'어떠한','가득합':'가득한'}
VERB_IP=('묶입','움직입','쓰입')   # '이다'가 아닌 -입니까
NOUN=set('''일 사람 아들들 분 까닭 진 모세 정탐꾼들 아론 발람 것 말 아간 갈렙 나누기 도피성 여호수아 서술자 백성 보아스 사무엘 다곤 사울 여인들 다윗 집 사람들 지혜 안 솔로몬 마음 말씀 엘리사 기름 요아스 이스라엘 지파들 전체 노래 방백들 유다 왕 웃시야 편지 아몬 조서 족장들 에스라 하나님 느헤미야 에스더 날 욥 28장 엘리후 1–2편 8편 이 32편 49편 57편 시인 아삽 84편 103편 포로들 139편 아버지 젊은이 잠언 아굴 이사야 경고 랍사게 종 이름 선지자 두루마리 예레미야 나라들 영광 선지자들 아름다움 문 통치자들 나라 다니엘 영 에돔 요나 그날 예수님 소리 제자들 백부장 소식 여자 그 자매 계명 복음 교회 바울 이야기 8장 사랑 주님 우리 복 됨 베드로 요한 하늘 재앙 바벨론'''.split())
PR={'?! 아이러니':0,'▲ 전환':1,'¿ 수사적 질문':1,'⇔ 대조':2}
FIX={(191,2):'다윗이 139:7에서 묻는 두 물음에 {물결 밑줄}을 그으세요.',
     (193,2):'1:10과 1:20에서 각각 누가 무엇을 하는지 찾아 {물결 밑줄}을 그으세요.',
     (73,2):'땅 나누기의 마지막에 누가 땅을 받는지 19:49–50에서 찾아 {물결 밑줄}을 그으세요.',
     (259,2):'나라를 끝내 누가 얻는지 7:14, 18, 22, 27에서 "나라를 얻"과 "나라"를 찾아 {형광펜}으로 칠하세요.',
     (329,2):'8장에 무엇이 가득한지 8:2, 4, 9, 14, 16, 26에서 "영"과 "성령"을 찾아 {동그라미} 쳐보세요.',
     (244,2):'아름다움을 누가 주었는지 16:9–14에서 "내가"와 "내가 네게 입힌 영화로"를 찾아 {동그라미} 쳐보세요.'}
isq=lambda t:'?' in t.replace('?!','')
def nun(w):
    for a,b in ADJ.items():
        if w.endswith(a): return w[:-len(a)]+b+'지'
    if w.endswith('습'): return w[:-1]+'는지'
    c=ord(w[-1])-0xAC00
    if c%28!=17: return None
    if w[-1]=='입' and not w.endswith(VERB_IP): return w[:-1]+'인지'
    return w[:-1]+chr(0xAC00+c-17)+'는지'
def topic(h):
    if len(re.findall(r'고,',h)): return h
    def f(w):
        m=re.fullmatch(r'(.+)([은는])',w)
        if not m or m[1] not in NOUN: return w
        s=m[1]
        if s=='그': return '그가'
        return s+('이' if (ord(s[-1])-0xAC00)%28 else '가')
    return ' '.join(f(w) for w in h.split(' '))
def conv(t):
    q=[m.start() for m in re.finditer(r'\?(?!!|\*)',t)]
    if len(q)!=1: return None
    a,b=t[:q[0]],t[q[0]+1:]; m=re.search(r'(\S+?)니까$',a)
    if not m or not b.startswith(' ') or '. ' in a: return None
    n=nun(m[1]); return n and topic(a[:m.start()])+n+b
def main():
    raw=open(QT,encoding='utf-8').read(); d=json.loads(raw); q=d.get('qt',d); now=int(time.time()*1000); n=0; days=set()
    back=len(sys.argv)>1 and sys.argv[1]=='back'
    for no in range(32,366):
        x=q[str(no)]; M=x['v27']['marks']
        if back:
            o=x.get('old1223',{})
            for p in [p for p in o if p.startswith('v27.marks')]: M[int(p.split('.')[2])]['text']=o.pop(p); n+=1; days.add(no)
            if 'old1223' in x and not o: x.pop('old1223')
            continue
        Q=[i for i,m in enumerate(M) if isq(m['text'])]
        if len(Q)<2: continue
        k=min(Q,key=lambda i:(PR.get(M[i]['tool'],5),not M[i].get('rep'),i))
        for i in Q:
            if i==k: continue
            new=FIX.get((no,i+1)) or conv(M[i]['text']); assert new and not isq(new),(no,i,M[i]['text'])
            x.setdefault('old1223',{}).setdefault(f'v27.marks.{i}.text',M[i]['text']); M[i]['text']=new; n+=1; days.add(no)
    for k in days: q[str(k)]['u']=now
    ind=1 if '\n ' in raw[:200] else None
    out=json.dumps(d,ensure_ascii=False,indent=ind,separators=None if ind else (',',':'))
    open(QT,'w',encoding='utf-8').write(out+('\n' if raw.endswith('\n') else ''))
    print('고친 표시',n,'날',len(days))
if __name__=='__main__': main()
