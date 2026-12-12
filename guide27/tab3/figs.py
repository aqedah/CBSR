import math,sys,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from eng import *
from pal import P
_gid=[0]
def S(yaw,pitch,k,ox,oy): return Scene(yaw,pitch,k,ox,oy,ink=P.ink)
def hgrad(sc,col,a=.80,b=1.16,c=.72):
    _gid[0]+=1; i=f'g{_gid[0]}'
    sc.defs.append(f'<linearGradient id="{i}" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="{shade(col,a)}"/><stop offset=".32" stop-color="{shade(col,b)}"/><stop offset=".62" stop-color="{col}"/><stop offset="1" stop-color="{shade(col,c)}"/></linearGradient>')
    return f'url(#{i})'
def vgrad(sc,c1,c2):
    _gid[0]+=1; i=f'g{_gid[0]}'
    sc.defs.append(f'<linearGradient id="{i}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient>')
    return f'url(#{i})'
def ell(sc,c,r,fill,stroke=None,sw=.7,layer=0,bias=0,op=1):
    Q=sc.P(*c); rx=r*sc.k; ry=rx*sc.sp; st=sc.ink if stroke is None else stroke
    sc.add(f'<ellipse cx="{f1(Q[0])}" cy="{f1(Q[1])}" rx="{f1(rx)}" ry="{f1(ry)}" fill="{fill}" stroke="{st}" stroke-width="{sw}" opacity="{op}"/>',sc.dep(*c)+bias,layer)
def cyl(sc,c,r,h,col,layer=0,bias=0,sw=.7,r2=None,top=True,topcol=None,flat=False):
    x,y,z=c; r2=r if r2 is None else r2
    B=sc.P(x,y,z); T=sc.P(x,y+h,z); rb=r*sc.k; yb=rb*sc.sp; rt=r2*sc.k; yt=rt*sc.sp
    fill=col if flat else hgrad(sc,col)
    d=f'M{f1(B[0]-rb)},{f1(B[1])} A{f1(rb)},{f1(yb)} 0 0 0 {f1(B[0]+rb)},{f1(B[1])} L{f1(T[0]+rt)},{f1(T[1])} A{f1(rt)},{f1(yt)} 0 0 1 {f1(T[0]-rt)},{f1(T[1])} Z'
    g=f'<path d="{d}" fill="{fill}" stroke="{sc.ink}" stroke-width="{sw}" stroke-linejoin="round"/>'
    if top: g+=f'<ellipse cx="{f1(T[0])}" cy="{f1(T[1])}" rx="{f1(rt)}" ry="{f1(yt)}" fill="{topcol or shade(col,1.18)}" stroke="{sc.ink}" stroke-width="{sw}"/>'
    sc.add(g,sc.dep(x,y+h/2,z)+bias,layer)
def zig(sc,a,b,n,hgt,col,layer=0,bias=0.02,sw=.5):
    # a→b 모서리 위에 톱니(금 테의 관) n개
    pts=[]
    for i in range(n):
        t0=i/n; t1=(i+1)/n; tm=(t0+t1)/2
        p0=tuple(a[j]+(b[j]-a[j])*t0 for j in range(3)); p1=tuple(a[j]+(b[j]-a[j])*t1 for j in range(3)); pm=tuple(a[j]+(b[j]-a[j])*tm for j in range(3))
        pm=(pm[0],pm[1]+hgt,pm[2]); pts+= [p0,pm] if i<n-1 else [p0,pm,p1]
    sc.face(pts+[b,a],col,sw=sw,layer=layer,bias=bias)
def dash3(sc,a,b,layer=0,col='#9a9a9a',bias=0):
    sc.line3(a,b,col=col,sw=.5,layer=layer,dash='1.6 1.8',bias=bias)

def cherub(sc,x0,y0,zc,dr,layer,col,sB=1.38):
    # 무릎 꿇고 마주 앉은 그룹. x0=바깥 끝, dr=+1이면 +x 쪽(안쪽)을 봄. 옆모습을 x–y 평면에 그림
    X=lambda u,v,z=zc:(x0+dr*u,y0+v,z)
    B=lambda u,v:X(u*sB,v*sB)
    dk=shade(col,.76); lt=shade(col,1.22); ln=shade(col,.5)
    def wing(z,fill,bias,dv=0):
        V=lambda u,v:X(u,v+dv,z)
        tips=[(1.17,.80),(1.07,.745),(.97,.695),(.87,.65),(.77,.61),(.67,.575),(.57,.545),(.47,.52),(.38,.50)]
        c=[('M',V(.17,.60)),('C',V(.20,.70),V(.27,.775),V(.38,.79)),('C',V(.66,.80),V(.98,.84),V(1.22,.895)),('L',V(*tips[0]))]
        for k in range(1,len(tips)):
            u,v=tips[k]; pu,pv=tips[k-1]
            c+= [('L',V(pu-.062,pv+.022)),('Q',V(u+.035,v+.035),V(u,v))]
        c+= [('C',V(.30,.47),V(.22,.48),V(.19,.52)),('C',V(.17,.55),V(.16,.58),V(.17,.60)),('Z',)]
        dp=sc.dep(*V(.6,.7))
        sc.path3(c,fill=fill,sw=.6,layer=layer,depth=dp,bias=bias)
        # 깃 줄: 덮깃 두 줄과 큰 깃
        sc.path3([('M',V(.24,.72)),('C',V(.50,.745),V(.86,.785),V(1.17,.855))],stroke=ln,sw=.4,layer=layer,depth=dp,bias=bias+.001)
        sc.path3([('M',V(.22,.635)),('C',V(.46,.66),V(.76,.705),V(1.06,.79))],stroke=ln,sw=.3,layer=layer,depth=dp,bias=bias+.001)
        for k in range(1,len(tips)):
            u,v=tips[k-1]
            sc.path3([('M',V(u-.062,v+.022)),('L',V(u-.15,v+.075))],stroke=ln,sw=.28,layer=layer,depth=dp,bias=bias+.001)
        for u in (.34,.46,.58,.70,.82,.94,1.06):
            v=.735+.11*(u-.3)/.8
            sc.path3([('M',V(u,v)),('Q',V(u+.035,v-.02),V(u+.02,v-.055))],stroke=ln,sw=.25,layer=layer,depth=dp,bias=bias+.001)
    wing(zc-.26,dk,-.2,.05)
    dp=sc.dep(*X(.4,.5))
    # 옷 입은 몸: 발뒤꿈치 위에 앉아 무릎을 앞으로
    body=[('M',B(.03,0)),('L',B(.56,0)),('C',B(.60,.03),B(.59,.10),B(.52,.13)),('C',B(.46,.16),B(.42,.18),B(.40,.22)),
          ('C',B(.43,.32),B(.44,.42),B(.41,.50)),('C',B(.39,.54),B(.34,.56),B(.30,.555)),
          ('C',B(.22,.54),B(.15,.44),B(.12,.30)),('C',B(.08,.24),B(.03,.14),B(.02,.06)),('Z',)]
    sc.path3(body,fill=col,sw=.65,layer=layer,depth=dp)
    sc.path3([('M',B(.33,.50)),('C',B(.42,.46),B(.47,.40),B(.46,.33)),('L',B(.42,.32))],stroke=ln,sw=.5,layer=layer,depth=dp,bias=.003)
    sc.path3([('M',B(.13,.27)),('C',B(.26,.17),B(.40,.20),B(.52,.13))],stroke=ln,sw=.4,layer=layer,depth=dp,bias=.003)
    sc.path3([('M',B(.20,.42)),('C',B(.22,.26),B(.16,.12),B(.10,.02))],stroke=ln,sw=.35,layer=layer,depth=dp,bias=.003)
    sc.path3([('M',B(.30,.20)),('C',B(.34,.12),B(.40,.06),B(.50,.03))],stroke=ln,sw=.3,layer=layer,depth=dp,bias=.003)
    wing(zc+.2,lt,.2)
    # 머리(조금 숙임)와 머리카락: 날개 위로 보이게 나중에 그림
    hc=sc.P(*B(.385,.655)); r=.088*sB*sc.k; dh=sc.dep(*X(.6,.7,zc+.2))
    sc.add(f'<ellipse cx="{f1(hc[0])}" cy="{f1(hc[1])}" rx="{f1(r*.9)}" ry="{f1(r)}" fill="{col}" stroke="{sc.ink}" stroke-width=".65"/>',dh+.21,layer)

def ark(k=52,w=118,full=True):
    sc=S(25,20,k,0,0); L,W,H=2.5,1.5,1.5; g=P.gold; pg=P.pgold
    sc.ox=80; sc.oy=(4.42*sc.cp)*k+6 if full else (3.05*sc.cp)*k+6
    # 먼 채(서쪽 끝)
    py=-.09
    sc.pole((-.13,py,-.85),(-.13,py,2.35),r=.05*k,col=g,layer=0)
    # 발
    for (fx,fz) in ((0,0),(L-.22,0),(0,W-.22),(L-.22,W-.22)): sc.box(fx,-.18,fz,.22,.18,.22,shade(g,.9),layer=1,sw=.55)
    # 몸체
    sc.box(0,0,0,L,H,W,g,layer=1,faces='fs')
    # 앞면·옆면 속 테두리(판 장식)
    for pp in ([(.16,.16,W),(L-.16,.16,W),(L-.16,H-.34,W),(.16,H-.34,W)],):
        sc.face(pp,'none',stroke=shade(g,.62),sw=.5,layer=1,bias=.01)
    sc.face([(L,.16,.16),(L,.16,W-.16),(L,H-.34,W-.16),(L,H-.34,.16)],'none',stroke=shade(g,.55),sw=.5,layer=1,bias=.01)
    # 윗테(금 테): 띠 + 톱니
    for a,b in (((0,H,W),(L,H,W)),((L,H,W),(L,H,0))):
        lo=(a[0],H-.2,a[2]); lo2=(b[0],H-.2,b[2])
        sc.face([lo,lo2,b,a],shade(g,1.12 if a[2]==b[2] else .92),sw=.55,layer=1,bias=.02)
        m=(a[0],H-.1,a[2]); m2=(b[0],H-.1,b[2]); sc.line3(m,m2,col=shade(g,.6),sw=.4,layer=1,bias=.03)
    # 열린 윗면: 테두리와 속
    t=.09
    sc.face([(0,H,0),(L,H,0),(L,H,W),(0,H,W)],shade(g,1.2),layer=1,bias=.03)
    A=(t,H,t);B=(L-t,H,t);C=(L-t,H,W-t);D=(t,H,W-t); E=(t+(W-2*t)*sc.sa/sc.ca,H,W-t)
    if full:
        sc.face([A,B,C,E],shade(g,.60),layer=1,bias=.04,sw=.5); sc.face([A,E,D],shade(g,.46),layer=1,bias=.041,sw=.5)
    # 톱니 관(뒤쪽 두 변은 먼저, 앞쪽 두 변은 나중)
    zh=.07
    zig(sc,(0,H,0),(L,H,0),14,zh,shade(g,1.05),layer=1,bias=.035); zig(sc,(0,H,0),(0,H,W),8,zh,shade(g,.95),layer=1,bias=.036)
    if not full:
        sc.box(0,H,0,L,.1,W,pg,layer=4,sw=.6)
    zig(sc,(0,H,W),(L,H,W),14,zh,shade(g,1.2),layer=2 if full else 5,bias=.05); zig(sc,(L,H,W),(L,H,0),8,zh,shade(g,.95),layer=2 if full else 5,bias=.05)
    # 가까운 채(동쪽 끝)와 고리
    sc.ring((-.13,py,W-.11),rx=.085*k*sc.ca,ry=.085*k*sc.cp,col=pg,layer=1,bias=.2,sw=1.5,rot=8)
    sc.pole((L+.13,py,-.85),(L+.13,py,2.35),r=.05*k,col=g,layer=3)
    for z in (.11,W-.11): sc.ring((L+.13,py,z),rx=.085*k*sc.ca,ry=.085*k*sc.cp,col=pg,layer=3,bias=.2,sw=1.5,rot=8)
    ys=H if not full else 2.85     # 속죄소 바닥 높이
    if full:
        # 증거판 둘(글자 없이)
        st=P.stone
        for i,(tx,tz) in enumerate(((.70,.60),(1.36,.74))):
            sc.box(tx,1.72,tz,.46,.52,.08,st,layer=3,sw=.6,top=1.12,front=1.0,side=.78)
        for p in ((.70,1.72,.68),(1.16,1.72,.68),(1.36,1.72,.82),(1.82,1.72,.82)): dash3(sc,p,(p[0],H-.22,p[2]),layer=2,bias=.3)
        # 맞춤 점선
        for p in ((0,W),(L,W),(L,0)): dash3(sc,(p[0],ys,p[1]),(p[0],H+.1,p[1]),layer=3,bias=-1)
        sc.box(0,ys,0,L,.1,W,pg,layer=4,sw=.6)
    cherub(sc,.02,ys+.1,W/2,1,5,pg); cherub(sc,L-.02,ys+.1,W/2,-1,5,pg)
    Wd=330; Hh=sc.oy+((L*sc.sa+2.35*sc.ca)*sc.sp+.2*sc.cp)*k+10
    return sc,Wd,Hh
