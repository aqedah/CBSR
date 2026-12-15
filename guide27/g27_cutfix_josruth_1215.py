# 2026-12-15 GPT 여호수아(68–75일)·사사기·룻기(76–84일) 만화 감수 반영.
# python3 guide27/g27_cutfix_josruth_1215.py  (그 뒤 cut27/build.py). 깨끗한 원본에 한 번만 돌린다.
import os,re
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'..')
FILE={}
for n in range(68,71): FILE[n]='guide27/cut27/d57.js'
for n in range(71,85): FILE[n]='guide27/cut27/d71.js'
TAIL=re.compile(r",'([^']*)','([^']*)'\],$")
def get(n):
    s=open(os.path.join(R,FILE[n]),encoding='utf-8').read()
    m=re.search(r"day\(%d,\[\n(.*?)\n\]\);"%n,s,re.S); L=m.group(1).split('\n'); assert len(L)==8
    return s,m,L
def put(n,s,m,L):
    assert len(L)==8
    open(os.path.join(R,FILE[n]),'w',encoding='utf-8').write(s[:m.start(1)]+'\n'.join(L)+s[m.end(1):])
def mk(svg,cap,ref): return " [%s,'%s','%s'],"%(svg,cap,ref)
def ed(line,svg=None,cap=None,ref=None,rep=None):
    t=TAIL.search(line); body=line[2:t.start()]
    if rep:
        for a,b in rep:
            assert body.count(a)==1,(a,body); body=body.replace(a,b)
    return mk(svg or body, cap or t.group(1), ref or t.group(2))
def day(n,f):
    s,m,L=get(n); L2=f(L); put(n,s,m,L2)

# ── 여호수아
def d68(L):
    L[0]=ed(L[0],cap='담대하라 하셨어요')
    L[2]=ed(L[2],svg=r'''g+house(50,2)+[44,70].map(x=>G(x,20,.4,p(0,'m','',1).replace('translate(0 23)','translate(0 0)'),90)).join('')+ln('M24 17 H66 M26 20.5 H64 M24 24 H66',1.6)+p(88,'w','',.7)''')
    return L
def d69(L):
    o=L[:]
    L[0]=ed(o[0],rep=[("crowd(64,3,.5,10)","bros(64,3,.5,10)")])
    L[2]=ed(o[2],rep=[("sword(84,22,1.4)","sword(84,28,1.2)")])
    L[3]=mk(r'''ruin(50,1.4)+g+horn(14,22,1.2)+say(34,16,1.2)+txt(78,16,'7번',8)''','7일째 무너졌어요','6:15–20')
    L[4]=o[5]; L[5]=o[6]
    L[6]=mk(r'''g+tent(34,54,1.5)+`<path d="M22 54 q0 8 12 8 q12 0 12 -8Z" ${F('#fff')}/>`+coat(30,58,.32)+coin(35,59,2)+p(84,'m','c',.7)''','아간이 숨겼어요','7:21')
    L[7]=mk(r'''g+city(66,.9)+txt(66,26,'아이',7)+fire(88,40,.8)+p(16,'s','',.8)+p(32,'s','',.8)+arr(40,44,48,44)''','아이 성을 차지했어요','8:19')
    return L
def d70(L):
    L[1]=ed(L[1],rep=[("+xm(88,12,1)","+ln('M34 26 L76 14',1,'2 2')+xm(55,20,.8)")],ref='9:14–15')
    L[3]=ed(L[3],svg=r'''g+bros(6,3,.5,10)+sword(22,16,.7)+hand(38,32,1.1)+p(52,'y','G')+p(74,'m','d',.8)+jar(90,44,1.2)''')
    return L
def d71(L):
    L[2]=ed(L[2],cap='쫓아내겠다 하셨어요')
    L[3]=ed(L[3],cap='레위는 땅 몫이 없어요')
    L[6]=ed(L[6],cap='85세에도 강건했어요',ref='14:10–11')
    L[7]=ed(L[7],cap='산지를 달라 했어요')
    return L
