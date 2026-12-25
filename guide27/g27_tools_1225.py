# -*- coding: utf-8 -*-
"""대화 도구 바꿈(12-25 목사님): if 가정 → ↑ 기도(축복 포함), ∞ 언약 공식 → ∞ 약속(언약의 말 포함), ! 명령 설명에 권면을 담음.
365일 '성경 읽기' 표시에서 약속·기도·명령을 묻는 날은 도구 이름만 바꿈(글은 그대로. '거듭·두 번'을 묻는 반복·후렴은 그대로 둠).
예전 이름은 qt[날].old1225t2.   python3 g27_tools_1225.py [back]"""
import json,os,re,sys,time
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../app/'); Q=A+'site_src/guide_qt.json'
raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); q=D['qt']; now=int(time.time()*1000)
P,G,C='∞ 약속','↑ 기도','! 명령'
DAYS=[(3,'9:15–16',P),(5,'13:15',P),(18,'46:3',P),(21,'3:12',P),(23,'12:13',P),(27,'22:23',P),(28,'25:22',P),(44,'6:27',P),(219,'58:8, 9',P),(262,'2:19–20',P),
 (133,'1:10, 11, 12',G),(152,'13:14',G),(156,'7:16',G),(174,'51:1–2',G),(177,'71:9',G),(202,'30:8',G),
 (72,'17:18',C),(75,'24:15',C),(201,'25:21',C),(207,'7:4',C),(300,'11:9',C),(348,'2:15',C)]
def save(): open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
if 'back' in sys.argv:
    for n,_,_ in DAYS:
        v=q[str(n)]; o=v.pop('old1225t2',None)
        if o: v['v27']['marks'][o['i']]['tool']=o['tool']; v['guide']['find']=o['find']; v['u']=now
    save(); sys.exit()
for n,at,t in DAYS:
    v=q[str(n)]; M=v['v27']['marks']; i=[i for i,m in enumerate(M) if at in m['text']]; assert len(i)==1,(n,at,len(i)); i=i[0]
    if M[i]['tool']==t: continue
    v['old1225t2']={'i':i,'tool':M[i]['tool'],'find':v['guide'].get('find','')}; print(n,M[i]['tool'],'→',t,'|',M[i]['text'][:70]); M[i]['tool']=t
    v['guide']['find']=' '.join(dict.fromkeys(m['tool'] for m in M)); v['u']=now
SY={'명령':'! 명령|"…하라", "…하지 말라" 하고 이르거나 권하는 말입니다. 호명과 함께 나올 때가 많습니다. **무엇을 하라고 하는지, 어떤 까닭을 붙이는지** 봅니다.|레 19:2 "너희는 거룩하라" · 롬 12:1 "너희를 권하노니".',
 '약속':'∞ 약속|하나님이 하겠다고 하신 말씀입니다. "나는 너희 하나님, 너희는 내 백성"이라는 언약의 말도 여기에 듭니다. **누구에게 무엇을 약속하시는지** 봅니다.|창 12:2 "네게 복을 주어 네 이름을 창대하게 하리니" · 레 26:12 "너희는 내 백성이 될 것이니라".',
 '기도':'↑ 기도|사람이 하나님께 아뢰는 말입니다. 남을 위해 복을 비는 축복도 여기에 듭니다. **무엇을 구하는지, 어떤 까닭으로 구하는지** 봅니다.|왕상 3:9 "듣는 마음을 종에게 주사" · 민 6:24 "네게 복을 주시고 너를 지키시기를 원하며".'}
ORD=['말씀 공식','후렴','평행','명령','약속','기도','수사적 질문','비유','호명','상징']
def dsyms(s):
    d={re.sub(r'^\S+\s','',l.split('|')[0]):l for l in s.split('\n')}; d.update(SY); return '\n'.join(d[k] for k in ORD)
def genres(s): return s.replace('“” 말씀 공식 · ! 명령 · if 가정','“” 말씀 공식 · ! 명령 · ∞ 약속').replace('∥ 평행 · ♪ 후렴 · ≒ 비유\n','∥ 평행 · ♪ 후렴 · ↑ 기도 · ≒ 비유\n').replace('∞ 언약 공식','∞ 약속')
f=q['f0']; f['dsyms']=dsyms(f['dsyms']); f['genres']=genres(f['genres']); f['exlines']=f['exlines'].replace('∞ 언약 공식','∞ 약속'); f['_u']=now; save()
# 화면: 기본값·표시 안내·그림
p=A+'site_src/guide.html'; s=open(p,encoding='utf-8').read()
if '"기도": "<svg' not in s:
    def fld(name,fn):
        global s; m=re.search(r'^( '+name+r':)("(?:[^"\\]|\\.)*")',s,re.M); s=s[:m.start(2)]+json.dumps(fn(json.loads(m[2])),ensure_ascii=False)+s[m.end(2):]
    fld('dsyms',dsyms); fld('genres',genres); fld('exlines',lambda x:x.replace('∞ 언약 공식','∞ 약속'))
    def mk(x):
        a='가정|"만일", "…하면"에 {동그라미}을 칩니다.'; b='언약 공식|{형광펜}으로 칠합니다.'; assert a in x and b in x
        return x.replace(a,'기도|"…하소서", "…원하노라"에 {물결 밑줄}을 긋습니다.').replace(b,'약속|약속하시는 말을 {형광펜}으로 칠합니다.')
    fld('dsmarks',mk)
    T=lambda x,y,t,fs,fill,w:f'<text x="{x}" y="{y}" font-size="{fs}" fill="{fill}" font-weight="{w}" text-anchor="middle" font-family="Noto Sans KR">{t}</text>'
    def pic(word,up,cap):  # 하나님과 사람 사이의 말: 약속은 아래로, 기도는 위로
        ar='<path d="M7.5 6.1V3.5M6.5 4.5L7.5 3.5L8.5 4.5"' if up else '<path d="M7.5 3.3V5.9M6.5 4.9L7.5 5.9L8.5 4.9"'
        return ('<svg viewBox="0 0 15 13" width="15mm" height="13mm" class="dg">'+T(7.5,2.5,'하나님',2,'var(--main)',700)+ar+' fill="none" stroke="var(--main)" stroke-width=".4" stroke-linecap="round" stroke-linejoin="round"/>'
          '<rect x="3.2" y="6.8" width="8.6" height="3.1" rx=".5" fill="color-mix(in srgb,var(--main) 14%,#fff)" stroke="var(--main)" stroke-width=".35"/>'+T(7.5,9.05,word,1.9,'var(--main)',700)+T(7.5,12.5,cap,1.9,'#666',400)+'</svg>')
    i=s.index('const TDG27=')+12; d,k=json.JSONDecoder().raw_decode(s[i:]); d.pop('가정'); d.pop('언약 공식'); d['약속']=pic('…하리라',False,'누구에게, 무엇을'); d['기도']=pic('…하소서',True,'무엇을 구하나')
    s=s[:i]+json.dumps(d,ensure_ascii=False)+s[i+k:]
    open(p,'w',encoding='utf-8').write(s)