def ark_fig():
    sc,Wd,Hh=ark(); k=sc.k; L,W,H=2.5,1.5,1.5; col=P.green
    sc.num(7,(.50,2.95+.78,W/2+.2),(26,30),col=col); sc.num(6,(L,2.9,.4),(266,84),col=col)
    sc.num(5,(1.82,2.0,.82),(270,124),col=col); sc.num(2,(L,H-.05,.9),(275,168),col=col)
    sc.num(1,(L,.7,.45),(282,205),col=col); sc.num(4,(L+.13,-.09,-.8),(292,238),col=col); sc.num(3,(-.13,-.09,W-.11),(18,Hh-22),col=col)
    sc.dim((0,-.18,W),(L,-.18,W),'2.5규빗(약 113cm)',off=(-10,20),toff=(-14,10))
    sc.dim((0,0,W),(0,H,W),'1.5규빗',off=(-13,0),toff=(-4,2),anchor='end')
    sc.dim((L,-.18,W),(L,-.18,0),'1.5규빗(약 68cm)',off=(14,14),toff=(4,12),anchor='start')
    return sc.svg(Wd,Hh,110)

# ───────── 공통 작은 것들 ─────────
def lab(sc,xy,t,size=7,anchor='middle',weight=500,fill=None): sc.text(xy,t,size=size,fill=fill or P.label,anchor=anchor,weight=weight)
def leader(sc,target,at,t,anchor='start',size=7,weight=500,dy=2.4,dot=True):
    T=sc.P(*target) if len(target)==3 else target
    sc.o(f'<line x1="{f1(T[0])}" y1="{f1(T[1])}" x2="{f1(at[0])}" y2="{f1(at[1])}" stroke="#777" stroke-width=".5"/>'+(f'<circle cx="{f1(T[0])}" cy="{f1(T[1])}" r="1.1" fill="#555"/>' if dot else ''))
    dx=2.5 if anchor=='start' else (-2.5 if anchor=='end' else 0)
    sc.text((at[0]+dx,at[1]+dy),t,size=size,fill=P.label,anchor=anchor,weight=weight)
def flame(x,y,h,c1=None,c2=None):
    c1=c1 or P.fire; c2=c2 or P.fire2; w=h*.42
    return (f'<path d="M{x:.1f},{y:.1f} C{x-w:.1f},{y-h*.25:.1f} {x-w*.5:.1f},{y-h*.62:.1f} {x+w*.1:.1f},{y-h:.1f} C{x+w*.15:.1f},{y-h*.66:.1f} {x+w:.1f},{y-h*.5:.1f} {x:.1f},{y:.1f}Z" fill="{c1}" stroke="none"/>'
            f'<path d="M{x:.1f},{y:.1f} C{x-w*.5:.1f},{y-h*.2:.1f} {x-w*.2:.1f},{y-h*.4:.1f} {x+w*.08:.1f},{y-h*.58:.1f} C{x+w*.1:.1f},{y-h*.38:.1f} {x+w*.5:.1f},{y-h*.28:.1f} {x:.1f},{y:.1f}Z" fill="{c2}"/>')
def smoke(x,y,h,col=None,sw=.9,n=2):
    col=col or P.smoke; g=''
    for i in range(n):
        o=(i-.5*(n-1))*h*.09
        g+=f'<path d="M{x+o:.1f},{y:.1f} C{x+o-h*.14:.1f},{y-h*.25:.1f} {x+o+h*.16:.1f},{y-h*.45:.1f} {x+o:.1f},{y-h*.68:.1f} C{x+o-h*.1:.1f},{y-h*.82:.1f} {x+o+h*.06:.1f},{y-h*.92:.1f} {x+o+h*.02:.1f},{y-h:.1f}" fill="none" stroke="{col}" stroke-width="{sw}" stroke-linecap="round" opacity=".8"/>'
    return g
def horn(sc,x,y,z,sx,sz,s,col,layer=0):
    # 모퉁이 뿔: (x,y,z)=모퉁이 꼭짓점, 안쪽 방향 sx,sz(±1)
    a=(x,y,z); b=(x+sx*s,y,z); c=(x+sx*s,y,z+sz*s); d=(x,y,z+sz*s); t=(x+sx*s*.12,y+s*1.25,z+sz*s*.12)
    for f,sh in (([a,b,t],1.0),([b,c,t],.86),([c,d,t],.95),([d,a,t],1.1)): sc.face(f,shade(col,sh),sw=.5,layer=layer)

# ───────── ① 전체 조감 ─────────
def court3d():
    k=2.78; sc=S(27,33,k,0,0); sc.ox=80; sc.oy=30
    W,D,Hf=100,50,5; lin=P.linen
    # 땅
    sc.face([(-4,0,-4),(W+4,0,-4),(W+4,0,D+4),(-4,0,D+4)],P.ground,stroke='none',layer=-2)
    def side(a,b,n,layer,sh,gate=None):
        # a→b 변에 포장과 기둥
        for i in range(n):
            p0=tuple(a[j]+(b[j]-a[j])*i/n for j in range(3)); p1=tuple(a[j]+(b[j]-a[j])*(i+1)/n for j in range(3))
            col=shade(lin,sh); isg=gate and gate[0]<=i<gate[1]
            if isg: col=shade(P.yarn,1.0)
            sc.face([p0,p1,(p1[0],Hf,p1[2]),(p0[0],Hf,p0[2])],col,sw=.35,stroke=shade(P.ink,1.5),layer=layer)
            if isg:
                for q in (.33,.66): sc.line3((p0[0],Hf*q,p0[2]),(p1[0],Hf*q,p1[2]),col=shade(P.yarn2,1.0),sw=.5,layer=layer,bias=.01)
        for i in range(n+1):
            p=tuple(a[j]+(b[j]-a[j])*i/n for j in range(3))
            sc.line3(p,(p[0],Hf+.5,p[2]),col=P.ink,sw=.8,layer=layer,bias=.02)
    side((0,0,0),(W,0,0),20,-1,.97); side((0,0,0),(0,0,D),10,-1,.9)
    # 성막(덮개 덮인 모습)
    x0,x1,z0,z1,h=20,50,20,30,10; sl=P.seal
    sc.face([(x0-.3,h,z0-.3),(x1,h,z0-.3),(x1,h,z1+.3),(x0-.3,h,z1+.3)],shade(sl,1.5),layer=1)
    for xx in range(x0+4,x1,4): sc.line3((xx,h,z0-.3),(xx,h,z1+.3),col=shade(sl,1.05),sw=.3,layer=1,bias=.02)
    sc.face([(x0-.3,0,z1+.3),(x1,0,z1+.3),(x1,h,z1+.3),(x0-.3,h,z1+.3)],shade(sl,1.22),layer=1)
    for xx in range(x0+2,x1,2): sc.line3((xx,.2,z1+.3),(xx,h-.3,z1+.3),col=shade(sl,.86),sw=.28,layer=1,bias=.02)
    sc.line3((x0-.3,h-.9,z1+.3),(x1,h-.9,z1+.3),col=shade(sl,.8),sw=.35,layer=1,bias=.03)
    sc.face([(x1,0,z0),(x1,0,z1),(x1,h,z1),(x1,h,z0)],shade(P.yarn,1.05),layer=1)          # 성막 문 휘장
    for i in range(5):
        zz=z0+.6+i*(z1-z0-1.2)/4; sc.line3((x1,0,zz),(x1,h,zz),col=shade(P.gold,.7),sw=1.0,layer=1,bias=.03)
    for q in (.3,.6): sc.line3((x1,h*q,z0),(x1,h*q,z1),col=P.yarn2,sw=.45,layer=1,bias=.02)
    for xx in (22,30,38,46):  # 줄과 말뚝
        sc.line3((xx,h,z1),(xx,0,z1+4.5),col=shade(P.ink,1.7),sw=.35,layer=1,bias=.5)
    # 물두멍, 번제단
    cyl(sc,(61,0,25),1.1,1.2,P.brz,layer=1,sw=.5); cyl(sc,(61,1.2,25),1.9,.9,P.brz,layer=1,sw=.5,r2=2.2,topcol=P.water)
    ax,az=72.5,22.5
    sc.box(ax,0,az,5,3,5,P.brz,layer=1,sw=.55)
    sc.line3((ax,1.5,az+5),(ax+5,1.5,az+5),col=shade(P.brz,.6),sw=.4,layer=1,bias=.02); sc.line3((ax+5,1.5,az+5),(ax+5,1.5,az),col=shade(P.brz,.5),sw=.4,layer=1,bias=.02)
    for (hx,hz,sx,sz) in ((ax,az,1,1),(ax+5,az,-1,1),(ax,az+5,1,-1),(ax+5,az+5,-1,-1)): horn(sc,hx,3,hz,sx,sz,.8,P.brz,layer=1)
    A=sc.P(ax+2.5,3,az+2.5); sc.add(flame(A[0],A[1]+1,11)+smoke(A[0]+1,A[1]-9,22,n=2),99,1)
    # 사람(크기 가늠)
    for (px,pz) in ((68,30),(84,25),(57,29)):
        q=sc.P(px,0,pz); sc.add(person(q[0],q[1],3.8*k*sc.cp,col=P.dark,op=.8),sc.dep(px,2,pz),1)
    # 앞쪽 포장(남, 동). 동쪽 가운데 20규빗은 뜰 문
    side((0,0,D),(W,0,D),20,2,1.0); side((W,0,0),(W,0,D),10,2,.93,gate=(3,7))
    Wd,Hh=372,sc.P(W,0,D)[1]+26
    # 이름표
    leader(sc,(35,h,25),(sc.P(35,h,25)[0]-6,12),'성막(회막)',anchor='middle',dy=-3,size=7.6,weight=700)
    leader(sc,(61,2.2,25),(sc.P(61,2.2,25)[0]+2,24),'물두멍',anchor='middle',dy=-3)
    leader(sc,(ax+1,3,az+1),(sc.P(ax,3,az)[0]-20,sc.P(ax,3,az)[1]-30),'번제단',anchor='middle',dy=-3)
    g=sc.P(W,Hf,25); leader(sc,(W,Hf,25),(g[0]+13,g[1]-29),'뜰 문',anchor='middle',size=7.6,weight=700,dy=-14.5)
    sc.text((g[0]+13,g[1]-34),'너비 20규빗',size=6.2,fill='#777',anchor='middle')
    p=sc.P(30,Hf,D); leader(sc,(30,Hf*.6,D),(p[0]-30,p[1]+30),'세마포 포장',anchor='middle',dy=8)
    sc.text((p[0]-30,p[1]+46),'높이 5규빗',size=6.2,fill='#777')
    sc.dim((0,0,D),(W,0,D),'100규빗(약 45m)',off=(-5,9),toff=(-4,9))
    sc.dim((W,0,D),(W,0,0),'50규빗(약 22.5m)',off=(8,5),toff=(-2,22),anchor='start')
    # 방위
    for (pt,t,dx,dy) in (((-4,0,25),'서',-10,2),((W+4,0,6),'동',16,2),((72,0,-4),'북',0,-12),((14,0,D+4),'남',-10,14)):
        q=sc.P(*pt); sc.text((q[0]+dx,q[1]+dy),t,size=8,fill=P.green,weight=700)
    return sc.svg(Wd,Hh,120)

