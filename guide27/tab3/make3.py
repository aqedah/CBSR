# 1권 부록 성막 아홉 쪽의 글과 쪽 짜임. 그림은 figs.py(그리는 틀 eng.py, 색 pal.py)
#  견본 HTML: python3 make3.py duo|color 출력.html  (글꼴은 TABFONT 폴더의 fontsource 묶음, PDF는 node fit.js 출력.html 출력.pdf)
#  작업대에 싣기: python3 export_tab.py  → app/site_src/guide_tab.js
#  인용 대조: python3 q.py 출력.html
import sys,re,os; HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
mode=sys.argv[1] if len(sys.argv)>1 and sys.argv[1] in('duo','color') else 'duo'; out=sys.argv[2] if len(sys.argv)>2 else f'/tmp/tab3_out_{mode}.html'
import pal; pal.set_pal(mode); from pal import P
import figs
FD=os.environ.get('TABFONT','/tmp/fnt/'); F=FD+'fontsource-noto-sans-kr-5.3.2/'; S=FD+'fontsource-noto-serif-kr-5.3.2/'
links=''.join(f'<link rel="stylesheet" href="file://{F}{w}.css">' for w in (300,400,700))+''.join(f'<link rel="stylesheet" href="file://{S}{w}.css">' for w in (400,700))
css_frame='''@page{size:148mm 210mm;margin:0} html,body{margin:0;background:#fff} *{box-sizing:border-box}
.pg{width:148mm;height:210mm;box-sizing:border-box;padding:13mm var(--pr) 11mm var(--pl);--pl:10mm;--pr:18mm;background:#fff;font-family:"Noto Serif KR",serif;color:#000;position:relative;overflow:hidden;page-break-after:always;--main:#2E7D4F;--mainL:#E6F2EA}
.pg.r{--pl:18mm;--pr:10mm}
.pg .pn{position:absolute;bottom:5.5mm;left:var(--pl);font-family:"Noto Sans KR",sans-serif;font-size:8pt;color:#777;letter-spacing:.02em} .pg.r .pn{left:auto;right:var(--pr)}
.pg .fh{font-family:"Noto Sans KR",sans-serif;font-size:15pt;font-weight:800;color:var(--main);margin:0 0 4mm;padding-bottom:1.6mm;border-bottom:.4mm solid var(--main)}'''
# 성막 쪽 전용. 작업대(guide.html)에도 이 글 그대로 실림(.pg.tbn 아래로만 걸림)
css_tab='''.pg.tbn{font-size:9pt;line-height:1.5}
.pg.tbn .fh{margin:0 0 3mm}
.pg.tbn .fh small{font-size:9pt;font-weight:500;color:#777;margin-left:2mm}
.pg.tbn .fp{margin:0 0 2mm;text-align:justify;font-size:9pt;line-height:1.5;color:#222}
.pg.tbn .tb-fig{margin:1mm 0 1.6mm}
.pg.tbn .tb-ih{display:flex;align-items:baseline;gap:2.4mm;margin:2.6mm 0 1.4mm;padding-top:1.6mm;border-top:.25mm solid var(--main)}
.pg.tbn .tb-ih.tb-first{margin-top:0;padding-top:0;border-top:0}
.pg.tbn .tb-ih b{font-family:"Noto Sans KR",sans-serif;font-size:11pt;font-weight:800;color:var(--main)}
.pg.tbn .tb-ih span{font-family:"Noto Sans KR",sans-serif;font-size:7.4pt;color:#777}
.pg.tbn .tb-row{display:flex;gap:3mm;align-items:center;margin-bottom:1.4mm}
.pg.tbn .tb-row .tb-pic{flex:none}
.pg.tbn .tb-spec{flex:1;font-family:"Noto Sans KR",sans-serif;font-size:7.9pt;line-height:1.46;color:#222}
.pg.tbn .tb-spec p.tb-s{margin:0 0 .7mm;padding-left:8.6mm;text-indent:-8.6mm}
.pg.tbn .tb-spec p.tb-s i{font-style:normal;display:inline-block;width:7.2mm;margin-right:1.4mm;text-indent:0;text-align:center;font-size:6.8pt;font-weight:700;color:#fff;background:var(--main);border-radius:.7mm;line-height:1.5}
.pg.tbn .tb-spec .fp{font-family:"Noto Serif KR",serif;margin:1.6mm 0 0}
.pg.tbn ol.tb-n{list-style:none;margin:1mm 0 0;padding:0;counter-reset:tbn}
.pg.tbn ol.tb-n li{counter-increment:tbn;position:relative;padding-left:4.6mm;margin:0 0 .55mm}
.pg.tbn ol.tb-n li::before{content:counter(tbn);position:absolute;left:0;top:.42mm;width:3.3mm;height:3.3mm;border-radius:50%;background:var(--main);color:#fff;font-size:6.4pt;font-weight:700;line-height:3.3mm;text-align:center}
.pg.tbn ol.tb-n li b{font-weight:700}
.pg.tbn ol.tb-n.tb-c2{columns:2;column-gap:4mm} .pg.tbn ol.tb-n.tb-c2 li{break-inside:avoid}
.pg.tbn table.tb-t{width:100%;border-collapse:collapse;font-family:"Noto Sans KR",sans-serif;font-size:7.8pt;line-height:1.42;margin:1mm 0 2mm}
.pg.tbn table.tb-t th{background:var(--mainL);color:var(--main);font-weight:700;text-align:left;padding:.8mm 1.4mm;border-bottom:.3mm solid var(--main)}
.pg.tbn table.tb-t td{vertical-align:top;padding:.9mm 1.4mm;border-bottom:.1mm solid #d8d8d8}
.pg.tbn table.tb-t td.tb-k{font-weight:700;color:var(--main);white-space:nowrap}
.pg.tbn table.tb-t td.tb-nw{white-space:nowrap;color:#555}
.pg.tbn .tb-names{display:flex;gap:2mm;margin:0 0 1.5mm}
.pg.tbn .tb-names div{flex:1;background:var(--mainL);border-radius:1mm;padding:1.2mm 1.8mm;font-family:"Noto Sans KR",sans-serif;font-size:7.6pt;line-height:1.4;color:#333}
.pg.tbn .tb-names b{font-size:10pt;font-weight:800;color:var(--main);margin-right:1mm}
.pg.tbn .tb-names span{color:#666;font-size:7pt}
.pg.tbn .tb-box{background:color-mix(in srgb,var(--mainL) 60%,#fff);border-top:.3mm solid var(--main);padding:1.8mm 2.4mm 1.2mm;margin-top:2.4mm}
.pg.tbn .tb-box .tb-bh{font-family:"Noto Sans KR",sans-serif;font-weight:800;color:var(--main);font-size:9.5pt;margin:0 0 .8mm}
.pg.tbn .tb-box p{margin:0 0 1mm;font-size:8.8pt;line-height:1.48;text-align:justify}
.pg.tbn .tb-note{font-family:"Noto Sans KR",sans-serif;font-size:7.4pt;color:#555;line-height:1.45;margin:0 0 1.2mm;text-align:justify}
.pg.tbn .tb-sw{display:inline-block;box-sizing:content-box;width:2.6mm;height:2.6mm;border:.15mm solid #555;vertical-align:-.3mm;margin:0 .6mm 0 1.2mm}
.pg.tbn svg text{font-family:"Noto Sans KR","Noto Sans CJK KR",sans-serif}'''
css='<style>'+css_frame+'\n'+css_tab+'</style>'
def W(svg,mm,g=None):
    """그림 너비를 바꾸고, 줄어든 만큼 글자와 번호를 키워 6pt 안팎을 지킨다"""
    vw=float(re.search(r'viewBox="0 0 ([\d.]+) ',svg).group(1)); k=mm/vw
    if g is None: g=min(1.42,max(1.0,0.298/k))
    if g>1.01:
        def cb(m):
            cx,cy,r,fill,x=m.groups()
            return f'<circle cx="{cx}" cy="{cy}" r="{float(r)*g:.2f}" fill="{fill}"/><text x="{x}" y="{float(cy)+2.7*g:.2f}" font-size_="{7.6*g:.2f}"'
        svg=re.sub(r'<circle cx="([\d.-]+)" cy="([\d.-]+)" r="([\d.]+)" fill="([^"]+)"/><text x="([\d.-]+)" y="[\d.-]+" font-size="7\.6"(?= fill="#fff")',cb,svg)
        svg=re.sub(r'font-size="([\d.]+)"',lambda m:f'font-size="{float(m.group(1))*g:.2f}"',svg)
        svg=svg.replace('font-size_=','font-size=')
    svg=re.sub(r'width="[\d.]+mm"',f'width="{mm}mm"',svg,count=1)
    return svg.replace('<svg ','<svg overflow="visible" ',1)
