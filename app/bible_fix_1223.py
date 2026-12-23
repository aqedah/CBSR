# 2026-12-23 개역개정 글을 대한성서공회 홈페이지와 비교해 다른 세 절을 바로잡음(창 21:33, 출 26:6, 출 30:12).
import json,gzip,base64,os
R=os.path.dirname(os.path.abspath(__file__)); P=R+'/bible.b64'
FIX=[(0,21,33,'영원하신 여호와','영원하신 하나님 여호와'),(1,26,6,'연결하게 한 성막','연결하여 한 성막'),(1,30,12,'이는 그것을 계수할','이는 그들을 계수할')]
raw=open(P).read(); s=gzip.decompress(base64.b64decode(raw)).decode(); B=json.loads(s)
for b,c,v,a,z in FIX:
    t=B[b][c-1][v-1]
    if z in t: continue
    assert t.count(a)==1 and s.count(t)==1,(b,c,v); s=s.replace(t,t.replace(a,z)); print(b,c,v,'고침')
out=base64.b64encode(gzip.compress(s.encode(),9,mtime=0)).decode()+('\n' if raw.endswith('\n') else '')
open(P,'w').write(out)
