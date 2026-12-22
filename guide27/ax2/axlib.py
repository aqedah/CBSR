# 권마다의 부록을 만드는 공통 도구: 표·소제목·지도 바탕·인용 대조. make_ax2.py와 b3.py…b12.py가 함께 씀
import os,re,json,base64,gzip
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'..','..')
def ih(b,s,first=False): return f'<div class="tb-ih{" tb-first" if first else ""}"><b>{b}</b><span>{s}</span></div>'
def fp(t): return f'<p class="fp">{t}</p>'
def tbl(head,rows,cls='',last_nw=True):
    h='<tr>'+''.join(f'<th>{x}</th>' for x in head)+'</tr>'
    b=''.join('<tr>'+''.join(f'<td class="{"tb-k" if i==0 else ("tb-nw" if last_nw and i==len(r)-1 else "")}">{x}</td>' for i,x in enumerate(r))+'</tr>' for r in rows)
    return f'<table class="tb-t ax-t {cls}">{h}{b}</table>'
def ol(items): return '<ol class="tb-n">'+''.join(f'<li>{x}</li>' for x in items)+'</ol>'
CSS=('.pg.tbn .ax-t td small{display:block;font-size:6.4pt;font-weight:500;color:#888}'
     '.pg.tbn .ax-t td,.pg.tbn .ax-t th{font-size:7.6pt;line-height:1.42}'
     '.pg.tbn .ax-two{display:flex;gap:3mm;align-items:flex-start;margin:0 0 1.6mm}.pg.tbn .ax-two>svg{flex:none}.pg.tbn .ax-two>div{flex:1;min-width:0}'
     '.pg.tbn .ax-s td,.pg.tbn .ax-s th{font-size:7.1pt!important;line-height:1.36!important;padding:.55mm 1mm!important}')

# 인용 대조: "…"(장:절). 책 이름이 없으면 그 쪽의 기본 책(d)
NM='창 출 레 민 신 수 삿 룻 삼상 삼하 왕상 왕하 대상 대하 스 느 에 욥 시 잠 전 아 사 렘 애 겔 단 호 욜 암 옵 욘 미 나 합 습 학 슥 말 마 막 눅 요 행 롬 고전 고후 갈 엡 빌 골 살전 살후 딤전 딤후 딛 몬 히 약 벧전 벧후 요일 요이 요삼 유 계'.split()
BK={n:i for i,n in enumerate(NM)}
_B=None
def bible():
    global _B
    if _B is None: _B=json.loads(gzip.decompress(base64.b64decode(open(os.path.join(R,'app','bible.b64')).read())))
    return _B
def check(name,pages):
    B=bible(); bad=n=0
    for pg in pages:
        t=re.sub(r'<[^>]+>','',re.sub(r'</(td|th|span|p|li|b)>',' | ',pg['h']))
        for m in re.finditer(r'"([^"]+)"\((?:([가-힣]{1,2}) )?(\d+):(\d+)(?:[–-](\d+))?',t):
            q,bk,c,v1,v2=m.groups(); b=BK[bk or pg['d']]; n+=1
            src=' '.join(B[b][int(c)-1][v-1] for v in range(int(v1),int(v2 or v1)+1))
            if not all(p.strip() in src for p in q.split('…')): bad+=1; print('X',name,pg['t'],q,bk or pg['d'],c,v1,'\n   ',src)
        for m in re.finditer(r'"([^"]*)"(.?)',t):
            if m[2]!='(': print('  장절 없는 인용',name,pg['t'],m[1][:40])
        for m in re.finditer(r'(?:([가-힣]{1,2}) )?(\d+):(\d+)(?:[–-](\d+)(?!:|장))?',t):     # 장절이 실제로 있는지
            bk=m[1] if m[1] in BK else None
            if bk:
                c=int(m[2]); v=int(m[4] or m[3])
                if c>len(B[BK[bk]]) or v>len(B[BK[bk]][c-1]): bad+=1; print('없는 절',name,m[0])
    print(name,'인용',n,'어긋남',bad); return bad