def head(name,ref,first=False): return f'<div class="tb-ih{" tb-first" if first else ""}"><b>{name}</b><span>{ref}</span></div>'
def item(name,ref,pic,picw,spec,parts,role=(),cols=1,align='center',side=(),after='',first=False,g=None):
    sp=''.join(f'<p class="tb-s"><i>{a}</i>{b}</p>' for a,b in spec)
    pl=''.join(f'<li>{p}</li>' for p in parts)
    sd=''.join(f'<p class="fp">{t}</p>' for t in side)
    return (head(name,ref,first)+f'<div class="tb-row" style="align-items:{align}"><div class="tb-pic" style="width:{picw}mm">{W(pic,picw,g)}</div>'
            f'<div class="tb-spec">{sp}<ol class="tb-n{" tb-c2" if cols==2 else ""}">{pl}</ol>{sd}</div></div>'+after+''.join(f'<p class="fp">{r}</p>' for r in role))
fig=lambda svg,mm,g=None,st='':f'<div class="tb-fig" style="{st}">{W(svg,mm,g)}</div>'
sw=lambda c:f'<span class="tb-sw" style="background:{c}"></span>'
legend=f'그림에서{sw(P.gold)}은 금,{sw(P.silv)}은 은,{sw(P.brz)}은 놋입니다.'
PG=[]
# ── 1쪽 ──
PG.append(('① 한눈에 보기',
 '<p class="fp">하나님은 시내산에서 "내가 그들 중에 거할 성소를 그들이 나를 위하여 짓되"(출 25:8) 하셨습니다. 이때 성소는 성막 전체를 가리키고, 아래 그림과 표의 성소는 그 안의 앞쪽 방을 가리킵니다. 성막은 하나님이 백성 한가운데 머무시며 그들을 만나시는 집입니다.</p>'
 '<div class="tb-names"><div><b>성소</b><span>מקדש, 미크다시</span><br>거룩한 곳(25:8)</div><div><b>성막</b><span>משכן, 미쉬칸</span><br>머무시는 곳(26:1)</div><div><b>회막</b><span>אהל מועד, 오헬 모에드</span><br>만나는 장막(29:42)</div></div>'
 +fig(figs.court3d(),107)+fig(figs.plan(),99)+
 '<table class="tb-t"><tr><th>구역</th><th>크기(규빗)</th><th>기구</th><th>재료</th><th>들어가는 사람</th></tr>'
 '<tr><td class="tb-k">뜰</td><td>100×50</td><td>번제단, 물두멍</td><td>놋</td><td>제물을 가져온 백성, 제사장</td></tr>'
 '<tr><td class="tb-k">성소</td><td>20×10×10</td><td>떡상, 등잔대, 분향단</td><td>금</td><td>제사장, 날마다</td></tr>'
 '<tr><td class="tb-k">지성소</td><td>10×10×10</td><td>증거궤와 속죄소</td><td>금</td><td>대제사장, 1년에 한 번(레 16:34)</td></tr></table>'
 f'<p class="tb-note">1규빗은 약 45cm로 셈했습니다. 문은 동쪽에만 있어서 해 뜨는 쪽에서 서쪽으로 들어갑니다. 안으로 갈수록 놋이 금으로 바뀌고 들어가는 사람은 줄어듭니다. {legend}</p>'))
