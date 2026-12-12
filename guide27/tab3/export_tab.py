# 성막 아홉 쪽(make3.py의 PG)을 작업대가 읽는 파일로 내보냄: app/site_src/guide_tab.js
#  사용: python3 export_tab.py   (책과 같은 2색판으로만 내보냄)
#  작업대(guide.html)는 TAB27.css를 붙이고 TAB27.pages[i].h를 쪽 틀(.pg.tbn) 안에 넣음.
#  그림 안의 id는 그림마다 다르게 바꾸고 끝에 __K를 붙임: 작업대가 찍을 때마다 __K를 새 번호로 바꿔 화면과 인쇄가 id를 나눠 쓰지 않음.
import sys,os,re,json
HERE=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,HERE)
sys.argv=[sys.argv[0],'duo']
import make3
OUT=os.path.join(HERE,'..','..','app','site_src','guide_tab.js')
seq=[0]
def uniq(m):
    seq[0]+=1; p=f'tb{seq[0]}_'; svg=m.group(0)
    svg=re.sub(r'\bid="([^"]+)"',lambda x:f'id="{p}{x.group(1)}__K"',svg)
    svg=re.sub(r'url\(#([^)]+)\)',lambda x:f'url(#{p}{x.group(1)}__K)',svg)
    assert 'href=' not in svg
    return svg
pages=[]
for t,h in make3.PG:
    assert '__K' not in h
    h=re.sub(r'<svg.*?</svg>',uniq,h,flags=re.S)
    h=re.sub(r'(\d+\.\d{2})\d+',r'\1',h)            # 그림 좌표는 소수 둘째 자리까지
    pages.append({'t':t,'h':h})
data={'css':make3.css_tab,'pages':pages}
js=('/* 1권 부록 성막 아홉 쪽. guide27/tab3/export_tab.py가 만든 파일입니다. 여기서 고치지 말고 make3.py(글과 쪽 짜임)나 figs.py(그림)를 고친 뒤 다시 만듭니다. */\n'
    'const TAB27='+json.dumps(data,ensure_ascii=False,separators=(',',':'))+';\n')
open(OUT,'w',encoding='utf8').write(js)
print('ok',os.path.normpath(OUT),len(js),'글자',len(pages),'쪽',seq[0],'그림')
