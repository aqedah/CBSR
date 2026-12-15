# 만화 감수용: 84일 만화를 한 쪽에 모은 guide_cut_view.html 과 글로만 적은 목록(md)을 만든다.
# python3 make_view.py <dump.json> <목록.md 경로>   (dump.json 은 guide.html 을 띄워 CUT27·PLAN 을 꺼낸 것)
import json,re,sys,glob,os,base64,gzip,html
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'..','..')
D=json.load(open(sys.argv[1],encoding='utf-8'))
B=json.loads(gzip.decompress(base64.b64decode(open(os.path.join(R,'app','bible.b64')).read())))
def bk(n): return 0 if n<=19 else 1 if n<=31 else 2 if n<=41 else 3 if n<=56 else 4 if n<=67 else 5 if n<=75 else 6 if n<=83 else 7
BN=['창','출','레','민','신','수','삿','룻']
def verse(n,ref):
    b=bk(n); r=ref
    if ref.split(' ')[0] in BN: k,r=ref.split(' ',1); b=BN.index(k)
    c,vs=r.split(':'); c=int(c); L=[]   # '8:1–4', '12:13, 19' 같은 꼴도 읽는다(여섯 절까지만 본문을 싣는다)
    for part in vs.split(','):
        x=[int(t) for t in part.strip().split('–')]; L+=list(range(x[0],x[-1]+1))
    return BN[b]+' '+r, ' '.join(('' if len(L)==1 else '(%d) '%v)+B[b][c-1][v-1] for v in L[:6])
KIND={'m':'남자','w':'여자','k':'아이','y':'젊은이','e':'노인','K':'왕','p':'제사장','s':'군인','a':'천사'}
POSE={'u':'두 손을 듦','r':'오른쪽을 가리킴','l':'왼쪽을 가리킴','d':'두 손을 내림','g':'손을 내밂','G':'손을 내밂','h':'한 손을 듦','H':'한 손을 듦','c':'얼굴을 가림','s':'지팡이를 짚음','S':'지팡이를 짚음'}
ANI={'sheep':'양','camel':'낙타','horse':'말','donkey':'나귀','cow':'소','ram':'숫양','goat':'염소','long':'목 긴 짐승'}
OBJ={'cov':'덮은 성물','wag':'덮개 수레','trump':'은 나팔','fly':'파리','locust':'메뚜기','hyssop':'우슬초 묶음','balt':'번제단(뿔 넷)','ialt':'분향단','burst':'퍼지는 빛(해 없음)','seal':'도장과 끈','skin':'가죽부대','elder':'노인','rays':'빛(하나님의 임재)','say':'말씀 줄','cloud':'구름','tent':'장막','tree':'나무','ftree':'열매 나무','bush':'떨기','altar':'제단','well':'우물','jar':'항아리','hill':'언덕','mt':'산','river':'강물','waves':'물','rock':'바위','stone':'돌','heap':'돌무더기','house':'집','door':'문','city':'성읍','ruin':'무너진 성','tower':'탑','pyr':'피라미드','brick':'벽돌','pit':'구덩이','bars':'창살','cave':'굴','ladder':'사닥다리','bed':'침상','throne':'왕좌','gate':'성문','pillar2':'기둥','tab':'성막','arkc':'궤','lamp':'등잔대','table':'상','tabl':'돌판','scroll':'두루마리','fire':'불','smoke':'연기','horn':'나팔','censer':'향로','basin':'물두멍','calf':'송아지 상','snake':'뱀','frog':'개구리','bird':'새','fish':'물고기','lion':'사자','sack':'자루','coin':'은','cup':'잔','crown':'왕관','sword':'칼','spear':'창','shield':'방패','grape':'포도송이','fruit':'열매','palm':'종려나무','reed':'갈대','bask':'바구니','baby':'아기','bread':'떡','bowl':'그릇','coat':'옷','rope':'줄','ring':'고리(반지)','sandal':'신','pole':'장대에 단 뱀','rod':'지팡이','plot':'나눈 땅','sheaf':'곡식단','wheat':'이삭','bone':'뼈','jawb':'턱뼈','fox':'꼬리에 불 붙은 여우','hair':'긴 머리카락','mill':'맷돌','fleece':'양털','torch':'횃불','nail':'말뚝','hammer':'망치','thorn':'가시나무','olive':'감람나무','vine':'포도나무','wine':'포도주 틀','hand':'손(막음)','eph':'에봇','idol':'신상','lot':'제비','map':'지도','way':'길(점선)','star':'별','stars':'별들','moon':'달','sun':'해','night':'밤 바탕','dark':'어두운 바탕','pil':'구름(불) 기둥','heart':'하트','tear':'눈물','zz':'잠(zz)','note':'음표','xm':'×표','arr':'화살표','bub':'생각 풍선','dots':'점들','scale':'저울','tamb':'소고','chariot':'수레(병거)','W3':'여자 셋','flock':'양 떼','eagle':'독수리'}
def describe(src):
    out=[]
    for m in re.finditer(r"\b([A-Za-z][A-Za-z0-9]*)\(([^()]*)",src):
        f,a=m.group(1),m.group(2); q=re.findall(r"'([^']*)'",a)
        if f=='p':
            k=q[0] if q else 'm'; s=KIND.get(k,'남자'); 
            if len(q)>1 and q[1] in POSE: s+='('+POSE[q[1]]+')'
            out.append(s)
        elif f=='tilt': out.append('몸을 숙인 '+KIND.get(q[0] if q else 'm','남자'))
        elif f=='lie': out.append('누운 '+KIND.get(q[0] if q else 'm','남자'))
        elif f=='bros':
            n=re.findall(r"\d+",a); out.append('남자 무리 '+(n[1] if len(n)>1 else '')+'명')
        elif f=='sitw': out.append('얼굴을 가리고 앉은 여자')
        elif f=='crowd':
            n=re.findall(r"\d+",a); out.append('사람 무리 '+(n[1] if len(n)>1 else '')+'명')
        elif f=='A': out.append(ANI.get(q[0] if q else '','짐승'))
        elif f=='txt': out.append('글자 "'+(q[0] if q else '')+'"')
        elif f in OBJ: out.append(OBJ[f])
    if '-16 -2 Q-8 -8 0 0' in src: out.append('독수리')
    res=[]; 
    for o in out:
        if o in ('',): continue
        if res and res[-1][0]==o: res[-1][1]+=1
        else: res.append([o,1])
    return ', '.join(o+(' ×%d'%c if c>1 else '') for o,c in res)