# ── 2쪽 ──
PG.append(('② 진영과 뜰',
 '<p class="fp">성막은 진영 한가운데 섭니다. 레위인이 성막 사방에 진을 치고(민 1:53), 그 바깥에 열두 지파가 "회막을 향하여 사방으로"(민 2:2) 진을 칩니다. 문이 있는 동쪽에는 모세와 아론과 아론의 아들들이 자리합니다(민 3:38).</p>'
 +fig(figs.camp(),120)+
 '<p class="tb-note">초록 칸은 세 지파씩 이룬 네 진영을 이끄는 지파입니다(민 2:3, 10, 18, 25). 행진할 때에는 유다 진영이 앞서고 단 진영이 맨 뒤를 맡으며(민 10:14, 25), 회막은 레위인의 진영과 함께 "모든 진영의 중앙에"(민 2:17) 있습니다.</p>'
 +item('포장과 뜰 문','출 27:9–19; 38:9–20',figs.fence(),78,[('크기','길이 100, 너비 50규빗, 높이 5규빗(27:18)')],
   ['<b>세마포 휘장</b> 가늘게 꼰 베실로 짠 포장(27:9)','<b>기둥</b> 남북에 20개씩, 동서에 10개씩(27:10–16)','<b>놋 받침</b> 기둥마다 하나','<b>은 갈고리와 가름대</b>(27:10)','<b>은 머리 싸개</b>(38:17)','<b>놋 말뚝과 줄</b>(27:19; 35:18)'],
   ['세마포 포장이 진영과 거룩한 자리를 나눕니다. 포장은 어른 키보다 높아서 밖에서는 안이 보이지 않습니다. 들어가는 길은 동쪽 문 하나이고, 그 문에는 "청색 자색 홍색 실과 가늘게 꼰 베 실로 수 놓아 짠 스무 규빗의 휘장"(27:16)을 답니다.'])))
