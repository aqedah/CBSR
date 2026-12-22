# 크롬이 만든 PDF 줄이기: 사진·지도(투명하지 않은 색 그림)를 JPEG으로, 똑같은 글자 모양 조각은 하나로 합침. 글자는 그대로 선명함.
# 쓰는 법: python3 tools/pdf_slim.py <pdf> [JPEG 품질=88]
import sys,io,os,hashlib
import pikepdf
from pikepdf import PdfImage,Name
f=sys.argv[1]; q=int(sys.argv[2]) if len(sys.argv)>2 else 88
p=pikepdf.open(f,allow_overwriting_input=True); a=os.path.getsize(f); n=0
for o in p.objects:
    if not isinstance(o,pikepdf.Stream) or o.get('/Subtype')!='/Image' or o.get('/Filter')!='/FlateDecode': continue
    if o.get('/ColorSpace')=='/DeviceGray' or int(o.Width)*int(o.Height)<40000: continue  # 투명 자리(smask)·작은 그림은 그대로
    im=PdfImage(o).as_pil_image()
    if im.mode not in ('RGB','RGBA'): continue
    im=im.convert('RGB')  # 비치는 자리는 따로 있는 SMask가 그대로 맡음
    b=io.BytesIO(); im.save(b,'JPEG',quality=q,subsampling=0,optimize=True)
    if b.tell()<int(o.Length)*.9:
        o.write(b.getvalue(),filter=Name.DCTDecode); o.ColorSpace=Name.DeviceRGB; n+=1
        if '/DecodeParms' in o: del o['/DecodeParms']
# 같은 조각 합치기(글자 모양 Type3)
seen={}; m=0
for o in p.objects:
    if isinstance(o,pikepdf.Dictionary) and o.get('/Subtype')=='/Type3':
        cp=o.CharProcs
        for k in list(cp.keys()):
            s=cp[k]
            if set(s.keys())-{'/Length','/Filter'}: continue
            h=hashlib.sha1(s.read_raw_bytes()).digest()
            if h in seen: cp[k]=seen[h]; m+=1
            else: seen[h]=s
p.docinfo['/Title']='성경통독 가이드북'
p.save(f,object_stream_mode=pikepdf.ObjectStreamMode.generate,compress_streams=True)
print(f'pdf_slim: {a/1048576:.1f} → {os.path.getsize(f)/1048576:.1f}MB · 그림 {n} · 겹친 글자 {m}')
