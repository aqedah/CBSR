# -*- coding: utf-8 -*-
"""목사님이 쓰지 말라고 하신 말이 인쇄되는 글에 남았는지 찾음. 가이드북 글을 고친 뒤, 올리기 전에 돌림: python3 app/tools/word_check.py
근거: docs/CBSR_윤문기준_문장교정_사용례_2026-11-24.md. 책머리 f0의 '되풀이'는 목사님 문장이라 그대로 둠. 예전 값(old…)은 보지 않음."""
import json,re,os,sys
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
BAN=re.compile(r'견[주준줄줍줘]|견줌|맞대|되풀이|끝맺')
n=0
def out(w,s,m):
    global n; n+=1; print(w,'|',s[max(0,m.start()-25):m.end()+15].replace('\n',' '))
def walk(x,p):
    if isinstance(x,dict):
        for k,v in x.items():
            if not str(k).startswith('old'): walk(v,p+[str(k)])
    elif isinstance(x,list):
        for i,v in enumerate(x): walk(v,p+[str(i)])
    elif isinstance(x,str):
        for m in BAN.finditer(x):
            if not (p[0]=='f0' and m[0]=='되풀이'): out('.'.join(p),x,m)
walk(json.load(open(R+'/site_src/guide_qt.json',encoding='utf-8'))['qt'],[])
for f in ('site_src/guide.html','site_src/guide_ax.js','site_src/guide_cut.js'):
    s=open(os.path.join(R,f),encoding='utf-8').read()
    for m in BAN.finditer(s):
        if m[0]!='되풀이': out(f,s,m)
# 책머리·권별 글(f0–f12)을 고치고 고친 때(_u)를 그대로 두면, 예전에 열어 본 브라우저에는 옛 글이 계속 남음(12-25 서문 "견주어")
import subprocess
z=0
r=subprocess.run(['git','show','origin/source:app/site_src/guide_qt.json'],capture_output=True,cwd=R)
if r.returncode==0:
    A,B=json.loads(r.stdout)['qt'],json.load(open(R+'/site_src/guide_qt.json',encoding='utf-8'))['qt']
    for i in range(13):
        a,b=A.get(f'f{i}',{}),B.get(f'f{i}',{})
        if a!=b and not b.get('_u',0)>a.get('_u',0): z+=1; print(f'f{i}: 글이 바뀌었는데 고친 때(_u)가 그대로임')
print('쓰지 않는 말',n,'곳, 고친 때를 안 바꾼 곳',z); sys.exit(1 if n or z else 0)