# ── 3쪽 ──
PG.append(('③ 번제단과 물두멍',
 '<p class="fp">백성은 제물을 끌고 뜰 문으로 들어와 번제단 앞에 섭니다. 뜰의 기구에는 놋을 쓰고, 성막 안의 기구에는 금을 씁니다.</p>'
 +item('번제단','출 27:1–8; 38:1–7',figs.altar(),74,[('크기','5×5규빗, 높이 3규빗'),('재료','조각목에 놋을 쌈')],
   ['<b>뿔</b> 네 모퉁이 위에(27:2)','<b>놋 그물</b> 제단 절반 높이까지(27:4–5)','<b>놋 고리 넷</b> 그물 네 모퉁이에(27:4)','<b>채 둘</b> 조각목에 놋(27:6–7)','<b>몸체</b> 널판으로 속이 비게(27:8)'],
   ['뜰에 들어서면 가장 먼저 만나는 기구입니다. 소를 번제로 드리는 사람이 소의 머리에 손을 얹고 잡으면, 제사장은 피를 제단 사방에 뿌리고 불사릅니다(레 1:3–9). 족장의 속죄제 때는 피를 제단 뿔에 바릅니다(레 4:22–25). 아침과 저녁마다 어린 양을 한 마리씩 드리고(출 29:38–39), 불은 "끊임이 없이 제단 위에 피워 꺼지지 않게"(레 6:13) 합니다. 번제의 재는 제단 곁에 두었다가 진영 바깥 정결한 곳으로 가져갑니다(레 6:10–11).'],
   after=fig(figs.tools(),92,st='margin:0 0 1.2mm')+'<p class="tb-note" style="text-align:center">제단의 그릇도 다 놋으로 만듭니다(27:3).</p>')
 +item('물두멍','출 30:17–21; 38:8',figs.laver(),44,[('크기','성경에 적혀 있지 않음'),('재료','놋. 회막 문에서 수종드는 여인들의 거울로 만듦(38:8)')],
   ['<b>두멍</b> 물을 담음','<b>받침</b> 놋(30:18)'],cols=2,
   side=['회막과 제단 사이에 둡니다(30:18). 제사장은 회막에 들어갈 때와 제단에 가까이 갈 때 여기서 손과 발을 씻습니다. 하나님은 "그 수족을 씻어 죽기를 면할지니"(30:21)라고 하십니다.'])))
# ── 4쪽 ──
PG.append(('④ 성막의 뼈대',
 '<p class="fp">뜰 서쪽에 성막이 섭니다. 금으로 싼 널판을 세워 길이 30규빗, 너비와 높이 10규빗의 집을 짓습니다. 휘장이 그 안을 둘로 나누어 앞쪽 20규빗은 성소, 안쪽 10규빗은 지성소가 됩니다. 아래 그림은 남쪽 벽과 덮개를 걷어 내고 본 모습입니다.</p>'
 +fig(figs.frame(),120)+
 '<p class="fp">증거궤는 휘장 안 지성소에 둡니다. "그 휘장 바깥 북쪽에 상을 놓고 남쪽에 등잔대를 놓아 상과 마주하게"(26:35) 하고, 금 향단은 "회막 안 휘장 앞에"(40:26) 둡니다.</p>'
 +item('널판, 띠, 은 받침','출 26:15–30; 36:20–34',figs.board(),54,[('크기','널판 하나 길이 10규빗, 너비 1.5규빗(26:16)'),('재료','조각목에 금. 받침은 은')],
   ['<b>널판</b> 남쪽 20, 북쪽 20, 서쪽 6, 모퉁이 2, 모두 48개(26:18–25)','<b>띠</b> 벽마다 다섯. 금 고리에 꿰어 널판을 한 벽으로 묶음. 가운데 띠는 "이 끝에서 저 끝에 미치게"(26:28)','<b>두 촉</b> 널판마다 아래에 둘(26:17)','<b>은 받침</b> 촉마다 하나, 널판마다 둘(26:19)'],
   ['은 받침은 널판 아래 96개와 휘장 기둥 아래 4개로 모두 100개이고, 받침 하나에 은 한 달란트(약 34kg)가 들었습니다(38:27). 이 은은 어디서 났을까요? 스무 살 이상 남자 60만 3,550명이 자기 생명을 대신하여 반 세겔씩 낸 "생명의 속전"입니다(30:12–15; 38:25–26). 성막은 속전 위에 서 있습니다.'])))
