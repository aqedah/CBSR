# 2026-12-24 목사님 "지금 버전을 최종으로 두고 원칙을 만드세요. 그리고 1월달 전부 변경하세요."
#  1–31일의 흐름·표시·본문 관찰·오늘 만난 하나님·적용·기도·성경 전체로를 하루 두 쪽 작성 원칙으로 새로 씀.
#  원칙: docs/CBSR_2027_하루두쪽_작성원칙_2026-12-24.md, 글: guide27/jan/*.py
#  표시할 말과 큰따옴표 인용은 app/bible.b64(개역개정)와 대조하고 어긋나면 멈춤.
#  예전 값은 qt[날].old1224m. `-n` 살피기만, `-v` 가리키는 절까지 찍기, `back` 되돌림.
import json,sys,os,re,gzip,base64,time
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); QT=f'{R}/app/site_src/guide_qt.json'
sys.path.insert(0,f'{R}/guide27/jan')
import d01_10,d11_20,d21_31
D={**d01_10.D,**d11_20.D,**d21_31.D}; assert sorted(D)==list(range(1,32))
K='창 출 레 민 신 수 삿 룻 삼상 삼하 왕상 왕하 대상 대하 스 느 에 욥 시 잠 전 아 사 렘 애 겔 단 호 욜 암 옵 욘 미 나 합 습 학 슥 말 마 막 눅 요 행 롬 고전 고후 갈 엡 빌 골 살전 살후 딤전 딤후 딛 몬 히 약 벧전 벧후 요일 요이 요삼 유 계'.split()
B=json.loads(gzip.decompress(base64.b64decode(open(f'{R}/app/bible.b64').read())))
def vs(no,t):
    own=0 if no<20 else 1; out=[]
    for m in re.finditer(r'(?:([가-힣]{1,2}) )?(?<![\d:])(\d+):(\d+(?:(?:[–-]|, )\d+(?!:))*)',t):
        b=K.index(m[1]) if m[1] in K else own
        for r in m[3].split(', '):
            x=[int(k) for k in re.split('[–-]',r)]
            for i in range(x[0],x[-1]+1): out.append((f'{K[b]} {m[2]}:{i}',B[b][int(m[2])-1][i-1]))
    return out
def josa(no,t):
    for m in re.finditer(r'(\d)\)?(을|를|과|와|은|는|이|가)(?=[ ,.])',t):
        n=m[1]; bat=n in '013678'
        if '(' in t[max(0,m.start()-12):m.start()+1] and ')' in m[0]: continue
        if (m[2] in '을과은이')!=bat: print('조사',no,t[max(0,m.start()-8):m.end()])
    for m in re.finditer(r'([가-힣])\]\](을|를|과|와|은|는|이라|라)(?=[ (,.])',t):
        bat=(ord(m[1])-0xAC00)%28>0
        if m[2] in('을','를','과','와','은','는') and (m[2] in '을과은')!=bat: print('조사',no,m[0])
def bare(t): return re.sub(r'\[\[[wo]|\]\]','',t)
RAW=open(QT,encoding='utf-8').read(); q=json.loads(RAW); X=q.get('qt',q); now=int(time.time()*1000); n=0
def grab(x): v=x['v27']; return dict(today=x['guide']['today'],word=x['guide'].get('word'),q=x['obs']['q'],christ=x['obs']['christ'],marks=v['marks'],find=v['find'],link=v['link'],god=v['god'],apply=x['apply'],pray=x['pray'])
def put(x,s):
    v=x['v27']; x['guide']['today']=s['today']; x['guide']['word']=s['word']; x['obs']['q']=s['q']; x['obs']['christ']=s['christ']
    for k in ('marks','find','link','god'): v[k]=s[k]
    x['apply']=s['apply']; x['pray']=s['pray']
