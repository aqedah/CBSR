# 땅 모양(블록 단면) 그림 만들기 — 12-05 목사님: 밝은 땅 색, 높이 5배. 앱의 '땅 모양' 단추가 띄우는 그림.
# 쓰는 법: python3 tools/landblock.py [장면id …]  → site_src/img/landblock/<id>.webp
# 높이 자료: AWS Terrain Tiles(terrarium) — 받아서 /tmp/landblock_cache 에 둠. 그림은 CBSR이 직접 그림.
import math, io, os, sys, json, gzip, base64, urllib.request
import numpy as np
from PIL import Image, ImageDraw, ImageFont
HERE=os.path.dirname(os.path.abspath(__file__)); APP=os.path.join(HERE,'..'); OUT=os.path.join(APP,'site_src','img','landblock'); CACHE='/tmp/landblock_cache'
os.makedirs(OUT,exist_ok=True); os.makedirs(CACHE,exist_ok=True)
BIBLE=json.loads(gzip.decompress(base64.b64decode(open(os.path.join(APP,'bible.b64')).read())))
BK=json.load(open(os.path.join(APP,'plan.json'),encoding='utf-8'))['abbr'] if 'abbr' in json.load(open(os.path.join(APP,'plan.json'),encoding='utf-8')) else None
def verse(b,c,v,part=None):
    t=BIBLE[b-1][c-1][v-1]
    if part: assert part in t,(b,c,v,part); t=part
    return t