# ── 5쪽 ──
PG.append(('⑤ 덮개',
 '<p class="fp">널판 위에 덮개 네 겹을 씌웁니다(26:1–14). 바깥 덮개부터 걷어 올려 그렸습니다.</p>'
 +fig(figs.covers(),102)+
 '<table class="tb-t"><tr><th></th><th>이름</th><th>재료</th><th>크기</th><th>이음</th></tr>'
 '<tr><td class="tb-k">①</td><td class="tb-nw" style="color:#222">성막 휘장</td><td>청색 자색 홍색 실과 베실, 그룹을 수놓음</td><td class="tb-nw" style="color:#222">28×4규빗 10폭</td><td class="tb-nw" style="color:#222">금 갈고리 50개</td></tr>'
 '<tr><td class="tb-k">②</td><td class="tb-nw" style="color:#222">염소털 휘장</td><td>염소털</td><td class="tb-nw" style="color:#222">30×4규빗 11폭</td><td class="tb-nw" style="color:#222">놋 갈고리 50개</td></tr>'
 '<tr><td class="tb-k">③</td><td class="tb-nw" style="color:#222">막의 덮개</td><td>붉은 물 들인 숫양의 가죽</td><td colspan="2" style="color:#666">적혀 있지 않음</td></tr>'
 '<tr><td class="tb-k">④</td><td class="tb-nw" style="color:#222">윗덮개</td><td>해달의 가죽</td><td colspan="2" style="color:#666">적혀 있지 않음</td></tr></table>'
 '<p class="fp">밖에서 보면 수수한 가죽 천막입니다. 안에 들어가 올려다보아야 그룹을 수놓은 천장이 보입니다. 맨 안쪽 휘장 열 폭은 금 갈고리로 이어 "한 성막을 이룰지며"(26:6)라고 하십니다. 성막이라는 이름은 먼저 이 휘장을 가리킵니다.</p>'
 +head('덮개의 길이','출 26:2, 8–13')+
 f'<div class="tb-row" style="align-items:center"><div class="tb-pic" style="width:60mm">{W(figs.section(),60)}</div><div class="tb-spec">'
 '<p class="fp" style="margin-top:0">동쪽 문에서 본 단면입니다. ① 성막 휘장은 길이가 28규빗이어서, 지붕 10규빗을 덮고 양쪽으로 9규빗씩 내려옵니다. ② 염소털 휘장은 30규빗이어서 "이쪽에 한 규빗, 저쪽에 한 규빗씩"(26:13) 더 내려와 성막 휘장을 다 덮습니다. 한 폭이 더 많아서 여섯째 폭 절반은 "성막 전면에 접어 드리우고"(26:9) 나머지 반 폭은 "성막 뒤에 늘어뜨리고"(26:12) 씁니다.</p></div></div>'
))
# ── 6쪽 ──
PG.append(('⑥ 성소의 떡상과 등잔대',
 '<p class="fp">성막 문을 들어서면 성소입니다. 오른쪽인 북쪽에 떡상이, 왼쪽인 남쪽에 등잔대가 마주 섭니다(26:35). 제사장들이 날마다 들어와 섬기는 방입니다.</p>'
 +item('떡상','출 25:23–30; 37:10–16; 레 24:5–9',figs.table(),68,[('크기','2×1규빗, 높이 1.5규빗'),('재료','조각목에 순금을 쌈')],
   ['<b>진설병</b> 떡 12개를 "두 줄로 한 줄에 여섯씩"(레 24:6)','<b>금 테</b> 상 둘레(25:24)','<b>턱</b> 손바닥 넓이, 둘레에 금 테(25:25)','<b>금 고리 넷과 채 둘</b>(25:26–28)','<b>그릇</b> 대접, 숟가락, 병, 붓는 잔(25:29). 줄마다 유향(레 24:7)'],
   ['하나님은 "상 위에 진설병을 두어 항상 내 앞에 있게 할지니라"(25:30) 하십니다. 떡 12개는 이스라엘 지파의 수와 같습니다. 온 백성이 늘 하나님 앞에 있음을 떠올리게 합니다. 안식일마다 새 떡을 차리고, 물린 떡은 아론과 그의 자손이 거룩한 곳에서 먹습니다(레 24:8–9). 다윗이 놉에서 받은 "거룩한 떡"이 이 떡입니다(삼상 21:6; 마 12:3–4).'])
 +item('등잔대','출 25:31–40; 37:17–24; 27:20–21',figs.lamp(),54,[('크기','성경에 적혀 있지 않음'),('재료','순금을 쳐서 만듦. 딸린 기구까지 한 달란트, 약 34kg(25:36–39)')],
   ['<b>밑판과 줄기</b>(25:31)','<b>가지 여섯</b> 이쪽으로 셋, 저쪽으로 셋(25:32)','<b>등잔 일곱</b> "앞을 비추게"(25:37)','<b>살구꽃 형상의 잔</b> 가지마다 셋, 줄기에 넷. 꽃받침과 꽃이 달림(25:33–34)'],
   ['창이 없는 성소를 밝히는 빛입니다. 감람으로 짠 순수한 기름으로 "저녁부터 아침까지 항상 여호와 앞에"(27:21) 등불을 보살핍니다. 아론은 아침에 등불을 손질하고 저녁에 등불을 켭니다(30:7–8). 살구꽃 잔과 꽃받침과 꽃을 단 등잔대는 꽃 핀 나무의 모습입니다.'])))
