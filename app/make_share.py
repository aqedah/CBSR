#!/usr/bin/env python3
"""공유 링크용 날짜별 작은 페이지(site/s/YYYY-MM-DD.html)를 만듭니다.
카톡 같은 곳은 링크 미리보기에 페이지 머리의 og:image를 씁니다. 앱 첫 화면 그림은 화면을 띄워야 정해지므로,
빌드 때 tools/share_covers.js가 뽑아 둔 share_covers.json(날짜 → 그림)을 읽어 날마다 그 그림을 미리보기로 답니다.
페이지는 열리자마자 앱의 그날 본문으로 넘어갑니다.
2027-01-01: 카톡은 페이지 안에서 다른 곳으로 넘기면(meta refresh·스크립트) 미리보기를 제대로 못 만듭니다(카카오 데브톡 24950).
그래서 넘기는 일은 따로 둔 go.js가 맡고, 미리보기를 읽으러 온 로봇은 넘기지 않습니다. meta refresh를 다시 넣지 말 것."""
import json, os, html, datetime
HERE=os.path.dirname(os.path.abspath(__file__))
BASE='https://aqedah.github.io/CBSR/'
DAYN='월화수목금토일'
# 미리보기 로봇(kakaotalk-scrap 등)은 넘기지 않고 남김.
# 2027-01-01 목사님: 카톡에서 누르면 휴대폰 기본 브라우저로 바로 열기(카톡 막대가 앱 메뉴를 가리고 듣기·홈 화면 추가가 안 되므로).
# 2초가 지나도 카톡 화면에 그대로 있으면(못 연 경우) 전처럼 카톡 안에서 엶
GO=r"""(function(){var u=navigator.userAgent,a=document.getElementById("go").href;
if(/facebookexternalhit|-scrap|bot\b|crawler|spider/i.test(u))return;
if(!/KAKAOTALK/i.test(u)){location.replace(a);return;}
var left=false;document.addEventListener("visibilitychange",function(){if(document.hidden)left=true;});addEventListener("pagehide",function(){left=true;});
setTimeout(function(){if(!left&&!document.hidden)location.replace(a);},2000);
location.href="kakaotalk://web/openExternal?url="+encodeURIComponent(a);})();
"""
def main():
    src=os.path.join(HERE,'share_covers.json')
    if not os.path.exists(src): print('make_share: share_covers.json 없음 — 건너뜀'); return
    cov=json.load(open(src,encoding='utf-8'))
    od=os.path.join(HERE,'site','s'); os.makedirs(od,exist_ok=True)
    for f in os.listdir(od):
        if f.endswith('.html'): os.remove(os.path.join(od,f))
    for d,c in cov.items():
        dt=datetime.date.fromisoformat(d); wd='주일' if dt.weekday()==6 else DAYN[dt.weekday()]
        title=f"{dt.month}월 {dt.day}일({wd}) · {c['label']}"
        img=BASE+c['u'].lstrip('./'); go=f"../?p=365&d={d}"
        t=html.escape(title); i=html.escape(img); g=html.escape(go)
        page=f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{t} — 이야기통독</title>
<meta property="og:type" content="website"><meta property="og:site_name" content="이야기통독">
<meta property="og:title" content="{t}"><meta property="og:description" content="이야기통독에서 오늘 본문을 함께 읽어요">
<meta property="og:image" content="{i}">
<meta name="twitter:card" content="summary_large_image"><meta name="googlebot" content="noindex"></head>
<body style="font-family:sans-serif;padding:24px"><a id="go" href="{g}">{t} 본문 열기</a><script src="go.js?v=2"></script></body></html>'''
        open(os.path.join(od,d+'.html'),'w',encoding='utf-8').write(page)
    open(os.path.join(od,'go.js'),'w',encoding='utf-8').write(GO)
    print('make_share:',len(cov),'일')
if __name__=='__main__': main()