SRC={}
for f in sorted(glob.glob(os.path.join(H,'d*.js'))):
    s=open(f,encoding='utf-8').read()
    for m in re.finditer(r"day\((\d+),\[(.*?)\n\]\);",s,re.S):
        SRC[int(m.group(1))]=[x for x in m.group(2).split('\n') if x.strip().startswith('[')]
HAND={3:['땅, 뼈대만 선 방주, 망치를 든 노아','방주와 열린 문, 짝지은 짐승 넷, 오르는 발판','구름 둘, 비, 물 위의 방주','물에 잠긴 산봉우리 둘, 물 위에 높이 뜬 방주','산꼭대기에 걸린 방주, 물결, 바람 줄','방주 창으로 내다보는 노아, 잎을 물고 돌아오는 비둘기','제단과 불, 두 손을 든 노아','무지개, 구름 둘, 노아와 아내'],
 9:['빛(하나님의 임재), 한 손을 든 아브라함, 말씀 줄, 장막','산비탈, 아브라함, 나무를 진 이삭','나무를 쌓은 제단 위에 누운 이삭, 칼을 든 아브라함, 하늘의 천사, 말씀 줄','덤불, 숫양, 아브라함과 이삭','언덕과 굴, 나무, 손을 모은 아브라함','우물, 낙타, 두 손을 든 종','우물, 여자(리브가), 항아리, 낙타','장막, 젊은이(이삭), 여자(리브가), 하트'],
 24:['말, 병거, 왕관 쓴 바로, 속도 줄','바다, 두 손을 든 남자·여자·아이, 느낌표','바다, 지팡이를 짚고 손을 내민 모세, 바람 줄','양쪽 물벽, 가운데 마른 길','양쪽 물벽, 길을 걷는 남자·여자·아이','물결, 물에 잠긴 병거 바퀴','소고를 든 여자 둘(미리암), 음표','샘, 나뭇가지를 던지는 모세'],
 38:['아버지, 어머니, 절하는 아이, 하트','이삭, 베지 않은 밭 모퉁이(점선), 줍는 여자','주인이 품꾼에게 은을 건넴, 시계','지팡이 짚은 사람(눈 감음), 돌을 치우는 젊은이','마주 손 내민 두 사람, 하트','지팡이 짚은 노인, 일어선 젊은이, 걸상','장막, 맞이하는 남자, 봇짐 진 나그네','저울, 가리키는 남자']}
