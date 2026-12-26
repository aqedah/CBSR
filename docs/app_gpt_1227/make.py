# 앱 감수 자료 만들기(12-27): python3 docs/app_gpt_1227/make.py <화면 글 폴더> <1월 가이드북 PDF> → 1.txt 2.txt 3a.txt 3b.txt 3c.txt
import json,os,re,subprocess,sys
H=os.path.dirname(os.path.abspath(__file__)); A=H+'/../../app'; C,PDF=sys.argv[1:3]; D='2027-01-13'
rd=lambda p:open(p,encoding='utf-8').read(); hd=lambda n:rd(f'{H}/head{n}.txt')
ap=lambda n:rd(f'{C}/{D}_{n}.txt')
def out(n,t): open(f'{H}/{n}.txt','w',encoding='utf-8').write(t); print(n,len(t))
pdf=subprocess.run(['pdftotext','-layout','-f','44','-l','45',PDF,'-'],capture_output=True,text=True).stdout
read=re.sub(r'(창세기 32장\n).*?(\n마음에 남은 말씀)',r'\1(여기에 창 32–33장 개역개정 본문이 나옴. 오늘 도구 표시가 글자 위에 그려져 있음)\2',ap('2readall'),flags=re.S).replace('지도를 불러오지 못했습니다. 인터넷 연결을 확인해 주세요.','(여기에 작은 지도와 야곱의 길이 나옴)')
qt='\n'.join(f'--- 묵상 {i} ---\n'+ap(f'4qt{i}') for i in (1,2,3,4))
out('1',hd(1)+f'\n\n===== 종이 가이드북 1월 13일 두 쪽의 글 =====\n{pdf}\n===== 앱: 오늘 탭 =====\n{ap("1today")}\n===== 앱: 본문 탭(접힌 칸을 모두 편 상태) =====\n{read}\n===== 앱: 스토리(묵상 탭을 누르면 먼저 뜸) =====\n{rd(C+"/story.txt")}\n===== 앱: 묵상 탭 =====\n{qt}')
T=json.load(open(A+'/ux/big_tours.json',encoding='utf-8')); j=next(t for t in T if t['id']=='jacob'); ab=['','창','출']
tour=f"{j['n']} · {j['sub']}\n{j['d']}\n"+'\n'.join(f"{i}. {s['t']} ({s.get('s','')}) {ab[s['r'][0]]} {s['r'][1]}:{s['r'][2]}\n   {s.get('n','')}" for i,s in enumerate(j['steps'],1))+f"\n맺음: {j['end']}"
B=json.load(open(A+'/site_src/shelf_66.json',encoding='utf-8'))['books']
def bk(b): return f"## {b['name']}\n"+'\n'.join(f'- {k}: '+(' / '.join(x['text']+(f" ({x['ref']})" if x.get('ref') else '') for x in b[f]) if f=='background' else ' / '.join(f"{x['range']} {x['title']}" for x in b[f]) if f=='structure' else ', '.join(b[f]) if f=='themes' else str(b[f])) for k,f in (('한 줄','line'),('저자','author'),('수신자','audience'),('시기','time'),('갈래','genre'),('배경','background'),('목적','purpose'),('흐름','flow'),('구조','structure'),('하나님','god'),('주제','themes'),('연결','connection'),('읽기','reading')) if b.get(f))
m=rd(H+'/map_screens.txt')
out('2',hd(2)+f'\n\n===== 지도 화면의 글(1월 13일에 연 것) =====\n{m}\n\n===== 야곱의 길 열네 장면(지도 설명 전체) =====\n{tour}\n\n===== 큰 여정 서른한 가지 이름 =====\n'+' / '.join(f"{t['n']}({t['sub'].split(' · ')[-1]})" for t in T)+f'\n\n===== 서고: 처음 들어가서 책을 다 넘기기까지 화면의 글 =====\n{rd(C+"/shelf.txt")}\n\n===== 서고 개론 원고: 창세기, 출애굽기, 레위기 =====\n'+'\n'.join(bk(b) for b in B[:3]))
L=rd(A+'/template3.html').split('\n')
def cut(*rs): return '\n'.join(f'/* ---- template3.html {a}–{z}줄 ---- */\n'+'\n'.join((l if len(l)<6000 else l[:400]+' …(긴 자료 줄 줄임)') for l in L[a-1:z]) for a,z in rs)
def at(s): return next(i for i,l in enumerate(L,1) if s in l)
a0=at('미리 보기 날짜(시험용)'); mm=at('function mergeMem(a,b)'); fu=at('const chFuture='); rn=at('function render(){'); bd=at('function bind(){'); tt=at('해가 바뀐 채 앱이') if any('해가 바뀐 채 앱이' in l for l in L) else at('12-26: 화면을 켜 둔 채'); ov=at('function ovOpen(f)')
end=len(L)
out('3a',hd(3)+'\n\n===== 코드 묶음 1: 날짜, 저장, 합치기, 동기화, 오프라인 =====\n'+cut((a0,at('const here=posOfToday()')+16),(mm-12,mm+60),(at('function yrStats26')-6,at('function yrStats(Y)')+4),(tt-12,min(end,tt+260)))+'\n\n===== sync.js =====\n'+rd(A+'/site_src/sync.js')+'\n\n===== config.js =====\n'+re.sub(r'(apiKey|appId|messagingSenderId)(\s*:\s*)"[^"]*"',r'\1\2"…"',rd(A+'/site_src/config.js'))+'\n\n===== firestore.rules =====\n'+rd(A+'/site_src/firestore.rules')+'\n\n===== sw.js(만들어진 것) =====\n'+rd(A+'/site/sw.js'))
out('3b',hd(3)+'\n\n===== 코드 묶음 2: 화면 옮기기, 뒤로 가기, 열림과 막힘, 오늘·본문·묵상 =====\n'+cut((ov-8,ov+14),(fu-4,fu+22),(at('function renderRead(){')-2,at('function renderRead(){')+175),(at('function rgGoDay')-4,at('function rgGoDay')+12),(at('function renderQT(){'),at('function renderQT(){')+110),(at('function renderToday(){')-6,at('function bindToday(){')+45),(rn,rn+75),(bd,bd+110)))
out('3c',hd(3)+'\n\n===== 코드 묶음 3: 성경 서고(shelf.js)와 성경 지도(earth.js, 여는 쪽) =====\n'+cut((at('let EARTH_FAIL=false')-3,at('function earthClose(pop)')),(at('const SH_ACTS=')-4,at('function shelfClose(pop)')))+'\n\n===== shelf.js(그림 자료 줄은 줄임) =====\n'+'\n'.join(l for l in rd(A+'/site_src/shelf.js').split('\n')[330:])+'\n\n===== earth.js =====\n'+'\n'.join(l if len(l)<5000 else l[:300]+' …(줄임)' for l in rd(A+'/site_src/earth.js').split('\n')))
