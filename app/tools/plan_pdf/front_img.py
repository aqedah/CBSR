# 가이드북 책머리(5–6쪽)의 통독표 그림을 앱에서 내려받는 PDF(site_src/plan2027.pdf)에서 뽑습니다. PDF를 바꾸면 이것도 꼭 돌립니다.
# 쓰는 법(app 폴더에서): python3 tools/plan_pdf/front_img.py   (poppler의 pdftoppm과 Pillow가 있어야 함)
# 그 뒤 site_src/guide.html pA4의 ?v= 값을 올립니다(한 번 받은 그림은 기기에 보관되어, 주소가 같으면 옛 그림이 계속 보임).
import subprocess,tempfile,os
from PIL import Image,ImageChops
with tempfile.TemporaryDirectory() as t:
    subprocess.run(['pdftoppm','-r','300','-png','site_src/plan2027.pdf',t+'/p'],check=True)
    for k in (1,2):
        im=Image.open(f'{t}/p-{k}.png').convert('RGB')
        x0,y0,x1,y1=ImageChops.difference(im,Image.new('RGB',im.size,'white')).convert('L').point(lambda v:255*(v>8)).getbbox()
        im=im.crop((x0-20,y0-20,x1+20,y1+19))   # 흰 여백만 잘라 A5 한 쪽에 크게 들어가게
        im.save(f'site_src/img/plan27/a4_{k}.png',optimize=True); print(k,im.size)
