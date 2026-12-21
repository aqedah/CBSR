# 2026-12-21 GPT 설계 검토에서 받은 것만 반영(목사님 카드 '받을 것만 고치기' 범위).
#  - 45·77일 소제목의 사실 오류(민 8:3 아론, 삿 5:1 바락): guide.html PLAN, app/plan365_2027v5.json
#  - 4·36·59·78일: 표시를 물음 없이 행동으로, 흐름이 미리 말한 답을 다시 묻던 찾기·잇기 고침
#  - 쓰는 법 셋째 걸음: 찾기는 본문에서 확인, 바쁜 날의 마침 기준
# 예전 값은 qt[날].old1221, qt.f1.old1221 에 둠.  `python3 guide27/g27_gptdesign_1221.py back` 으로 되돌림.
import json,sys,time,re,os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
QT=f'{R}/app/site_src/guide_qt.json'; GH=f'{R}/app/site_src/guide.html'; PL=f'{R}/app/plan365_2027v5.json'
SUB=[('열두 날의 봉헌 예물, 등불을 켠 레위인','열두 날의 봉헌 예물, 등불을 켠 아론'),
     ('옷니엘, 왼손잡이 에훗, 드보라와 야엘의 노래','옷니엘, 왼손잡이 에훗, 드보라와 바락의 노래')]
D={
 '4':{'v27.marks.0.text':'11:4, 8, 9에서 "온 지면에"를 찾아 {동그라미} 쳐보세요.',
      'v27.marks.1.text':'10:1; 11:10, 27에서 "…의 족보는 이러하니라"를 찾아 {형광펜}으로 칠하고, 11:30까지 읽어 보세요.',
      'obs.q':'사람들이 시날 평지에 머물며 성읍과 탑을 쌓습니다(11:2–4).',
      'v27.find':'11:4에서 사람들이 면하려던 일은 11:8에서 어떻게 되었습니까?'},
 '36':{'guide.today':('이 모든 규례는 백성이 하나님의 성막을 더럽혀 죽지 않게 하려는 것입니다(15:31).','이 모든 규례 끝에 하나님은 무엇을 더럽히지 않게 하라고 하실까요?(15:31)'),
      'v27.marks.0.text':'13:46에서 "진영 밖에서", 14:3에서 "진영에서 나가"를 찾아 {동그라미} 쳐보세요.',
      'v27.marks.1.text':'15:31에서 "부정"이 든 말을 모두 찾아 {형광펜}으로 칠하세요.',
      'v27.find':'14:8에서 정결함을 받는 사람은 어디에 들어오고, 어디에서 이레를 머뭅니까?'},
 '59':{'v27.marks.0.text':'6:12와 8:11에서 "잊지 말고", "잊어버리지 않도록"을 찾아 {동그라미} 쳐보세요.',
      'v27.marks.1.text':'8:17의 "내 능력과 내 손의 힘"과 8:18의 "그가 네게 재물 얻을 능력을 주셨음"에 {물결 밑줄}을 그으세요.',
      'v27.link':'광야에서 만나로 배운 것(8:3)을 잊으면, 넉넉해진 날 마음에 무슨 말을 하게 될까요? 8:17–18을 보며 생각해 보세요.'},
 '78':{'v27.marks.0.text':'7:2에서 "내 손이 나를 구원하였다"를 찾아 {물결 밑줄}을 그으세요.',
      'v27.find':'8:22에서 이스라엘 사람들은 누가 자기들을 구원했다고 말합니까?',
      'v27.link':'여호와께서 군대를 줄이시며 염려하신 일(7:2)이 8:22에서 어떻게 나타났을까요? 두 구절을 견주어 생각해 보세요.'},
}
S_OLD='나의 묵상|본문 관찰, 하나님의 성품, 적용, 오늘의 기도를 **손으로 씁니다.** 칸마다 한두 문장이면 넉넉합니다. 정답은 없습니다. 내 기도를 쓴 다음에 **함께 드리는 기도**를 읽습니다.'
S_NEW='나의 묵상|찾기는 본문에서 확인하고, 나머지는 내 말로 **손으로 씁니다.** 칸마다 한두 문장이면 넉넉합니다. 내 기도를 쓴 다음에 **함께 드리는 기도**를 읽습니다. **바쁜 날**은 흐름을 보고 본문을 다 읽은 뒤, 마음에 남은 말씀과 기도만 써도 됩니다.'
def get(x,p):
    for k in p.split('.'): x=x[int(k)] if isinstance(x,list) else x[k]
    return x
def put(x,p,v):
    ks=p.split('.')
    for k in ks[:-1]: x=x[int(k)] if isinstance(x,list) else x[k]
    k=ks[-1]
    if isinstance(x,list): x[int(k)]=v
    else: x[k]=v
back=len(sys.argv)>1 and sys.argv[1]=='back'
raw=open(QT,encoding='utf-8').read(); ind='\n ' in raw[:200]
d=json.loads(raw); q=d['qt']; now=int(time.time()*1000)
for n,ch in D.items():
    x=q[n]
    if back:
        for p,v in x.pop('old1221',{}).items(): put(x,p,v)
    else:
        old=x.setdefault('old1221',{})
        for p,v in ch.items():
            cur=get(x,p)
            if isinstance(v,tuple):
                assert v[0] in cur or v[1] in cur,(n,p)
                new=cur.replace(v[0],v[1])
            else: new=v
            if cur!=new: old.setdefault(p,cur); put(x,p,new)
    x['u']=now
f=q['f1']
if back:
    if 'old1221' in f: f['steps27']=f.pop('old1221')['steps27']
else:
    if S_OLD in f['steps27']: f.setdefault('old1221',{})['steps27']=f['steps27']; f['steps27']=f['steps27'].replace(S_OLD,S_NEW)
    assert S_NEW in f['steps27']
f['_u']=now
open(QT,'w',encoding='utf-8').write(json.dumps(d,ensure_ascii=False,indent=1) if ind else json.dumps(d,ensure_ascii=False,separators=(',',':')))
for path in (GH,PL):
    s=open(path,encoding='utf-8').read()
    for a,b in SUB:
        if back: a,b=b,a
        assert a in s or b in s,(path,a)
        s=s.replace(a,b)
    open(path,'w',encoding='utf-8').write(s)
print('ok','back' if back else 'applied')
