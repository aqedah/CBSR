# -*- coding: utf-8 -*-
"""1월 부록 해설 검토 묶음: python3 make.py → p1–p7.txt (그날 읽는 장 전체의 개역개정, 지면의 흐름·표시·찾기, 해설)"""
import base64,glob,gzip,json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'../../'); sys.dont_write_bytecode=True
s=open(R+'guide27/g27_meet_1224.py',encoding='utf-8').read(); ns={'re':re}
exec(s[s.index("AB='창"):s.index('raw=open')]+s[s.index('def rng'):s.index('bad=[]')],ns); AB,rng,refs=ns['AB'],ns['rng'],ns['refs']
B=json.loads(gzip.decompress(base64.b64decode(open(R+'app/bible.b64').read())))
html=open(R+'app/site_src/guide.html',encoding='utf-8').read(); PLAN={p['no']:p for p in json.JSONDecoder().raw_decode(html[html.index('const PLAN=')+11:])[0]}
Q=json.load(open(R+'app/site_src/guide_qt.json',encoding='utf-8'))['qt']
def t27(t): return re.sub(r'\[\[o(.*?)\]\]',r'(\1)◯',re.sub(r'\[\[w(.*?)\]\]',r'~\1~',t)).replace('**','')
P=[(1,5),(6,10),(11,14),(15,18),(19,22),(23,27),(28,31)]; PT={}
for l in open(H+'/../gemini_plot_1225/결과.md',encoding='utf-8'):
    m=re.match(r'\| (\d+) \| (.+?) \| (.+?) \| (.+?) \|$',l.strip())
    if m: PT[int(m[1])]=(m[2],m[3])
assert len(PT)==31,len(PT)
HEAD=open(H+'/head.txt',encoding='utf-8').read()
for n,(x,y) in enumerate(P,1):
    o=HEAD.replace('{A}',str(x)).replace('{Z}',str(y))
    for d in range(x,y+1):
        q=Q[str(d)]; v=q['v27']; p=PLAN[d]
        t=t27('\n'.join([f"오늘의 흐름: {q['guide']['today']}"]+[f"표시: {m['text']}" for m in v['marks']]+[f"찾기: {v['find']}",f"더 깊이: {v['link']}"])); V=''; N=q['note']; print(d,len(N),end=' ')
        for b,c1,c2 in rng(p['t']):
            for c in range(c1,c2+1): V+=f"\n{AB[b]} {c}장\n"+' '.join(f"{i} {x}" for i,x in enumerate(B[b][c-1],1))
        o+=f"\n## {d}일 ({p['t']})\n[통독 본문]{V}\n[그날 지면의 글]\n{t}\n[그날의 플롯과 신학]\n플롯: {PT[d][0]}\n신학: {PT[d][1]}\n[해설]\n{N}\n"
    open(f'{H}/p{n}.txt','w',encoding='utf-8').write(o); print(n,x,y,len(o))
