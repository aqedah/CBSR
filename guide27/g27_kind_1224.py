# 2026-12-24 목사님 "내용에 따라 '성경 전체로'의 다섯 갈래 단추를 표기하세요": 갈래가 글과 어긋난 날만 바꿈(글은 그대로).
#  기준: 인용 = 뒤의 성경이 앞의 말이나 일을 직접 들어 말함 / 성취 = 이루어졌다고 밝힘 / 약속 = 하신 약속이 예수님께 이어짐
#        모형 = 신약이 그리스도에 견준 사람·일·제도이거나, 글이 대신함·사이에 섬·건져 냄을 예수님과 나란히 놓음 / 주제 = 나머지
#  12-25: '암시'가 더해져 여섯 갈래(g27_echo_1225.py). 이 스크립트는 다시 돌리지 말 것(책머리 보기가 다섯으로 되돌아감)
#  원고(guide_qt.json)와 guide27/christ/*.txt 의 갈래 칸을 함께 바꾸고, 책머리 '다섯 갈래' 쪽의 보기와 머리글을 맞춤. `-n` 이면 살피기만.
import json,sys,time,os,re,glob
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); QT=f'{R}/app/site_src/guide_qt.json'
NEW={'모형':'2 16 17 23 31 36 76 88 91 104 106 141 147 153 185 229 241 258 262 298 305 307 334 353',
 '약속':'5 8 10 107 109 111 123 275 354 360',
 '인용':'139 289 294 315 328 330 332 352 355',
 '성취':'171 311',
 '주제':'78 133 157 173 296 306 312'}
NEW={int(n):k for k,v in NEW.items() for n in v.split()}
# 책머리 보기: 그 달의 날. 그 달에 없는 갈래는 다른 달에서
EX={1:['1/6 창 15:6 → 롬 4:23–24','1/19 창 49:10 → 계 5:5','1/4 바벨 → 행 2:11 오순절','1/23 유월절 양 → 고전 5:7','2/10 레 25:10 희년 → 눅 4:18']}
KIND='인용 약속 주제 모형 성취'.split(); KRE=re.compile(r'^(인용|약속|주제|모형|흐름|성취)\s+')
PLAN={p['no']:p for p in json.loads(re.search(r'const PLAN=(\[.*?\]);',open(f'{R}/app/site_src/guide.html',encoding='utf-8').read(),re.S)[1])}
raw=open(QT,encoding='utf-8').read(); d=json.loads(raw); q=d['qt']; now=int(time.time()*1000); n=0
for no,k in NEW.items():
    x=q[str(no)]; t=x['obs']['christ']; v=f"{k} {KRE.sub('',t)}"
    if v!=t: print(no,t[:2],'→',k); x['obs']['christ']=v; x['u']=now; n+=1
def ref(no,s):   # 글에서 구약 쪽과 신약 쪽 장절을 하나씩
    K='창 출 레 민 신 수 삿 룻 삼상 삼하 왕상 왕하 대상 대하 스 느 에 욥 시 잠 전 아 사 렘 애 겔 단 호 욜 암 옵 욘 미 나 합 습 학 슥 말 마 막 눅 요 행 롬 고전 고후 갈 엡 빌 골 살전 살후 딤전 딤후 딛 몬 히 약 벧전 벧후 요일 요이 요삼 유 계'.split()
    F='창세기 출애굽기 레위기 민수기 신명기 여호수아 사사기 룻기 사무엘상 사무엘하 열왕기상 열왕기하 역대상 역대하 에스라 느헤미야 에스더 욥기 시편 잠언 전도서 아가 이사야 예레미야 예레미야애가 에스겔 다니엘 호세아 요엘 아모스 오바댜 요나 미가 나훔 하박국 스바냐 학개 스가랴 말라기 마태복음 마가복음 누가복음 요한복음 사도행전 로마서 고린도전서 고린도후서 갈라디아서 에베소서 빌립보서 골로새서 데살로니가전서 데살로니가후서 디모데전서 디모데후서 디도서 빌레몬서 히브리서 야고보서 베드로전서 베드로후서 요한일서 요한이서 요한삼서 유다서 요한계시록'.split()
    own=F.index(PLAN[no]['t'].split(' ')[0]); o=w=None
    for m in re.finditer(r'\(([^()]*\d+:\d[^()]*)\)|(?<![\d:])(\d+:\d+(?:[–, ]+\d+)*)',s):
        b=own
        for part in (m[1] or m[2]).split(';'):
            r=re.fullmatch(r'\s*(?:([가-힣]+) )?(\d+):([\d–, ]+?)\s*',part)
            if not r: continue
            if r[1]: b=K.index(r[1])
            v=f'{K[b]} {r[2]}:{r[3]}'
            if b<39: o=o or v
            else: w=w or v
    return o,w
def example(i,k):
    mid=sorted(n for n in PLAN if PLAN[n]['m']==i); mid=mid[len(mid)//2]
    for no in sorted((n for n in range(1,366) if q[str(n)]['obs']['christ'].startswith(k+' ')),key=lambda n:(PLAN[n]['m']!=i,abs(n-mid))):
        o,w=ref(no,q[str(no)]['obs']['christ'])
        if o and w: return f"{PLAN[no]['m']}/{PLAN[no]['d']} {o} → {w}"
LEAD='왼쪽 쪽 아래, 마음에 남은 말씀 밑에 붙는 두세 줄입니다. 오늘 본문이 예수님께 이어지는 길을 보여 줍니다. 제목 곁의 **단추**가 다섯 갈래 가운데 어느 길인지 알려 줍니다.'
NT=' 신약을 읽는 날에는 그 길을 거슬러, 구약의 어느 말씀에서 왔는지 봅니다.'
W=[l.split('|')[:2] for l in q['f1']['whole'].split('\n')]
for i in range(1,13):
    x=q[f'f{i}']; ex=EX.get(i) or [example(i,a) for a,_ in W]
    if i==12: ex[0]='12/18 시 95:7 → 히 3:7–8'   # 글에는 1:2가 먼저 나와서, 그대로 옮긴 절로 적음
    for key,v in (('whole','\n'.join('|'.join([a,b,e]) for (a,b),e in zip(W,ex))),('whlead',LEAD+(NT if i>9 else '')),
                  ('hcalL',x['hcalL'].replace('christ|성경 전체로|오늘 본문이 예수님께 어떻게 이어지는지 봅니다\n','christ|성경 전체로|오늘 본문이 예수님께 어떻게 이어지는지 봅니다. 단추는 다섯 갈래 가운데 하나입니다\n'))):
        if x.get(key)!=v: x[key]=v; x['_u']=type(x.get('_u',now))(now); n+=1
    print(i,ex)
if '-n' not in sys.argv:
    open(QT,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
    for p in glob.glob(f'{R}/guide27/christ/*.txt'):
        s=open(p,encoding='utf-8').read()
        t=re.sub(r'(?m)^(\d+)\|([^|]+)\|',lambda m:f"{m[1]}|{NEW.get(int(m[1]),m[2])}|",s)
        if t!=s: open(p,'w',encoding='utf-8').write(t)
from collections import Counter
print('고친 칸',n,Counter(q[str(i)]['obs']['christ'].split(' ')[0] for i in range(1,366)))
