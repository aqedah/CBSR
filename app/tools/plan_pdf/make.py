# 2027 통독표 PDF(site_src/plan2027.pdf, A4 앞뒤 두 쪽: 앞 1–6월, 뒤 7–12월)를 만듭니다. 앱 오늘 탭 배너와 메뉴에서 내려받는 파일입니다.
# 자료: tools/plan_pdf/src/Main.dc.html(1–6월) · Back.dc.html(7–12월) — Claude 디자인 화면 "2027 365일 통독표"의 "A4 한 장(이전)" 두 면을 그대로 옮겨 둔 것.
#   읽을 곳(D), 교회 행사(F), 공휴일(H), 이름을 적는 공휴일(HN)이 그 안에 있습니다. 날짜나 행사가 바뀌면 디자인 화면에서 고친 뒤 두 파일을 다시 받아 넣습니다.
# 쓰는 법(app 폴더에서): python3 tools/plan_pdf/make.py /tmp/plan2027.html && node tools/plan_pdf/pdf.js /tmp/plan2027.html site_src/plan2027.pdf
#   글꼴은 이 컴퓨터의 Noto Sans CJK KR(fonts-noto-cjk)를 씁니다. 글자 올림 값(0.45px, 0px)은 이 글꼴에서 □칸과 글자 가운데가 맞는 값입니다.
#   PDF를 새로 만든 뒤에는 python3 tools/plan_pdf/front_img.py 로 가이드북 책머리 그림도 함께 바꿉니다.
# 2026-12-23 목사님: 남전도회 헌신예배를 2/7에서 2/14로 옮김(2/7에는 설날만 남음).
import re,json,datetime,base64,sys,os
src=os.path.join(os.path.dirname(os.path.abspath(__file__)),'src')+'/'
def grab(f):
    s=open(src+f).read()
    g=lambda n: re.search(r'const %s = (.*?);(?: /\*.*)?\n'%n,s).group(1)
    return json.loads(g('D')).split('|'),json.loads(g('F')),json.loads(g('H')),json.loads(g('HN'))
a=grab('Main.dc.html');b=grab('Back.dc.html')
DYD=-0.45;DYR=-0.0   # 날짜 숫자, 읽을 곳 글자를 위로 올리는 값(px)
LOGO='data:image/png;base64,'+base64.b64encode(open(src+'logo.png','rb').read()).decode()
def page(M,D,F,H,HN,S,sea):
    cols=''
    for i,m in enumerate(M):
        rows=''
        for j,s in enumerate(D[i].split(';')):
            d=j+1;k=f'{m}-{d}';wd=(datetime.date(2027,m,d).weekday()+1)%7;sun=wd==0;se=sea(m,d)
            fe=bool(F.get(k) or HN.get(k));ft=S.get(k) or F.get(k) or HN.get(k) or ''
            fc='#9A451B' if (S.get(k) or F.get(k)) else '#c62828'
            bg=(' background: #cbb8ea;' if se else ' background: #e3efe6;') if sun else (' background: #e6dcf5;' if se else '')
            dc=' font-weight: 900; color: #c62828;' if (sun or k in H) else (' font-weight: 700; color: #1f5fbf;' if wd==6 else ' color: #555;')
            z='<span style="visibility: hidden;">0</span>' if d<10 else ''
            fl=f'<div style="display: flex; align-items: center; gap: 3px"><span style="width: 15px; height: 0; flex: none"></span><div style="flex: 1; min-width: 0; font-size: 9px; font-weight: 700; line-height: 11px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; letter-spacing: -0.02em; color: {fc};" class="fs">{ft}</div></div>' if fe else ''
            rows+=f'<div style="display: flex; flex-direction: column; justify-content: center; height: 28px; box-sizing: border-box; padding: 0 4px; border-bottom: 1px solid #dfe6e1;{bg}"><div style="display: flex; align-items: center; gap: 3px; height: 17px"><span class="bx" style="width: 15px; height: 15px; box-sizing: border-box; border: 1.3px solid #4f5d54; border-radius: 2px; flex: none; background: #ffffff"></span><span class="dt" style="transform: translateY({DYD}px); width: 14px; flex: none; text-align: left; white-space: nowrap; font-size: 11px; font-variant-numeric: tabular-nums;{dc}">{z}{d}</span><span class="rd" style="transform: translateY({DYR}px); flex: 1; min-width: 0; font-size: 12px; letter-spacing: -0.02em; white-space: nowrap; overflow: hidden">{s}</span></div>{fl}</div>'
        cols+=f'<div style="display: flex; flex-direction: column"><div style="display: flex; align-items: baseline; gap: 4px; background: #2b6b47; color: #ffffff; padding: 5px 7px; border-radius: 3px 3px 0 0"><span style="font-size: 18px; font-weight: 900">{m}</span><span style="font-size: 12px; font-weight: 500">월</span></div>{rows}</div>'
    return f'''<div class="pg" style="position: relative; width: 794px; height: 1123px; box-sizing: border-box; padding: 46px 32px 30px; background: #ffffff; font-family: 'Noto Sans CJK KR', 'Noto Sans KR', sans-serif; color: #1d2a22; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; align-items: stretch; justify-content: space-between; border-bottom: 2px solid #2b6b47; padding-bottom: 14px; margin-bottom: 4px"><div style="display: flex; align-items: center; gap: 10px"><h1 style="margin: 0; font-size: 34px; font-weight: 900; letter-spacing: -0.02em; line-height: 40px">365일 성경1독표</h1></div><div style="display: flex; flex-direction: column; align-items: flex-end; justify-content: flex-end; gap: 4px"><div style="display: flex; align-items: flex-end; gap: 6px; font-size: 13px; color: #555"><span>이름</span><span style="display: inline-block; width: 170px; height: 30px; border-bottom: 1px solid #6b7a70"></span></div></div></div>
<div style="display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 6px">{cols}</div>
<div style="margin-top: auto; border-top: 1px solid #c9d6cd; padding-top: 8px; text-align: center; white-space: nowrap; font-size: 13px; color: #1d2a22"><span style="color: rgb(43, 107, 71); font-weight: 700; margin-right: 10px">2027년 교회 표어: 복음들고 세상으로</span>또 이르시되 너희는 온 천하에 다니며 만민에게 복음을 전파하라 (마가복음 16:15)</div>
<img src="{LOGO}" alt="" style="position: absolute; left: 50%; top: 53%; transform: translate(-50%, -50%); width: 460px; height: auto; opacity: 0.1; pointer-events: none"></div>'''
p1=page([1,2,3,4,5,6],a[0],a[1],a[2],a[3],{"2-10":"사순절"},lambda m,d:(m==2 and d>=10) or (m==3 and d<=27))
p2=page([7,8,9,10,11,12],b[0],b[1],b[2],b[3],{},lambda m,d:(m==11 and d>=28) or (m==12 and d<=24))
html=f'<!doctype html><html lang="ko"><head><meta charset="utf-8"><style>body{{margin:0}}.sh{{height:1122.5px;overflow:hidden;break-after:page}}.sh:last-child{{break-after:auto}}@page{{size:210mm 297mm;margin:0}}</style></head><body><div class="sh">{p1}</div><div class="sh">{p2}</div></body></html>'
open(sys.argv[1],'w').write(html);print('ok',sys.argv[1])
