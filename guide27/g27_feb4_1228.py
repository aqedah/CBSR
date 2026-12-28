#!/usr/bin/env python3
# 2월 권 네 곳(12-28 20:48 목사님 "네 곳 모두 고치기"). 되돌리기: python3 guide27/g27_feb4_1228.py back
import json, sys
P = 'app/site_src/guide_qt.json'
FIX = [  # 날, 칸, 앞, 뒤
 ('41', ('obs', 'christ'), '희년이 되면 종이 자유를', '희년이 되면 몸이 팔린 형제가 자유를'),
 ('47', ('sub',), '모세를 시기한 두 사람', '모세를 비방한 두 사람'),
 ('48', ('guide', 'word'), '본 땅을 나쁘게 퍼뜨립니다', '본 땅을 나쁘게 말합니다'),
 ('51', ('god',), '한번 주신 복을 돌이키지 않으시는 분', '하신 말씀을 반드시 이루시는 분'),
 ('51', ('note',), '한번 주신 복을 돌이키지 않으시는 분', '하신 말씀을 반드시 이루시는 분'),
]
raw = open(P, encoding='utf-8').read()
d = json.loads(raw)
for day, path, a, b in FIX:
    if 'back' in sys.argv: a, b = b, a
    o = d['qt'][day]
    for k in path[:-1]: o = o[k]
    assert o[path[-1]].count(a) == 1, (day, path)
    o[path[-1]] = o[path[-1]].replace(a, b)
    print(day, path, '고침')
open(P, 'w', encoding='utf-8').write(json.dumps(d, ensure_ascii=False, indent=1) + ('\n' if raw.endswith('\n') else ''))
