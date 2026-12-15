# 2026-12-15 GPT 레위기(32–41일) 만화 감수 반영. python3 guide27/g27_cutfix_lev_1215.py  (그 뒤 cut27/build.py)
import os,sys,re
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'..')
def sub(path,pairs):
    p=os.path.join(R,path); s=open(p,encoding='utf-8').read()
    for a,b in pairs:
        if s.count(a)!=1: sys.exit('찾지 못함(%d): %s'%(s.count(a),a[:60]))
        s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s)
def day(path,n,lines):
    p=os.path.join(R,path); s=open(p,encoding='utf-8').read()
    m=re.search(r"day\(%d,\[\n(.*?)\n\]\);"%n,s,re.S); assert m and len(lines)==8
    s=s[:m.start(1)]+'\n'.join(lines)+s[m.end(1):]; open(p,'w',encoding='utf-8').write(s)
def lines(path,n):
    s=open(os.path.join(R,path),encoding='utf-8').read()
    return re.search(r"day\(%d,\[\n(.*?)\n\]\);"%n,s,re.S).group(1).split('\n')
# 염소 조각
sub('app/site_src/guide_cut.js',[("  return beast(x,b-7*s,s,k==='sheep'?'':k) };",
"""  if(k==='goat') return G(x,b-7*s,s,ln('M-6 0 V7 M-2 0 V7 M3 0 V7 M7 0 V7')+`<ellipse cx="0" cy="-2" rx="9" ry="4.6" ${F('#fff')}/><path d="M7 -7 Q13 -10 15 -5 Q14 -1 9 -1Z" ${F(L2)}/>`+ln('M9 -8 l-4 -6 M11 -9 l-2 -7 M13 -1 l1 4 M-9 -4 l-3 -4')+`<circle cx="12" cy="-5.6" r=".7" fill="${M}"/>`);   // 염소(곧은 뿔, 수염)
  return beast(x,b-7*s,s,k==='sheep'?'':k) };""")])
C='guide27/cut27/d25.js'
# 32일: 구름·영광을 한 컷으로, 소제와 화목제를 넣음
L=lines(C,32)
day(C,32,[L[0],L[1],L[2],
 " [g+tab(60,1.4)+cloud(60,18,1.3,'#fff')+rays(60,12)+p(14,'m','c',.7),'영광이 가득했어요','출 40:34'],",
 L[5],
 " [g+altar(10,54,.6)+A('cow',40,1)+p(76,'m','M-5 12 L-22 17'),'머리에 손을 얹어요','레 1:4'],",
 " [g+p(20,'m','g')+bowl(42,36,1.5)+txt(42,19,'가루',6)+jar(60,44,1.2)+txt(60,30,'기름',6)+altar(86,54,.8),'고운 가루를 드려요','레 2:1'],",
 " [g+A('cow',26,.8)+A('goat',50,.6)+p(70,'m','u',.85)+altar(90,54,.7)+heart(70,12,.8),'화목제를 드려요','레 3:1'],"])
# 33일: 사함(4:31)을 본문 차례대로 앞으로
L=lines(C,33)
day(C,33,[L[0],
 " [g+p(26,'m','u')+txt(26,10,'!',12)+A('goat',60,.9)+tab(88,.5),'깨달으면 제물을 가져와요','4:28'],",
 " [g+altar(10,54,.6)+A('goat',42,1)+p(76,'m','M-5 12 L-22 17'),'머리에 손을 얹어요','4:29'],",
 L[7],L[3],L[4].replace("'더 가난하면 가루로요'","'더 가난하면 가루를 내요'"),L[5].replace("'6:4'","'6:4–5'"),L[6]])