def clr(s): return s.replace('color-mix(in srgb,var(--main) 13%,#fff)','#e4eee8').replace('color-mix(in srgb,var(--main) 26%,#fff)','#c9ddd0')
rows=[]; md=['# 2027 가이드북 1권 이야기 그림 목록 (1–84일, 하루 여덟 컷)','','컷마다: 번호 | 설명 글 | 장절 | 개역개정 본문 | 그림에 그린 것','']
body=[]
for d in D:
    n=d['no']; md+=['## %d일 (%d/%d) %s'%(n,d['m'],d['d'],d['t']),'']
    cells=[]
    for i,c in enumerate(d['cuts']):
        rf,vt=verse(n,c['ref']); el=HAND[n][i] if n in HAND else describe(SRC[n][i])
        md.append('- %d-%d | %s | %s | %s | 그림: %s'%(n,i+1,c['cap'],rf,vt,el))
        cells.append('<figure id="c%d-%d"><svg viewBox="0 3 100 60" role="img" aria-label="%s">%s</svg><figcaption><b>%d-%d</b> <span class="cap">%s</span> <span class="ref">%s</span><p class="v">%s</p><p class="el">그림: %s</p></figcaption></figure>'%(n,i+1,html.escape(el),clr(c['svg']),n,i+1,html.escape(c['cap']),rf,html.escape(vt),html.escape(el)))
    md.append('')
    body.append('<section id="d%d"><h2>%d일 <small>%d/%d · %s</small></h2><div class="row">%s</div></section>'%(n,n,d['m'],d['d'],html.escape(d['t']),''.join(cells)))
page='''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>2027 가이드북 1권 이야기 그림 모아 보기 (감수용)</title>
<style>body{font-family:"Noto Sans KR",system-ui,sans-serif;margin:0;padding:16px;background:#f6f7f4;color:#222;line-height:1.5}h1{font-size:20px;margin:0 0 6px}p.lead{margin:0 0 14px;color:#555;font-size:14px}
nav{font-size:13px;margin:0 0 16px;line-height:2}nav a{display:inline-block;min-width:2em;text-align:center;color:#2e7d57;text-decoration:none}
section{background:#fff;border-radius:10px;padding:12px 14px;margin:0 0 14px}h2{font-size:16px;margin:0 0 8px}h2 small{font-weight:400;color:#666}
.row{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}@media(max-width:800px){.row{grid-template-columns:repeat(2,1fr)}}
figure{margin:0;background:#f1f3ee;border-radius:8px;padding:8px}svg{display:block;width:100%;height:auto}figcaption{font-size:13px}figcaption b{color:#2e7d57}.cap{font-weight:700}.ref{color:#777;font-size:12px}
p.v{margin:4px 0 0;color:#444;font-size:12px}p.el{margin:3px 0 0;color:#888;font-size:11.5px}</style></head><body>
<h1>2027 가이드북 1권 이야기 그림 모아 보기 (감수용)</h1>
<p class="lead">1–84일, 하루 여덟 컷(앞 네 컷은 왼쪽 쪽, 뒤 네 컷은 오른쪽 쪽 아래). 컷마다 번호 · 설명 글 · 장절 · 개역개정 본문 · 그림에 그린 것을 적었습니다. 하나님은 사람 모습으로 그리지 않고 빛·구름·말씀 줄로만 나타냈습니다.</p>
<nav>'''+' '.join('<a href="#d%d">%d</a>'%(d['no'],d['no']) for d in D)+'</nav>\n'+'\n'.join(body)+'\n</body></html>\n'
open(os.path.join(R,'app','site_src','guide_cut_view.html'),'w',encoding='utf-8').write(page)
open(sys.argv[2],'w',encoding='utf-8').write('\n'.join(md)+'\n')
print(len(page)//1024,'KB', sum(len(d['cuts']) for d in D),'컷')
