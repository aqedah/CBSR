# 세라핌 부록 만화 app/site_src/sera_cut.js 를 만듦(12-15).
#  그림 조각은 2027 가이드북과 같은 것을 씀: guide.html의 CUT27 앞부분(사람·하늘 등)과 guide_cut.js 머리(p, crowd, say …).
#  날마다의 그림은 days.js. 조각을 고치면 이 스크립트를 다시 돌림.
import os,re
H=os.path.dirname(os.path.abspath(__file__)); S=os.path.join(H,'../../../app/site_src/')
g=open(S+'guide.html',encoding='utf-8').read()
a=g.index('const CUT27=(function(){'); b=g.index('const DAY={',a)
base=g[a+len('const CUT27=(function(){'):b]
c=open(S+'guide_cut.js',encoding='utf-8').read()
h0=c.index('window.CUT27X=function(K){'); h1=c.index('/*DAYS*/')
head=c[h0+len('window.CUT27X=function(K){'):h1]
keys=re.search(r'window\.CUT27X\((\{[^}]*\})\)',g).group(1)
days=open(os.path.join(H,'days.js'),encoding='utf-8').read()
out=('/* 세라핌 부록 만화 — guide27/sera/cut3/make.py가 만듦. 직접 고치지 말고 guide27/sera/cut3/days.js를 고친 뒤 다시 만드세요.\n   SERACUT[\"s1215\"] = {P:[svg 조각…], CAP:[[설명, 장절]…]} · 색은 감싼 요소의 --main을 따름 */\n'
 'const SERACUT=(function(){\n'+base+'\nconst K='+keys+';\nreturn (function(K){'+head+'\n'+days+'\nreturn D })(K) })();\n')
open(S+'sera_cut.js','w',encoding='utf-8').write(out); print('sera_cut.js',len(out))
