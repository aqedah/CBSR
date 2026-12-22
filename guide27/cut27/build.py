# 날마다의 그림(dNN.js)을 모아 app/site_src/guide_cut.js 의 /*DAYS*/ 자리에 넣는다. python3 build.py
import os,glob,re
H=os.path.dirname(os.path.abspath(__file__)); T=os.path.join(H,'..','..','app','site_src','guide_cut.js')
s=open(T,encoding='utf-8').read()
a=s.index('/*DAYS*/'); b=s.index('/*END*/') if '/*END*/' in s else a+len('/*DAYS*/')
body='\n'.join(open(f,encoding='utf-8').read().strip() for f in sorted(glob.glob(os.path.join(H,'d[0-9]*.js')),key=lambda f:int(re.search(r'd(\d+)\.js',f)[1])))
s=s[:a]+'/*DAYS*/\n'+body+'\n'+s[b:] if '/*END*/' in s else s[:a]+'/*DAYS*/\n'+body+'\n/*END*/'+s[b:]
open(T,'w',encoding='utf-8').write(s); print('days',len(re.findall(r'^day\(',body,re.M)))
