# 12-15 목사님: 1/1 말뜻 에제르는 "거울을 보는 것처럼 서로 마주보며 필요를 채우는 존재"(잠 27:19처럼),
#  마음에 남은 말씀 칸이 길어 성경 읽기 도구 하나를 더 넣음.
import json,time
P='../app/site_src/guide_qt.json'
d=json.load(open(P,encoding='utf-8')); x=d['qt']['1']
OLDW="돕는(עזר, 에제르) — 돕는 이. 구약은 이 말을 하나님께도 씁니다(2:18; 시 33:20)."
NEWW="돕는 배필(עזר כנגדו, 에제르 케네그도) — 거울처럼 마주 보며 서로의 필요를 채우는 이(2:18; 잠 27:19). 구약은 '에제르'를 하나님께도 씁니다(시 121:2)."
MK={"tool":"⇔ 대조","rep":False,"text":"\"심히 좋았더라\" 하신 하나님이 처음으로 좋지 않다고 하신 것은 무엇입니까? 1:31과 2:18에서 찾아 절 앞에 {번호 A A}를 적으세요."}
if x['guide']['word']==OLDW: x['guide']['word']=NEWW
if not any(m['tool']==MK['tool'] for m in x['v27']['marks']): x['v27']['marks'].append(MK)
x['guide']['find']=' '.join(dict.fromkeys(m['tool'] for m in x['v27']['marks']))
x['u']=int(time.time()*1000)
json.dump(d,open(P,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
print(x['guide']['word']); print(x['guide']['find'])
