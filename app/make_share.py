#!/usr/bin/env python3
"""공유 링크용 날짜별 작은 페이지(site/s/YYYY-MM-DD.html)를 만듭니다.
카톡 같은 곳은 링크 미리보기에 페이지 머리의 og:image를 씁니다. 앱 첫 화면 그림은 화면을 띄워야 정해지므로,
빌드 때 tools/share_covers.js가 뽑아 둔 share_covers.json(날짜 → 그림)을 읽어 날마다 그 그림을 미리보기로 답니다.
페이지는 열리자마자 앱의 그날 본문으로 넘어갑니다.
2027-01-01: 카톡은 페이지 안에서 다른 곳으로 넘기면(meta refresh·스크립트) 미리보기를 제대로 못 만듭니다(카카오 데브톡 24950).
그래서 넘기는 일은 따로 둔 go.js가 맡고, 미리보기를 읽으러 온 로봇은 넘기지 않습니다. meta refresh를 다시 넣지 말 것."""
import json, os, html, datetime, hashlib
HERE=os.path.dirname(os.path.abspath(__file__))
BASE='https://aqedah.github.io/CBSR/'
DAYN='월화수목금토일'
# 미리보기 로봇(kakaotalk-scrap 등)은 넘기지 않고 남김.
# 2027-01-01 목사님: 카톡에서 누르면 휴대폰 기본 브라우저로 바로 열기(카톡 막대가 앱 메뉴를 가리고 듣기·홈 화면 추가가 안 되므로).
# 2초가 지나도 카톡 화면에 그대로 있으면(못 연 경우) 전처럼 카톡 안에서 엶
GO=r"""(function(){var D=document,H=D.documentElement,u=navigator.userAgent,g=D.getElementById("go"),a=g.href;
try{var t=localStorage.getItem("v2:cbsr-theme");if(t==="light"||t==="dark")H.setAttribute("data-theme",t);}catch(e){}
if(/facebookexternalhit|-scrap|bot\b|crawler|spider/i.test(u))return;
if(!/KAKAOTALK/i.test(u)){location.replace(a);return;}
var left=false;
D.addEventListener("visibilitychange",function(){if(D.hidden)left=true;else if(left)H.className="";});
addEventListener("pagehide",function(){left=true;});
function open(){left=false;H.className="wait";setTimeout(function(){if(!left&&!D.hidden)location.replace(a);},2000);location.href="kakaotalk://web/openExternal?url="+encodeURIComponent(a);}
g.onclick=function(e){e.preventDefault();open();};
open();})();
"""
# 2027-01-01 목사님: 넘어가는 동안 보이는 화면을 앱이 켜질 때 화면(build_site.py #appBoot)과 같은 모양으로.
# 넘어간 뒤 카톡으로 돌아오면 움직이는 막대 대신 '본문 열기' 단추가 보임
CSS="""html{background:#F8F5EF;color-scheme:light}
body{margin:0;min-height:100vh;min-height:100dvh;display:flex;align-items:center;justify-content:center;text-align:center;color:#6E6152;font-family:"Gowun Batang","Nanum Myeongjo","AppleMyungjo",serif;word-break:keep-all}
main{padding:24px}
img{display:block;margin:0 auto 16px;border-radius:18px;box-shadow:0 4px 14px rgba(0,0,0,.12)}
.k{font:400 12.5px/1.5 "IBM Plex Sans KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif;letter-spacing:.14em}
.t{font-weight:700;font-size:30px;margin-top:10px;color:#7A4528}
.s{font-size:17px;margin-top:8px}
.f{height:48px;margin-top:24px}
.bar{display:none;width:160px;height:2px;background:#E5D9C8;margin:0 auto;overflow:hidden;border-radius:2px}
.bar i{display:block;height:100%;width:40%;background:#7A4528;animation:b 1s ease-in-out infinite}
@keyframes b{from{transform:translateX(-100%)}to{transform:translateX(250%)}}
#go{display:inline-block;padding:0 32px;border-radius:14px;background:#7A4528;color:#fff;text-decoration:none;font:600 16px/48px "IBM Plex Sans KR","Apple SD Gothic Neo","Malgun Gothic",system-ui,sans-serif}
.wait .bar{display:block}.wait #go{display:none}
@media (prefers-color-scheme:dark){html:not([data-theme=light]){background:#16120F;color-scheme:dark}html:not([data-theme=light]) body{color:#A69887}html:not([data-theme=light]) .t{color:#D9A27A}html:not([data-theme=light]) .bar{background:#352C24}html:not([data-theme=light]) .bar i{background:#D9A27A}}
html[data-theme=dark]{background:#16120F;color-scheme:dark}html[data-theme=dark] body{color:#A69887}html[data-theme=dark] .t{color:#D9A27A}html[data-theme=dark] .bar{background:#352C24}html[data-theme=dark] .bar i{background:#D9A27A}
@media (prefers-reduced-motion:reduce){.bar i{animation:none;width:100%}}
"""
FONT='https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=IBM+Plex+Sans+KR:wght@400;600&display=swap'
def main():
    src=os.path.join(HERE,'share_covers.json')
    if not os.path.exists(src): print('make_share: share_covers.json 없음 — 건너뜀'); return
    cov=json.load(open(src,encoding='utf-8'))
    od=os.path.join(HERE,'site','s'); os.makedirs(od,exist_ok=True)
    for f in os.listdir(od):
        if f.endswith('.html'): os.remove(os.path.join(od,f))
    ver=hashlib.md5((GO+CSS).encode()).hexdigest()[:6]
    for d,c in cov.items():
        dt=datetime.date.fromisoformat(d); wd='주일' if dt.weekday()==6 else DAYN[dt.weekday()]
        title=f"{dt.month}월 {dt.day}일({wd}) · {c['label']}"
        img=BASE+c['u'].lstrip('./'); go=f"../?p=365&d={d}"
        t=html.escape(title); i=html.escape(img); g=html.escape(go)
        page=f'''<!doctype html><html lang="ko" class="wait"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t} — 이야기통독</title>
<meta property="og:type" content="website"><meta property="og:site_name" content="이야기통독">
<meta property="og:title" content="{t}"><meta property="og:description" content="이야기통독에서 오늘 본문을 함께 읽어요">
<meta property="og:image" content="{i}">
<meta name="twitter:card" content="summary_large_image"><meta name="googlebot" content="noindex">
<link rel="stylesheet" href="go.css?v={ver}"><link rel="stylesheet" href="{html.escape(FONT)}" media="print" onload="this.media='all'"><noscript><style>.wait .bar{{display:none}}.wait #go{{display:inline-block}}</style></noscript></head>
<body><main><img src="../icons/icon-192.png?v=3" width="76" height="76" alt=""><div class="k">이야기통독</div><div class="t">{dt.month}월 {dt.day}일 ({wd})</div><div class="s">{html.escape(c['label'])}</div>
<div class="f"><div class="bar"><i></i></div><a id="go" href="{g}">본문 열기</a></div></main><script src="go.js?v={ver}"></script></body></html>'''
        open(os.path.join(od,d+'.html'),'w',encoding='utf-8').write(page)
    open(os.path.join(od,'go.js'),'w',encoding='utf-8').write(GO)
    open(os.path.join(od,'go.css'),'w',encoding='utf-8').write(CSS)
    print('make_share:',len(cov),'일')
if __name__=='__main__': main()