sub(C,[
("g+p(30,'m','h')+jar(46,14,1.2)+ln('M50 18 q6 2 8 8',1.2,'2 2')+p(66,'p','d'),","g+p(36,'m','M5 12 L15 -4')+G(54,18,1.3,jar(0,0,1),70)+ln('M60 17 q4 0 6 3',1.3,'2 2')+p(68,'p','d'),"),
("'아론이 잠잠했어요','10:3'","'아들을 잃고 잠잠했어요','10:3'"),
("waves(20)+fish(30,36,1.8)+fish(66,48,1.5)+txt(84,34,'O',10),'비늘 있는 것을 먹어요'","waves(20)+fish(30,36,1.8)+sh('M26 28 l5 -6 l4 6Z',L2)+ln('M26 34 q2 2 0 4 M31 33 q2 3 0 6 M36 34 q2 2 0 4',.9)+fish(66,48,1.5)+sh('M63 41.5 l4 -5 l3 5Z',L2)+ln('M63 46 q2 2 0 4 M68 46 q2 2 0 4',.9)+txt(86,34,'O',10),'지느러미·비늘을 봐요'"),
("'주검을 만지면 씻어요'","'주검 옮기면 옷을 빨아요'"),
("g+p(60,'p','G',1.1)+p(26,'m','',.9)+G(44,26,1,`<circle r=\"6\" fill=\"none\" stroke=\"${M}\" stroke-width=\"1.4\"/>`+ln('M4 4 L10 12',2)),","g+p(62,'p','M-5 12 L-18 14',1.05)+p(26,'m','g',.9)+dots(4,38,34,5,5,.9),"),
("g+tab(60,1.2)+p(22,'p','r',.8)+heart(60,10,.9),","g+tab(70,1.1)+xm(46,42,.9)+p(20,'m','d',.8)+txt(20,20,'부정',7),"),
("g+A('ram',30,.9)+A('ram',64,.9)+tab(90,.5),","g+A('goat',30,.9)+A('goat',64,.9)+tab(90,.5),"),
("g+A('ram',20,.8)+A('ram',80,.8).replace('translate(80','translate(74')+lot(42,28)","g+A('goat',18,.8)+A('goat',76,.8)+lot(42,28)"),
("arkc(50,54,2.2)+dots(9,34,8,32,12,1.3),'피를 속죄소에 뿌려요'","g+p(20,'p','g',.9)+dots(9,40,26,22,12,1.2)+arkc(70,54,1.6),'염소 피를 뿌려요'"),
("g+A('ram',60,1.1)+p(28,'p','g'),","g+A('goat',38,1.1)+p(76,'p','M-5 12 L-21 15 M5 12 L-19 19'),"),
("g+A('ram',70,.8)+way('M4 58 H96')","g+A('goat',70,.8)+way('M4 58 H96')"),
("'흠 있으면 못 나아가요'","'흠 있으면 못 드려요'"),
("'그래도 떡은 먹어요'","'성물은 먹어도 돼요'"),
("'부정하면 먹지 않아요'","'부정하면 못 먹어요'"),
("sheaf(52,.9).replace('translate(52 54)','translate(52 22)')","sheaf(46,.7).replace('translate(46 54)','translate(46 28)')"),
("night+g+lamp(50,1.8),","night+g+lamp(50,1.5),"),
("'50년째 나팔을 불어요','25:9'","'50년째 나팔을 불어요','25:9–10'"),
("tree(86,54,1.1),'순종하면 비를 주세요','26:4'","tree(86,54,1.1)+txt(80,16,'순종',7),'비를 약속하셨어요','26:3–4'"),
("g+rays(50,10)+crowd(10,3,.5,11)+crowd(64,3,.5,11)+way('M44 50 H58')+heart(50,28,.9),'너희 중에 다닐게요','26:12'","ruin(50,.9)+g+p(14,'m','',.6)+p(86,'w','',.6)+arr(34,34,18,26)+arr(66,34,82,26)+arr(40,22,30,10)+arr(60,22,70,10),'거역하면 흩어져요','26:33'"),
("'그래도 버리지 않아요'","'버리지 않겠다 하셨어요'"),
("'십일조는 여호와의 것'","'십일조는 여호와 것이에요'"),
])
# 40일: 이삭 줍기(38일에도 있음)를 덜고 24장 끝의 사건을 마지막에
L=lines(C,40)
day(C,40,[L[0],L[1],L[2],L[4],L[5],L[6],L[7].replace("'24:5'","'24:5–6'"),
 " [g+crowd(4,3,.5,10)+ln('M40 10 V58',1,'3 3')+lie(64,'m',.7,48)+stone(52,54,.5)+stone(80,54,.5)+stone(88,54,.4)+stone(72,36,.4),'이름을 모독해 죽었어요','24:23'],"])
# 38일(guide.html 안): 첫 컷 18:3, 끝 컷 20:26, 넷째 컷은 금지로
T=lambda x,y,t,z:'<text x="%s" y="%s" text-anchor="middle" font-family="Noto Sans KR,sans-serif" font-weight="700" font-size="%s" fill="${M}">%s</text>'%(x,y,z,t)
sub('app/site_src/guide.html',[
("""  // 1 부모님을 공경해요
  ground+man(22,26,.9,{})+man(42,27,.86,{veil:1})+`<g transform="translate(70 34) rotate(-22)">${man(0,0,.62,{beard:0})}</g>`+heart(57,16,.8),""",
 "  // 1 그 풍속을 따르지 마요 (18:3)\n  ground+man(13,33,.66,{})+man(87,33,.66,{})+man(50,27,.88,{beard:0})+`"+T(13,22,'애굽',7)+T(87,22,'가나안',7)+"<path d=\"M40 40 H26 M26 40 l4 -3 M26 40 l4 3 M60 40 H74 M74 40 l-4 -3 M74 40 l-4 3\" ${S}/><path d=\"M30 30 l6 6 M36 30 l-6 6 M64 30 l6 6 M70 30 l-6 6\" stroke=\"${M}\" stroke-width=\"2\" stroke-linecap=\"round\"/>`,"),
("  // 4 걸림돌을 치워 줘요","  // 4 걸림돌을 놓지 마요"),
("`<path d=\"M50 54 q-1 -8 6 -8 q7 -1 7 8Z\" ${F(L2)}/>`,\n  // 5","`<path d=\"M50 54 q-1 -8 6 -8 q7 -1 7 8Z\" ${F(L2)}/><path d=\"M52 34 l8 8 M60 34 l-8 8\" stroke=\"${M}\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>`,\n  // 5"),
("""  // 8 저울을 바르게 달아요
  ground+scale(60,54,1)+man(18,27,.9,{arm:`<path d="M5 12 L13 8" ${S}/>`})""",
 "  // 8 거룩하게 구별하셨어요 (20:26)\n  ground+rays(88,9)+`<path d=\"M66 16 q5 -4 10 0 M64 23 q6 -4 12 0\" ${S}/><path d=\"M8 56 V30 Q8 22 16 22 H52 Q60 22 60 30 V56\" fill=\"none\" stroke=\"${M}\" stroke-width=\"1.1\" stroke-dasharray=\"3 2.4\"/>`+man(20,33,.66,{})+man(34,34,.62,{veil:1})+man(47,36,.56,{beard:0})"),
("['부모님을 공경해요','19:3'],","['그 풍속을 따르지 마요','18:3'],"),
("['걸림돌을 치워요','19:14']","['걸림돌을 놓지 마요','19:14']"),
("['저울을 바르게 달아요','19:36']","['거룩하게 구별하셨어요','20:26']"),
])
print('ok')