def d72(L):
    L[1]=ed(L[1],svg=r'''g+A('donkey',14,.8)+p(36,'w','g',.8)+p(56,'e','',.9)+mt(84,30,30)+ln('M80 30 q-5 3 -5 9 M83 30 q-3 3 -3 8',1.2)+ln('M90 44 q5 2 5 9 M87 44 q4 3 4 9',1.2)''')
    L[2]=ed(L[2],svg=r'''g+city(64,1)+p(64,'m','',.4)+arr(38,42,14,42)+xm(26,42,.8)+txt(64,26,'여부스',7)''')
    return L
def d73(L):
    L[1]=ed(L[1],svg=r'''g+p(18,'e','r')+say(34,16)+crowd(40,3,.55,11)+map(72,24,24,22)+txt(84,20,'남은 땅',6)''',cap='왜 미루느냐 했어요')
    L[5]=ed(L[5],cap='시므온도 땅을 받았어요')
    return L
def d74(L):
    L[0]=ed(L[0],cap='도피성을 정해요')
    L[3]=mk(r'''ln('M48 6 q-4 7 0 14 t0 14 t0 14 t0 14 M53 6 q-4 7 0 14 t0 14 t0 14 t0 14',1.2)+ln('M2 54 H42 M58 54 H98')+[[12,54],[32,54],[22,34],[68,54],[88,54],[78,34]].map(a=>city(0,.38).replace('translate(0 54)',`translate(${a[0]} ${a[1]})`)).join('')+txt(22,14,'3',9)+txt(78,14,'3',9)''','여섯 성읍을 구별했어요','20:7–8')
    L[4]=ed(L[4],rep=[("p(74,'p','G')+p(90,'p','',.7)","p(74,'m','G')+p(90,'e','',.7)+txt(82,14,'레위',7)")])
    L[7]=ed(L[7],svg=r'''scroll(50,26,2.4)+rays(88,10)+txt(50,56,'다 이뤄졌어요',7)''')
    return L
def d75(L):
    L[1]=ed(L[1],rep=[("altar(50,48,2)","altar(50,48,2,0)")])
    L[6]=ed(L[6],cap='여호와를 섬긴다 했어요')
    return L
# ── 사사기
def d76(L):
    L[0]=ed(L[0],ref='1:2–4')
    L[1]=ed(L[1],svg=r'''g+city(64,1)+p(64,'m','',.4)+arr(38,42,14,42)+xm(26,42,.8)''')
    L[6]=ed(L[6],svg=r'''g+crowd(10,4,.55,12)+txt(28,14,'?',12)+rays(88,10)+ln('M54 28 L78 16',1,'2 2')+xm(66,22,.8)''')
    return L
def d77(L):
    L[1]=ed(L[1],svg=r'''g+p(26,'m','h',1)+sword(40,16,1.1)+txt(14,10,'왼손',7)+throne(78,1)+p(78,'K','',.8)''')
    L[6]=mk(r'''g+tent(36,54,1.9)+`<path d="M12 54 L36 16 L60 54Z" ${F('#fff')}/>`+lie(30,'s',.55,49)+nail(47,40,.8)+p(80,'w','H')+hammer(66,14,1.1,-20)''','시스라가 죽었어요','4:21')
    return L
def d78(L):
    L[0]=ed(L[0],rep=[("wine(40,1.5)","G(40,54,1.5,`<path d=\"M-14 0 V-9 H14 V0Z\" ${F(L)}/>`+ln('M-14 -9 q14 5 28 0'))+wheat(28,46,.6)+wheat(52,46,.6)+sheaf(40,.5).replace('translate(40 54)','translate(60 52)')")])
    L[3]=ed(L[3],ref='6:37–38')
    L[4]=ed(L[4],rep=[("p(64,'s','',.7)","p(64,'s','M5 12 L10 8 L4 4',.7)")])
    L[5]=mk(r'''night+g+p(40,'s','u',.9)+horn(24,22,.9)+torch(52,17,1.1)+`<path d="M68 54 l2 -9 l5 4 l3 -6 l4 7 l3 -4 l3 8Z" ${F('#fff')}/>`+ln('M66 40 l-3 -4 M78 34 v-5 M90 40 l3 -4')+moon(88,12)''','나팔과 횃불을 들었어요','7:20')
    return L