# ───────── ② 평면도 ─────────
def plan():
    C=3.0; X=lambda o:34+o*C; Y=lambda o:24+o*C; g=[]; ink=P.ink
    T=lambda x,y,t,s=6.6,a='middle',f='#555',w=400: g.append(f'<text x="{x:.1f}" y="{y:.1f}" font-size="{s}" fill="{f}" text-anchor="{a}" font-weight="{w}" {SANS}>{t}</text>')
    g.append(f'<rect x="{X(0)}" y="{Y(0)}" width="{100*C}" height="{50*C}" fill="{P.ground}" stroke="none"/>')
    g.append(f'<line x1="{X(50)}" y1="{Y(0)}" x2="{X(50)}" y2="{Y(50)}" stroke="#bbb" stroke-width=".4" stroke-dasharray="2 2"/>')
    # 포장과 기둥
    g.append(f'<path d="M{X(100)},{Y(15)} L{X(100)},{Y(0)} L{X(0)},{Y(0)} L{X(0)},{Y(50)} L{X(100)},{Y(50)} L{X(100)},{Y(35)}" fill="none" stroke="{ink}" stroke-width=".9"/>')
    g.append(f'<line x1="{X(100)}" y1="{Y(15)}" x2="{X(100)}" y2="{Y(35)}" stroke="{P.yarn}" stroke-width="2.6"/>')
    for i in range(0,101,5):
        for yy in (0,50): g.append(f'<circle cx="{X(i)}" cy="{Y(yy)}" r="1.15" fill="{ink}"/>')
    for j in range(5,50,5):
        for xx in (0,100): g.append(f'<circle cx="{X(xx)}" cy="{Y(j)}" r="1.15" fill="{ink}"/>')
    # 성막
    g.append(f'<rect x="{X(20)}" y="{Y(20)}" width="{30*C}" height="{10*C}" fill="#fff" stroke="{ink}" stroke-width="1.5"/>')
    g.append(f'<line x1="{X(50)}" y1="{Y(20)}" x2="{X(50)}" y2="{Y(30)}" stroke="#fff" stroke-width="2.2"/><line x1="{X(50)}" y1="{Y(20)}" x2="{X(50)}" y2="{Y(30)}" stroke="{P.yarn}" stroke-width="1.8"/>')
    g.append(f'<line x1="{X(30)}" y1="{Y(20)}" x2="{X(30)}" y2="{Y(30)}" stroke="{P.yarn2}" stroke-width="1.6" stroke-dasharray="2.6 1.6"/>')
    g.append(f'<rect x="{X(20)}" y="{Y(20)}" width="{10*C}" height="{10*C}" fill="{P.greenL}" opacity=".9"/>')
    g.append(f'<rect x="{X(20)}" y="{Y(20)}" width="{30*C}" height="{10*C}" fill="none" stroke="{ink}" stroke-width="1.5"/>')
    gold=P.gold
    # 증거궤(긴 변이 남북), 채는 동서
    g.append(f'<rect x="{X(24.25)}" y="{Y(23.75)}" width="{1.5*C}" height="{2.5*C}" fill="{P.pgold}" stroke="{ink}" stroke-width=".6"/>')
    for zz in (23.6,26.4): g.append(f'<line x1="{X(23.3)}" y1="{Y(zz)}" x2="{X(26.7)}" y2="{Y(zz)}" stroke="{ink}" stroke-width=".7"/>')
    g.append(f'<rect x="{X(31.2)}" y="{Y(24.5)}" width="{1*C}" height="{1*C}" fill="{gold}" stroke="{ink}" stroke-width=".6"/>')     # 분향단
    g.append(f'<rect x="{X(38)}" y="{Y(21.3)}" width="{2*C}" height="{1*C}" fill="{gold}" stroke="{ink}" stroke-width=".6"/>')      # 떡상(북)
    g.append(f'<circle cx="{X(39)}" cy="{Y(28.2)}" r="{.75*C}" fill="{P.pgold}" stroke="{ink}" stroke-width=".6"/>')             # 등잔대(남)
    for i in range(-3,4): g.append(f'<circle cx="{X(39+i*.42)}" cy="{Y(28.2)}" r=".45" fill="{ink}"/>')
    g.append(f'<circle cx="{X(61)}" cy="{Y(25)}" r="{2*C}" fill="{P.water}" stroke="{ink}" stroke-width=".7"/><circle cx="{X(61)}" cy="{Y(25)}" r="{1.2*C}" fill="none" stroke="{ink}" stroke-width=".4"/>')
    g.append(f'<rect x="{X(72.5)}" y="{Y(22.5)}" width="{5*C}" height="{5*C}" fill="{P.brz}" stroke="{ink}" stroke-width=".7"/>')
    for (a,b) in ((72.5,22.5),(77.5,22.5),(72.5,27.5),(77.5,27.5)): g.append(f'<rect x="{X(a)-1.3}" y="{Y(b)-1.3}" width="2.6" height="2.6" fill="{shade(P.brz,.7)}"/>')
    g.append(f'<circle cx="{X(81.5)}" cy="{Y(25)}" r="1.6" fill="#bbb" stroke="#777" stroke-width=".4"/>')
    # 글자
    T(X(24.6),Y(20)-3,'지성소',7,w=700,f=P.green); T(X(35.5),Y(20)-3,'성소',7,w=700,f=P.green)
    T(X(26.8),Y(30)+7.5,'증거궤',6.2,'end'); T(X(30.5),Y(30)+7.5,'분향단',6.2,'start'); T(X(44),Y(20)-3,'떡상',6.2); g.append(f'<line x1="{X(40.2)}" y1="{Y(21.6)}" x2="{X(42.4)}" y2="{Y(20)-4}" stroke="#999" stroke-width=".35"/>'); T(X(40.4),Y(30)+7.5,'등잔대',6.2,'start')
    g.append(f'<line x1="{X(25)}" y1="{Y(30)+1.5}" x2="{X(25)}" y2="{Y(26.4)}" stroke="#999" stroke-width=".35"/><line x1="{X(31.7)}" y1="{Y(30)+1.5}" x2="{X(31.7)}" y2="{Y(25.6)}" stroke="#999" stroke-width=".35"/>')
    T(X(30),Y(20)-11,'휘장',6.2,f=P.yarn2,w=700); g.append(f'<line x1="{X(30)}" y1="{Y(20)-9.5}" x2="{X(30)}" y2="{Y(20)}" stroke="{P.yarn2}" stroke-width=".4"/>')
    T(X(50)+2.5,Y(25)+2.2,'성막 문',6.2,a='start',f=P.yarn2,w=700)
    T(X(63),Y(25)-8.5,'물두멍',6.6); T(X(75),Y(22.5)-3,'번제단',6.6); T(X(82.6),Y(25)+2.1,'재 버리는 곳',5.8,a='start',f='#888')
    T(X(100)+4,Y(25)-1,'뜰 문',7,a='start',w=700,f=P.yarn2); T(X(100)+4,Y(25)+7,'20규빗',6,a='start',f='#777')
    T(X(100)+4,Y(7.5)+2,'15',6,a='start',f='#999'); T(X(100)+4,Y(42.5)+2,'15',6,a='start',f='#999')
    # 치수
    def dim(x1,y1,x2,y2,t,tx,ty,a='middle'):
        g.append(f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="#8a8a8a" stroke-width=".55" marker-start="url(#da)" marker-end="url(#db)"/>'); T(tx,ty,t,6.4,a,'#666')
    dim(X(0),Y(0)-7,X(100),Y(0)-7,'뜰 100규빗',X(72),Y(0)-10)
    dim(X(0)-8,Y(0),X(0)-8,Y(50),'',0,0); g.append(f'<text transform="translate({X(0)-11:.1f},{Y(12):.1f}) rotate(-90)" font-size="6.4" fill="#666" text-anchor="middle" {SANS}>50규빗</text>')
    dim(X(20),Y(36),X(30),Y(36),'10',X(25),Y(36)+7.5); dim(X(30),Y(36),X(50),Y(36),'20',X(40),Y(36)+7.5)
    g.append(f'<line x1="{X(20)}" y1="{Y(30)}" x2="{X(20)}" y2="{Y(37)}" stroke="#aaa" stroke-width=".3" stroke-dasharray="1.5 1.5"/><line x1="{X(30)}" y1="{Y(33.4)}" x2="{X(30)}" y2="{Y(37)}" stroke="#aaa" stroke-width=".3" stroke-dasharray="1.5 1.5"/><line x1="{X(50)}" y1="{Y(30)}" x2="{X(50)}" y2="{Y(37)}" stroke="#aaa" stroke-width=".3" stroke-dasharray="1.5 1.5"/>')
    dim(X(16.5),Y(20),X(16.5),Y(30),'10',X(15.2),Y(25)+2.2,'end')
    T(X(35),Y(36)+17.5,'성막 30×10규빗, 높이 10규빗',6.2,f='#777')
    # 방위와 들어가는 길
    T(8,Y(25)+3,'서',8,f=P.green,w=700); T(X(100)+27,Y(25)+3,'동',8,f=P.green,w=700,a='start'); T(X(50),Y(0)-16,'북',8,f=P.green,w=700); T(X(50),Y(50)+13,'남',8,f=P.green,w=700)
    g.append(f'<path d="M{X(97)},{Y(42)} L{X(55)},{Y(42)}" stroke="{P.green}" stroke-width="1.1" fill="none" marker-end="url(#ar)"/>'); T(X(76),Y(42)-3,'들어가는 방향',6.4,f=P.green,w=700)
    defs=(f'<defs><marker id="da" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto"><path d="M5,1 L1,3 L5,5" fill="none" stroke="#8a8a8a" stroke-width=".8"/></marker>'
          f'<marker id="db" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M1,1 L5,3 L1,5" fill="none" stroke="#8a8a8a" stroke-width=".8"/></marker>'
          f'<marker id="ar" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M1,1 L6,3.5 L1,6 Z" fill="{P.green}"/></marker></defs>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {100*C+78} {50*C+44}" width="120mm" style="display:block;margin:0 auto">{defs}{"".join(g)}</svg>'

# ───────── ③ 울타리 자세히 ─────────
def fence():
    k=17; sc=S(24,16,k,0,0); sc.ox=64; sc.oy=132
    lin=P.linen
    sc.face([(-2,0,-2.5),(13,0,-2.5),(13,0,3.5),(-2,0,3.5)],P.ground,stroke='none',layer=-2)
    xs=(0,5,10)
    for i in range(2):
        a,b=xs[i],xs[i+1]
        sc.face([(a,.15,0),(b,.15,0),(b,4.85,0),(a,4.85,0)],lin,sw=.6,layer=0)
        n=9
        for j in range(1,n):
            xx=a+(b-a)*j/n; sc.line3((xx,.3,0),(xx,4.7,0),col='#d9d9d2',sw=.45,layer=0,bias=.01)
        sc.line3((a,4.92,.02),(b,4.92,.02),col=shade(P.silv,.55),sw=2.4,layer=0,bias=.02); sc.line3((a,4.92,.02),(b,4.92,.02),col=P.silv,sw=1.4,layer=0,bias=.03)   # 가름대
    for x in xs:
        sc.box(x-.42,-.0,-.42,.84,.38,.84,P.brz,layer=1,sw=.6)
        sc.box(x-.2,.38,-.2,.4,4.62,.4,P.wood,layer=1,sw=.6)
        sc.box(x-.25,4.55,-.25,.5,.45,.5,P.silv,layer=1,sw=.6)                 # 머리 싸개
        q=sc.P(x+.02,4.35,.22); sc.add(f'<path d="M{q[0]:.1f},{q[1]-5:.1f} v4 a2.2,2.2 0 0 0 4.4,0" fill="none" stroke="{P.ink}" stroke-width="2"/><path d="M{q[0]:.1f},{q[1]-5:.1f} v4 a2.2,2.2 0 0 0 4.4,0" fill="none" stroke="{P.silv}" stroke-width="1"/>',99,1)
        # 줄과 말뚝
        sc.line3((x,4.8,.2),(x,0,3.0),col=shade(P.ink,1.6),sw=.5,layer=2)
        p=sc.P(x,0,3.0); sc.add(f'<path d="M{p[0]-1.2:.1f},{p[1]-6:.1f} l2.4,0 l-.6,8 l-1.2,0 Z" fill="{P.brz}" stroke="{P.ink}" stroke-width=".5" transform="rotate(18 {p[0]:.1f} {p[1]:.1f})"/>',99,2)
    q=sc.P(7.4,0,1.6); sc.add(person(q[0],q[1],3.8*k*sc.cp,col=P.skin,op=.9),99,2)
    Wd,Hh=300,sc.oy+52
    col=P.green
    sc.num(1,(2.6,2.6,0),(sc.P(2.6,2.6,0)[0],sc.P(2.6,2.6,0)[1]),col=col)
    sc.num(2,(10.2,2.4,0),(252,70),col=col); sc.num(3,(10.42,.2,.2),(258,132),col=col)
    sc.num(4,(7.6,4.92,0),(sc.P(7.6,4.92,0)[0]+4,14),col=col); sc.num(5,(10.2,4.8,0),(252,34),col=col); sc.num(6,(5,0,3.0),(sc.P(5,0,3.0)[0]-26,Hh-10),col=col)
    sc.dim((0,.0,0),(0,5,0),'5규빗',off=(-16,0),toff=(-3,2),anchor='end'); sc.text((sc.P(0,2.5,0)[0]-19,sc.P(0,2.5,0)[1]+10),'약 2.25m',size=6,fill='#888',anchor='end')
    sc.dim((0,0,0),(5,0,0),'5규빗',off=(-6,14),toff=(0,9))
    return sc.svg(Wd,Hh,92)

# ───────── ④ 번제단 ─────────
def altar():
    k=27; sc=S(27,22,k,0,0); sc.ox=104; sc.oy=118; b=P.brz; L=5; H=3
    sc.face([(-1.6,0,-1.6),(L+1.6,0,-1.6),(L+1.6,0,L+1.9),(-1.6,0,L+1.9)],P.ground,stroke='none',layer=-2)
    # 먼 채
    sc.pole((-.28,1.5,-1.6),(-.28,1.5,L+1.6),r=3.0,col=b,layer=0)
    sc.box(0,0,0,L,H,L,b,layer=1,faces='fs')
    # 가장자리(턱)와 그 아래 그물
    for (pa,pb,sh) in (((0,0,L),(L,0,L),1.0),((L,0,L),(L,0,0),.8)):
        _gid[0]+=1; pid=f'net{_gid[0]}'
        sc.defs.append(f'<pattern id="{pid}" width="4.2" height="4.2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="4.2" height="4.2" fill="{shade(b,sh*.74)}"/><path d="M0,0H4.2M0,0V4.2" stroke="{shade(b,sh*1.28)}" stroke-width="1.0"/></pattern>')
        sc.face([(pa[0],.12,pa[2]),(pb[0],.12,pb[2]),(pb[0],1.5,pb[2]),(pa[0],1.5,pa[2])],f'url(#{pid})',sw=.5,layer=1,bias=.55)
    sc.box(-.12,1.45,-.12,L+.24,.16,L+.24,shade(b,1.1),layer=1,faces='fs',bias=.6)
    sc.face([(-.12,1.61,L+.12),(L+.12,1.61,L+.12),(L,1.61,L),(0,1.61,L)],shade(b,1.25),sw=.5,layer=1,bias=.62)
    sc.face([(L+.12,1.61,L+.12),(L+.12,1.61,-.12),(L,1.61,0),(L,1.61,L)],shade(b,1.05),sw=.5,layer=1,bias=.62)
    # 윗면: 테두리와 속(불)
    t=.3
    sc.face([(0,H,0),(L,H,0),(L,H,L),(0,H,L)],shade(b,1.22),layer=1,bias=.7)
    sc.face([(t,H,t),(L-t,H,t),(L-t,H,L-t),(t,H,L-t)],shade(b,.5),layer=1,bias=.71,sw=.5)
    for i,(wx,wz,wl,rot) in enumerate(((1.0,1.5,3.0,0),(1.2,2.4,2.8,1),(.9,3.3,3.1,0))):
        sc.pole((wx,H+.05,wz),(wx+wl,H+.05,wz+(.5 if rot else -.2)),r=2.2,col=P.wood,layer=1,bias=1)
    for (hx,hz,sx,sz) in ((0,0,1,1),(L,0,-1,1),(0,L,1,-1),(L,L,-1,-1)): horn(sc,hx,H,hz,sx,sz,.62,b,layer=2 if hz==L or hx==L else 1)
    c=sc.P(L/2,H,L/2)
    sc.add(flame(c[0]-14,c[1]+2,26)+flame(c[0]+10,c[1]+5,22)+flame(c[0]-1,c[1]+4,36)+smoke(c[0]+3,c[1]-32,34,n=3),50,2)
    # 가까운 채와 고리
    sc.pole((L+.28,1.5,-1.6),(L+.28,1.5,L+1.6),r=3.0,col=b,layer=3)
    for z in (.25,L-.25): sc.ring((L+.28,1.5,z),rx=4.4,ry=5.6,col=shade(b,1.2),layer=3,bias=.2,sw=1.6,rot=8)
    sc.ring((-.28,1.5,L-.25),rx=4.4,ry=5.6,col=shade(b,1.2),layer=1,bias=-3,sw=1.6,rot=8)
    Wd,Hh=330,sc.oy+((L*sc.sa+(L+1.6)*sc.ca)*sc.sp)*k+24
    col=P.green
    sc.num(1,(L,H+.5,0),(sc.P(L,H+.5,0)[0]+18,16),col=col)
    sc.num(2,(L,.8,2.0),(300,96),col=col)
    r3=sc.P(L+.28,1.5,L-.25); sc.num(3,(r3[0]+3.5,r3[1]+4.5),(r3[0]+40,r3[1]+42),col=col)
    sc.num(4,(L+.28,1.5,L+1.3),(sc.P(L+.28,1.5,L+1.3)[0]+22,Hh-12),col=col)
    sc.num(5,(1.2,H,L-.14),(26,30),col=col)
    sc.dim((0,0,L),(L,0,L),'5규빗(약 2.25m)',off=(-8,14),toff=(-12,9))
    sc.dim((0,0,L),(0,H,L),'3규빗',off=(-27,0),toff=(3,-43),anchor='middle')
    return sc.svg(Wd,Hh,84)
def tools():
    # 번제단 기구 다섯(27:3)
    g=[]; b=P.brz; ink=P.ink; hg=f'<defs><linearGradient id="tg" x1="0" x2="1"><stop offset="0" stop-color="{shade(b,.8)}"/><stop offset=".35" stop-color="{shade(b,1.2)}"/><stop offset="1" stop-color="{shade(b,.72)}"/></linearGradient></defs>'
    T=lambda x,t: g.append(f'<text x="{x}" y="45" font-size="6.4" fill="#444" text-anchor="middle" {SANS}>{t}</text>')
    st=f'fill="url(#tg)" stroke="{ink}" stroke-width=".7" stroke-linejoin="round"'
    g.append(f'<path d="M12,12 L14,32 Q22,35 30,32 L32,12 Z" {st}/><ellipse cx="22" cy="12" rx="10" ry="2.6" fill="{shade(b,.6)}" stroke="{ink}" stroke-width=".7"/><path d="M13,13 Q22,-2 31,13" fill="none" stroke="{ink}" stroke-width=".9"/>'); T(22,'재 담는 통')
    g.append(f'<path d="M62,6 L64,6 L64.6,22 L69,24 L69,34 L57,34 L57,24 L61.4,22 Z" {st}/>'); T(63,'부삽')
    g.append(f'<path d="M92,18 Q104,36 116,18 Z" {st}/><ellipse cx="104" cy="18" rx="12" ry="2.8" fill="{shade(b,.62)}" stroke="{ink}" stroke-width=".7"/><rect x="100" y="29" width="8" height="5" {st}/>'); T(104,'대야')
    g.append(f'<path d="M145,34 L145,14 M145,16 Q138,14 139,5 M145,16 Q152,14 151,5 M145,14 L145,5" fill="none" stroke="{ink}" stroke-width="2.6" stroke-linecap="round"/><path d="M145,34 L145,14 M145,16 Q138,14 139,5 M145,16 Q152,14 151,5 M145,14 L145,5" fill="none" stroke="{shade(b,1.1)}" stroke-width="1.4" stroke-linecap="round"/>'); T(145,'고기 갈고리')
    g.append(f'<path d="M176,20 L178,32 L196,32 L198,20 Z" {st}/><path d="M198,22 L212,18 L212,21 L198,26 Z" {st}/><ellipse cx="187" cy="20" rx="11" ry="2.6" fill="{shade(b,.6)}" stroke="{ink}" stroke-width=".7"/>'+flame(184,20,8)+flame(190,20.5,6)); T(190,'불 옮기는 그릇')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 222 48" width="100mm" style="display:block;margin:0 auto">{hg}{"".join(g)}</svg>'

# ───────── ⑤ 물두멍 ─────────
def laver():
    b=P.brz; ink=P.ink; g=[]
    d=(f'<defs><linearGradient id="lv" x1="0" x2="1"><stop offset="0" stop-color="{shade(b,.78)}"/><stop offset=".3" stop-color="{shade(b,1.25)}"/><stop offset=".6" stop-color="{b}"/><stop offset="1" stop-color="{shade(b,.68)}"/></linearGradient></defs>')
    st=f'fill="url(#lv)" stroke="{ink}" stroke-width=".8" stroke-linejoin="round"'
    g.append(f'<ellipse cx="80" cy="118" rx="62" ry="8" fill="{P.ground}"/>')
    g.append(f'<path d="M48,108 Q48,100 62,96 L68,70 L92,70 L98,96 Q112,100 112,108 A32,7 0 0 1 48,108 Z" {st}/>')      # 받침
    g.append(f'<path d="M68,70 A12,3 0 0 0 92,70" fill="none" stroke="{ink}" stroke-width=".6"/>')
    g.append(f'<path d="M20,34 C22,58 52,72 80,72 C108,72 138,58 140,34 Z" {st}/>')                                     # 대야
    g.append(f'<ellipse cx="80" cy="34" rx="60" ry="11" fill="{shade(b,1.2)}" stroke="{ink}" stroke-width=".8"/><ellipse cx="80" cy="35.5" rx="53" ry="8.6" fill="{P.water}" stroke="{ink}" stroke-width=".6"/>')
    g.append(f'<path d="M50,35 q8,-3 16,0 M78,38 q9,-3 18,0 M96,33 q7,-2 14,0" fill="none" stroke="#fff" stroke-width=".9" stroke-linecap="round"/>')
    def n(i,tx,ty,ax,ay): g.append(f'<line x1="{tx}" y1="{ty}" x2="{ax}" y2="{ay}" stroke="#777" stroke-width=".55"/><circle cx="{tx}" cy="{ty}" r="1.3" fill="#555"/><circle cx="{ax}" cy="{ay}" r="5.6" fill="{P.green}"/><text x="{ax}" y="{ay+2.7}" font-size="7.6" fill="#fff" text-anchor="middle" font-weight="700" {SANS}>{i}</text>')
    n(1,128,50,158,30); n(2,104,100,158,92)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 172 128" width="50mm" style="display:block;margin:0 auto">{d}{"".join(g)}</svg>'

# ───────── ⑥ 성막 뼈대 절개도 ─────────
def frame():
    k=9.4; sc=S(24,24,k,0,0); sc.ox=76; sc.oy=112
    g=P.gold; sv=P.silv; L,W,H=30,10,10
    sc.face([(-2.5,0,-1.5),(L+4,0,-1.5),(L+4,0,W+3),(-2.5,0,W+3)],P.ground,stroke='none',layer=-3)
    # 은 받침(북·서·남), 널판(북·서)
    for i in range(40): sc.box(i*.75+.1,-.0,-.75,.55,.45,.75,sv,layer=-1,sw=.35)
    for i in range(14): sc.box(-.75,0,i*.75-.25,.75,.45,.55,sv,layer=-1,sw=.35)
    sc.face([(0,.45,0),(L,.45,0),(L,H,0),(0,H,0)],shade(g,1.0),layer=0,sw=.6)
    for i in range(1,20): sc.line3((i*1.5,.45,0),(i*1.5,H,0),col=shade(g,.66),sw=.4,layer=0,bias=.01)
    sc.face([(0,.45,0),(0,.45,W),(0,H,W),(0,H,0)],shade(g,.84),layer=0,sw=.6)
    for i in range(1,7): sc.line3((0,.45,i*10/7),(0,H,i*10/7),col=shade(g,.56),sw=.4,layer=0,bias=.01)
    sc.face([(0,H,0),(L,H,0),(L,H,-.5),(0,H,-.5)],shade(g,1.25),layer=0,sw=.4); sc.face([(0,H,0),(0,H,W),(-.5,H,W),(-.5,H,-.5),(0,H,-.5)],shade(g,1.15),layer=0,sw=.4)
    sc.face([(-.5,0,W),(0,0,W),(0,H,W),(-.5,H,W)],shade(g,1.05),layer=1,sw=.5)       # 서쪽 벽 잘린 면
    sc.face([(L,.45,-.5),(L,.45,0),(L,H,0),(L,H,-.5)],shade(g,.8),layer=1,sw=.5)     # 북쪽 벽 동쪽 끝
    for i in range(40): sc.box(i*.75+.1,0,W,.55,.45,.75,sv,layer=6,sw=.35)            # 남쪽 받침(벽은 걷어 냄)
    # 지성소 바닥 표시
    sc.face([(0,0.01,0),(10,0.01,0),(10,0.01,W),(0,0.01,W)],P.greenL,stroke='none',layer=-2)
    # 증거궤(긴 변 남북, 채 동서)
    ax,az=4.25,3.75
    sc.pole((ax-.9,.1,az-.14),(ax+2.4,.1,az-.14),r=.9,col=g,layer=2)
    sc.box(ax,0,az,1.5,1.5,2.5,P.pgold,layer=2,sw=.5); sc.box(ax-.04,1.5,az-.04,1.58,.12,2.58,P.pgold,layer=2,sw=.4,bias=.5)
    for zz,dr in ((az+.12,1),(az+2.38,-1)):
        q=lambda u,v: (ax+.75,1.62+v,zz+dr*u)
        sc.path3([('M',q(0,0)),('L',q(.35,0)),('L',q(.32,.5)),('C',q(.5,.85),q(.9,.9),q(1.15,.75)),('L',q(1.0,.62)),('C',q(.8,.7),q(.5,.6),q(.2,.52)),('Z',)],fill=shade(P.pgold,1.1),sw=.45,layer=2,depth=sc.dep(ax+.75,2,zz)+.8)
    sc.pole((ax-.9,.1,az+2.64),(ax+2.4,.1,az+2.64),r=.9,col=g,layer=2,bias=1)
    # 휘장: 기둥 넷(은 받침), 천은 북쪽 절반만
    sc.face([(10,0,0),(10,0,5.6),(10,H,5.6),(10,H,0)],P.yarn,layer=3,sw=.5,op=.93)
    for (yy,zz) in ((6.4,1.5),(6.4,4.0),(3.0,2.75)):
        sc.path3([('M',(10,yy,zz)),('C',(10,yy+.9,zz-.3),(10,yy+1.5,zz-.9),(10,yy+1.7,zz-1.1)),('C',(10,yy+1.0,zz-1.0),(10,yy+.3,zz-.6),(10,yy,zz)),
                  ('C',(10,yy+.3,zz+.6),(10,yy+1.0,zz+1.0),(10,yy+1.7,zz+1.1)),('C',(10,yy+1.5,zz+.9),(10,yy+.9,zz+.3),(10,yy,zz)),('Z',)],fill=shade(P.yarn,1.55),stroke='none',sw=.3,layer=3,depth=sc.dep(10,5,2.5)+.3)
    for zz in (.7,3.55,6.45,9.3):
        sc.box(9.75,0,zz-.3,.6,.4,.6,sv,layer=4 if zz>5.6 else 3,sw=.4,bias=.4); sc.box(9.85,.4,zz-.18,.36,H-.4,.36,g,layer=4 if zz>5.6 else 3,sw=.45,bias=.5)
    sc.line3((10,H,0),(10,H,W),col=shade(g,.6),sw=1.6,layer=4,bias=.6)
    # 분향단, 떡상, 등잔대
    sc.box(11.6,0,4.5,1,2,1,g,layer=4,sw=.5)
    for (hx,hz,sx,sz) in ((11.6,4.5,1,1),(12.6,4.5,-1,1),(11.6,5.5,1,-1),(12.6,5.5,-1,-1)): horn(sc,hx,2,hz,sx,sz,.22,g,layer=4)
    q=sc.P(12.1,2,5); sc.add(smoke(q[0],q[1]-1,20,n=2,sw=.6),60,4)
    tx,tz=19,1.4
    for (lx,lz) in ((tx,tz),(tx+1.85,tz),(tx,tz+.85),(tx+1.85,tz+.85)): sc.box(lx,0,lz,.15,1.4,.15,g,layer=4,sw=.35)
    sc.box(tx-.05,1.38,tz-.05,2.1,.14,1.1,g,layer=4,sw=.45,bias=.4)
    for i in range(6):
        for j in range(2): ell(sc,(tx+.3+i*.3,1.56,tz+.3+j*.42),.13,P.bread,sw=.3,layer=4,bias=.6)
    lx,lz=19.5,8.2; c=sc.P(lx,0,lz); u=k*sc.ca; v=k*sc.cp; M=lambda a,b:(c[0]+a*u,c[1]-b*v)
    pth=f'M{M(0,0)[0]:.1f},{M(0,0)[1]:.1f} L{M(0,3.2)[0]:.1f},{M(0,3.2)[1]:.1f}'
    for r_ in (.45,.9,1.35):
        a=M(-r_,3.2); b_=M(r_,3.2); pth+=f' M{a[0]:.1f},{a[1]:.1f} L{M(-r_,2.9)[0]:.1f},{M(-r_,2.9)[1]:.1f} A{r_*u:.1f},{r_*v:.1f} 0 0 0 {M(r_,2.9)[0]:.1f},{M(r_,2.9)[1]:.1f} L{b_[0]:.1f},{b_[1]:.1f}'
    gl=f'<path d="{pth}" fill="none" stroke="{P.ink}" stroke-width="2.1" stroke-linecap="round"/><path d="{pth}" fill="none" stroke="{P.pgold}" stroke-width="1.1" stroke-linecap="round"/>'
    gl+=f'<path d="M{M(-.55,0)[0]:.1f},{M(-.55,0)[1]:.1f} L{M(.55,0)[0]:.1f},{M(.55,0)[1]:.1f} L{M(.2,.35)[0]:.1f},{M(.2,.35)[1]:.1f} L{M(-.2,.35)[0]:.1f},{M(-.2,.35)[1]:.1f} Z" fill="{P.pgold}" stroke="{P.ink}" stroke-width=".5"/>'
    for r_ in (-1.35,-.9,-.45,0,.45,.9,1.35):
        f_=M(r_,3.25); gl+=flame(f_[0],f_[1],4.2)
    sc.add(gl,sc.dep(lx,1.5,lz),5)
    # 성막 문: 기둥 다섯(놋 받침), 천은 북쪽만
    sc.face([(L,0,0),(L,0,4.4),(L,H,4.4),(L,H,0)],shade(P.yarn,1.12),layer=5,sw=.5,op=.95)
    for q_ in (.25,.5,.75): sc.line3((L,H*q_,0),(L,H*q_,4.4),col=P.yarn2,sw=.5,layer=5,bias=.3)
    for zz in (.5,2.75,5,7.25,9.5):
        sc.box(L-.3,0,zz-.3,.6,.4,.6,P.brz,layer=7 if zz>4.4 else 5,sw=.4,bias=.4); sc.box(L-.18,.4,zz-.18,.36,H-.4,.36,g,layer=7 if zz>4.4 else 5,sw=.45,bias=.5)
    sc.line3((L,H,0),(L,H,W),col=shade(g,.6),sw=1.6,layer=7,bias=.6)
    q=sc.P(24.5,0,7.2); sc.add(person(q[0],q[1],3.8*k*sc.cp,col=P.skin,op=.95),99,6)
    Wd=400; Hh=sc.P(L,0,W+3)[1]+18
    # 이름표
    a=sc.P(4.6,7.6,0); sc.text((a[0],a[1]),'지성소',size=8,fill=shade(P.green,.8),weight=700); sc.text((a[0],a[1]+8),'10×10×10규빗',size=5.6,fill='#555')
    a=sc.P(21,7.6,0); sc.text((a[0],a[1]),'성소',size=8,fill=shade(P.green,.8),weight=700); sc.text((a[0],a[1]+8),'20×10×10규빗',size=5.6,fill='#555')
    leader(sc,(ax+.75,1.0,az+2.5),(sc.P(2,0,W)[0],sc.P(2,0,W)[1]+26),'증거궤',anchor='middle',dy=8,weight=700)
    leader(sc,(10,H*.8,5.2),(sc.P(10,H,5)[0]+4,sc.P(10,H,0)[1]-20),'휘장',anchor='middle',dy=-3,weight=700)
    leader(sc,(12.1,1.2,5.5),(sc.P(11,0,W)[0],sc.P(11,0,W)[1]+25),'분향단',anchor='middle',dy=8,weight=700)
    leader(sc,(tx+1,1.6,tz+.5),(sc.P(22,H,0)[0]+30,sc.P(22,H,0)[1]-12),'떡상(북쪽)',anchor='middle',dy=-3,weight=700)
    leader(sc,(lx,1.2,lz),(sc.P(19,0,W)[0]-4,sc.P(19,0,W)[1]+30),'등잔대(남쪽)',anchor='middle',dy=8,weight=700)
    leader(sc,(L,H*.5,3.0),(sc.P(L,H*.5,0)[0]+30,sc.P(L,H*.5,0)[1]+8),'성막 문',anchor='start',weight=700)
    leader(sc,(27.5,H*.9,0),(sc.P(L,H,0)[0]+18,sc.P(L,H,0)[1]-8),'널판',anchor='start')
    leader(sc,(28.9,.25,W+.75),(sc.P(L,0,W)[0]+22,sc.P(L,0,W)[1]+18),'은 받침',anchor='start')
    for (pt,t,dx,dy) in (((-2.5,0,5),'서',-10,4),((L+4,0,5),'동',12,-2)):
        q=sc.P(*pt); sc.text((q[0]+dx,q[1]+dy),t,size=8,fill=P.green,weight=700)
    return sc.svg(Wd,Hh,120)
def board():
    # 왼쪽: 널판 셋과 띠 다섯. 오른쪽: 널판 하나의 두 촉과 은 받침 둘
    k=11; sc=S(26,14,k,0,0); sc.ox=30; sc.oy=128; g=P.gold; sv=P.silv
    for i in range(3):
        x=i*1.5
        for j in (0,1): sc.box(x+.1+j*.75,0,-.1,.55,.6,.7,sv,layer=1,sw=.45)
        sc.box(x,.6,0,1.5,10,.5,g,layer=2,sw=.55)
    for yy in (2.0,3.8,5.6,7.4,9.2):
        mid=(yy==5.6)
        for i in range(3):
            if not mid: sc.ring((i*1.5+.75,yy+.6,.56),rx=2.2,ry=3.0,col=shade(g,1.25),layer=4,sw=1.1)
        if mid: sc.line3((-.5,yy+.6,.5),(5.0,yy+.6,.5),col=shade(g,.6),sw=.6,layer=4,dash='2 1.5')
        else: sc.pole((-.6,yy+.6,.62),(5.1,yy+.6,.62),r=1.5,col=g,layer=4,bias=.5)
    X0=7.6
    for j in (0,1): sc.box(X0+.1+j*.75,0,-.1,.55,.6,.7,sv,layer=1,sw=.45)
    sc.box(X0,2.2,0,1.5,5.2,.5,g,layer=3,sw=.55,faces='fs')
    sc.path3([('M',(X0,7.4,.5)),('L',(X0+.5,7.7,.5)),('L',(X0+1.0,7.2,.5)),('L',(X0+1.5,7.5,.5)),('L',(X0+1.5,7.5,0)),('L',(X0+1.0,7.2,0)),('L',(X0+.5,7.7,0)),('L',(X0,7.4,0)),('Z',)],fill=shade(g,1.2),sw=.5,layer=3,depth=99)
    for j in (0,1):
        sc.box(X0+.24+j*.75,1.3,.13,.28,.9,.24,P.wood,layer=2,sw=.45,bias=3); dash3(sc,(X0+.38+j*.75,1.3,.25),(X0+.38+j*.75,.6,.25),layer=2,bias=4)
    Wd,Hh=190,sc.oy+14; col=P.green
    sc.num(1,(2.25,10.6,.25),(sc.P(2.25,10.6,.25)[0]+2,9),col=col); sc.num(2,(4.9,8.0,.62),(sc.P(5.1,8.0,.62)[0]+12,38),col=col)
    sc.num(3,(X0+.4,1.7,.4),(sc.P(X0,1.7,.4)[0]-13,sc.P(X0,1.7,.4)[1]+4),col=col); sc.num(4,(X0+1.3,.3,.6),(sc.P(X0+1.5,.3,.6)[0]+13,sc.P(X0+1.5,.3,.6)[1]-8),col=col)
    return sc.svg(Wd,Hh,52)

# ───────── ⑦ 덮개 네 겹 ─────────
def covers():
    k=9.0; sc=S(24,24,k,0,0); sc.ox=64; sc.oy=104; g=P.gold; L,W,H=30,10,10
    sc.face([(-3,0,-2),(L+4,0,-2),(L+4,0,W+5),(-3,0,W+5)],P.ground,stroke='none',layer=-3)
    # 널판(맨 앞 조금), 은 받침
    for i in range(40): sc.box(i*.75+.1,0,W,.55,.4,.7,P.silv,layer=0,sw=.3)
    sc.box(0,.4,0,L,H-.4,W,g,layer=0,sw=.5)
    for i in range(1,20): sc.line3((i*1.5,.4,W),(i*1.5,H,W),col=shade(g,.66),sw=.35,layer=0,bias=3)
    # 성막 문(기둥 다섯)
    sc.face([(L,0,0),(L,0,W),(L,H,W),(L,H,0)],shade(P.dark,.7),layer=1,sw=.5)
    for zz in (.5,2.75,5,7.25,9.5):
        sc.box(L,0,zz-.3,.5,.4,.6,P.brz,layer=2,sw=.35); sc.box(L+.05,.4,zz-.18,.36,H-.4,.36,g,layer=2,sw=.4,bias=.5)
    def layer(i,xa,xb,col,bot,pat=None):
        e=.12*(i+1); lyr=3+i
        top=[(xa,H+e,-e),(xb,H+e,-e),(xb,H+e,W+e),(xa,H+e,W+e)]
        sc.face(top,shade(col,1.18),layer=lyr,sw=.5)
        side=[(xa,bot,W+e),(xb,bot,W+e),(xb,H+e,W+e),(xa,H+e,W+e)]
        sc.face(side,pat or col,layer=lyr,sw=.5)
        sc.face([(xb,H+e-.14,-e),(xb,H+e-.14,W+e),(xb,H+e,W+e),(xb,H+e,-e)],shade(col,.75),layer=lyr,sw=.4,bias=.2)   # 잘린 단면(위)
        sc.face([(xb,bot,W+e-.14),(xb,bot,W+e),(xb,H+e,W+e),(xb,H+e,W+e-.14)],shade(col,.7),layer=lyr,sw=.4,bias=.2)
        return lyr
    # ① 성막 휘장(그룹 무늬) ② 염소털 ③ 붉은 숫양 가죽 ④ 해달 가죽
    _gid[0]+=1; pid=f'ch{_gid[0]}'
    sc.defs.append(f'<pattern id="{pid}" width="7" height="7" patternUnits="userSpaceOnUse"><rect width="7" height="7" fill="{P.yarn}"/><path d="M1.2,3.2 q1.2,-1.8 2.3,0 q1.1,-1.8 2.3,0" fill="none" stroke="{shade(P.yarn,1.7)}" stroke-width=".7"/><circle cx="3.5" cy="4.6" r=".6" fill="{shade(P.yarn,1.7)}"/></pattern>')
    l1=layer(0,0,26.5,P.yarn,1.0,pat=f'url(#{pid})')
    for xx in range(4,27,4): sc.line3((xx,1.0,W+.13),(xx,H+.1,W+.13),col=shade(P.yarn2,.9),sw=.35,layer=l1,bias=.3); sc.line3((xx,H+.13,-.1),(xx,H+.13,W+.1),col=shade(P.yarn2,.9),sw=.35,layer=l1,bias=.3)
    l2=layer(1,0,19.5,P.goat,0)
    for xx in range(4,20,4): sc.line3((xx,0,W+.25),(xx,H+.2,W+.25),col=shade(P.goat,.75),sw=.35,layer=l2,bias=.3); sc.line3((xx,H+.25,-.2),(xx,H+.25,W+.2),col=shade(P.goat,.75),sw=.35,layer=l2,bias=.3)
    l3=layer(2,0,12.5,P.ram,0)
    l4=layer(3,0,6.0,P.seal,0)
    for xx in (2,9,16,23): sc.line3((xx,H,W+.4),(xx,0,W+4.2),col=shade(P.ink,1.6),sw=.4,layer=8); p=sc.P(xx,0,W+4.2); sc.add(f'<path d="M{p[0]-1:.1f},{p[1]-4:.1f} l2,0 l-.5,6 l-1,0 Z" fill="{P.brz}" stroke="{P.ink}" stroke-width=".4"/>',99,8)
    Wd,Hh=372,sc.P(L,0,W+5)[1]+24; col=P.green
    def N(n,pt,dy=-26):
        q=sc.P(*pt); sc.num(n,pt,(q[0],q[1]+dy),col=col)
    N(4,(3,H+.5,3)); N(3,(9.3,H+.4,3)); N(2,(16,H+.3,3)); N(1,(23,H+.2,3))
    leader(sc,(28.3,H*.6,W),(sc.P(L,0,W)[0]+6,sc.P(L,0,W)[1]+22),'널판과 은 받침',anchor='middle',dy=8)
    leader(sc,(L+.4,H*.7,5),(sc.P(L,H,0)[0]+26,sc.P(L,H,0)[1]+16),'성막 문',anchor='start')
    for (pt,t,dx,dy) in (((-3,0,5),'서',-9,2),((L+4,0,5),'동',12,6)):
        q=sc.P(*pt); sc.text((q[0]+dx,q[1]+dy),t,size=8,fill=P.green,weight=700)
    return sc.svg(Wd,Hh,118)

# ───────── ⑧ 세 휘장 ─────────
def screens():
    C=5.2; g=[]; ink=P.ink; y0=74
    def pat(i,cher):
        extra=(f'<path d="M3,8.5 q2.6,-4.2 5,0 q2.4,-4.2 5,0" fill="none" stroke="{shade(P.yarn,1.75)}" stroke-width=".9"/><circle cx="8" cy="10.8" r="1.1" fill="{shade(P.yarn,1.75)}"/>' if cher else
               f'<path d="M0,8 L8,0 L16,8 L8,16 Z" fill="none" stroke="{shade(P.yarn,1.4)}" stroke-width=".6"/>')
        return f'<pattern id="sp{i}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="{P.yarn}"/>{extra}</pattern>'
    defs='<defs>'+pat(1,False)+pat(2,False)+pat(3,True)+'</defs>'
    def scr(i,x,w,h,np,pc,sc_,name,sub):
        X=x; Wp=w*C; Hp=h*C
        g.append(f'<rect x="{X}" y="{y0-Hp}" width="{Wp}" height="{Hp}" fill="url(#sp{i})" stroke="{ink}" stroke-width=".6"/>')
        for q in (.33,.66): g.append(f'<line x1="{X}" y1="{y0-Hp*q}" x2="{X+Wp}" y2="{y0-Hp*q}" stroke="{P.yarn2}" stroke-width=".8" opacity=".8"/>')
        for j in range(np):
            px=X+(Wp)*j/(np-1)
            g.append(f'<rect x="{px-1.6}" y="{y0-Hp-2.5}" width="3.2" height="{Hp+2.5}" fill="{pc}" stroke="{ink}" stroke-width=".55"/><rect x="{px-3.2}" y="{y0}" width="6.4" height="3.4" fill="{sc_}" stroke="{ink}" stroke-width=".55"/>')
        g.append(f'<text x="{X+Wp/2}" y="{y0+15}" font-size="7.8" font-weight="700" fill="{P.green}" text-anchor="middle" {SANS}>{name}</text>'+''.join(f'<text x="{X+Wp/2}" y="{y0+24.5+k*8.6}" font-size="6.5" fill="{"#555" if k<2 else "#222"}" font-weight="{400 if k<2 else 700}" text-anchor="middle" {SANS}>{t}</text>' for k,t in enumerate(sub)))
    scr(1,14,20,5,4,P.wood,P.brz,'① 뜰 문',['너비 20, 높이 5규빗','기둥 4, 놋 받침','제물을 가져온 백성'])
    scr(2,152,10,10,5,P.gold,P.brz,'② 성막 문',['너비 10, 높이 10규빗','금 기둥 5, 놋 받침','제사장'])
    scr(3,244,10,10,4,P.gold,P.silv,'③ 지성소 휘장',['너비 10, 높이 10규빗','금 기둥 4, 은 받침','대제사장, 1년에 한 번'])
    g.append(f'<path d="M124,{y0-14} h18" stroke="{P.green}" stroke-width="1" marker-end="url(#ar2)"/><path d="M210,{y0-26} h22" stroke="{P.green}" stroke-width="1" marker-end="url(#ar2)"/>')
    defs=defs.replace('</defs>',f'<marker id="ar2" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto"><path d="M1,1 L6,3.5 L1,6 Z" fill="{P.green}"/></marker></defs>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 312 120" width="112mm" style="display:block;margin:0 auto">{defs}{"".join(g)}</svg>'

# ───────── ⑨ 떡상 ─────────
def table():
    k=58; sc=S(26,22,k,0,0); sc.ox=62; sc.oy=118; g=P.gold; L,W,H=2.0,1.0,1.5
    sc.face([(-.7,0,-.5),(L+.8,0,-.5),(L+.8,0,W+.7),(-.7,0,W+.7)],P.ground,stroke='none',layer=-3)
    lg=.11
    def leg(x,z,lyr): sc.box(x,0,z,lg,H-.1,lg,g,layer=lyr,sw=.55)
    leg(0,0,0); leg(L-lg,0,0)
    sc.pole((-.55,H-.42,-.1),(L+.55,H-.42,-.1),r=2.6,col=g,layer=0,bias=.5)        # 먼 채
    # 턱(손바닥 넓이)과 금 테
    sc.box(0,H-.34,0,L,.24,W,shade(g,.94),layer=1,sw=.55,faces='fs')
    leg(0,W-lg,2); leg(L-lg,W-lg,2)
    sc.box(-.05,H-.1,-.05,L+.1,.1,W+.1,g,layer=3,sw=.6)
    zig(sc,(-.05,H,-.05),(L+.05,H,-.05),16,.045,shade(g,1.05),layer=3,bias=-.5); zig(sc,(-.05,H,-.05),(-.05,H,W+.05),8,.045,shade(g,.95),layer=3,bias=-.5)
    # 떡 열두 덩이: 두 줄, 한 줄에 여섯
    for j in (0,1):
        for i in range(6):
            c=(.26+i*.27,H,.30+j*.42); cyl(sc,c,.125,.055,P.bread,layer=4,sw=.45,topcol=shade(P.bread,1.06))
        cyl(sc,(.26+6*.27+.02,H,.30+j*.42),.06,.07,P.pgold,layer=4,sw=.4,r2=.075)       # 유향 그릇
    # 병과 잔
    cyl(sc,(1.86,H,.2),.05,.16,P.pgold,layer=4,sw=.4,r2=.03); cyl(sc,(1.88,H,.84),.045,.07,P.pgold,layer=4,sw=.4,r2=.06)
    zig(sc,(-.05,H,W+.05),(L+.05,H,W+.05),16,.045,shade(g,1.2),layer=5,bias=.5); zig(sc,(L+.05,H,W+.05),(L+.05,H,-.05),8,.045,shade(g,.95),layer=5,bias=.5)
    # 가까운 채와 고리
    sc.pole((-.55,H-.42,W+.1),(L+.55,H-.42,W+.1),r=2.6,col=g,layer=6)
    for x in (.06,L-.06): sc.ring((x,H-.42,W+.1),rx=3.6,ry=5.0,col=P.pgold,layer=6,bias=.2,sw=1.5)
    Wd,Hh=262,sc.oy+((L*sc.sa+(W+.7)*sc.ca)*sc.sp)*k+14; col=P.green
    sc.num(1,(.8,H+.06,.72),(sc.P(.8,H,.72)[0]-30,14),col=col); sc.num(2,(L+.05,H-.02,.5),(236,40),col=col)
    sc.num(3,(L,H-.22,.4),(244,66),col=col); sc.num(4,(L-.06,H-.42,W+.1),(236,104),col=col); sc.num(5,(1.86,H+.16,.2),(sc.P(1.86,H,.2)[0]+6,12),col=col)
    sc.dim((0,0,W),(L,0,W),'2규빗(약 90cm)',off=(-4,12),toff=(-6,9)); sc.dim((0,0,W),(0,H,W),'1.5규빗',off=(-12,0),toff=(-3,2),anchor='end')
    return sc.svg(Wd,Hh,78)

# ───────── ⑩ 등잔대 ─────────
def lamp():
    g=[]; ink=P.ink; pg=P.pgold; cx=110; top=38; base=196
    d=(f'<defs><linearGradient id="lg1" x1="0" x2="1"><stop offset="0" stop-color="{shade(pg,.78)}"/><stop offset=".35" stop-color="{shade(pg,1.28)}"/><stop offset="1" stop-color="{shade(pg,.72)}"/></linearGradient></defs>')
    def tube(path,w=5.2): g.append(f'<path d="{path}" fill="none" stroke="{ink}" stroke-width="{w+1.4}" stroke-linecap="butt"/><path d="{path}" fill="none" stroke="{pg}" stroke-width="{w}" stroke-linecap="butt"/><path d="{path}" fill="none" stroke="{shade(pg,1.4)}" stroke-width="{w*.28}" stroke-linecap="butt" transform="translate(-.9,-.6)" opacity=".8"/>')
    def cup(x,y,rot=0,s=1.0):
        # 살구꽃 모양 잔: 꽃받침(둥근 마디) + 꽃(벌어진 잔)
        t=f'transform="translate({x:.1f},{y:.1f}) rotate({rot}) scale({s})"'
        g.append(f'<g {t}><ellipse cx="0" cy="5.2" rx="4.4" ry="3.3" fill="url(#lg1)" stroke="{ink}" stroke-width=".6"/><path d="M-3.6,3 L-6.4,-5 Q-3.2,-2.6 0,-5.6 Q3.2,-2.6 6.4,-5 L3.6,3 Z" fill="url(#lg1)" stroke="{ink}" stroke-width=".6" stroke-linejoin="round"/></g>')
    def lampbowl(x,y):
        g.append(f'<path d="M{x-8},{y-1} Q{x-7},{y+6} {x},{y+6} Q{x+7},{y+6} {x+8},{y-1} Z" fill="url(#lg1)" stroke="{ink}" stroke-width=".65"/><ellipse cx="{x}" cy="{y-1}" rx="8" ry="2" fill="{shade(pg,.7)}" stroke="{ink}" stroke-width=".6"/>'+flame(x,y-1.5,13))
    # 받침
    g.append(f'<ellipse cx="{cx}" cy="{base+3}" rx="64" ry="6" fill="{P.ground}"/>')
    g.append(f'<path d="M{cx-34},{base} L{cx-26},{base-9} L{cx-12},{base-13} L{cx-6},{base-24} L{cx+6},{base-24} L{cx+12},{base-13} L{cx+26},{base-9} L{cx+34},{base} Z" fill="url(#lg1)" stroke="{ink}" stroke-width=".7" stroke-linejoin="round"/>')
    # 가지 여섯(반원 세 겹), 줄기
    ys=(150,126,102)      # 가지가 줄기에서 나오는 높이
    for r,y in zip((78,52,26),ys):
        yy=y-r if y-r>top+8 else top+8
        tube(f'M{cx-r},{top+10} L{cx-r},{y-r if y-r>top+10 else top+10} A{r},{r} 0 0 0 {cx+r},{y-r if y-r>top+10 else top+10} L{cx+r},{top+10}')
    tube(f'M{cx},{base-22} L{cx},{top+10}',6)
    # 잔: 가지마다 셋, 줄기에 넷
    for r,y in zip((78,52,26),ys):
        y0=y-r
        for sgn in (-1,1):
            cup(cx+sgn*r,top+22,0,.9)
            for ang in (38,72):
                a=math.radians(ang); x=cx+sgn*r*math.cos(a); yq=y0+r*math.sin(a)
                cup(x,yq,sgn*(-(90-ang)),.9)
    for y in (top+22,ys[2]+6,ys[1]+6,ys[0]+6): cup(cx,y,0,1.0)
    for r in (-78,-52,-26,0,26,52,78): lampbowl(cx+r,top+6)
    def n(i,tx,ty,ax,ay): g.append(f'<line x1="{tx}" y1="{ty}" x2="{ax}" y2="{ay}" stroke="#777" stroke-width=".55"/><circle cx="{tx}" cy="{ty}" r="1.3" fill="#555"/><circle cx="{ax}" cy="{ay}" r="5.6" fill="{P.green}"/><text x="{ax}" y="{ay+2.7}" font-size="7.6" fill="#fff" text-anchor="middle" font-weight="700" {SANS}>{i}</text>')
    n(1,cx+2,168,cx+40,176); n(2,cx+73,100,cx+99,126); n(3,cx+78,top+4,cx+100,top+14); n(4,cx+55,top+24,cx+100,80)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 222 206" width="62mm" style="display:block;margin:0 auto">{d}{"".join(g)}</svg>'

# ───────── ⑪ 분향단 ─────────
def incense():
    k=56; sc=S(27,20,k,0,0); sc.ox=76; sc.oy=176; g=P.gold; L,W,H=1.0,1.0,2.0
    sc.face([(-.6,0,-.5),(L+.7,0,-.5),(L+.7,0,W+.7),(-.6,0,W+.7)],P.ground,stroke='none',layer=-3)
    sc.pole((-.6,H-.42,-.12),(L+.6,H-.42,-.12),r=2.5,col=g,layer=0)
    sc.box(0,0,0,L,H,W,g,layer=1,sw=.6)
    for pp in ([(.1,.1,W),(L-.1,.1,W),(L-.1,H-.56,W),(.1,H-.56,W)],): sc.face(pp,'none',stroke=shade(g,.62),sw=.5,layer=1,bias=.3)
    sc.face([(L,.1,.1),(L,.1,W-.1),(L,H-.56,W-.1),(L,H-.56,.1)],'none',stroke=shade(g,.55),sw=.5,layer=1,bias=.3)
    for a,b in (((0,H,W),(L,H,W)),((L,H,W),(L,H,0))):
        sc.face([(a[0],H-.2,a[2]),(b[0],H-.2,b[2]),b,a],shade(g,1.12 if a[2]==b[2] else .92),sw=.5,layer=1,bias=.4)
    zig(sc,(0,H,0),(L,H,0),8,.06,shade(g,1.05),layer=1,bias=.5); zig(sc,(0,H,0),(0,H,W),8,.06,shade(g,.95),layer=1,bias=.5)
    for (hx,hz,sx,sz) in ((0,0,1,1),(L,0,-1,1),(0,W,1,-1),(L,W,-1,-1)): horn(sc,hx,H,hz,sx,sz,.17,P.pgold,layer=2)
    c=sc.P(L/2,H,W/2)
    sc.add(f'<ellipse cx="{c[0]:.1f}" cy="{c[1]:.1f}" rx="13" ry="4.5" fill="{P.dark}" stroke="{P.ink}" stroke-width=".5"/>'+flame(c[0]-3,c[1],7)+flame(c[0]+4,c[1]+.5,6)+smoke(c[0],c[1]-6,64,n=3,sw=1.0),50,2)
    zig(sc,(0,H,W),(L,H,W),8,.06,shade(g,1.2),layer=3,bias=.5); zig(sc,(L,H,W),(L,H,0),8,.06,shade(g,.95),layer=3,bias=.5)
    sc.pole((-.6,H-.42,W+.12),(L+.6,H-.42,W+.12),r=2.5,col=g,layer=4)
    sc.ring((L/2,H-.42,W+.12),rx=3.4,ry=4.8,col=P.pgold,layer=4,bias=.2,sw=1.5)
    Wd,Hh=224,sc.oy+((L*sc.sa+(W+.7)*sc.ca)*sc.sp)*k+14; col=P.green
    sc.num(1,(L,H+.15,0),(sc.P(L,H,0)[0]+26,sc.P(L,H,0)[1]-22),col=col); sc.num(2,(L,H-.1,.5),(194,sc.P(L,H-.1,.5)[1]+2),col=col)
    sc.num(3,(L/2,H-.42,W+.12),(26,sc.P(0,H-.42,W)[1]+34),col=col); sc.num(4,(L+.55,H-.42,W+.12),(198,sc.P(L+.55,H-.42,W+.12)[1]+24),col=col)
    sc.dim((0,0,W),(L,0,W),'1규빗',off=(-4,12),toff=(-4,9)); sc.dim((0,0,W),(0,H,W),'2규빗',off=(-12,0),toff=(-3,50),anchor='end')
    return sc.svg(Wd,Hh,58)


# ───────── ⑬ 진영 배치(민 2–3장) ─────────
def camp():
    g=[]; ink=P.ink
    def tx(x,y,t,s=7.4,w=500,f='#333',a='middle'): g.append(f'<text x="{x:.1f}" y="{y:.1f}" font-size="{s}" font-weight="{w}" fill="{f}" text-anchor="{a}" {SANS}>{t}</text>')
    def tribe(x,y,w,h,t,lead=False):
        g.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="2" fill="{P.greenL if lead else P.ground}" stroke="{P.green if lead else "#8c8c8c"}" stroke-width="{1 if lead else .5}"/>')
        tx(x+w/2,y+h/2+2.8,t,8.4 if lead else 7.4,800 if lead else 500,P.green if lead else '#333')
    def lev(x,y,w,h,lines):
        g.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="2" fill="#fff" stroke="{ink}" stroke-width=".55" stroke-dasharray="2.4 1.6"/>')
        n=len(lines); y0=y+h/2+2.6-(n-1)*4.3
        for k,(t,b) in enumerate(lines): tx(x+w/2,y0+k*8.6,t,7 if b else 6.2,700 if b else 400,'#222' if b else '#666')
    # 열두 지파
    rw=56; 
    for k,(t,l) in enumerate((('아셀',0),('단',1),('납달리',0))): tribe(102+k*60,22,rw,18,t,l)
    for k,(t,l) in enumerate((('시므온',0),('르우벤',1),('갓',0))): tribe(102+k*60,146,rw,18,t,l)
    ch=(142-8)/3
    for k,(t,l) in enumerate((('므낫세',0),('에브라임',1),('베냐민',0))): tribe(46,22+k*(ch+4),50,ch,t,l)
    for k,(t,l) in enumerate((('잇사갈',0),('유다',1),('스불론',0))): tribe(284,22+k*(ch+4),50,ch,t,l)
    # 레위인
    lev(145,49,90,16,[('므라리 자손',1)]); lev(145,120,90,16,[('고핫 자손',1)])
    lev(102,70.5,37,45,[('게르손',1),('자손',1)]); lev(241,70.5,37,45,[('모세와',1),('아론,',1),('그 아들들',1)])
    # 뜰과 성막
    g.append(f'<rect x="145" y="70.5" width="90" height="45" fill="#fff" stroke="{ink}" stroke-width="1"/>')
    g.append(f'<line x1="235" y1="84" x2="235" y2="102" stroke="#fff" stroke-width="2.4"/><line x1="235" y1="84" x2="235" y2="102" stroke="{P.yarn}" stroke-width="2.6"/>')
    g.append(f'<rect x="163" y="88.5" width="27" height="9" fill="{P.gold}" stroke="{ink}" stroke-width=".8"/><line x1="172" y1="88.5" x2="172" y2="97.5" stroke="{P.yarn2}" stroke-width=".8"/>')
    g.append(f'<rect x="208.5" y="90.75" width="4.5" height="4.5" fill="{P.brz}" stroke="{ink}" stroke-width=".5"/><circle cx="199.5" cy="93" r="1.7" fill="{P.water}" stroke="{ink}" stroke-width=".45"/>')
    tx(176.5,84.5,'성막',6.6,700,P.green); tx(228,110.5,'뜰 문',5.8,500,P.yarn2,'end')
    g.append(f'<line x1="229.5" y1="108" x2="234" y2="101" stroke="{P.yarn2}" stroke-width=".4"/>')
    # 방위
    tx(30,96,'서',8.4,700,P.green); tx(350,96,'동',8.4,700,P.green); tx(190,13,'북',8.4,700,P.green); tx(190,179,'남',8.4,700,P.green)
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 184" width="114mm" style="display:block;margin:0 auto">{"".join(g)}</svg>'

# ───────── ⑭ 덮개 단면(동쪽 문에서 본 모습) ─────────
def section():
    C=8.0; g=[]; ink=P.ink; x0=74; x1=x0+10*C; G=113; top=G-10*C; bt=4
    def tx(x,y,t,s=7.2,w=400,f='#555',a='middle',rot=None):
        tr=f' transform="rotate({rot} {x:.1f} {y:.1f})"' if rot is not None else ''
        g.append(f'<text x="{x:.1f}" y="{y:.1f}" font-size="{s}" font-weight="{w}" fill="{f}" text-anchor="{a}"{tr} {SANS}>{t}</text>')
    g.append(f'<line x1="14" y1="{G}" x2="{x1+62}" y2="{G}" stroke="#9a9a9a" stroke-width=".6"/>')
    g.append(f'<rect x="{x0}" y="{top}" width="{10*C}" height="{10*C}" fill="{P.greenL}" opacity=".5"/>')
    def layer(off,low,col,wd=3.2):
        xa=x0-bt-off; xb=x1+bt+off; yt=top-off
        d=f'M{xa:.1f},{G-low:.1f} V{yt:.1f} H{xb:.1f} V{G-low:.1f}'
        g.append(f'<path d="{d}" fill="none" stroke="{ink}" stroke-width="{wd+1.1}"/><path d="{d}" fill="none" stroke="{col}" stroke-width="{wd}"/>')
        return xa,xb,yt
    lo=4.4*C
    a4=layer(20,lo,P.seal); a3=layer(14.4,lo,P.ram); a2=layer(8.8,0,P.goat); a1=layer(3.2,1*C,P.yarn2)
    for (xa,xb,yt) in (a4,a3):
        for X in (xa,xb): g.append(f'<line x1="{X:.1f}" y1="{G-lo+1.5:.1f}" x2="{X:.1f}" y2="{G-lo+13:.1f}" stroke="{ink}" stroke-width=".8" stroke-dasharray="1.8 2"/>')
    for X in (x0-bt,x1):
        g.append(f'<rect x="{X:.1f}" y="{top:.1f}" width="{bt}" height="{10*C-3:.1f}" fill="{P.gold}" stroke="{ink}" stroke-width=".6"/><rect x="{X-1.6:.1f}" y="{G-3:.1f}" width="{bt+3.2}" height="3" fill="{P.silv}" stroke="{ink}" stroke-width=".6"/>')
    def arrow(xa,ya,xb,yb): g.append(f'<line x1="{xa:.1f}" y1="{ya:.1f}" x2="{xb:.1f}" y2="{yb:.1f}" stroke="#8a8a8a" stroke-width=".55" marker-start="url(#da)" marker-end="url(#db)"/>')
    arrow(x0+1,G-9,x1-1,G-9); tx((x0+x1)/2,G-12.5,'너비 10규빗',7)
    arrow(x1-9,top+1,x1-9,G-13); tx(x1-12.5,top+34,'높이 10규빗',7,400,'#555','middle',-90)
    tx(x0+30,top+17,'성소 안',7.6,700,P.green)
    xd=a4[0]-9
    arrow(xd,top-2,xd,G-1*C); tx(xd-3,(top+G-C)/2+2.4,'9규빗',7,400,'#555','end')
    g.append(f'<line x1="{xd-3:.1f}" y1="{G-C:.1f}" x2="{a1[0]-2:.1f}" y2="{G-C:.1f}" stroke="#aaa" stroke-width=".35" stroke-dasharray="1.5 1.5"/>')
    tx(xd-3,G-1.2,'1규빗',7,400,'#555','end'); g.append(f'<line x1="{xd:.1f}" y1="{G-C+1:.1f}" x2="{xd:.1f}" y2="{G-.6:.1f}" stroke="#8a8a8a" stroke-width=".7"/>')
    def n(i,tx_,ty_,ax,ay): g.append(f'<line x1="{tx_:.1f}" y1="{ty_:.1f}" x2="{ax:.1f}" y2="{ay:.1f}" stroke="#777" stroke-width=".55"/><circle cx="{tx_:.1f}" cy="{ty_:.1f}" r="1.3" fill="#555"/><circle cx="{ax:.1f}" cy="{ay:.1f}" r="5.6" fill="{P.green}"/><text x="{ax:.1f}" y="{ay+2.7:.1f}" font-size="7.6" fill="#fff" text-anchor="middle" font-weight="700" {SANS}>{i}</text>')
    xr=a4[1]+22
    n(4,a4[1],top-4,xr,top-12); n(3,a3[1],top+16,xr,top+9); n(2,a2[1],G-30,xr,G-37); n(1,a1[1],G-C-5,xr,G-15)
    defs=(f'<defs><marker id="da" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto"><path d="M5,1 L1,3 L5,5" fill="none" stroke="#8a8a8a" stroke-width=".8"/></marker>'
          f'<marker id="db" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M1,1 L5,3 L1,5" fill="none" stroke="#8a8a8a" stroke-width=".8"/></marker></defs>')
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {xr+10:.0f} {G+8}" width="66mm" style="display:block;margin:0 auto">{defs}{"".join(g)}</svg>'
