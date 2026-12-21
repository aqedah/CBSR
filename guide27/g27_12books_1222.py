# 12-22 목사님: 가이드북은 한 달에 한 권, 열두 권. 책머리 '쓰는 법' 견본은 그 달의 날로.
# 2월 권 = 50일(2/19, 민 20–21장), 3월 권 = 84일(3/25, 룻기). 1월 권은 그대로 13일(f1).
# 되돌리기: python3 guide27/g27_12books_1222.py back
import json,sys,time
P='app/site_src/guide_qt.json'
d=json.load(open(P)); q=d['qt']; now=str(int(time.time()*1000))
NEW={
 'f2':{'howno':'50',
  'hwk':"20:12 내 거룩함을 나타내지 아니한 고로\n물은 나왔는데 책망을 받았다. 일이 된 것보다 누가 드러났는지를 보신다.",
  'hw':"하나님을 믿지 않았고, 백성 앞에서 하나님의 거룩함을 나타내지 않았다(20:12).\n반석에게 명령하라 하셨는데(20:8) '우리가 물을 내랴' 하며 두 번 쳤다(20:10–11). 물은 나왔어도 하나님 대신 모세가 드러났다.\n거룩하신 하나님(20:12). 원망하던 백성에게도 장대의 뱀을 보면 살 길을 주셨다(21:8–9). 일이 잘될 때에도 주님이 드러나기를 원하신다.\n수련회 찬양 준비를 맡았다. 끝나고 '수고했다'는 말을 들으면 '하나님이 하셨어요'라고 한마디 한다.\n하나님, 칭찬받고 싶은 마음이 앞섭니다. 제 이름보다 주님의 거룩함이 드러나게 하소서."},
 'f3':{'howno':'84',
  'hwk':"1:16 어머니의 하나님이 나의 하나님이 되시리니\n다 잃은 나오미 곁에 룻을 남겨 두셨다. 빈손에도 두신 사람이 있다.",
  'hw':"어머니의 하나님이 나의 하나님이 되시리니(1:16).\n룻에게는 '우연히'(2:3)였지만 그 밭의 주인은 기업 무를 자였다(2:20). 비어 돌아왔다던 나오미를 하나님이 먼저 돌보고 계셨다.\n자기 백성을 돌보사 양식을 주시는 하나님(1:6). 빈손으로 돌아온 것 같은 지금도 나를 돌보고 계신다.\n회사 동기 ○○. 이사 준비로 지쳤다는데 '힘내'라는 말만 했다. 토요일에 짐 싸는 일을 돕겠다고 먼저 묻는다.\n하나님, 비었다고만 말하던 저를 돌아보게 하소서. 저도 누군가에게 보아스의 손이 되게 하소서."},
}
back=len(sys.argv)>1 and sys.argv[1]=='back'
# 1권에만 있던 책머리 공통 칸(3단계 쓰는 법)을 모든 권 공통(f0)으로 옮김 — 2·3월 권도 같은 쓰는 법을 씀
SH=['steps27','hmlead','hcalL','hcalR','rules','sunln']
f0=q.setdefault('f0',{}); f1=q['f1']
if not back:
    f0.setdefault('old1222',{}); f1.setdefault('old1222',{})
    for k in SH:
        if k in f1:
            if k in f0 and k not in f0['old1222']: f0['old1222'][k]=f0[k]
            f1['old1222'][k]=f1[k]; f0[k]=f1.pop(k)
else:
    for k in SH:
        if k in f1.get('old1222',{}):
            f1[k]=f1['old1222'][k]
            if k in f0.get('old1222',{}): f0[k]=f0['old1222'][k]
            else: f0.pop(k,None)
    f0.pop('old1222',None); f1.pop('old1222',None)
f0['_u']=now; f1['_u']=now
for k,v in NEW.items():
    f=q.setdefault(k,{})
    for a,b in v.items():
        if back:
            o=f.get('old1222',{})
            if a in o: f[a]=o[a]
            else: f.pop(a,None)
        else:
            f.setdefault('old1222',{})
            if a in f and a not in f['old1222']: f['old1222'][a]=f[a]
            f[a]=b
    if back: f.pop('old1222',None)
    f['_u']=now
open(P,'w').write(json.dumps(d,ensure_ascii=False,indent=1))
print('back' if back else 'done')