def d79(L):
    L[0]=ed(L[0],cap='형제들을 죽였어요')
    L[2]=ed(L[2],rep=[("mt(30,56,40)+p(30,'y','h',.6).replace(/translate\\(30 [\\d.]+\\)/,'translate(30 0)')+say(52,12,1.2)","mt(30,56,30)+p(30,'y','h',.5).replace(/translate\\(30 [\\d.]+\\)/,'translate(30 9)')+say(50,14,1.2)")])
    L[4]=ed(L[4],rep=[("thorn(50,2)+crown(50,6,1.3)","thorn(50,1.6)+crown(50,12,1.2)")])
    L[5]=ed(L[5],cap='세겜이 배반했어요')
    L[7]=mk(r'''g+tower(28,.9)+p(28,'w','h',.4).replace(/translate\(28 [\d.]+\)/,'translate(28 11)')+`<ellipse cx="54" cy="32" rx="6.5" ry="2.8" transform="rotate(20 54 32)" ${F('#fff')}/>`+way('M36 12 q12 2 16 16')+p(76,'K','c',.8)+txt(60,10,'데베스',6)''','여인이 맷돌을 던졌어요','9:53')
    return L
def d80(L):
    L[0]=ed(L[0],svg=r'''g+idol(12,1)+idol(28,1.2)+idol(44,1)+tilt(70,'m',-45,'',.6)+tilt(90,'w',-45,'',.6)''')
    L[2]=ed(L[2],svg=r'''g+rays(50,12)+tear(44,26)+tear(56,26)+crowd(6,3,.45,11)+idol(84,.8)+xm(84,42,1.1)''')
    L[6]=mk(r'''g+p(30,'w','c')+p(56,'w','c',.8)+tear(24,28)+tear(36,28)+tear(51,31)+tear(61,31)+mt(86,26,24)''','딸을 위해 애곡했어요','11:40')
    L[7]=mk(r'''river(58)+p(22,'s').replace(/translate\(22 [\d.]+\)/,'translate(22 20)')+txt(50,14,'십볼렛',7)+p(50,'m','d',.7).replace(/translate\(50 [\d.]+\)/,'translate(50 26)')+lie(78,'m',.6,44)''','발음으로 골라 죽였어요','12:6')
    return L
def d81(L):
    L[2]=mk(r'''g+p(30,'y','M5 12 L20 9 M5 15 L20 19',1)+hair(22,12,.9)+lion(60,1.1)+ln('M52 26 l-3 -5 M60 24 v-6 M68 26 l3 -5')+vine(92,.8)''','사자를 찢었어요','14:6')
    L[3]=mk(r'''g+[[30,-1.2],[70,1.2]].map(a=>`<g transform="translate(${a[0]} 48) scale(${a[1]} 1.2)">`+ln('M-5 0 V5 M4 0 V5')+`<path d="M-8 0 Q-8 -5 -2 -5 H5 L9 -9 L9 -4 L12 -2 L7 1 H-5Z" ${F(L2)}/>`+ln('M-8 -2 q-6 -1 -8 -6',2)+'</g>').join('')+torch(50,27,1.1)+wheat(8,54,.9)+wheat(92,54,.9)''','홰에 불을 붙였어요','15:4–5')
    L[5]=mk(r'''g+sitw(70,.95)+G(52,44,.75,p(0,'y','',1).replace(/translate\(0 [\d.]+\)/,'translate(0 0)'),90)+zz(46,30)+hair(30,22,.9)+p(90,'m','G',.6)''','머리카락이 밀렸어요','16:19')
    L[6]=mk(r'''bars(4,8,92,50)+mill(46,1.4)+p(76,'y','M-5 12 L-20 3',.8).replace(/<circle cx="-2.4"[^>]*\/><circle cx="2.4"[^>]*\/>/,ln('M-3.6 -.6 h2.4 M1.2 -.6 h2.4',1))''','맷돌을 돌렸어요','16:21')
    L[7]=mk(r'''g+pillar2(20,1.1,-1)+pillar2(80,1.1,1)+ln('M6 12 L44 26 M56 26 L94 12',2.4)+stone(34,54,.7)+stone(68,54,.8)+lie(42,'y',.7,48)''','삼손도 죽었어요','16:30')
    return L
