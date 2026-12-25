# -*- coding: utf-8 -*-
"""1월 새 글 플롯·신학·적용 살피기 묶음: python3 make.py → p1–p7.txt (그날 읽는 장 전체의 개역개정과 가이드북 글)"""
import base64,glob,gzip,json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'../../'); sys.dont_write_bytecode=True
s=open(R+'guide27/g27_meet_1224.py',encoding='utf-8').read(); ns={'re':re}
exec(s[s.index("AB='창"):s.index('raw=open')]+s[s.index('def rng'):s.index('bad=[]')],ns); AB,rng,refs=ns['AB'],ns['rng'],ns['refs']
B=json.loads(gzip.decompress(base64.b64decode(open(R+'app/bible.b64').read())))
html=open(R+'app/site_src/guide.html',encoding='utf-8').read(); PLAN={p['no']:p for p in json.JSONDecoder().raw_decode(html[html.index('const PLAN=')+11:])[0]}
Q=json.load(open(R+'app/site_src/guide_qt.json',encoding='utf-8'))['qt']; cut=open(R+'app/site_src/guide_cut.js',encoding='utf-8').read()
def caps(d):
    if d in (3,9,24): m=re.findall(r'CAP:\[(.*?)\]\]',html)[(3,9,24).index(d)]+']'; return re.findall(r"\['([^']*)','([^']*)'",m)
    i=cut.index(f'\nday({d},['); return re.findall(r",'([^']*[가-힣][^']*)','([\d:–\-, ]+)'\]",cut[i:cut.index(']);',i)])
def t27(t): return re.sub(r'\[\[o(.*?)\]\]',r'(\1)◯',re.sub(r'\[\[w(.*?)\]\]',r'~\1~',t)).replace('**','')
P=[(1,5),(6,10),(11,14),(15,18),(19,22),(23,27),(28,31)]; HEAD=open(H+'/head.txt',encoding='utf-8').read()
for n,(x,y) in enumerate(P,1):
    o=HEAD.replace('{A}',str(x)).replace('{Z}',str(y))
    for d in range(x,y+1):
        q=Q[str(d)]; v=q['v27']; p=PLAN[d]; b0=rng(p['t'])[0][0]; C=caps(d); assert len(C)==8,(d,len(C))
        t=[f"흐름: {q['guide']['today']}",f"말뜻: {q['guide']['word']}"]+[f"표시: {m['tool']} {m['text']}" for m in v['marks']]+[f"관찰: {q['obs']['q']}",f"찾기: {v['find']}",f"더 깊이: {v['link']}",'오늘 만난 하나님: '+v['god'][1].replace('까?','까?('+v['god'][0]+')',1),f"적용: {q['apply']}",f"기도: {q['pray']}",f"성경 전체로: {q['obs']['christ']}",'그림: '+' / '.join(f'{a} {b}' for a,b in C)]
        t=t27('\n'.join(t)); V=''
        for b,c1,c2 in rng(p['t']):
            for c in range(c1,c2+1): V+=f"\n{AB[b]} {c}장\n"+' '.join(f"{i} {x}" for i,x in enumerate(B[b][c-1],1))
        o+=f"\n## {d}일 ({p['t']})\n[통독 본문]{V}\n[가이드북 글]\n{t}\n"
    open(f'{H}/p{n}.txt','w',encoding='utf-8').write(o); print(n,x,y,len(o))
