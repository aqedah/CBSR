# 2026-12-24 목사님 "원칙에 따라 1-12월 모두 점검하세요": 1월 여섯 날(7·10·12·20·26·30)과 32–365일의 obs.christ를 원칙대로 새로 씀.
#  원칙: https://claude.ai/artifact/A5civBiHVDzio7ZkSZKYy9 — 그날 본문의 핵심에서 출발, 둘을 묶는 고리가 보이게, 예수님이 하신 일로 맺음, 찾기 답은 미리 말하지 않음, 두세 문장.
#  글은 guide27/christ/a…h.txt (날|갈래|글). 책 이름 없는 장절은 그날 책. 큰따옴표 인용은 app/bible.b64(개역개정)와 대조하고 어긋나면 멈춤.
#  2–12권 책머리(8쪽·15쪽)에도 '성경 전체로' 설명을 넣음. 지면에 나오는 날은 guide.html WH3TO.
#  예전 값은 qt[날].old1224b, qt.f2–f12.old1224b. `back` 으로 되돌림, `-v` 로 장절 글을 찍음, `-n` 이면 살피기만.
import json,sys,time,os,re,gzip,base64,glob
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); QT=f'{R}/app/site_src/guide_qt.json'
K='창 출 레 민 신 수 삿 룻 삼상 삼하 왕상 왕하 대상 대하 스 느 에 욥 시 잠 전 아 사 렘 애 겔 단 호 욜 암 옵 욘 미 나 합 습 학 슥 말 마 막 눅 요 행 롬 고전 고후 갈 엡 빌 골 살전 살후 딤전 딤후 딛 몬 히 약 벧전 벧후 요일 요이 요삼 유 계'.split()
F='창세기 출애굽기 레위기 민수기 신명기 여호수아 사사기 룻기 사무엘상 사무엘하 열왕기상 열왕기하 역대상 역대하 에스라 느헤미야 에스더 욥기 시편 잠언 전도서 아가 이사야 예레미야 예레미야애가 에스겔 다니엘 호세아 요엘 아모스 오바댜 요나 미가 나훔 하박국 스바냐 학개 스가랴 말라기 마태복음 마가복음 누가복음 요한복음 사도행전 로마서 고린도전서 고린도후서 갈라디아서 에베소서 빌립보서 골로새서 데살로니가전서 데살로니가후서 디모데전서 디모데후서 디도서 빌레몬서 히브리서 야고보서 베드로전서 베드로후서 요한일서 요한이서 요한삼서 유다서 요한계시록'.split()
KIND='인용 약속 주제 모형 성취'.split()
PLAN={p['no']:p for p in json.loads(re.search(r'const PLAN=(\[.*?\]);',open(f'{R}/app/site_src/guide.html',encoding='utf-8').read(),re.S)[1])}
B=json.loads(gzip.decompress(base64.b64decode(open(f'{R}/app/bible.b64').read())))
def refs(no,t):
    own=F.index(PLAN[no]['t'].split(' ')[0]); out=[]
    for m in re.finditer(r'\(([^()]*\d+:\d[^()]*)\)|(?<![\d:])(\d+:\d+(?:[–, ]+\d+)*)',t):
        b=own
        for part in (m[1] or m[2]).split(';'):
            r=re.fullmatch(r'\s*(?:([가-힣]+) )?(\d+):([\d–, ]+?)\s*',part); assert r,(no,part)
            if r[1]: b=K.index(r[1])
            v=[]
            for a in r[3].split(','):
                x=[int(k) for k in re.findall(r'\d+',a)]; v+=range(x[0],x[-1]+1)
            out.append((b,f'{K[b]} {r[2]}:{r[3]}',' '.join(B[b][int(r[2])-1][i-1] for i in v)))
    return out
C={}; miss=[]
# gem*.txt 는 제미나이 검토를 받아 고친 글(같은 날이면 앞의 글을 대신함)
for p in sorted(glob.glob(f'{R}/guide27/christ/?.txt'))+sorted(glob.glob(f'{R}/guide27/christ/gem*.txt')):
    for l in open(p,encoding='utf-8'):
        no,k,t=l.rstrip('\n').split('|',2); no=int(no); assert (no not in C or '/gem' in p) and k in KIND,(no,k)
        rs=refs(no,t); tx=' '.join(x[2] for x in rs)
        for w in re.findall(r'"([^"]+)"',t): assert w in tx,(no,w,tx)
        assert len(t)<=128,(no,len(t))
        if {x[0]<39 for x in rs}!={True,False}: miss.append(no)
        if '-v' in sys.argv: print(no,k,t,*(f'\n   {b} {c}' for _,b,c in rs))
        C[no]=(k,t,rs)
assert set(C)=={7,10,12,18,20,26,30}|set(range(32,366)); assert not miss,(miss,'구약과 신약이 함께 있어야 함')
# 15쪽 다섯 갈래의 보기: 그 달의 날에서, 그 달에 없는 갈래는 가장 가까운 날에서
def example(q,k):
    ds=[n for n,(kk,_,rs) in C.items() if kk==k and n>31]; mid=[n for n in PLAN if PLAN[n]['m']==q]; mid=sorted(mid)[len(mid)//2]
    n=min(ds,key=lambda n:(PLAN[n]['m']!=q,abs(n-mid))); rs=C[n][2]
    o=next(x[1] for x in rs if x[0]<39); w=next(x[1] for x in rs if x[0]>=39)
    return f"{PLAN[n]['m']}/{PLAN[n]['d']} {o} → {w}"
raw=open(QT,encoding='utf-8').read(); d=json.loads(raw); q=d.get('qt',d); now=int(time.time()*1000); back='back' in sys.argv; n=0
def put(x,o,key,v,stamp):
    global n
    old=x.setdefault('old1224b',{})
    if back:
        if key in old:
            pv=old.pop(key); n+=1; x[stamp]=now
            if pv is None: o.pop(key,None)
            else: o[key]=pv
    elif o.get(key)!=v: old.setdefault(key,o.get(key)); o[key]=v; x[stamp]=now; n+=1
    if not old: x.pop('old1224b')
for no,(k,t,_) in C.items(): x=q[str(no)]; put(x,x['obs'],'christ',f'{k} {t}','u')
for i in range(2,13) if back else ():   # 책머리 설명·보기는 이제 g27_kind_1224.py 가 넣음
    x=q[f'f{i}']; W=[l.split('|') for l in q['f1']['whole'].split('\n')]
    for key in ('hcalL','whlead','whdiff'): put(x,x,key,q['f1'][key],'_u')
    put(x,x,'whole','\n'.join('|'.join([a,b,example(i,a)]) for a,b,_ in W),'_u')
if '-n' not in sys.argv:
    ind=1 if '\n ' in raw[:200] else None
    open(QT,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=ind,separators=None if ind else (',',':'))+('\n' if raw.endswith('\n') else ''))
print('고친 칸',n); print(q['f2'].get('whole')); print(q['f11'].get('whole'))
