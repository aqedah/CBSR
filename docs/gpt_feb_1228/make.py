# -*- coding: utf-8 -*-
"""2월 권 GPT 감수 묶음(12-28): python3 make.py → 1–7.txt(지시문·통독 본문·하루 글·해설, 나흘씩 새 대화에 하나씩)"""
import base64,gzip,json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'../../'); sys.dont_write_bytecode=True
rd=lambda p:open(p,encoding='utf-8').read()
s=rd(R+'guide27/g27_meet_1224.py'); ns={'re':re}
exec(s[s.index("AB='창"):s.index('raw=open')]+s[s.index('def rng'):s.index('bad=[]')],ns); AB,rng,refs=ns['AB'].split() if isinstance(ns['AB'],str) else ns['AB'],ns['rng'],ns['refs']
B=json.loads(gzip.decompress(base64.b64decode(rd(R+'app/bible.b64'))))
html=rd(R+'app/site_src/guide.html'); PLAN={p['no']:p for p in json.JSONDecoder().raw_decode(html[html.index('const PLAN=')+11:])[0]}
Q=json.loads(rd(R+'app/site_src/guide_qt.json'))['qt']; cut=rd(R+'app/site_src/guide_cut.js')
def caps(d):
    if d in (3,9,24,38): m=re.findall(r'CAP:\[(.*?)\]\]',html)[(3,9,24,38).index(d)]+']'; return re.findall(r"\['([^']*)','([^']*)'",m)
    i=cut.index(f'\nday({d},['); return re.findall(r",'([^']*[가-힣][^']*)','((?:[가-힣]+ )?[\d:–\-, ]+)'\]",cut[i:cut.index(']);',i)])
t27=lambda t:re.sub(r'\[\[[wohldb](.*?)\]\]',r'〔\1〕',re.sub(r'\[\[m\S+ (.*?)\]\]',r'〔\1〕',t)).replace('**','')
def day(d):
    q=Q[str(d)]; v=q['v27']; C=caps(d); assert len(C)==8,(d,len(C))
    kind,_,ch=q['obs']['christ'].partition(' '); g=v['god']
    L=[f"제목: {q['sub']}",f"1 오늘의 흐름: {q['guide']['today']}",f"말뜻: {q['guide']['word']}",'2 성경 읽기 장면 단추: '+' / '.join(v['scenes'])]
    L+=[f"표시 {i}: {m['tool']} | {m['text']}" for i,m in enumerate(v['marks'],1)]
    L+=[f"성경 전체로 [{kind}]: {ch}",f"3 나의 묵상 / 본문 관찰: {q['obs']['q']}",f"찾기: {v['find']}",f"더 깊이: {v['link']}",'오늘 만난 하나님: '+g[1].replace('?**',f'?({g[0]})**',1),f"적용: {q['apply']}",f"함께 드리는 기도: {q['pray']}",'그림 여덟 칸: '+' / '.join(f'{a} {b}' for a,b in C),f"해설: {q['note']}"]
    return t27('\n'.join(L)),q['obs']['christ']
def cross(ch,b0):
    "성경 전체로가 가져온 구절과 앞뒤 한 절"
    seen=[]
    for b,c,v in refs(ch,b0):
        for w in (v-1,v,v+1):
            if 0<w<=len(B[b][c-1]) and (b,c,w) not in seen: seen.append((b,c,w))
    return '\n'.join(f'{AB[b]} {c}:{v} {B[b][c-1][v-1]}' for b,c,v in seen)
def main():
    for n in range(7):
        x,y=32+4*n,35+4*n; o=rd(H+'/head.txt').replace('{A}',str(x-31)).replace('{Z}',str(y-31))
        for d in range(x,y+1):
            t,ch=day(d); V=''
            for b,c1,c2 in rng(PLAN[d]['t']):
                for c in range(c1,c2+1): V+=f"\n{AB[b]} {c}장\n"+' '.join(f"{i} {z}" for i,z in enumerate(B[b][c-1],1))
            o+=f"\n## 2월 {d-31}일 ({PLAN[d]['t']})\n[통독 본문]{V}\n[성경 전체로가 가져온 구절]\n{cross(ch,rng(PLAN[d]['t'])[0][0])}\n[가이드북 글]\n{t}\n"
        open(f'{H}/{n+1}.txt','w',encoding='utf-8').write(o); print(n+1,x-31,y-31,len(o))
main()