def d82(L):
    L[3]=ed(L[3],cap='제사장으로 삼았어요')
    L[7]=ed(L[7],rep=[("txt(64,58,'라이스',6)","txt(40,18,'라이스',7)")])
    return L
def d83(L):
    o=L[:]
    L[0]=mk(r'''night+g+house(80,1.2)+p(56,'e','G')+p(34,'m','',.8)+p(18,'w','',.76)+moon(10,12)''','노인이 맞아 줬어요','19:20–21')
    L[1]=mk(r'''g+house(72,1.6)+lie(40,'w',.6,49)''','여인이 죽임을 당했어요','19:27–28')
    L[2]=o[3]
    L[3]=ed(o[4],ref='20:20–21')
    L[4]=ed(o[5],rep=[("tab(84,.6)","arkc(84,54,.8)")])
    L[5]=ed(o[6],rep=[("crowd(34,3,.45,12)","bros(34,3,.45,12)")])
    L[6]=mk(r'''g+vine(12,1.1)+p(38,'m','g')+p(58,'w','',.86)+note(72,14)+arr(72,42,92,42)''','여자들을 붙잡았어요','21:23')
    L[7]=o[7]
    return L
def d84(L):
    o=L[:]
    L[2]=mk(r'''g+p(26,'w','',.86)+p(46,'w','G',.86,{fill:'#fff'})+heart(36,10,1)+arr(58,44,70,44)+city(86,.5,1)''','룻이 함께 돌아왔어요','1:22')
    L[3]=o[4]
    L[4]=ed(o[5],ref='2:14')
    L[5]=o[6]
    L[6]=mk(r'''g+p(34,'m','g')+p(56,'w','G',.86,{fill:'#fff'})+heart(45,10,1)+txt(82,30,'혼인',8)''','룻을 아내로 맞았어요','4:13')
    L[7]=ed(o[7],rep=[("+crown(36,20,.8)","")])
    return L
for n,f in [(68,d68),(69,d69),(70,d70),(71,d71),(72,d72),(73,d73),(74,d74),(75,d75),(76,d76),(77,d77),(78,d78),(79,d79),(80,d80),(81,d81),(82,d82),(83,d83),(84,d84)]:
    day(n,f)
# 재고 눈으로 본 뒤 더 고친 것(칸 너비, 글자 겹침, 81-5 오른쪽 잘림). 위를 돌린 뒤에 적용.
for a,b in [("'85세에도 강건했어요','14:10–11'", "'85세에도 강건해요','14:10–11'"), ("'여호와를 섬긴다 했어요'", "'여호와를 섬기겠대요'"), ("'여호와 앞에서 울었어요'", "'여호와 앞에 울었어요'"), ("'유다가 먼저 올라갔어요','1:2–4'", "'유다가 먼저 올라갔어요','1:4'"), ("txt(40,18,'라이스',7)", "txt(66,12,'라이스',7)"), ("tilt(70,'s',70,'',.6)+tilt(84,'s',70,'',.6),'나귀 턱뼈로", "tilt(60,'s',70,'',.6)+tilt(74,'s',70,'',.6),'나귀 턱뼈로")]:
    p=os.path.join(R,'guide27/cut27/d71.js'); s=open(p,encoding='utf-8').read(); assert s.count(a)==1,a; open(p,'w',encoding='utf-8').write(s.replace(a,b))
