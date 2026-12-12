# 12-12 밤 목사님: "2/12 사진은 사람이 나오게 하세요. 정가운데를 잘라서 그런지 사람이 잘리네요."
#  43일(2/12, 민 3–4장) 그림 g36_02는 가로로 긴 그림(1280×690)에 두 사람이 양쪽에 있고 가운데는 수레임.
#  이 날은 왼쪽 쪽이 꽉 차서 그림 칸이 가장 좁게(29mm) 줄어, 가운데만 보이면 수레만 남고 두 사람이 다 잘림.
#  → 그림에서 보일 자리(img.x)를 95로 두어 오른쪽 사람이 온전히 보이게 함. 한 사람만 보이므로 설명도 '레위인들' → '레위인'.
#  img.x는 guide.html의 picPos가 읽음(0 왼쪽 끝 · 50 가운데 · 100 오른쪽 끝). 작업대 양식의 '그림에서 보일 자리' 칸으로도 고칠 수 있음.
import json
P='../app/site_src/guide_qt.json'
d=json.load(open(P,encoding='utf-8')); im=d['qt']['43']['img']
assert im['id']=='g36_02', im
new={'id':'g36_02','cap':'덮개 짐을 어깨에 진 레위인 · 4:15','x':95}
if im==new: print('이미 반영됨')
else:
    assert im in ({'id':'g36_02','cap':'덮개 짐을 어깨에 진 레위인들 · 4:15'},), im
    d['qt']['43']['img']=new
    json.dump(d,open(P,'w',encoding='utf-8'),ensure_ascii=False,indent=1)
    print('43일 그림:',im,'→',new)
