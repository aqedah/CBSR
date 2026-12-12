import math
SANS='font-family="Noto Sans KR"'
GOLD='#e3bf58'; PGOLD='#efd67c'; BRZ='#bf8452'; SILV='#cdd2d6'; WOOD='#b68d58'; LINEN='#f5f1e6'
BLUE='#3f5fa3'; PURP='#6a4b93'; SCAR='#b3423b'; INK='#5a4a34'; GREEN='#2E7D4F'
def hex2rgb(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16) for i in (0,2,4))
def rgb2hex(c): return '#%02x%02x%02x'%tuple(max(0,min(255,int(round(v)))) for v in c)
def shade(h,f):
    r,g,b=hex2rgb(h)
    if f>=1: t=f-1; return rgb2hex((r+(255-r)*t,g+(255-g)*t,b+(255-b)*t))
    return rgb2hex((r*f,g*f,b*f))
def mix(a,b,t): A=hex2rgb(a);B=hex2rgb(b); return rgb2hex(tuple(A[i]+(B[i]-A[i])*t for i in range(3)))
def f1(v): return ('%.1f'%v)
class Scene:
    def __init__(s,yaw=30,pitch=22,k=30,ox=0,oy=0,ink=INK):
        a=math.radians(yaw);p=math.radians(pitch)
        s.ca,s.sa,s.cp,s.sp=math.cos(a),math.sin(a),math.cos(p),math.sin(p)
        s.k,s.ox,s.oy,s.ink=k,ox,oy,ink; s.items=[]; s.over=[]; s.defs=[]; s.under=[]
    def P(s,x,y,z): return (s.ox+(x*s.ca-z*s.sa)*s.k, s.oy+((x*s.sa+z*s.ca)*s.sp-y*s.cp)*s.k)
    def dep(s,x,y,z): return (x*s.sa+z*s.ca)*s.cp+y*s.sp
    def add(s,svg,depth=0,layer=0): s.items.append((layer,depth,len(s.items),svg))
    def pts(s,pp): return ' '.join('%.1f,%.1f'%s.P(*p) for p in pp)
    def face(s,pp,fill,stroke=None,sw=.7,layer=0,op=1,bias=0,extra=''):
        d=sum(s.dep(*p) for p in pp)/len(pp)+bias
        st=s.ink if stroke is None else stroke
        s.add(f'<polygon points="{s.pts(pp)}" fill="{fill}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round" opacity="{op}" {extra}/>',d,layer)
    def box(s,x,y,z,w,h,d,col,layer=0,sw=.7,stroke=None,top=1.14,front=1.0,side=.8,faces='tfs',bias=0,op=1):
        if 't' in faces: s.face([(x,y+h,z),(x+w,y+h,z),(x+w,y+h,z+d),(x,y+h,z+d)],shade(col,top),stroke,sw,layer,op,bias)
        if 'f' in faces: s.face([(x,y,z+d),(x+w,y,z+d),(x+w,y+h,z+d),(x,y+h,z+d)],shade(col,front),stroke,sw,layer,op,bias)
        if 's' in faces: s.face([(x+w,y,z),(x+w,y,z+d),(x+w,y+h,z+d),(x+w,y+h,z)],shade(col,side),stroke,sw,layer,op,bias)
    def line3(s,a,b,col=None,sw=.6,layer=0,bias=0.01,dash='',op=1):
        A=s.P(*a);B=s.P(*b); d=(s.dep(*a)+s.dep(*b))/2+bias
        da=f'stroke-dasharray="{dash}"' if dash else ''
        s.add(f'<line x1="{f1(A[0])}" y1="{f1(A[1])}" x2="{f1(B[0])}" y2="{f1(B[1])}" stroke="{col or s.ink}" stroke-width="{sw}" stroke-linecap="round" opacity="{op}" {da}/>',d,layer)
    def path3(s,cmds,fill='none',stroke=None,sw=.7,layer=0,depth=None,op=1,bias=0,extra=''):
        out=[];allp=[]
        for c in cmds:
            if c[0]=='Z': out.append('Z'); continue
            ps=c[1:]; allp+=list(ps)
            out.append(c[0]+' '.join('%.1f %.1f'%s.P(*p) for p in ps))
        d=(sum(s.dep(*p) for p in allp)/len(allp) if depth is None else depth)+bias
        st=s.ink if stroke is None else stroke
        s.add(f'<path d="{" ".join(out)}" fill="{fill}" stroke="{st}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round" opacity="{op}" {extra}/>',d,layer)
    def pole(s,a,b,r=2.2,col=WOOD,layer=0,bias=0,knob=None):
        A=s.P(*a);B=s.P(*b); d=(s.dep(*a)+s.dep(*b))/2+bias
        dx,dy=B[0]-A[0],B[1]-A[1]; L=math.hypot(dx,dy) or 1; nx,ny=-dy/L,dx/L
        if ny>0: nx,ny=-nx,-ny
        c=f'x1="{f1(A[0])}" y1="{f1(A[1])}" x2="{f1(B[0])}" y2="{f1(B[1])}"'
        h=f'x1="{f1(A[0]+nx*r*.45)}" y1="{f1(A[1]+ny*r*.45)}" x2="{f1(B[0]+nx*r*.45)}" y2="{f1(B[1]+ny*r*.45)}"'
        svg=(f'<line {c} stroke="{s.ink}" stroke-width="{2*r+1.3}" stroke-linecap="round"/>'
             f'<line {c} stroke="{col}" stroke-width="{2*r}" stroke-linecap="round"/>'
             f'<line {h} stroke="{shade(col,1.45)}" stroke-width="{r*.5}" stroke-linecap="round" opacity=".9"/>')
        if knob:
            for q in (A,B): svg+=f'<circle cx="{f1(q[0])}" cy="{f1(q[1])}" r="{r+1.6}" fill="{knob}" stroke="{s.ink}" stroke-width=".7"/><circle cx="{f1(q[0]-r*.35)}" cy="{f1(q[1]-r*.4)}" r="{r*.35}" fill="{shade(knob,1.5)}" opacity=".9"/>'
        s.add(svg,d,layer)
    def ring(s,p,rx=4,ry=5,col=GOLD,layer=0,bias=0,sw=1.7,rot=0):
        Q=s.P(*p); d=s.dep(*p)+bias
        t=f'transform="rotate({rot} {f1(Q[0])} {f1(Q[1])})"' if rot else ''
        s.add(f'<ellipse cx="{f1(Q[0])}" cy="{f1(Q[1])}" rx="{rx}" ry="{ry}" fill="none" stroke="{s.ink}" stroke-width="{sw+1.1}" {t}/><ellipse cx="{f1(Q[0])}" cy="{f1(Q[1])}" rx="{rx}" ry="{ry}" fill="none" stroke="{col}" stroke-width="{sw}" {t}/>',d,layer)
    # overlay(2D)
    def o(s,svg): s.over.append(svg)
    def text(s,xy,t,size=7,fill='#444',anchor='middle',weight=400,under=False):
        (s.under if under else s.over).append(f'<text x="{f1(xy[0])}" y="{f1(xy[1])}" font-size="{size}" fill="{fill}" text-anchor="{anchor}" font-weight="{weight}" {SANS}>{t}</text>')
    def num(s,n,target,at,r=5.6,col=GREEN):
        T=s.P(*target) if len(target)==3 else target
        s.over.append(f'<line x1="{f1(T[0])}" y1="{f1(T[1])}" x2="{f1(at[0])}" y2="{f1(at[1])}" stroke="#777" stroke-width=".55"/><circle cx="{f1(T[0])}" cy="{f1(T[1])}" r="1.3" fill="#555"/>'
          f'<circle cx="{f1(at[0])}" cy="{f1(at[1])}" r="{r}" fill="{col}"/><text x="{f1(at[0])}" y="{f1(at[1]+2.7)}" font-size="7.6" fill="#fff" text-anchor="middle" font-weight="700" {SANS}>{n}</text>')
    def dim(s,a,b,t,off=(0,0),toff=(0,-3),anchor='middle',col='#8a8a8a',size=6.8):
        A=s.P(*a) if len(a)==3 else a; B=s.P(*b) if len(b)==3 else b
        A2=(A[0]+off[0],A[1]+off[1]); B2=(B[0]+off[0],B[1]+off[1])
        g=f'<line x1="{f1(A[0])}" y1="{f1(A[1])}" x2="{f1(A2[0])}" y2="{f1(A2[1])}" stroke="{col}" stroke-width=".35" stroke-dasharray="1.5 1.5"/><line x1="{f1(B[0])}" y1="{f1(B[1])}" x2="{f1(B2[0])}" y2="{f1(B2[1])}" stroke="{col}" stroke-width=".35" stroke-dasharray="1.5 1.5"/>'
        g+=f'<line x1="{f1(A2[0])}" y1="{f1(A2[1])}" x2="{f1(B2[0])}" y2="{f1(B2[1])}" stroke="{col}" stroke-width=".6" marker-start="url(#da)" marker-end="url(#db)"/>'
        M=((A2[0]+B2[0])/2+toff[0],(A2[1]+B2[1])/2+toff[1])
        g+=f'<text x="{f1(M[0])}" y="{f1(M[1])}" font-size="{size}" fill="#666" text-anchor="{anchor}" {SANS}>{t}</text>'
        s.over.append(g)
    def svg(s,w,h,mm,bg=''):
        body=''.join(x[3] for x in sorted(s.items,key=lambda x:(x[0],x[1],x[2])))
        defs=('<defs><marker id="da" markerWidth="6" markerHeight="6" refX="1" refY="3" orient="auto"><path d="M5,1 L1,3 L5,5" fill="none" stroke="#8a8a8a" stroke-width=".8"/></marker>'
              '<marker id="db" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M1,1 L5,3 L1,5" fill="none" stroke="#8a8a8a" stroke-width=".8"/></marker>'+''.join(s.defs)+'</defs>')
        return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{mm}mm" style="display:block;margin:0 auto">{defs}{bg}{"".join(s.under)}{body}{"".join(s.over)}</svg>'
def person(x,y,h,col='#9aa3a8',op=.75):
    # 서 있는 사람(제사장) 실루엣. (x,y)=발 가운데, h=키(px)
    u=h/100.0
    def p(a,b): return '%.1f %.1f'%(x+a*u,y-b*u)
    body=f'M{p(-13,0)} L{p(-11,62)} Q{p(-16,70)} {p(-9,78)} L{p(9,78)} Q{p(16,70)} {p(11,62)} L{p(13,0)} Z'
    return (f'<g opacity="{op}"><path d="{body}" fill="{col}"/><circle cx="{x:.1f}" cy="{y-87*u:.1f}" r="{8.5*u:.1f}" fill="{col}"/>'
            f'<path d="M{p(-8.5,92)} Q{p(0,104)} {p(8.5,92)} Z" fill="{shade(col,.8)}"/><path d="M{p(-12,44)} L{p(12,44)}" stroke="{shade(col,.75)}" stroke-width="{2.2*u:.1f}"/></g>')
