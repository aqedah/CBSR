# -*- coding: utf-8 -*-
"""1월 권 GPT 감수 묶음: python3 make.py <1월 권 PDF에서 뽑은 글(pdftotext -layout)> → 0.txt(지시문·책머리·31일 글), 1–7.txt(통독 본문과 글), 8.txt(모으기)"""
import base64,gzip,json,os,re,sys
H=os.path.dirname(os.path.abspath(__file__)); R=os.path.join(H,'../../'); sys.dont_write_bytecode=True
rd=lambda p:open(p,encoding='utf-8').read()
s=rd(R+'guide27/g27_meet_1224.py'); ns={'re':re}
exec(s[s.index("AB='창"):s.index('raw=open')]+s[s.index('def rng'):s.index('bad=[]')],ns); AB,rng,refs=ns['AB'].split() if isinstance(ns['AB'],str) else ns['AB'],ns['rng'],ns['refs']
B=json.loads(gzip.decompress(base64.b64decode(rd(R+'app/bible.b64'))))
html=rd(R+'app/site_src/guide.html'); PLAN={p['no']:p for p in json.JSONDecoder().raw_decode(html[html.index('const PLAN=')+11:])[0]}
Q=json.loads(rd(R+'app/site_src/guide_qt.json'))['qt']; cut=rd(R+'app/site_src/guide_cut.js')
def caps(d):
    if d in (3,9,24): m=re.findall(r'CAP:\[(.*?)\]\]',html)[(3,9,24).index(d)]+']'; return re.findall(r"\['([^']*)','([^']*)'",m)
    i=cut.index(f'\nday({d},['); return re.findall(r",'([^']*[가-힣][^']*)','([\d:–\-, ]+)'\]",cut[i:cut.index(']);',i)])
t27=lambda t:re.sub(r'\[\[[wohldb](.*?)\]\]',r'〔\1〕',re.sub(r'\[\[m\S+ (.*?)\]\]',r'〔\1〕',t)).replace('**','')
pages=rd(sys.argv[1]).split('\f')
def day(d):
    q=Q[str(d)]; v=q['v27']; C=caps(d); assert len(C)==8,(d,len(C))
    pg=pages[20+2*(d-1)]; m=re.search(r'해설 (\d+)쪽',pg); mi=re.search(r'소리 내어 읽기 약 (\d+)분',pages[19+2*(d-1)])
    kind,_,ch=q['obs']['christ'].partition(' '); g=v['god']
    L=[f"제목: {q['sub']} (왼쪽 {18+2*(d-1)}쪽, 오른쪽 {19+2*(d-1)}쪽, 소리 내어 읽기 약 {mi[1]}분, 해설 {m[1]}쪽)",f"1 오늘의 흐름: {q['guide']['today']}",f"말뜻: {q['guide']['word']}",'2 성경 읽기 장면 단추: '+' / '.join(v['scenes'])]
    L+=[f"표시 {i}: {m['tool']} | {m['text']}" for i,m in enumerate(v['marks'],1)]
    L+=[f"성경 전체로 [{kind}]: {ch}",f"3 나의 묵상 / 본문 관찰: {q['obs']['q']}",f"찾기: {v['find']}",f"더 깊이: {v['link']}",'오늘 만난 하나님: '+g[1].replace('?**',f'?({g[0]})**',1),f"적용: {q['apply']}",f"함께 드리는 기도: {q['pray']}",'그림 여덟 칸: '+' / '.join(f'{a} {b}' for a,b in C)]
    return t27('\n'.join(L)),q['obs']['christ']
def cross(ch,b0):
    "성경 전체로가 가져온 구절과 앞뒤 한 절"
    seen=[]
    for b,c,v in refs(ch,b0):
        for w in (v-1,v,v+1):
            if 0<w<=len(B[b][c-1]) and (b,c,w) not in seen: seen.append((b,c,w))
    return '\n'.join(f'{AB[b]} {c}:{v} {B[b][c-1][v-1]}' for b,c,v in seen)
def main():
    front='\n'.join(f"--- {'앞표지' if i==0 else str(i-1)+'쪽'} ---\n"+re.sub(r' {3,}','   ',re.sub(r'\n\s*\n+','\n',p)).strip() for i,p in enumerate(pages[:19]) if p.strip())
    o=rd(H+'/head.txt')+'\n\n[책머리]\n'+front+'\n\n[31일의 글]\n〔 〕는 지면에서 표시가 그려진 낱말입니다.\n'
    for d in range(1,32): o+=f"\n## {d}일 ({PLAN[d]['t']})\n{day(d)[0]}\n"
    open(H+'/0.txt','w',encoding='utf-8').write(o); print(0,len(o))
    for n,(x,y) in enumerate([(1,5),(6,10),(11,14),(15,18),(19,22),(23,27),(28,31)],1):
        o=rd(H+'/batch.txt').replace('{A}',str(x)).replace('{Z}',str(y))
        for d in range(x,y+1):
            t,ch=day(d); V=''
            for b,c1,c2 in rng(PLAN[d]['t']):
                for c in range(c1,c2+1): V+=f"\n{AB[b]} {c}장\n"+' '.join(f"{i} {z}" for i,z in enumerate(B[b][c-1],1))
            o+=f"\n## {d}일 ({PLAN[d]['t']})\n[통독 본문]{V}\n[성경 전체로가 가져온 구절]\n{cross(ch,rng(PLAN[d]['t'])[0][0])}\n[가이드북 글]\n{t}\n"
        open(f'{H}/{n}.txt','w',encoding='utf-8').write(o); print(n,x,y,len(o))
    open(H+'/8.txt','w',encoding='utf-8').write(rd(H+'/last.txt'))
main()
