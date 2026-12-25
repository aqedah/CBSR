# -*- coding: utf-8 -*-
"""12-25 20:48 목사님: "암시는 성경 전체로에서 다루고, 대화 도구의 빈 자리에는 찬송을 넣습니다."
1) 대화 도구 ⋯ 암시 → ☆ 찬송(207·361일에 씀). 223·305일은 예전 표시(반복·후렴)로.
2) '성경 전체로' 갈래에 '암시'를 더해 여섯 갈래. 글은 그대로 두고, 뒤의 성경이 출처를 말하지 않고 앞의 말·장면을 되울리는 날(KIND)만 단추를 바꿈.
christ/*.txt의 갈래 칸도 함께. 되돌리기는 git."""
import json,os,re,time,glob
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); A=R+'/app/site_src/'; Q=A+'guide_qt.json'
raw=open(Q,encoding='utf-8').read(); D=json.loads(raw); q=D['qt']; now=int(time.time()*1000); H='☆ 찬송'
KIND=[11,12,30,103,113,170,221,223,252,329,343,344,345,348,361,365]
def mk(n,at,t,x):
    v=q[str(n)]; m=[m for m in v['v27']['marks'] if at in m['text']]; assert len(m)==1,n; m[0]['tool']=t; m[0]['text']=x
    v['guide']['find']=' '.join(dict.fromkeys(y['tool'] for y in v['v27']['marks'])); v['u']=now
mk(223,'4:23','◆ 반복','거리에는 무슨 소리가 울리는지 4:5, 19, 21; 6:1에서 "나팔"을 찾아 {동그라미} 쳐보세요.')
mk(305,'1:51','♪ 후렴','사람들이 어떤 말로 초대하는지 1:39, 46에서 "와서 보라"와 "와서 보라 하니라"를 찾아 {두 줄 밑줄}을 그으세요.')
mk(207,'6:3',H,'스랍들은 여호와를 어떻게 높입니까? 6:3에서 "거룩하다"를 찾아 여백에 {표 ☆} 표를 하세요.')
mk(361,'4:11',H,'하늘이 누구를 높이며 노래하는지 4:11; 5:9, 12에서 "합당하"를 찾아 여백에 {표 ☆} 표를 하세요.')
KRE=re.compile(r'^(인용|약속|주제|모형|성취)\s+')
for n in KIND:
    x=q[str(n)]; t=x['obs']['christ']; assert KRE.match(t),(n,t[:9]); x['obs']['christ']='암시 '+KRE.sub('',t); x['u']=now
for p in glob.glob(R+'/guide27/christ/*.txt'):
    s=open(p,encoding='utf-8').read(); t=re.sub(r'^(\d+)\|[^|\n]+\|',lambda m:m[1]+'|암시|' if int(m[1]) in KIND else m[0],s,flags=re.M)
    if t!=s: open(p,'w',encoding='utf-8').write(t)
# 책머리 도구
L=H+'|하나님을 높이고 감사하는 말입니다. **하나님이 어떤 분이시라고, 무엇을 하셨다고 높이는지** 봅니다.|출 15:2 "내가 그를 찬송할 것이요" · 시 145:3 "여호와는 위대하시니".'
def dsy(s): return '\n'.join(L if l.startswith('⋯ 암시|') else l for l in s.split('\n'))
def gen(s): return s.replace(' · ⋯ 암시\n편지','\n편지').replace('※ 경고 · ⋯ 암시 · ♪ 후렴','※ 경고 · ♪ 후렴 · ☆ 찬송').replace('♪ 후렴 · ↑ 기도','♪ 후렴 · ↑ 기도 · ☆ 찬송')
f=q['f0']; f['dsyms']=dsy(f['dsyms']); f['genres']=gen(f['genres']); f['_u']=now
# 책머리 여섯 갈래: 그 달의 보기(없는 달은 가까운 다른 달)
W='암시|뒤의 성경이 어디서 왔는지 밝히지 않고 이 본문의 말이나 장면을 떠올리게 합니다. 어느 말이 겹치는지 봅니다.|'
EX={1:'1/11 창 28:12 → 요 1:51',4:'4/23 왕상 22:17 → 마 9:36',6:'6/19 시 37:11 → 마 5:5',8:'8/11 렘 6:16 → 마 11:29',9:'9/9 겔 37:10 → 요 20:22',11:'11/25 사 50:8 → 롬 8:33',12:'12/11 사 45:23 → 빌 2:10'}
EX.update({2:EX[1],3:EX[4],5:EX[4],7:EX[6],10:EX[9]})
six=lambda s:s.replace('다섯 갈래','여섯 갈래')
def whole(s,ex):
    l=[x for x in s.split('\n') if not x.startswith('암시|')]; l.insert(1,W+ex); return '\n'.join(l)
