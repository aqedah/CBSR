# 2026-12-11 목사님: "야곱은 백삼십 살 노인이었습니다. 이렇게 숫자로 나와있는건 아라비아숫자로 바꾸세요. 성경 내 숫자는 바꾸지 마세요."
# 원고(1–205일)의 한자어 수+단위를 아라비아 숫자로. 큰따옴표 인용은 그대로. 성경 말을 거의 그대로 옮긴 곳(SKIP)도 그대로.
# 순서: g27_fix_1211.py 다음. 여러 번 돌려도 같음.
import json,re
P='../app/site_src/guide_qt.json'
V={'일':1,'이':2,'삼':3,'사':4,'오':5,'육':6,'칠':7,'팔':8,'구':9}
D='[이삼사오육칠팔구]'
BIG=re.compile(r'(?<![가-힣0-9])((?:'+D+r'?만 ?)?(?:'+D+r'?천)?(?:'+D+r'?백)?(?:'+D+r'?십)?[일이삼사오육칠팔구]?) ?(살|세|년|명|일|대|마리)(?!조)')
ONE=re.compile(r'(?<![가-힣])([일이삼사칠]) (년|일 (?:길|동안))')
MANUAL=[('군사 백만 명','군사 100만 명'),('이십여 년','20여 년'),('십여 년','10여 년'),('왕 제십팔년','왕 18년'),('고치던 제십팔년','고치던 18년')]
SKIP=['백 세 된 사람이 어찌','천 날보다','일 년 된 숫양','이 일','일 세 가지']
def val(w):
    w=w.replace(' ',''); t=0
    if '만' in w:
        a,w=w.split('만'); t+=(V[a] if a else 1)*10000
    for u,m in (('천',1000),('백',100),('십',10)):
        if u in w:
            a,w=w.split(u,1); t+=(V[a] if a else 1)*m
    if w: t+=V[w]
    return t
def num(n): return f'{n:,}'
n_hit=[0]
def conv(seg):
    def big(m):
        w,c=m.groups()
        if not re.search('[십백천만]',w): return m.group(0)
        n_hit[0]+=1; return num(val(w))+c
    def one(m):
        n_hit[0]+=1; return str(V[m.group(1)])+m.group(2)
    for a,b in MANUAL: seg=seg.replace(a,b)
    seg=BIG.sub(big,seg); seg=ONE.sub(one,seg); return seg
def fix(s):
    parts=re.split(r'("[^"]*"|“[^”]*”)',s)
    for i in range(0,len(parts),2):
        p=parts[i]; keep={}
        for j,k in enumerate(SKIP):
            if k in p: tok=f'\x00{j}\x00'; p=p.replace(k,tok); keep[tok]=k
        p=conv(p)
        for tok,k in keep.items(): p=p.replace(tok,k)
        parts[i]=p
    return ''.join(parts)
def walk(o):
    it=o.items() if isinstance(o,dict) else enumerate(o)
    for k,v in list(it):
        if k in('u','img','map','hymn'): continue
        if isinstance(v,str): o[k]=fix(v)
        elif isinstance(v,(dict,list)): walk(v)
d=json.load(open(P,encoding='utf8')); q=d['qt']
for k in q:
    if k.isdigit() and int(k)<=205: walk(q[k])
json.dump(d,open(P,'w',encoding='utf8'),ensure_ascii=False,indent=1)
print('바꿈',n_hit[0])