# ── 7쪽 ──
PG.append(('⑦ 휘장과 분향단',
 head('세 휘장','출 27:16; 26:36–37; 26:31–33',first=True)
 +fig(figs.screens(),104)+
 '<p class="fp">세 휘장은 모두 청색 자색 홍색 실과 가늘게 꼰 베실로 짭니다. 안으로 갈수록 지나갈 수 있는 사람이 줄어듭니다. 지성소 휘장에만 그룹을 수놓습니다. 에덴 동산 동쪽에서 그룹들이 "생명 나무의 길을 지키게"(창 3:24) 되었듯이, 수놓은 그룹이 가장 거룩한 자리 앞에 섭니다. "그 휘장이 너희를 위하여 성소와 지성소를 구분하리라"(26:33).</p>'
 +item('분향단','출 30:1–10; 37:25–28',figs.incense(),52,[('크기','1×1규빗, 높이 2규빗'),('재료','조각목에 순금을 쌈')],
   ['<b>뿔</b> 제단과 이어짐(30:2). 1년에 한 번 속죄제의 피로 속죄함(30:10)','<b>금 테</b> 둘레에(30:3)','<b>금 고리 둘</b> 금 테 아래 양쪽(30:4)','<b>채 둘</b> 조각목에 금(30:5)'],
   ['자리는 "증거궤 위 속죄소 맞은편 곧 증거궤 앞에 있는 휘장 밖"(30:6)입니다. 성소의 기구 가운데 지성소에 가장 가깝습니다. 아론은 아침에 등불을 손질할 때와 저녁에 등불을 켤 때 향을 사릅니다(30:7–8).',
    '성경은 이 향을 기도와 잇습니다. 다윗은 "나의 기도가 주의 앞에 분향함과 같이 되며"(시 141:2)라고 노래합니다. 사가랴가 성전에서 분향할 때 "모든 백성은 그 분향하는 시간에 밖에서 기도"했습니다(눅 1:10). 요한계시록에서는 "향연이 성도의 기도와 함께"(계 8:4) 하나님 앞으로 올라갑니다.'])))
