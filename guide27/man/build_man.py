# 206일부터의 하루 원고를 app/site_src/guide_qt.json에 넣음. 사용: python3 guide27/man/build_man.py m07 [m08 …]
#  칸: s 제목, t 오늘의 흐름(물음 최대 2, 연달아 두지 않음), w 말뜻, sc 장면, m 표시 둘, g (성품 구절, 물음), f 찾기, l 잇기, a 적용, G 성품 한 문장, n 해설(앱), p 기도, h 찬송(장, 제목, 까닭), x 성경 전체로(앱)
#  겹따옴표 안 인용은 개역개정과 글자 그대로 대조하고, 흐름 규칙(길이·물음 수)도 살핌. 인용이 다르면 가장 가까운 절을 보여 줌
import sys,re,json,time,importlib,os,difflib
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'..','..'); sys.path[:0]=[H,os.path.join(H,'..','ax2')]
import axlib
B=axlib.bible(); BK=axlib.BK; NMF=[]
Q=os.path.join(R,'app','site_src','guide_qt.json'); J=json.load(open(Q,encoding='utf8')); qt=J['qt']
S=open(os.path.join(R,'app','site_src','guide.html'),encoding='utf8').read(); PLAN={p['no']:p for p in json.loads(re.search(r'const PLAN=(\[.*?\]);',S,re.S)[1])}
FULL='창세기 출애굽기 레위기 민수기 신명기 여호수아 사사기 룻기 사무엘상 사무엘하 열왕기상 열왕기하 역대상 역대하 에스라 느헤미야 에스더 욥기 시편 잠언 전도서 아가 이사야 예레미야 예레미야애가 에스겔 다니엘 호세아 요엘 아모스 오바댜 요나 미가 나훔 하박국 스바냐 학개 스가랴 말라기 마태복음 마가복음 누가복음 요한복음 사도행전 로마서 고린도전서 고린도후서 갈라디아서 에베소서 빌립보서 골로새서 데살로니가전서 데살로니가후서 디모데전서 디모데후서 디도서 빌레몬서 히브리서 야고보서 베드로전서 베드로후서 요한일서 요한이서 요한삼서 유다서 요한계시록'.split()
nz=lambda s:re.sub(r'[\s,.·!?“”"\'‘’]','',s)
def day_books(no):
    out=[]
    for part in PLAN[no]['t'].split('·'):
        m=re.match(r'\s*(\S+) (\d+)(?:–(\d+))?[장편]',part); out.append((FULL.index(m[1]),int(m[2]),int(m[3] or m[2])))
    return out
bad=0
for mod in [a for a in sys.argv[1:] if a!='-n']:
    D=importlib.import_module(mod).D
    for no,d in D.items():
        d['t']=re.sub(r'  +',' ',re.sub(r'(?<=\.)(?=[가-힣])|(?<=\)\.)(?=\d+장)|(?<=\?)(?=[가-힣])|(?<=\d\))(?=[가-힣]+ )(?<=\?\(\d\d:\d\d\))',' ',d['t'])).replace(' \n','\n')
        bs=day_books(no); day=[(b,c,v+1,x) for b,c0,c1 in bs for c in range(c0,c1+1) for v,x in enumerate(B[b][c-1])]; dt=nz(''.join(x for *_,x in day))
        allt=' '.join([d['t'],d['w'],*[m[1] for m in d['m']],*d['g'],d['f'],d['l'],d['a'],d['n'],d['x'],d['h'][2]])
        for q in re.findall(r'"([^"]+)"',allt):
            for part in q.split('…'):
                k=nz(part)
                if k and k not in dt:
                    ok=False
                    for m in re.finditer(r'([가-힣]{1,2}) (\d+):(\d+)(?:[–-](\d+))?',allt):
                        if m[1] in BK:
                            vs=B[BK[m[1]]][int(m[2])-1]; ok|=k in nz(' '.join(vs[int(m[3])-1:int(m[4] or m[3])]))
                    if not ok:
                        bad+=1; nr=max(day,key=lambda v:difflib.SequenceMatcher(None,k,nz(v[3])).find_longest_match(0,len(k),0,len(nz(v[3]))).size); print(f'  [{no}] 인용 다름: {part}\n        {nr[1]}:{nr[2]} {nr[3]}')
        for m in re.finditer(r'(?<![가-힣] )(?<!\d)(\d+):(\d+)(?:[–-](\d+))?',allt):          # 그날 본문에 없는 장절
            pre=allt[max(0,m.start()-4):m.start()]
            bk=re.search(r'([가-힣]{1,2}) $',pre)
            if bk and bk[1] in BK: b=BK[bk[1]]
            else: b=next((b for b,c0,c1 in bs if c0<=int(m[1])<=c1),bs[0][0])
            try: B[b][int(m[1])-1][int(m[3] or m[2])-1]
            except IndexError: bad+=1; print(f'  [{no}] 없는 절 {m[0]}')
        n=len(d['t']); k=d['t'].count('?'); w=''
        if n>345: w+=' 흐름이 김'
        if k!=2: w+=' 물음 수'
        if re.search(r'\?\([^)]*\)\s*[^.?]*\?',d['t']): w+=' 물음이 연달아'
        if len(d['w'])>105: w+=' 말뜻이 김'
        print(no,n,k,w)
        looks=[{'ck':True,'tool':m[0],'text':re.sub(r'\{[^}]*\}[^.]*\.?$','',m[1]).strip()} for m in d['m']]
        qt[str(no)]={**({'old_first':{k:v for k,v in qt[str(no)].items()}} if str(no) in qt and 'old_first' not in qt[str(no)] and no==349 else ({'old_first':qt[str(no)]['old_first']} if str(no) in qt and 'old_first' in qt[str(no)] else {})),
          'sub':d.get('s') or PLAN[no]['sub'],'guide':{'today':d['t'],'word':d['w'],'find':' '.join(m[0] for m in d['m'])},
          'obs':{'q':d['f'],'christ':d['x'],'pair':[]},
          'apply':d['a'],'note':d['n']+' '+d['G'],'god':d['G'],'pray':d['p']+' 예수님의 이름으로 기도합니다. 아멘.',
          'v27':{'scenes':d['sc'],'marks':[{'tool':m[0],'rep':i==0,'text':m[1]} for i,m in enumerate(d['m'])],'looks':[],'god':list(d['g']),'find':d['f'],'link':d['l'],'start':''},
          'hymn':{'no':d['h'][0],'t':d['h'][1],'why':d['h'][2]},'u':int(time.time()*1000)}
print('고칠 곳',bad)
if '-n' not in sys.argv:                                                    # 통독표에 제목이 빈 날은 두 곳에 같이 채움
    GP=os.path.join(R,'app','site_src','guide.html'); g=open(GP,encoding='utf8').read()
    for mod in [a for a in sys.argv[1:] if a!='-n']:
        for no,d in importlib.import_module(mod).D.items():
            if d.get('s') and not PLAN[no]['sub']:
                g,k=re.subn(r'(\{"no": ?%d,[^{}]*?"sub": ?)""'%no,lambda m:m[1]+json.dumps(d['s'],ensure_ascii=False),g,count=1); print('  제목',no,'넣음' if k else '못 넣음')
    open(GP,'w',encoding='utf8').write(g)
if '-n' not in sys.argv: open(Q,'w',encoding='utf8').write(json.dumps(J,ensure_ascii=False,indent=1))