# 책머리 1/13 견본의 손글씨와 다섯 갈래 보기(1/5 약속)
F1=dict(hwk='32:30 내가 하나님과 대면하여 보았으나 내 생명이 보전되었다\n형보다 하나님을 먼저 만났다. 나도 그 순서를 지키고 싶다.',
  hw='달려와서 안고 입맞추고 함께 울었다(33:4).\n형도 나를 기뻐하며 맞아 주었다(33:10). / 하나님이 먼저 은혜를 주셨기 때문이다.\n복을 주시는 분이시다. / 매달리는 야곱에게 이스라엘이라는 새 이름을 주셨다.\n동생 ○○ / "설에 말을 심하게 해서 미안해. 네가 보고 싶었어."\n하나님, 연락할 생각만 해도 겁이 납니다. 오늘 밤 주님께 먼저 매달립니다. 먼저 다가갈 용기를 주소서.',
  whole='인용|뒤의 성경이 이 본문의 말을 그대로 가져다 씁니다. 누가, 왜 이 말을 집었는지 봅니다.|1/1 창 2:24 → 엡 5:31–32\n약속|여기서 하신 약속이 어디서 이루어지는지 봅니다. 약속과 이루어짐 사이의 시간도 봅니다.|1/5 창 13:15 → 갈 3:16\n주제|같은 주제가 성경 전체에서 어떻게 이어지고 자라는지 봅니다.|1/4 바벨 → 행 2:11 오순절\n모형|이 사람이나 이 일이 뒤에 오실 그리스도를 미리 보입니다. 닮은 점과 다른 점을 함께 봅니다.|1/23 유월절 양 → 고전 5:7\n성취|뒤의 성경이 이 본문의 말씀이 이루어졌다고 밝힙니다. 무엇이 누구에게서 이루어졌는지 봅니다.|2/10 레 25:10 희년 → 눅 4:18')
f1=X['f1']
# 12-25: 목사님 말씀으로 여러 날을 다시 고쳤으므로(g27_day*_1225.py) 이 스크립트로 다시 넣거나 되돌리지 않음. 살피기(-n)만 됨
if '-n' not in sys.argv: sys.exit('1월 글은 guide_qt.json이 최신입니다. 이 스크립트로 덮지 마세요(-n 살피기만).')
if sys.argv[1:]==['back']:
    if 'old1224m' in f1: f1.update(f1.pop('old1224m')); n+=1
    for d in D:
        x=X[str(d)]
        if 'old1224m' in x: put(x,x.pop('old1224m')); x['u']=now; n+=1
else:
    for d,e in D.items():
        if d in (2,5,6): continue   # 12-25: 흐름은 새 원칙으로 다시 썼고 2·5·6일은 g27_day2·5·6_1225.py가 맡음. 여기 적힌 옛 흐름(today)은 쓰지 않음
        x=X[str(d)]; old=x.get('old1224m') or grab(x)
        for tool,t,w,r in e['m']:
            assert re.search(r'\{[^}]+\}',t) and t.endswith('.'),(d,t)
            assert w in ' '.join(b for _,b in vs(d,r)),(d,w,r)
            assert r.split(':')[0]+':' in t,(d,t)
        s=dict(today=x['guide']['today'],word=e.get('word') or old['word'],q=e['q'],christ=e['christ'] or old['christ'],
          marks=[{'tool':a,'text':b} for a,b,_,_ in e['m']],find=e['find'],link=e['link'],
          god=[e['gr'],f"**{e['g1']}** **→ {e['g2']}**"],apply=f"{e['a']} **{e['b']}** **→ {e['c']}**",pray=e['pray'])
        mine=s['q']+s['find']+s['link']
        assert '[[w' in mine and '[[o' in mine,(d,'표시가 나의 묵상에 안 쓰임')
        for k in ('today','q','christ','find','link','apply','pray'):
            for m in re.findall(r'"([^"]+)"',s[k]):
                assert m in ' '.join(b for _,b in vs(d,' '.join([s[k]]))) or m in ' '.join(b for _,b in vs(d,s['q']+s['link'])),(d,k,m)
            josa(d,s[k])
        for u in s['today'].split('\n'): assert not re.search(r'까요\?\([^)]*\) [^.?]*까요\?',u),(d,'물음이 연달아')
        assert s['today'].count('까요?')<=2,(d,'물음 수'); assert len(s['christ'])<=131,(d,len(s['christ']))
        if '-v' in sys.argv:
            print(f"\n=== {d} {e['core']}")
            for k in ('today','q','find','link','god','apply','christ'):
                t=s[k] if k!='god' else f"{e['g1']}({e['gr']}) → {e['g2']}"; print(k,'|',bare(t))
            seen=set()
            for r,b in vs(d,s['today']+' '+e['gr']+' '+e['g2']):
                if r not in seen: seen.add(r); print('   ',r,b[:95])
            print('답',e['ans'])
        if '-n' not in sys.argv and grab(x)!=s:
            x.setdefault('old1224m',old); put(x,s); x['u']=now; n+=1
if sys.argv[1:]==[] and any(f1[k]!=F1[k] for k in F1):
    o=f1.setdefault('old1224m',{}); [o.setdefault(k,f1[k]) for k in F1]; f1.update(F1); n+=1
if '-n' not in sys.argv and n: open(QT,'w',encoding='utf-8').write(json.dumps(q,ensure_ascii=False,indent=1)+('\n' if RAW.endswith('\n') else ''))
print('바꾼 날',n)