# ── 8쪽 ──
PG.append(('⑧ 성막의 시간',
 head('날마다, 안식일마다, 해마다','출 27–30장; 레 16장; 24장',first=True)+
 '<table class="tb-t"><tr><th>때</th><th>하는 일</th><th>본문</th></tr>'
 '<tr><td class="tb-k">날마다</td><td>아침과 저녁에 번제단에 어린 양을 한 마리씩 드림. 제단 불을 꺼뜨리지 않음</td><td class="tb-nw">출 29:38–42; 레 6:12–13</td></tr>'
 '<tr><td class="tb-k"></td><td>아침에 등불을 손질하고 저녁에 등불을 켬. 그때마다 분향단에 향을 사름</td><td class="tb-nw">출 27:20–21; 30:7–8</td></tr>'
 '<tr><td class="tb-k">안식일마다</td><td>떡상의 진설병 12개를 새로 차림</td><td class="tb-nw">레 24:5–9</td></tr>'
 '<tr><td class="tb-k">1년에 한 번</td><td>대제사장이 휘장 안에 들어가 속죄소 위와 앞에 피를 뿌림</td><td class="tb-nw">레 16:14–15, 34</td></tr></table>'
 +head('진영을 옮길 때','민 4장; 9:15–23')+
 '<p class="fp">구름이 성막에서 떠오르면 백성은 행진하고, 구름이 머무는 곳에 진을 칩니다(민 9:17). 떠나기 전에 아론과 그의 아들들이 먼저 들어가 "칸 막는 휘장을 걷어 증거궤를 덮고"(민 4:5) 기구들을 하나하나 쌉니다. 그 일을 마친 뒤에 고핫 자손이 와서 멥니다(민 4:15). 레위의 세 자손이 맡은 일은 이렇습니다.</p>'
 '<table class="tb-t"><tr><th>레위 자손</th><th>진 치는 자리</th><th>메는 것</th><th>본문</th></tr>'
 '<tr><td class="tb-k">고핫</td><td class="tb-nw" style="color:#222">성막 남쪽</td><td>증거궤, 상, 등잔대, 제단들과 그 기구. 어깨로 멤</td><td class="tb-nw">민 3:29–31; 7:9</td></tr>'
 '<tr><td class="tb-k">게르손</td><td class="tb-nw" style="color:#222">성막 서쪽</td><td>성막과 장막, 덮개, 휘장 문, 뜰의 휘장과 줄. 수레 둘</td><td class="tb-nw">민 3:23–26; 7:7</td></tr>'
 '<tr><td class="tb-k">므라리</td><td class="tb-nw" style="color:#222">성막 북쪽</td><td>널판, 띠, 기둥, 받침, 말뚝과 줄. 수레 넷</td><td class="tb-nw">민 3:35–37; 7:8</td></tr></table>'
 +head('짓고 세우기까지','출 31장; 35–40장')+
 '<p class="fp">하나님은 모든 것을 "내가 네게 보이는 모양대로"(25:9) 지으라고 하셨습니다. 브살렐을 지명하여 부르시고 "하나님의 영을 그에게 충만하게 하여"(31:3) 일을 맡기시고, 오홀리압을 세워 함께하게 하십니다(31:6). 백성은 예물을 가져왔습니다. 금송아지를 만들었던 백성이 이번에는 하나님의 집을 짓습니다. 예물은 "모든 일을 하기에 넉넉하여 남음이 있었더라"(36:7)라고 할 만큼 모였습니다.</p>'
 '<p class="fp">"둘째 해 첫째 달 곧 그 달 초하루에 성막을 세우니라"(40:17). 애굽에서 나온 지 1년이 되어 갈 때입니다. 그러자 "구름이 회막에 덮이고 여호와의 영광이 성막에 충만하매"(40:34) 모세도 들어갈 수 없었습니다. 레위기는 그 회막에서 모세를 부르시는 말씀으로 시작합니다(레 1:1).</p>'
 '<p class="fp">가나안에 들어간 뒤 회막은 실로에 세워졌고(수 18:1), 솔로몬 때에는 기브온에 있다가(대하 1:3) 성전을 다 지은 뒤 궤와 함께 성전으로 옮겨졌습니다(왕상 8:4).</p>'))
