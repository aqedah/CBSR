# 2026-12-17 목사님: 4일 만화에 사래의 불임(11:30)이 없음 → 벽돌·탑 두 컷을 하나로 묶고 11:30 컷을 넣음.
# python3 guide27/g27_cutfix_d4_1217.py  (그 뒤 cut27/build.py). 깨끗한 원본에 한 번만.
import os,re
p=os.path.join(os.path.dirname(os.path.abspath(__file__)),'cut27','d01.js'); s=open(p,encoding='utf-8').read()
m=re.search(r"day\(4,\[\n(.*?)\n\]\);",s,re.S); L=m.group(1).split('\n'); assert len(L)==8 and "'벽돌을 구웠어요'" in L[2] and "'탑을 쌓았어요'" in L[3]
tower=" [g+tower(58,1.2)+brick(8,54,3)+p(32,'m','h',.8)+p(88,'y','H',.6),'탑을 쌓았어요','11:3–4'],"
sarai=" [g+p(30,'m','',.9)+p(52,'w','d',.86)+`<g opacity=\".45\">${baby(76,34,1.3)}</g>`+xm(76,34,1)+txt(52,14,'사래',7),'자식이 없었어요','11:30'],"
L=[L[0],L[1],tower,L[4],L[5],L[6],sarai,L[7]]
open(p,'w',encoding='utf-8').write(s[:m.start(1)]+'\n'.join(L)+s[m.end(1):])
