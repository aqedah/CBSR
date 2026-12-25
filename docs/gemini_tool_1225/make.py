# -*- coding: utf-8 -*-
"""1월 성경 읽기 도구 확정 감수 묶음: python3 make.py → p1–p7.txt"""
import base64,gzip,json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'../../'); sys.dont_write_bytecode=True
s=open(R+'guide27/g27_meet_1224.py',encoding='utf-8').read(); ns={'re':re}
exec(s[s.index("AB='창"):s.index('raw=open')]+s[s.index('def rng'):s.index('bad=[]')],ns); AB,rng=ns['AB'],ns['rng']
B=json.loads(gzip.decompress(base64.b64decode(open(R+'app/bible.b64').read())))
html=open(R+'app/site_src/guide.html',encoding='utf-8').read(); PLAN={p['no']:p for p in json.JSONDecoder().raw_decode(html[html.index('const PLAN=')+11:])[0]}
Q=json.load(open(R+'app/site_src/guide_qt.json',encoding='utf-8'))['qt']; f=Q['f0']
CORE={int(m[1]):f'{m[2].strip()}. 하나님은 {m[3].strip()}' for m in re.finditer(r'^\| (\d+) \| ([^|]+)\| ([^|]+)\|',open(R+'docs/gemini_plot_1225/결과.md',encoding='utf-8').read(),re.M)}; assert len(CORE)==31
def tools(k,cut=()):
    L=[l.split('|') for l in f[k].split('\n')]; L=[x for x in L if x[0].split(' ',1)[-1] not in cut]; assert len(L)==10,len(L)
    return '\n'.join(f"{a}: {b.replace('**','')} 보기: {c.replace(' ⫽ // ',' // ')}" for a,b,c in L)
HEAD=open(H+'/head.txt',encoding='utf-8').read().replace('{STORY}',tools('syms',('속마음','침묵','생략'))).replace('{TALK}',tools('dsyms'))
t27=lambda t:re.sub(r'\[\[[wohldb](.*?)\]\]',r'〔\1〕',re.sub(r'\[\[m\S+ (.*?)\]\]',r'〔\1〕',t)).replace('**','')
for n,(x,y) in enumerate([(1,5),(6,10),(11,14),(15,18),(19,22),(23,27),(28,31)],1):
    o=HEAD.replace('{A}',str(x)).replace('{Z}',str(y))
    for d in range(x,y+1):
        q=Q[str(d)]; v=q['v27']; p=PLAN[d]; V=''
        t='\n'.join([f"표시 {i}: {m['tool']} | {m['text']}" for i,m in enumerate(v['marks'],1)]+[f"관찰: {q['obs']['q']}",f"찾기: {v['find']}",f"더 깊이: {v['link']}",f"오늘 만난 하나님: {v['god'][1]}"])
        for b,c1,c2 in rng(p['t']):
            for c in range(c1,c2+1): V+=f"\n{AB[b]} {c}장\n"+' '.join(f"{i} {z}" for i,z in enumerate(B[b][c-1],1))
        o+=f"\n## {d}일 ({p['t']})\n[핵심] {CORE[d]}\n[통독 본문]{V}\n[지금 글] 〔 〕는 지면에서 표시가 그려진 낱말\n{t27(t)}\n"
    open(f'{H}/p{n}.txt','w',encoding='utf-8').write(o); print(n,x,y,len(o))