# ── 9쪽 ──
PG.append(('⑨ 증거궤와 속죄소',
 '<div class="tb-row" style="align-items:center;gap:2mm"><div class="tb-pic" style="width:74mm">'+W(figs.ark_fig(),74)+'</div>'
 '<div class="tb-spec"><p style="margin:0 0 1.2mm;color:#777;font-size:7.4pt">출 25:10–22; 37:1–9</p><p class="tb-s"><i>크기</i>2.5×1.5규빗, 높이 1.5규빗</p><p class="tb-s"><i>재료</i>조각목. 순금으로 안팎을 쌈(25:11)</p><ol class="tb-n">'
 '<li><b>궤</b> 증거판을 넣는 상자</li><li><b>금 테</b> 위쪽을 두름(25:11)</li><li><b>금 고리 넷</b> 네 발에(25:12)</li><li><b>채 둘</b> 꿴 대로 두고 빼내지 않음(25:15)</li>'
 '<li><b>증거판</b> 두 돌판(25:16; 31:18)</li><li><b>속죄소</b>(כפרת, 카포레트) 궤를 덮는 순금 판(25:17)</li><li><b>그룹 둘</b> 속죄소 두 끝에. 날개를 높이 펴서 속죄소를 덮고 얼굴을 서로 대함(25:18–20)</li></ol></div></div>'
 '<p class="fp">하나님이 성막에서 가장 먼저 지시하신 기구입니다(25:10). 증거판을 넣어 증거궤(25:22)라 하고, 언약궤(민 10:33)와 법궤(레 16:2)라고도 부릅니다. 만나 항아리는 증거판 앞에(출 16:34), 아론의 지팡이는 증거궤 앞에 두게 하셨고(민 17:10), 히브리서는 둘 다 궤 안에 있다고 합니다(히 9:4).</p>'
 '<p class="fp">궤를 덮는 속죄소가 성막의 중심입니다. 하나님은 "거기서 내가 너와 만나고 속죄소 위 곧 증거궤 위에 있는 두 그룹 사이에서 … 네게 이르리라"(25:22) 하십니다. 모세는 그 자리에서 "자기에게 말씀하시는 목소리를"(민 7:89) 들었습니다. 1년에 한 번 대제사장은 향의 연기로 속죄소를 가리고 그 위와 앞에 피를 뿌려, 백성의 부정과 죄 때문에 지성소를 속죄합니다(레 16:13–16).</p>'
 '<div class="tb-box"><p class="tb-bh">성경 전체로</p>'
 '<p>요한은 "말씀이 육신이 되어 우리 가운데 거하시매 우리가 그의 영광을 보니"(요 1:14)라고 씁니다. 거하셨다는 말은 장막을 치셨다는 뜻입니다. 성막에 충만했던 영광이 예수님 안에서 우리 가운데 오셨습니다.</p>'
 '<p>예수님이 숨지실 때 "성소 휘장이 위로부터 아래까지 찢어져 둘이" 되었습니다(마 27:51). 히브리서는 그리스도께서 "오직 자기의 피로 영원한 속죄를 이루사 단번에 성소에 들어가셨느니라"(히 9:12)라고 말합니다. 바울이 예수님을 가리켜 쓴 "화목제물"(롬 3:25)은 히브리서 9:5의 "속죄소"와 같은 헬라어 낱말입니다.</p>'
 '<p>그래서 우리는 "예수의 피를 힘입어 성소에 들어갈 담력을" 얻었습니다(히 10:19). 마지막 날에는 이 말씀이 이루어집니다. "보라 하나님의 장막이 사람들과 함께 있으매 하나님이 그들과 함께 계시리니"(계 21:3).</p></div>'))
N=len(PG)
if __name__=='__main__':
    body=''.join(f'<div class="pg tbn {"r" if i%2 else ""}"><p class="fh">부록 · 성막 <small>{t}</small></p>{p}<div class="pn">부록 · 성막 {i+1}/{N}</div></div>' for i,(t,p) in enumerate(PG))
    chk='''<script>window.addEventListener('load',()=>{document.fonts.ready.then(()=>{const r=[];document.querySelectorAll('.pg').forEach((pg,i)=>{const pb=pg.getBoundingClientRect();let mb=0;pg.querySelectorAll(':scope > *:not(.pn)').forEach(e=>{const b=e.getBoundingClientRect();if(b.bottom>mb)mb=b.bottom});const mm=(pb.bottom-mb)/(pb.height/210)-11;r.push((i+1)+':'+mm.toFixed(1))});document.title='FIT '+r.join(' ')})})</script>'''
    open(out,'w').write('<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><title>성막 견본</title>'+links+css+'</head><body>'+body+chk+'</body></html>')
    print('ok',out)
