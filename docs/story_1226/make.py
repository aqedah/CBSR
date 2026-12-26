# 1월 스토리 GPT 감수 자료: python3 docs/story_1226/make.py → 1.txt 2.txt 3.txt
import json,os
R=os.path.dirname(os.path.abspath(__file__)); A=os.path.join(R,'..','..','app')
Q=json.load(open(A+'/site_src/guide_qt.json'))['qt']; S=json.load(open(A+'/ux/story_cards.json'))
P={1:'1',2:'2',3:'3',4:'4',12:'10',13:'11',17:'16',18:'17',19:'18',20:'19',23:'24',24:'25',25:'26',26:'27',27:'28',28:'29',30:'32',31:'33'}
strip=lambda s:str(s).replace('**','').replace('__','')
def day(n):
    x=Q[str(n)]; v=x['v27']; s=S.get(f'27-{n}') or S[P[n]]; s=s['A']
    o=[f"━━ 1월 {n}일 · {s['cards'][0]['kick']}",f"가이드북 흐름: {x['guide']['today']}",f"묵상 물음: {v['link']} / {v['god'][1]} / {x['apply']}".replace('**',''),f"스토리 줄기: {s['spine']}"]
    for i,c in enumerate(s['cards']):
        h=c.get('h','').replace('\n',' ')
        if i==0: o.append(f"[표지] {h} — {c.get('sub','').replace(chr(10),' ')}"); continue
        o.append(f"[{i}] {c['lab']}"+(f" | 제목: {h}" if h else ''))
        for q in [b['q'] for b in c.get('b',[]) if isinstance(b,dict)]+([[c['big'],c['ref']]] if 'big' in c else [])+[[p[0],p[1]] for p in c.get('pair',[])]: o.append(f"  말씀 ({q[1]}): {strip(q[0])}")
        for k in ('a','c'):
            if k in c: o.append(f"  {c[k]['t']} ({c[k]['r']}): {c[k]['b']}")
        if 'tbl' in c: o+=['  표: '+' | '.join(c['tbl']['h'])]+['  '+' | '.join(r) for r in c['tbl']['rows']]
        for b in c.get('b',[]):
            if isinstance(b,str): o.append('  설명: '+strip(b))
        if c.get('note'): o.append('  덧붙임: '+c['note'])
    return '\n'.join(o)
head=open(R+'/head.txt').read()
for i,D in enumerate([range(1,12),range(12,23),range(23,32)],1):
    t=head+'\n'+'\n\n'.join(day(n) for n in D); open(f'{R}/{i}.txt','w').write(t); print(i,len(t))
