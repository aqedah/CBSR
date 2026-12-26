# 차례 쪽(4쪽) 교회 그림 만들기: 목사님이 주신 스케치(sketch.png)에 하늘(해·구름)과 나뭇잎을 그려 넣음 (12-26)
# 쓰는 법: python3 guide27/church/make.py → app/site_src/img/plan27/church.png (guide.html .tocimg가 씀)
# 좌표는 모두 원본 스케치의 점. 1점 = 지면 0.134mm (M)
import os,math,random
from PIL import Image,ImageDraw,ImageFilter,ImageChops
H=os.path.dirname(os.path.abspath(__file__)); S=3; random.seed(27)
M=.134; X0,Y0,X1,Y1=80,-410,1184,991   # 쪽 너비를 꽉 채움: 왼쪽은 나무 끝, 오른쪽은 시계탑 바로 바깥
W,HH=(X1-X0)*S,(Y1-Y0)*S
P=lambda x,y:((x-X0)*S,(y-Y0)*S)
src=Image.open(H+'/sketch.png').convert('RGBA'); b=Image.new('RGBA',src.size,'white'); b.alpha_composite(src)
g=b.convert('L').crop((X0,43,X1,Y1)); g=g.resize((g.width*S,g.height*S),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.6))
g=g.point(lambda v:255 if v>=232 else max(0,min(255,int((v-60)*255/172)))).point(lambda v:255-int((255-v)*.72))
im=Image.new('L',(W,HH),255); im.paste(g,(0,(43-Y0)*S))
base=im.copy()
near=base.point(lambda v:255 if v<200 else 0).filter(ImageFilter.MaxFilter(13))   # 원래 선 둘레는 비워 둠

def stroke(d,pts,w,ink,fade=.35):
    """연필처럼 양 끝이 가늘고 옅은 선"""
    n=len(pts)
    for i in range(n-1):
        t=i/max(1,n-2); k=min(1,min(t,1-t)/fade+.25) if fade else 1
        r=w*S*(.55+.45*k)/2; v=int(255-(255-ink)*(.5+.5*k))
        (x,y),(x2,y2)=pts[i],pts[i+1]; m=max(1,int(math.hypot(x2-x,y2-y)/1.5))
        for j in range(m+1):
            a=x+(x2-x)*j/m; c=y+(y2-y)*j/m; d.ellipse((a-r,c-r,a+r,c+r),fill=v)
def arc(cx,cy,rx,ry,a0,a1,n=16): return [P(cx+rx*math.cos(math.radians(a0+(a1-a0)*i/n)),cy+ry*math.sin(math.radians(a0+(a1-a0)*i/n))) for i in range(n+1)]
def layer(): l=Image.new('L',(W,HH),255); return l,ImageDraw.Draw(l)

# 1) 해
sx,sy,sr=915,-205,50
KX=(0,); sun,d=layer(); stroke(d,arc(sx,sy,sr,sr,0,362,90),1.7,105,0)
for k in range(16):
    if k in KX: continue                    # 구름에 거의 다 가려 한 점만 남는 햇살
    a=math.radians(k*22.5+4); r0=sr+13; r1=r0+(30 if k%2 else 18)
    stroke(d,[P(sx+r0*math.cos(a),sy+r0*math.sin(a)),P(sx+r1*math.cos(a),sy+r1*math.sin(a))],1.7,110,0)