import datetime
kd={(datetime.date(2027,1,1)+datetime.timedelta(n-1)).strftime('%-m/%-d') for n in KIND}
for m in range(1,13):
    f=q['f%d'%m]
    for k in ('hcalL','whlead','whdiff'): assert '다섯 갈래' in f[k]; f[k]=six(f[k])
    f['whole']=f['whole'].replace('12/14 사 11:4 → 살후 2:4, 8','12/1 렘 31:31 → 고전 11:25'); 
    for l in f['whole'].split('\n'):
        if l.split('|')[2].split(' ')[0] in kd: print('보기가 바뀐 날:',m,l)
    f['whole']=whole(f['whole'],EX[m])
    if '_u' in f: f['_u']=now
open(Q,'w',encoding='utf-8').write(json.dumps(D,ensure_ascii=False,indent=1)+('\n' if raw.endswith('\n') else ''))
p=A+'guide.html'; s=open(p,encoding='utf-8').read()
def fld(n,fn):
    global s; m=re.search(r"^( "+n+r""":)("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')""",s,re.M); v=m[2]; qt=v[0]
    if qt=='"': o=json.dumps(fn(json.loads(v)),ensure_ascii=False)
    else: o="'"+fn(v[1:-1].replace('\\n','\n')).replace('\n','\\n')+"'"
    assert o!=v,n; s=s[:m.start(2)]+o+s[m.end(2):]
fld('dsyms',dsy); fld('genres',gen); fld('dsmarks',lambda x:x.replace('암시|여백에 {표 ⋯}','찬송|여백에 {표 ☆}')); fld('whhead',six); fld('whdiff',six); fld('whole',lambda x:whole(x,EX[1]))
def rep(a,b,c=1):
    global s; assert s.count(a)==c,(a,s.count(a)); s=s.replace(a,b)
rep('<button type="button">{표 ⋯}</button>','<button type="button">{표 ☆}</button>')
rep('갈래(인용·약속','갈래(인용·암시·약속'); rep("['whole','다섯 갈래","['whole','여섯 갈래"); rep('/^(인용|약속|','/^(인용|암시|약속|',2)
rep('const POS=[[0,0],[75,0],[0,44],[75,44],[37.5,84]];','const POS=[[0,0],[75,0],[0,38.5],[75,38.5],[0,77],[75,77]];'); rep('L.slice(0,5)','L.slice(0,6)')
rep('ends=[[44,14],[75,14],[44,58],[75,58],[59.5,84]]','ends=[[44,12],[75,12],[44,50.5],[75,50.5],[44,89],[75,89]]')
rep('const C=[59.5,52];','const C=[59.5,50.5];')
i=s.index('const TDG27=')+12; d,k=json.JSONDecoder().raw_decode(s[i:]); del d['암시']
g=d['기도']; assert '…하소서' in g and '무엇을 구하나' in g; d['찬송']=g.replace('…하소서','송축하라').replace('무엇을 구하나','왜 높이나')
s=s[:i]+json.dumps(d,ensure_ascii=False)+s[i+k:]; open(p,'w',encoding='utf-8').write(s)
p=R+'/app/build_site.py'; s=open(p,encoding='utf-8').read(); rep('|기도|암시|','|기도|찬송|',s.count('|기도|암시|')); open(p,'w',encoding='utf-8').write(s)
p=R+'/app/template3.html'; s=open(p,encoding='utf-8').read(); rep('/^(인용|약속|','/^(인용|암시|약속|',2)
rep('const CK_EXP={','const CK_EXP={"암시":"뒤의 성경이 어디서 왔는지 밝히지 않고, 앞선 본문의 말이나 장면을 떠올리게 합니다.",'); rep('const CK_L={','const CK_L={"암시":"앞선 본문을 떠올리게 함",')
open(p,'w',encoding='utf-8').write(s)