# ── 장면 ──  view: 보는 쪽(south=남쪽에서 북쪽을 봄, 앞면이 남쪽 끝) / west / east / north
#   pins: (이름, 경도, 위도, 작은 글, 추정?)   regions: (글, 경도, 위도)   road: [(경도, 위도) …] 점선(본문이 길을 밝히지 않음)
#   water: dead(염해) / sea(지중해, sea_west 경도보다 서쪽의 0m 이하)
SC=[
 dict(id="jer_jericho",t="예루살렘에서 여리고로 내려가는 길",ref=(42,10,30),part="어떤 사람이 예루살렘에서 여리고로 내려가다가 강도를 만나매",
      bb=(35.02,35.80,31.72,31.97),view="south",cut="앞면은 북위 31.72° (베들레헴 북쪽 – 염해 – 메드바)",
      pins=[("예루살렘",35.234,31.778,"약 750m"),("베다니",35.262,31.771,""),("여리고",35.452,31.853,"약 −250m"),("아둠밈 비탈",35.345,31.805,"수 15:7"),("느보 산",35.725,31.768,"신 34:1")],
      regions=[("요단 강",35.552,31.87),("염해(사해) 약 −430m",35.50,31.7215)],
      road=[(35.234,31.778),(35.262,31.771),(35.30,31.79),(35.345,31.805),(35.39,31.825),(35.42,31.84),(35.452,31.853)],
      note=(35.33,31.80,"약 27km 동안 1,000m 넘게 내려감"),water="dead",refs=[[42,10]],z=12),
 dict(id="elah",t="엘라 골짜기 — 다윗과 골리앗",ref=(9,17,3),bb=(34.82,34.99,31.62,31.78),view="east",cut="동쪽에서 서쪽(블레셋 평야 쪽)을 봄 · 앞면은 골짜기를 남북으로 자름(동경 34.99°)",sm=1.4,
      pins=[("소고",34.976,31.677,"",0,-60),("아세가",34.935,31.700,"",0,-80),("이스라엘 진",34.975,31.712,"",1,-80),("블레셋 진",34.952,31.678,"",1,-150)],
      regions=[("엘라 골짜기",34.955,31.692)],road=[],note=None,water=None,refs=[[9,17]],z=13),
 dict(id="carmel",t="갈멜 산에서 이스르엘까지",ref=(11,18,46),bb=(34.92,35.40,32.55,32.86),view="south",cut="앞면은 북위 32.55° (갈멜 산줄기 남쪽 – 이스르엘)",
      pins=[("갈멜 산",35.095,32.665,"엘리야 제단 전승지",1),("이스르엘",35.330,32.557,""),("하이파 만",35.03,32.82,"")],
      regions=[("지중해",34.96,32.70),("기손 시내",35.17,32.69),("이스르엘 골짜기",35.27,32.62)],
      road=[(35.095,32.665),(35.16,32.64),(35.24,32.60),(35.330,32.557)],note=None,water="sea",sea_west=35.05,refs=[[11,18]],z=12),
 dict(id="nebo",t="느보 산에서 바라본 땅",ref=(5,34,1),bb=(35.15,35.85,31.70,32.10),view="south",cut="앞면은 북위 31.70° (유대 산지 – 염해 – 모압 고원)",
      pins=[("느보 산(비스가)",35.725,31.768,"약 800m"),("여리고",35.444,31.871,""),("예루살렘",35.234,31.778,""),("모압 평지",35.62,31.84,"민 22:1")],
      regions=[("요단 강",35.555,31.95),("염해",35.52,31.725),("길르앗 쪽",35.72,32.06)],road=[(35.725,31.768),(35.60,31.81),(35.444,31.871)],
      note=None,water="dead",refs=[[5,34],[5,32]],z=12,roadlab="바라본 쪽"),
 dict(id="arnon",t="아르논 골짜기 — 모압의 경계",ref=(4,21,13),part="아르논은 모압과 아모리 사이에서 모압의 경계가 된 곳이라",bb=(35.70,36.10,31.33,31.60),view="west",cut="서쪽에서 동쪽을 봄 · 앞면은 동경 35.70° (모압 고원을 남북으로 자름)",
      pins=[("디본",35.776,31.500,""),("아로엘",35.807,31.471,"아르논 골짜기 가",1)],
      regions=[("아르논 골짜기(와디 무집)",35.72,31.46),("아모리(시혼) 땅",35.80,31.58),("모압 땅",35.80,31.36)],road=[],note=None,water="dead",refs=[[4,21],[4,22],[5,2],[5,3]],z=12), dict(id="gerizim",t="그리심 산과 에발 산",ref=(5,27,12),part="그리심 산에 서고",bb=(35.255,35.36,32.15,32.29),view="west",cut="서쪽에서 동쪽을 봄 · 앞면은 두 산을 남북으로 자름(동경 35.255°)",
      pins=[("그리심 산",35.272,32.200,"약 880m",0,-80),("에발 산",35.272,32.233,"약 940m",0,-80),("세겜",35.282,32.213,"",0,-140),("야곱의 우물",35.285,32.209,"요 4:6",1,-60)],
      regions=[],road=[],note=None,water=None,refs=[[5,11],[5,27],[6,8],[6,24],[7,9],[43,4]],z=13,sm=1.2),
 dict(id="harod",t="하롯 샘과 모레 산 — 기드온",ref=(7,7,1),part="하롯 샘 곁에 진을 쳤고 미디안의 진영은 그들의 북쪽이요 모레 산 앞 골짜기에 있었더라",bb=(35.30,35.52,32.42,32.66),view="west",cut="서쪽에서 동쪽을 봄 · 앞면은 이스르엘 골짜기를 남북으로 자름(동경 35.30°)",
      pins=[("하롯 샘",35.357,32.551,"기드온의 진",0,-80),("모레 산",35.355,32.613,"미디안의 진 북쪽",0,-90),("길보아 산",35.42,32.47,"삼상 31:1",0,-80),("이스르엘",35.330,32.557,"",0,-140)],
      regions=[("이스르엘 골짜기",35.40,32.58)],road=[],note=None,water=None,refs=[[7,6],[7,7],[9,28],[9,29],[9,31],[10,1]],z=12),
 dict(id="engedi",t="엔게디 광야 — 사울과 다윗",ref=(9,24,2),bb=(35.22,35.56,31.43,31.56),view="south",cut="앞면은 북위 31.43° (유대 광야 – 엔게디 절벽 – 염해)",
      pins=[("엔게디",35.388,31.461,"샘과 절벽"),("들염소 바위",35.37,31.47,"삼상 24:2",1,-150)],
      regions=[("유대 광야",35.28,31.50),("염해",35.47,31.47)],road=[],note=None,water="dead",refs=[[9,23],[9,24],[14,20],[22,1]],z=12),
 dict(id="ai",t="아이 성 — 매복과 골짜기",ref=(6,8,11),part="아이 북쪽에 진 치니 그와 아이 사이에는 한 골짜기가 있더라",bb=(35.18,35.36,31.88,32.00),view="south",cut="앞면은 북위 31.88° · 아이는 흔히 엣텔로 봄",
      pins=[("벧엘",35.222,31.932,"",0,-90),("아이",35.262,31.917,"",1,-110),("여호수아의 진",35.268,31.935,"아이 북쪽",1,-150),("복병",35.245,31.920,"아이 서쪽(8:9)",1,-50)],
      regions=[],road=[],note=None,water=None,refs=[[6,7],[6,8]],z=13,sm=1.2),
 dict(id="nazareth",t="나사렛 — 산 위의 동네",ref=(42,4,29),part="그 동네가 건설된 산 낭떠러지까지 끌고 가서",bb=(35.22,35.40,32.60,32.75),view="south",cut="앞면은 북위 32.60° (이스르엘 골짜기 – 나사렛 산지)",
      pins=[("나사렛",35.300,32.702,"",0,-90),("낭떠러지(전승지)",35.296,32.683,"",1,-60),("다볼 산",35.391,32.687,"",0,-80)],
      regions=[("이스르엘 골짜기",35.28,32.63)],road=[],note=None,water=None,refs=[[42,4],[42,1],[42,2],[40,2],[41,6]],z=13,sm=1.2),
 dict(id="jerusalem",t="예루살렘을 두른 산들",ref=(19,125,2),part="산들이 예루살렘을 두름과 같이 여호와께서 그의 백성을 지금부터 영원까지 두르시리로다",bb=(35.19,35.29,31.745,31.81),view="south",cut="앞면은 북위 31.745° (힌놈 골짜기 남쪽)",
      pins=[("성전산",35.2355,31.7780,"",0,-110),("감람산",35.2440,31.7790,"행 1:12",0,-70),("시온 산(서쪽 언덕)",35.2290,31.7720,"",0,-60),("베다니",35.2610,31.7710,"",0,-80)],
      regions=[("기드론 골짜기",35.2395,31.772),("힌놈 골짜기",35.2305,31.7675)],road=[],note=None,water=None,refs=[[19,125],[19,48],[19,122],[44,1],[42,19],[40,24],[41,13],[38,14],[10,15]],z=14,sm=1.2),
 dict(id="emmaus",t="엠마오로 가는 길",ref=(42,24,13),bb=(34.98,35.28,31.745,31.90),view="south",cut="앞면은 북위 31.745° · 엠마오의 자리는 여러 후보가 있음",
      pins=[("예루살렘",35.234,31.778,"약 750m",0,-90),("엠마오",35.05,31.84,"",1,-90)],
      regions=[],road=[(35.234,31.778),(35.19,31.795),(35.14,31.81),(35.09,31.83),(35.05,31.84)],note=None,water=None,refs=[[42,24]],z=13,sm=1.2), dict(id="michmash",t="믹마스 협곡 — 요나단과 보세스·세네 바위",ref=(9,14,5),bb=(35.18,35.285,31.82,31.92),view="east",cut="동쪽에서 서쪽을 봄 · 앞면은 협곡을 남북으로 자름(동경 35.285°)",sm=1.0,
      pins=[("믹마스",35.276,31.871,"블레셋 진(13:16)",0,-140),("게바",35.260,31.858,"이스라엘 쪽",0,-190),("보세스·세네 바위",35.272,31.865,"",1,-40)],
      regions=[("와디 수웨이닛",35.215,31.872)],road=[],note=None,water=None,refs=[[9,13],[9,14],[23,10]],z=14),
 dict(id="bethhoron",t="벧호론의 비탈",ref=(6,10,11),part="그들이 이스라엘 앞에서 도망하여 벧호론의 비탈에서 내려갈 때에",bb=(34.95,35.24,31.82,31.95),view="south",cut="앞면은 북위 31.82° (아얄론 골짜기 – 기브온)",
      pins=[("기브온",35.183,31.847,"",0,-90),("윗 벧호론",35.113,31.886,"",0,-100),("아랫 벧호론",35.083,31.890,"",0,-60)],
      regions=[("아얄론 골짜기",35.00,31.86)],road=[(35.183,31.847),(35.15,31.87),(35.113,31.886),(35.083,31.890),(35.03,31.875)],note=None,water=None,refs=[[6,10],[9,13],[14,8],[14,25]],z=13,roadlab="쫓긴 길(대략)"),
 dict(id="gerasa",t="거라사 지방의 비탈",ref=(41,5,13),part="거의 이천 마리 되는 떼가 바다를 향하여 비탈로 내리달아 바다에서 몰사하거늘",bb=(35.53,35.75,32.74,32.90),view="south",cut="앞면은 북위 32.74° · 장소는 호수 동쪽 쿠르시로 흔히 봄",
      pins=[("쿠르시",35.650,32.825,"거라사인의 지방",1,-90),("가버나움",35.575,32.881,"",0,-80)],
      regions=[("갈릴리 호수 약 −210m",35.58,32.80),("골란 고원",35.71,32.86)],road=[],note=None,water="galilee",refs=[[41,5],[40,8],[42,8]],z=13),
 dict(id="galilee",t="갈릴리 호수와 둘레",ref=(40,4,13),bb=(35.45,35.72,32.68,32.95),view="south",cut="앞면은 북위 32.68° (호수 남쪽 끝 – 요단 강 나가는 곳)",
      pins=[("가버나움",35.575,32.881,"",0,-90),("막달라",35.515,32.825,"",0,-70),("디베랴",35.540,32.795,"요 6:23",0,-90),("아르벨 산",35.495,32.810,"절벽",0,-150),("벳새다",35.632,32.910,"",1,-90)],
      regions=[("갈릴리 호수 약 −210m",35.58,32.75),("골란 고원",35.70,32.80)],road=[],note=None,water="galilee",refs=[[40,4],[40,13],[40,14],[41,1],[41,4],[41,6],[42,5],[43,6],[43,21]],z=12),
 dict(id="adam",t="아담 성읍에서 여리고 앞까지 — 요단이 그침",ref=(6,3,16),part="아담 성읍 변두리에 일어나 한 곳에 쌓이고",bb=(35.38,35.72,31.80,32.15),view="south",cut="앞면은 북위 31.80° (여리고 남쪽 – 요단 건너편)",
      pins=[("아담",35.552,32.100,"물이 쌓인 곳",1,-90),("여리고",35.444,31.871,"",0,-90),("길갈",35.500,31.860,"",1,-150)],
      regions=[("요단 강",35.55,31.96),("요단 골짜기",35.60,32.04)],road=[],note=None,water="dead",refs=[[6,3],[6,4]],z=12),
 dict(id="samaria",t="사마리아 산 위의 성",ref=(11,16,24),part="세멜에게서 사마리아 산을 사고 그 산 위에 성읍을 건축하고",bb=(35.12,35.29,32.22,32.33),view="south",cut="앞면은 북위 32.22°",
      pins=[("사마리아 성",35.195,32.276,"오므리·아합의 왕성",0,-100)],regions=[],road=[],note=None,water=None,refs=[[11,16],[11,20],[11,22],[12,6],[12,7],[12,17]],z=13,sm=1.0),
 dict(id="sinai",t="시내 산과 산 앞 광야",ref=(2,19,2),part="이스라엘이 거기 산 앞에 장막을 치니라",bb=(33.88,34.06,28.48,28.62),view="north",cut="북쪽 들판에서 남쪽을 봄 · 시내 산의 자리는 견해가 갈림(전통 장소: 제벨 무사)",
      pins=[("시내 산",33.975,28.539,"전통 장소 제벨 무사",1,-110),("장막 친 들",33.960,28.565,"전통 장소",1,-70),("성 캐서린 수도원",33.976,28.556,"",0,-150)],
      regions=[],road=[],note=None,water=None,refs=[[2,19],[2,20],[2,24],[2,32],[2,34],[11,19]],z=13,sm=1.0,colrel=1),
]
def t2(lon,lat,Z): n=2**Z; return (lon+180)/360*n,(1-math.log(math.tan(math.radians(lat))+1/math.cos(math.radians(lat)))/math.pi)/2*n
def dem(W,E,S,N,Z):
    x0,y0=t2(W,N,Z); x1,y1=t2(E,S,Z); tx0,ty0,tx1,ty1=int(x0),int(y0),int(x1),int(y1)
    big=np.zeros(((ty1-ty0+1)*256,(tx1-tx0+1)*256),np.float32)
    for tx in range(tx0,tx1+1):
        for ty in range(ty0,ty1+1):
            f=f"{CACHE}/{Z}_{tx}_{ty}.png"
            if not os.path.exists(f): open(f,'wb').write(urllib.request.urlopen(f"https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{tx}/{ty}.png").read())
            a=np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
            big[(ty-ty0)*256:(ty-ty0+1)*256,(tx-tx0)*256:(tx-tx0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
    return big[int((y0-ty0)*256):int((y1-ty0)*256),int((x0-tx0)*256):int((x1-tx0)*256)]
FONT='/usr/share/fonts/opentype/noto/NotoSansCJK-%s.ttc'
F=lambda s,b=False: ImageFont.truetype(FONT%('Bold' if b else 'Regular'),s,index=1)
EX=5.0
def render(sc):
    W,E,S,N=sc['bb']; D=dem(W,E,S,N,sc['z']); H0,W0=D.shape
    my=lambda la: math.log(math.tan(math.pi/4+math.radians(la)/2))
    geo=lambda lon,lat: ((my(N)-my(lat))/(my(N)-my(S))*(H0-1),(lon-W)/(E-W)*(W0-1))
    kmx=(E-W)*111.32*math.cos(math.radians((N+S)/2)); kmy=(N-S)*110.9
    v=sc['view']; k={"south":0,"west":1,"north":2,"east":-1}[v]
    G0=np.rot90(D,k); front_km= kmx if v in("south","north") else kmy; depth_km= kmy if v in("south","north") else kmx
    def rot(r,c):   # 원래 (행,열) → 돌린 (행,열)
        for _ in range(k%4): r,c=(W0_ if False else 0),0
        return r,c
    def tr(r,c):
        h,w=H0,W0
        if k==0: return r,c
        if k==2: return h-1-r,w-1-c
        if k==1: return w-1-c,r       # 반시계: new[i,j]=old[j,w-1-i]
        return c,h-1-r                # 시계: new[i,j]=old[h-1-j,i]
    NC=1700; NR=300; Hh,Ww=G0.shape
    from scipy.ndimage import zoom as _zoom, gaussian_filter as _gf
    G=_zoom(_gf(G0,sc.get('sm',0.8)),(NR/Hh,NC/Ww),order=1)[:NR,:NC]   # 부드럽게 줄임(뾰족한 줄무늬 막기)
    if G.shape!=(NR,NC): G=np.pad(G,((0,NR-G.shape[0]),(0,NC-G.shape[1])),mode='edge')
    IMW=2000; X0=150; KMX=NC/front_km; HPX=KMX*EX/1000
    BASE=float(max(G.min(),-430)) if sc.get('water')=='dead' else float(min(max(G.min(),0),np.percentile(G,2)))   # 가장 낮은 땅을 0으로(높이 차이만 키움)
    rel=float(np.percentile(G,99.5)-BASE); top_room=rel*HPX
    DEPTH=360; SHEAR=0.30; BOT=-max(250,rel*0.35)
    YF=int(250+DEPTH+top_room*0.9); IMH=int(YF-BOT*HPX+ (G.max()*0))  # 아래 여백은 뒤에서 더함
    yb=lambda r: YF-(NR-1-r)/(NR-1)*DEPTH
    xs=lambda c,r: X0+c+(NR-1-r)/(NR-1)*DEPTH*SHEAR
    yB0=lambda r: yb(r)-BOT*HPX
    IMH=int(yB0(NR-1))+140
    # 물
    wat=np.zeros_like(G,bool); lvl=np.zeros_like(G)
    if sc.get('water') in ('dead',): m=G<-395; wat|=m; lvl[m]=-415
    if sc.get('water')=='galilee': m=G<-200; wat|=m; lvl[m]=-210   # 갈릴리 호수 수면 약 −210m
    if sc.get('water')=='sea':
        cols=np.linspace(0,Ww-1,NC); # 경도 판단은 돌리기 전 기준이 필요 → south/north 보기만 지원
        lonc=W+(E-W)*np.arange(NC)/(NC-1) if v=="south" else E-(E-W)*np.arange(NC)/(NC-1)
        m=(G<=1)&(lonc[None,:]<sc.get('sea_west',99)); wat|=m; lvl[m]=0
    Gs=np.where(wat,lvl,G); Gc=Gs.copy(); Gs=Gs-BASE
    if sc.get('colrel'): Gc=Gs*0.6   # 높은 산지(시내)는 색을 낮은 땅 기준으로 — 너무 어둡지 않게   # Gc: 색 고르는 데 쓰는 실제 높이
    # 음영·색
    gy,gx=np.gradient(Gs); sx=gx/(front_km/NC*1000); sy=gy/(depth_km/NR*1000)
    az,alt=math.radians(315),math.radians(40); L=np.sqrt(sx**2+sy**2+1)
    sh=(math.sin(alt)+math.cos(alt)*(-sx*-math.sin(az)+sy*math.cos(az)))/L
    sh=np.clip(0.80+0.55*(sh-0.6),0.55,1.15)
    stops=[(-430,(214,204,168)),(-300,(232,218,178)),(0,(240,226,190)),(300,(234,214,172)),(600,(220,196,150)),(900,(204,178,132)),(1300,(190,164,122))]
    hs=np.array([s[0] for s in stops],float); cs=np.array([s[1] for s in stops],float)
    Cc=np.stack([np.interp(Gc,hs,cs[:,i]) for i in range(3)],-1)*sh[...,None]
    Cc[wat]=np.array([96,152,192])*(0.92+0.08*sh[wat,None]); Cc=np.clip(Cc,0,255).astype(np.uint8)
    img=np.zeros((IMH,IMW,3),np.uint8); img[:]=(244,238,226); top=np.full(IMW+10,10**9)
    for r in range(NR-1,-1,-1):
        y0=yb(r); yB=int(y0-BOT*HPX)
        for c in range(NC):
            x=int(xs(c,r)); y=int(y0-Gs[r,c]*HPX); t=top[x]
            if y<t:
                img[max(y,0):min(t,yB),x]=(178,138,98) if c>=NC-2 else Cc[r,c]; top[x]=y
    prof=Gs[-1]
    for c in range(NC):
        x=int(xs(c,NR-1)); y=int(yb(NR-1)-prof[c]*HPX); yB=int(yB0(NR-1))
        dd=np.arange(y,yB); d=(dd-y)/max(1,yB-y); band=((dd-y)//14)%2
        base=np.array([196,156,112])[None]*(1-d[:,None]*0.4)+np.array([150,114,82])[None]*d[:,None]*0.4
        img[y:yB,x]=np.clip(base*np.where(band,0.96,1.0)[:,None],0,255)
        if wat[-1,c]: yb2=int(yb(NR-1)-(G[-1,c]-BASE)*HPX) if sc.get('water')=='sea' else y+3; img[y:min(yB,max(y+3,yb2)),x]=(84,140,182)
    im=Image.fromarray(img); dr=ImageDraw.Draw(im)
    dr.line([(xs(c,NR-1),yb(NR-1)-prof[c]*HPX) for c in range(NC)],fill=(255,250,240),width=3)
    def P(lon,lat):
        r,c=geo(lon,lat); r,c=tr(r,c); Hn,Wn=G0.shape; rr=min(max(r,0),Hn-1)/(Hn-1)*(NR-1); cc=min(max(c,0),Wn-1)/(Wn-1)*(NC-1)
        h=Gs[int(rr),int(cc)]; return xs(cc,rr), yb(rr)-h*HPX
    if sc['road']:
        RP=[P(*p) for p in sc['road']]
        for a,b in zip(RP,RP[1:]):
            n=max(1,int(math.hypot(b[0]-a[0],b[1]-a[1])/10))
            for i in range(0,n,2): dr.line([(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n),(a[0]+(b[0]-a[0])*(i+1)/n,a[1]+(b[1]-a[1])*(i+1)/n)],fill=(140,30,30),width=5)
    for pn in sc['pins']:
        n,lon,lat,sub=pn[:4]; est=len(pn)>4 and pn[4]
        x,y=P(lon,lat); dy=pn[5] if len(pn)>5 else -90; dr.line([(x,y),(x,y+dy+18)],fill=(60,45,30),width=2); dr.ellipse([x-6,y-6,x+6,y+6],fill=(180,40,40),outline='white',width=2)
        t=n+(" (추정)" if est else ""); f=F(28,True); w=dr.textlength(t,font=f); bx=x-w/2-12; by=y+dy-24
        dr.rounded_rectangle([bx,by,bx+w+24,by+(64 if sub else 40)],8,fill=(255,252,245),outline=(120,95,60),width=2); dr.text((x-w/2,by+2),t,font=f,fill=(50,35,20))
        if sub: fs=F(20); ws=dr.textlength(sub,font=fs); dr.text((x-ws/2,by+38),sub,font=fs,fill=(110,85,55))
    for t,lon,lat in sc['regions']:
        x,y=P(lon,lat); f=F(26,True); w=dr.textlength(t,font=f)
        dr.text((x-w/2,y-14),t,font=f,fill=(255,255,255),stroke_width=3,stroke_fill=(70,90,110) if ('강' in t or '해' in t or '시내' in t or '만' in t) else (120,92,60))
    if sc.get('note'):
        lon,lat,tt=sc['note']; x1,y1=P(lon,lat); ff=F(24,True); tw=dr.textlength(tt,font=ff)
        dr.rounded_rectangle([x1-162,y1+14,x1-138+tw,y1+52],8,fill=(255,250,240)); dr.text((x1-150,y1+16),tt,font=ff,fill=(140,30,30))
    b,c,vv=sc['ref']; q=verse(b,c,vv,sc.get('part')); AB=["창","출","레","민","신","수","삿","룻","삼상","삼하","왕상","왕하","대상","대하","스","느","에","욥","시","잠","전","아","사","렘","애","겔","단","호","욜","암","옵","욘","미","나","합","습","학","슥","말","마","막","눅","요","행","롬","고전","고후","갈","엡","빌","골","살전","살후","딤전","딤후","딛","몬","히","약","벧전","벧후","요일","요이","요삼","유","계"]
    dr.text((60,40),sc['t'],font=F(54,True),fill=(55,38,22))
    qt=f"\"{q}\" ({AB[b-1]} {c}:{vv})"; fq=F(28)
    while dr.textlength(qt,font=fq)>IMW-120 and fq.size>20: fq=F(fq.size-1)
    dr.text((62,112),qt,font=fq,fill=(95,70,45)); dr.text((62,156),"땅을 자른 모습 · "+sc['cut'],font=F(24),fill=(120,95,65))
    sy0=IMH-80; km10=KMX*(10 if front_km>30 else 2); lab="10km" if front_km>30 else "2km"
    dr.line([(150,sy0),(150+km10,sy0)],fill=(60,45,30),width=5); dr.text((150,sy0+10),lab,font=F(22),fill=(60,45,30))
    lg="높이는 5배로 키움"+("  ·  붉은 점선: "+(sc.get('roadlab') or "길(대략, 본문은 길을 밝히지 않음)") if sc['road'] else "")+("  ·  (추정): 위치가 확실하지 않은 곳" if any(len(p)>4 and p[4] for p in sc['pins']) else "")
    dr.text((150+km10+40,sy0-14),lg,font=F(22),fill=(60,45,30))
    dr.text((IMW-620,IMH-34),"높이 자료: AWS Terrain Tiles(SRTM 등) · CBSR 직접 그림",font=F(18),fill=(130,110,85))
    im.save(f"{OUT}/{sc['id']}.webp",quality=82); return f"{OUT}/{sc['id']}.webp"
if __name__=="__main__":
    want=sys.argv[1:]
    for sc in SC:
        if want and sc['id'] not in want: continue
        p=render(sc); print(sc['id'],os.path.getsize(p)//1024,'KB')
    json.dump([{"id":s["id"],"t":s["t"],"refs":s["refs"]} for s in SC],open(f"{OUT}/index.json","w",encoding="utf-8"),ensure_ascii=False)
