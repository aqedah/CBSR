# 가이드북 PDF(A5 한 쪽씩)를 마주 보는 두 쪽이 한 장에 나오는 A4 가로 PDF로 만듭니다(2026-12-26 목사님: 단면·양면을 골라 내려받게).
# 첫 장은 표지가 오른쪽에, 마지막 장은 뒤표지가 왼쪽에 옵니다. 그래서 하루 두 쪽(왼쪽 읽기, 오른쪽 묵상)이 늘 한 장에 나란히 놓입니다.
# 쓰는 법: python3 tools/pdf_spread.py <A5 pdf> <출력 pdf>
import sys
import pikepdf
from pikepdf import Name, Rectangle
W,H=841.89,595.276  # A4 가로
s=pikepdf.open(sys.argv[1]); o=pikepdf.new(); n=len(s.pages)
if n%2: sys.exit(f'쪽수가 홀수라 두 쪽씩 맞출 수 없음: {n}')
for i in range(0,n+1,2):
    pg=o.add_blank_page(page_size=(W,H))
    for k,j in enumerate((i-1,i)):  # 0부터 센 쪽 번호: 왼쪽, 오른쪽
        if 0<=j<n: pg.add_overlay(s.pages[j],Rectangle(k*W/2,0,(k+1)*W/2,H))
o.docinfo['/Title']='성경통독 가이드북(양면)'
o.save(sys.argv[2],object_stream_mode=pikepdf.ObjectStreamMode.generate,compress_streams=True)
print(f'pdf_spread: {n}쪽 → A4 {len(o.pages)}장')
