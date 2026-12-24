# -*- coding: utf-8 -*-
"""'오늘 만난 하나님'과 적용: 답 써 보기 표와 제미나이 점검 묶음(절 본문을 붙인 2만 자 안팎)을 만듦.
  python3 make.py   원고 guide27/god/m*.txt 와 app/site_src/guide_qt.json 을 읽음(먼저 g27_meet_1224.py 를 돌릴 것)"""
import base64,glob,gzip,json,os,re
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'../../')
s=open(R+'guide27/g27_meet_1224.py',encoding='utf-8').read(); ns={'re':re}
exec(s[s.index("AB='창"):s.index('raw=open')]+s[s.index('def rng'):s.index('bad=[]')],ns); AB,FN,rng,refs=ns['AB'],ns['FN'],ns['rng'],ns['refs']
B=json.loads(gzip.decompress(base64.b64decode(open(R+'app/bible.b64').read())))
html=open(R+'app/site_src/guide.html',encoding='utf-8').read(); PLAN={p['no']:p for p in json.JSONDecoder().raw_decode(html[html.index('const PLAN=')+11:])[0]}
Q=json.load(open(R+'app/site_src/guide_qt.json',encoding='utf-8'))['qt']
HEAD=open(H+'/head.txt',encoding='utf-8').read()
out=["# '오늘 만난 하나님' 365일에 직접 답을 써 본 것 (2026-12-24)\n\n적힌 절만 보고 답해 본 것입니다. 정답이 아니라 이렇게 쓸 수 있다는 예입니다. 지면에는 싣지 않습니다.\n"]; parts=[]; cur=None; mon=0
for f in sorted(glob.glob(R+'guide27/god/m*.txt')):
    for l in open(f,encoding='utf-8').read().splitlines():
        d,ref,ask,why,ans=l.split('|')[:5]; p=PLAN[int(d)]; a,w=ans.split(';',1); rs=rng(p['t']); b0=AB.index(ref.split()[0]) if ' ' in ref else rs[0][0]
        who=re.search(r'(하나님|예수님|주님|왕)은 ',ask+' ')[1]; ap=Q[d]['apply'].replace('**','').split('\n')[0]
        if p['m']!=mon: mon=p['m']; out.append(f'\n## {mon}월\n')
        out.append(f"**{p['m']}/{p['d']}** {ask}({ref}) {why}\n- {who}은 **{a}** 분이십니다. 이유: {w}.\n- 적용: {ap}\n")
        V=sorted({(b,c,i) for b,c,v in refs(ref+' ; '+why+' ; '+ap,b0) for i in (v-1,v,v+1) if 1<=i<=len(B[b][c-1])}|{(b,c,v) for b,c,v in refs(ref+' ; '+why,b0)})
        t=f"\n## {d}일 ({p['t']})\n물음: {ask}({ref}) {why}\n쓰는 줄: {who}은 ____ 분이십니다 / 그렇게 답한 이유 ____\n적용: {ap}\n[본문] "+' '.join(f"{AB[b]} {c}:{v} {B[b][c-1][v-1]}" for b,c,v in V)+'\n'
        if cur is None or len(cur[2])+len(t)>18500: cur=[d,d,'']; parts.append(cur)
        cur[1]=d; cur[2]+=t
open(R+'docs/CBSR_2027_오늘만난하나님_답써보기_2026-12-24.md','w',encoding='utf-8').write('\n'.join(out))
for i in glob.glob(H+'/p*.txt'): os.remove(i)
for i,(x,y,t) in enumerate(parts,1): open(f'{H}/p{i:02d}.txt','w',encoding='utf-8').write(HEAD.replace('{A}',x).replace('{Z}',y)+t); print(f'p{i:02d}',x,y,len(HEAD)+len(t))
