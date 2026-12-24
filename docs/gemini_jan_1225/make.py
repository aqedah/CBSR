# -*- coding: utf-8 -*-
"""1월 새 글 제미나이 검수 묶음 만들기: python3 make.py → p1–p5.txt (가리키는 절과 앞뒤 한 절의 개역개정을 붙임)"""
import base64,glob,gzip,json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'../../'); sys.dont_write_bytecode=True; sys.path.insert(0,R+'guide27/jan')
import d01_10,d11_20,d21_31; D={**d01_10.D,**d11_20.D,**d21_31.D}
s=open(R+'guide27/g27_meet_1224.py',encoding='utf-8').read(); ns={'re':re}
exec(s[s.index("AB='창"):s.index('raw=open')]+s[s.index('def rng'):s.index('bad=[]')],ns); AB,rng,refs=ns['AB'],ns['rng'],ns['refs']
B=json.loads(gzip.decompress(base64.b64decode(open(R+'app/bible.b64').read())))
html=open(R+'app/site_src/guide.html',encoding='utf-8').read(); PLAN={p['no']:p for p in json.JSONDecoder().raw_decode(html[html.index('const PLAN=')+11:])[0]}
Q=json.load(open(R+'app/site_src/guide_qt.json',encoding='utf-8'))['qt']; cut=open(R+'app/site_src/guide_cut.js',encoding='utf-8').read()
def caps(d):
    if d in (3,9,24): m=re.findall(r'CAP:\[(.*?)\]\]',html)[(3,9,24).index(d)]+']'; return re.findall(r"\['([^']*)','([^']*)'",m)
    i=cut.index(f'\nday({d},['); return re.findall(r",'([^']*[가-힣][^']*)','([\d:–\-, ]+)'\]",cut[i:cut.index(']);',i)])
def t27(t): return re.sub(r'\[\[o(.*?)\]\]',r'(\1)◯',re.sub(r'\[\[w(.*?)\]\]',r'~\1~',t)).replace('**','')
P=[(1,6),(7,12),(13,18),(19,24),(25,31)]; HEAD=open(H+'/head.txt',encoding='utf-8').read()
for n,(x,y) in enumerate(P,1):
    o=HEAD.replace('{A}',str(x)).replace('{Z}',str(y))
    for d in range(x,y+1):
        q=Q[str(d)]; v=q['v27']; p=PLAN[d]; b0=rng(p['t'])[0][0]; C=caps(d); assert len(C)==8,(d,len(C))
        t=[f"흐름: {q['guide']['today']}",f"말뜻: {q['guide']['word']}"]+[f"표시: {m['tool']} {m['text']}" for m in v['marks']]+[f"관찰: {q['obs']['q']}",f"찾기: {v['find']}",f"더 깊이: {v['link']}",'오늘 만난 하나님: '+v['god'][1].replace('까?','까?('+v['god'][0]+')',1),f"적용: {q['apply']}",f"기도: {q['pray']}",f"성경 전체로: {q['obs']['christ']}",'그림: '+' / '.join(f'{a} {b}' for a,b in C)]
        t=t27('\n'.join(t)); V=sorted({(b,c,i) for b,c,w in refs(t,b0) for i in (w-1,w,w+1) if 1<=i<=len(B[b][c-1])})
        o+=f"\n## {d}일 ({p['t']})\n핵심(지면에 없음): {D[d]['core']}\n{t}\n[본문] "+' '.join(f"{AB[b]} {c}:{w} {B[b][c-1][w-1]}" for b,c,w in V)+'\n'
    open(f'{H}/p{n}.txt','w',encoding='utf-8').write(o); print(n,x,y,len(o))