# ── 지도 바탕(경도·위도를 mm 자리로)
class Map:
    def __init__(s,w,lon0,lon1,lat0,lat1):
        s.lon0,s.lat1=lon0,lat1; s.k=100/((lon1-lon0)*.846); s.W=100; s.HH=(lat1-lat0)*s.k; s.w=w; s.g=[]
    def xy(s,lon,lat): return round((lon-s.lon0)*.846*s.k,1),round((s.lat1-lat)*s.k,1)
    def pts(s,a): return ' '.join('%s,%s'%s.xy(*p) for p in a)
    def poly(s,a,fill,stroke='#fff',sw=.6,extra=''): s.g.append(f'<polygon points="{s.pts(a)}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" {extra}/>')
    def line(s,a,stroke,sw=.8,dash='',extra=''): s.g.append(f'<polyline points="{s.pts(a)}" fill="none" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round" stroke-linecap="round" {"stroke-dasharray=%s"%chr(34)+dash+chr(34) if dash else ""} {extra}/>')
    def text(s,lon,lat,t,z=3.4,c='#333',w=500,a='middle',dy=0): x,y=s.xy(lon,lat); s.g.append(f'<text x="{x}" y="{round(y+dy,1)}" font-size="{z}" font-weight="{w}" fill="{c}" text-anchor="{a}" stroke="#fff" stroke-width=".9" stroke-linejoin="round" paint-order="stroke">{t}</text>')
    def dot(s,lon,lat,t='',z=2.9,a='start',dx=1.8,dy=1,r=.9,tri=False,c='#333'):
        x,y=s.xy(lon,lat)
        s.g.append(f'<path d="M{x} {y-2} l1.9 3.3 h-3.8Z" fill="{c}"/>' if tri else f'<circle cx="{x}" cy="{y}" r="{r}" fill="{c}"/>')
        if t: s.g.append(f'<text x="{round(x+dx,1)}" y="{round(y+dy,1)}" font-size="{z}" fill="#222" text-anchor="{a}" stroke="#fff" stroke-width=".8" stroke-linejoin="round" paint-order="stroke">{t}</text>')
    def water(s):
        s.line([(35.65,33.2),(35.61,33.05),(35.6,32.9)],'#7aa3c4',.9)
        s.line(JORDAN,'#7aa3c4',.9)
        s.poly(GALILEE,'#c9dceb','#7aa3c4',.4); s.poly(DEADSEA,'#c9dceb','#7aa3c4',.4)
    def sea(s,west,label=True):
        s.poly([(west,33.75)]+[p for p in reversed(COAST)]+[(west,31.0)],'#dfeaf3','none',0)
    def arrow(s,a,c,sw=1,dash=''):
        import math
        s.line(a,c,sw,dash); (x0,y0),(x1,y1)=s.xy(*a[-2]),s.xy(*a[-1]); t=math.atan2(y1-y0,x1-x0); r=2.4+sw
        s.g.append('<polygon points="'+' '.join(f'{round(x1+q*math.cos(t+d),1)},{round(y1+q*math.sin(t+d),1)}' for q,d in ((r*.7,0),(r*.7,2.45),(r*.7,-2.45)))+f'" fill="{c}"/>')
    def east(s):      # 비옥한 초승달 지대: 두 강과 바다
        s.poly([(30,31.3),(32.3,31.2),(34.2,31.3)]+COAST+[(35.8,34.5),(35.75,35.5),(36.0,36.0),(36.1,36.6),(35.5,36.6),(34,36.3),(32.5,36.1),(30,36.3)],'#dfeaf3','#a9c3d8',.3)
        s.poly([(48,30),(48.6,29.9),(51,30.2),(51,27),(48,28.5)],'#dfeaf3','#a9c3d8',.3)
        s.line([(38.9,38.4),(38.2,37.2),(38.01,36.83),(38.1,36.1),(39,35.95),(40.15,35.35),(40.95,34.45),(42,34.1),(43.2,33.4),(44.1,32.9),(44.42,32.54),(45,31.8),(46,31.1),(47.4,31.0),(48.4,30.0)],'#7aa3c4',.7)
        s.line([(41.2,37.6),(42.3,36.9),(43.15,36.36),(43.3,35.5),(43.7,34.6),(44.4,33.3),(45.8,32.5),(46.4,31.8),(47.4,31.0)],'#7aa3c4',.7)
    def svg(s): return f'<svg viewBox="0 0 {s.W} {round(s.HH,1)}" width="{s.w}mm" height="{round(s.w*s.HH/100,1)}mm" style="display:block;overflow:hidden" font-family="Noto Sans KR,sans-serif">'+''.join(s.g)+'</svg>'
COAST=[(34.2,31.3),(34.45,31.55),(34.55,31.67),(34.64,31.8),(34.75,32.05),(34.82,32.25),(34.88,32.45),(34.92,32.62),(34.96,32.82),(35.06,32.85),(35.08,32.95),(35.1,33.1),(35.2,33.27),(35.27,33.4),(35.37,33.56),(35.45,33.75)]
JORDAN=[(35.57,32.71),(35.56,32.55),(35.55,32.4),(35.57,32.2),(35.53,32.0),(35.55,31.85),(35.54,31.76)]
GALILEE=[(35.6,32.89),(35.64,32.82),(35.6,32.72),(35.56,32.71),(35.53,32.79),(35.54,32.87)]
DEADSEA=[(35.5,31.77),(35.57,31.74),(35.58,31.5),(35.53,31.3),(35.46,31.1),(35.38,31.08),(35.4,31.35),(35.45,31.6)]
