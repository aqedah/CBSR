# 가이드북 12권(1–365일)과 부록 감수 묶음을 달마다 한 파일로 만듦.
# 먼저 app/site_src를 127.0.0.1:8765로 띄우고 dump.js를 돌려 dump.json을 만든 뒤: python3 make.py dump.json 출력폴더
import json,re,sys,os,datetime
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'); sys.path.insert(0,os.path.join(R,'guide27','ax2'))
import axlib
B=axlib.bible(); BK=axlib.BK; D=json.load(open(sys.argv[1])); OUT=sys.argv[2]
Q=json.load(open(os.path.join(R,'app/site_src/guide_qt.json'),encoding='utf8'))['qt']
AB={v:k for k,v in BK.items()}
FULL='창세기 출애굽기 레위기 민수기 신명기 여호수아 사사기 룻기 사무엘상 사무엘하 열왕기상 열왕기하 역대상 역대하 에스라 느헤미야 에스더 욥기 시편 잠언 전도서 아가 이사야 예레미야 예레미야애가 에스겔 다니엘 호세아 요엘 아모스 오바댜 요나 미가 나훔 하박국 스바냐 학개 스가랴 말라기 마태복음 마가복음 누가복음 요한복음 사도행전 로마서 고린도전서 고린도후서 갈라디아서 에베소서 빌립보서 골로새서 데살로니가전서 데살로니가후서 디모데전서 디모데후서 디도서 빌레몬서 히브리서 야고보서 베드로전서 베드로후서 요한일서 요한이서 요한삼서 유다서 요한계시록'.split()
def books(t):
    o=[]
    for p in t.split('·'):
        m=re.match(r'\s*([가-힣]+) ?(\d+)?(?:[–-](\d+))?',p)
        if m and m[1] in FULL: a=int(m[2] or 1); o.append((FULL.index(m[1]),a,int(m[3] or a)))
    return o
def refs(s,bs):
    out=[];b=None
    for m in re.finditer(r'(?:(?<![가-힣])([가-힣]{1,2}) )?(\d+):(\d+)(?:[–-](\d+)(?::(\d+))?)?((?:, ?\d+(?:[–-]\d+)?(?![:\d장]))*)',s):
        c=int(m[2])
        if m[1] in BK: b=BK[m[1]]
        elif not (b is not None and s[max(0,m.start()-2):m.start()] in ('; ',', ')): b=next((x for x,p,q in bs if p<=c<=q),bs[0][0])
        v=int(m[3])
        if m[5]: out.append((b,c,v,v)); out.append((b,int(m[4]),int(m[5]),int(m[5])))
        else: out.append((b,c,v,int(m[4] or v)))
        for x in re.findall(r'(\d+)(?:[–-](\d+))?',m[6]): out.append((b,c,int(x[0]),int(x[1] or x[0])))
    return out
miss=[]
for mo in range(1,13):
    ps=[p for p in D['PLAN'] if p['m']==mo]; f=Q.get(f'f{mo}') or {}
    L=[f"# 2027 이야기통독 가이드북 {mo}권 ({mo}월, {ps[0]['no']}–{ps[-1]['no']}일) 감수 원고\n",'지면에 인쇄되는 글만 담았습니다. 날마다 끝에 원고가 가리키는 장절의 개역개정 본문을 붙였습니다(긴 범위는 앞뒤만).\n']
    for p in ps:
        q=Q[str(p['no'])]; v=q['v27']; bs=books(p['t']); wd='월화수목금토일'[datetime.date(2027,p['m'],p['d']).weekday()]
        X=[f"\n---\n\n## {p['no']}일 · {p['m']}월 {p['d']}일({wd}) · {p['t']}",f"- 제목: {q.get('sub') or p.get('sub','')}",f"- 오늘의 흐름: {q['guide']['today']}",f"- 말뜻: {q['guide'].get('word','')}",f"- 장면: {' | '.join(v.get('scenes',[]))}"]
        X+=[f"- 표시 {i+1}: {m['tool']} {m['text']}" for i,m in enumerate(v.get('marks',[]))]
        g=v.get('god',['',''])
        X+=[f"- 찾기: {v.get('find','')}",f"- 잇기: {v.get('link','')}",f"- 하나님의 성품: {' / '.join(g)}",f"- 적용: {q.get('apply','')}",f"- 함께 드리는 기도: {q.get('pray','')}"]
        h=q.get('hymn') or {}
        if h: X.append(f"- 찬송: {h.get('no')}장 {h.get('t')} — {h.get('why','')}")
        X.append('- 이야기 그림 설명: '+' / '.join(f"{i+1} {c[0]}({c[1]})" for i,c in enumerate(D['caps'].get(str(p['no']),[]))))
        s='\n'.join(X); L+=X+['\n장절 본문:']; seen=set()
        for b,c,a,z in refs(s,bs):
            if (b,c,a,z) in seen: continue
            seen.add((b,c,a,z))
            try: vs=[(n,B[b][c-1][n-1]) for n in range(a,z+1)]
            except IndexError:
                b=next((x for x,p1,q1 in bs if p1<=c<=q1),b)
                try: vs=[(n,B[b][c-1][n-1]) for n in range(a,z+1)]
                except IndexError: vs=None
            if vs is None: miss.append((p['no'],AB[b],c,a,z)); continue
            vs=[(n,t) for n,t in vs if (b,c,n) not in seen]
            if z>a: 
                if len(vs)>4: vs=vs[:2]+vs[-1:]
            for n,t in vs: seen.add((b,c,n)); L.append(f"[{AB[b]} {c}:{n}] {t}")
    L.append(f"\n---\n\n# {mo}권 '이 책 쓰는 법' 견본 손글씨 ({f.get('howno')}일 지면에 써 보인 보기)\n\n마음에 남은 말씀:\n{f.get('hwk','')}\n\n찾기 / 잇기 / 성품 / 적용 / 기도:\n{f.get('hw','')}\n")
    if mo==12: L.append('# 12권 끝 맺음말\n\n'+'\n'.join(str(f.get(k,'')) for k in('rvhead','rvhead2','rvlist','rvfoot')))
    a=D['ax'][str(mo)]; L.append(f"\n---\n\n# {mo}권 부록: {a['name']} ({len(a['pages'])}쪽)")
    for x in a['pages']: L.append(f"\n## 부록 {x['t']}\n\n{x['x']}")
    s='\n'.join(L); open(os.path.join(OUT,f'vol{mo:02d}.md'),'w',encoding='utf8').write(s); print(mo,len(ps),len(s),len(s.encode())//1024,'KB')
print('없는 절',miss)