# 2) 구름: 동그라미를 이은 바깥선 + 안쪽 짧은 선. 해를 가리는 구름은 뒤의 해를 지움
def cloud(cx,cy,s,balls,inner,ink=120):
    m=Image.new('L',(W,HH),0); d=ImageDraw.Draw(m)
    for x,y,r in balls: d.ellipse((*P(cx+(x-r)*s,cy+(y-r*.82)*s),*P(cx+(x+r)*s,cy+(y+r*.82)*s)),fill=255)
    e=ImageChops.subtract(m.filter(ImageFilter.MaxFilter(3)),m.filter(ImageFilter.MinFilter(3))).filter(ImageFilter.GaussianBlur(1))
    line=e.point(lambda v:255-min(255,int(v*2.2))*(255-ink)//255)
    l,dd=layer()
    for x,y,r,a0,a1 in inner: stroke(dd,arc(cx+x*s,cy+y*s,r*s,r*.82*s,a0,a1),1.3,ink+22)
    return m,ImageChops.darker(line,l)
sky=sun
big=[(-88,10,24),(-55,-8,34),(-10,-24,42),(38,-10,34),(74,8,25),(-20,14,30),(20,14,30),(52,14,22),(-62,15,22)]
bin_=[(-10,-24,30,200,275),(-55,-8,22,190,265),(38,-8,22,250,330),(-14,18,22,205,290),(30,20,18,210,300)]
sm=[(-46,6,17),(-20,-7,24),(14,-3,21),(42,7,15),(0,8,20)]
sin=[(-20,-6,15,195,280),(16,0,13,240,325)]
CL=[(1012,-140,1.0,big,bin_),(800,-62,.9,sm,sin),(1035,205,.9,big,bin_)]
for c in CL:
    m,l=cloud(*c); sky=Image.composite(Image.new('L',(W,HH),255),sky,m.filter(ImageFilter.MaxFilter(25))); sky=ImageChops.darker(sky,l)
# 3) 새 세 마리
bd,d=layer()
for x,y,s in [(905,75,1),(942,52,.8),(880,48,.65)]:
    stroke(d,arc(x-11*s,y,11*s,7*s,190,345),1.4,110); stroke(d,arc(x+11*s,y,11*s,7*s,195,350),1.4,110)
sky=ImageChops.darker(sky,bd)
# 4) 나뭇잎: 나무와 덤불 안쪽을 작은 잎 무늬로 채움(아래쪽일수록 촘촘하고 진하게)
def leaves(poly,step,ink0,ink1,sz=1):
    m=Image.new('L',(W,HH),0); ImageDraw.Draw(m).polygon([P(*p) for p in poly],fill=255)
    m=m.filter(ImageFilter.MinFilter(9)); MM=m.load(); N=near.load()
    ys=[p[1] for p in poly]; xs=[p[0] for p in poly]; y0,y1=min(ys),max(ys); l,d=layer(); put=[]
    # 옅은 그늘을 먼저 깔고(아래쪽이 진하게)
    sh=Image.new('L',(W,HH),0); sd=ImageDraw.Draw(sh)
    for y in range(int(P(0,y0)[1]),int(P(0,y1)[1])): sd.line((0,y,W,y),fill=int(10+34*(y-P(0,y0)[1])/((y1-y0)*S)))
    l=ImageChops.subtract(l,ImageChops.multiply(sh,m.filter(ImageFilter.GaussianBlur(5)))); d=ImageDraw.Draw(l)
    for _ in range(5000):                                  # 줄지어 보이지 않게 흩어 놓음
        x,y=random.uniform(min(xs),max(xs)),random.uniform(y0,y1); t=(y-y0)/(y1-y0); st=step*(1.2-.4*t)
        if any((x-a)**2+((y-c)*1.35)**2<st*st for a,c in put): continue
        r=random.uniform(2.2,4)*sz; tilt=random.uniform(-38,38); q=[]; k=random.choice((1,2,2,3))
        for j in range(k):
            u=(j-(k-1)/2)*1.8*r; q+=arc(x+u*math.cos(math.radians(tilt)),y+u*math.sin(math.radians(tilt)),r,r*.9,200+tilt,340+tilt,8)
        if all(0<=a<W and 0<=c<HH and MM[int(a),int(c)] and not N[int(a),int(c)] for a,c in q):
            put.append((x,y)); stroke(d,q,1.15,int(ink0+(ink1-ink0)*t+random.uniform(-16,16)))
    return l
T=[[(192,562),(205,552),(222,545),(219,536),(230,529),(248,524),(262,532),(275,538),(290,540),(298,530),(308,522),(304,512),(312,507),(325,507),(335,500),(346,492),(355,487),(372,487),(386,497),(400,495),(412,503),(415,512),(412,525),(418,540),(435,546),(448,551),(456,566),(466,562),(480,556),(496,551),(506,560),(517,566),(522,575),(540,565),(560,570),(572,574),(585,582),(570,587),(548,587),(532,590),(526,600),(514,604),(500,602),(486,606),(480,612),(470,617),(447,618),(425,622),(405,618),(395,605),(388,606),(383,614),(370,622),(350,620),(330,622),(305,622),(280,618),(260,632),(245,642),(225,646),(205,655),(180,650),(155,656),(138,660),(132,650),(140,632),(136,625),(148,612),(155,606),(180,603),(200,596),(222,592),(228,584),(212,580),(202,570)],
   [(390,638),(402,636),(412,642),(420,645),(440,630),(470,626),(500,634),(526,634),(545,628),(556,622),(570,628),(590,616),(610,611),(620,619),(633,619),(632,630),(618,640),(630,644),(652,650),(664,656),(655,661),(636,664),(636,676),(624,680),(604,678),(590,674),(582,668),(562,665),(556,660),(545,657),(535,667),(500,675),(480,676),(462,668),(447,678),(430,680),(410,678),(395,684),(396,696),(380,698),(365,700),(345,698),(340,690),(325,693),(305,698),(292,697),(292,684),(302,676),(322,684),(345,670),(362,668),(385,660)],
   [(152,714),(165,704),(180,700),(178,690),(188,682),(210,681),(225,673),(245,669),(262,670),(288,692),(300,704),(325,718),(345,724),(350,734),(342,740),(320,737),(300,733),(288,724),(268,724),(245,722),(225,728),(205,732),(190,726),(170,733),(155,738),(160,722)],
   [(522,685),(540,692),(556,698),(570,704),(578,708),(566,712),(562,720),(562,726),(552,724),(542,729),(530,726),(514,717),(505,710),(490,705),(500,694)]]
B=[[(960,875),(985,879),(1000,882),(1013,897),(1016,950),(1002,952),(985,938),(970,940),(958,948),(945,944),(930,941),(908,943),(900,936),(901,922),(910,906),(920,896),(945,888)],
   [(1106,905),(1125,888),(1150,881),(1168,878),(1180,889),(1198,896),(1202,911),(1214,922),(1212,934),(1200,940),(1205,950),(1160,948),(1140,934),(1110,945),(1101,940)]]
lf=Image.new('L',(W,HH),255)
for p in T: lf=ImageChops.darker(lf,leaves(p,8.6,150,100))
for p in B: lf=ImageChops.darker(lf,leaves(p,10,165,112,1.2))
ImageDraw.Draw(sky).polygon([P(*q) for q in [(1000,362),(1098,362),(1100,480),(1147,537),(1100,606),(1100,985),(1015,985),(1015,606),(962,545),(1015,480)]],fill=255)  # 구름은 시계탑 뒤로
out=ImageChops.darker(ImageChops.darker(base,sky),lf.filter(ImageFilter.GaussianBlur(.6)))
out.save(H+'/../../app/site_src/img/plan27/church.png',optimize=True); print(out.size,'지면',round((X1-X0)*M,2),'×',round((Y1-Y0)*M,2),'mm, 위',round(197-(985-Y0)*M,2))
