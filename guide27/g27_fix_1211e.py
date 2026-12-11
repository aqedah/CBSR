# 2026-12-11 목사님: 32일(출 39–40, 레 1–3) 말뜻은 '부르시고'보다 키페르(속죄)가 들어가야 함. 여러 번 돌려도 같음.
import json
P='../app/site_src/guide_qt.json'
a='부르시고(ויקרא, 바이크라) — 레위기의 첫 낱말이자 히브리어 성경의 책 이름입니다(레 1:1).'
b="속죄(כפר, 키페르) — '덮다, 씻어 내다'. 속죄소(카포레트, 출 40:20)와 같은 뿌리의 말입니다(레 1:4)."
d=json.load(open(P,encoding='utf8')); g=d['qt']['32']['guide']
if g['word']==a: g['word']=b; print('고침')
elif g['word']!=b: raise SystemExit('32 말뜻 못 찾음')
json.dump(d,open(P,'w',encoding='utf8'),ensure_ascii=False,indent=1)
