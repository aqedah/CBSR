# 견본 HTML의 "인용"(장절)을 개역개정 본문과 글자 그대로 대조
import re,sys,html
import json,base64,gzip,os
class v: pass
v.B=json.loads(gzip.decompress(base64.b64decode(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','app','bible.b64')).read())))
v.AB='창 출 레 민 신 수 삿 룻 삼상 삼하 왕상 왕하 대상 대하 스 느 에 욥 시 잠 전 아 사 렘 애 겔 단 호 욜 암 옵 욘 미 나 합 습 학 슥 말 마 막 눅 요 행 롬 고전 고후 갈 엡 빌 골 살전 살후 딤전 딤후 딛 몬 히 약 벧전 벧후 요일 요이 요삼 유 계'.split()
src=open(sys.argv[1],encoding='utf-8').read()
body=src[src.index('<body>'):]
body=re.sub(r'<svg.*?</svg>','',body,flags=re.S); body=re.sub(r'<script.*?</script>','',body,flags=re.S)
pages=re.split(r'<div class="pg',body)[1:]
bad=0; n=0
for pi,pg in enumerate(pages,1):
    txt=html.unescape(re.sub(r'<[^>]+>','',pg))
    # 쪽의 기본 책: 출애굽기. 장절 앞에 책 이름이 있으면 그 책
    for m in re.finditer(r'"([^"]+)"([^"(]{0,12})\(([^)]+)\)',txt):
        q,mid,ref=m.group(1),m.group(2),m.group(3)
        refs=[r.strip() for r in ref.split(';')]
        book='출'; texts=[]
        for r in refs:
            mm=re.match(r'(?:([가-힣]+) )?(\d+):(\d+)(?:[–-](\d+))?(?:, ?(\d+))?',r)
            if not mm: continue
            if mm.group(1): book=mm.group(1)
            a=int(mm.group(3)); z=int(mm.group(4) or a)
            try:
                for vv in range(a,z+1): texts.append(v.B[v.AB.index(book)][int(mm.group(2))-1][vv-1])
                if mm.group(5): texts.append(v.B[v.AB.index(book)][int(mm.group(2))-1][int(mm.group(5))-1])
            except Exception as e: texts.append('')
        full=' '.join(texts)
        parts=[p.strip() for p in q.split('…')]
        ok=all(p in full for p in parts)
        n+=1
        if not ok:
            bad+=1; print(f'[{pi}쪽] 다름: "{q}" ({ref})\n     본문: {full[:160]}')
print('인용',n,'개 가운데 다른 것',bad,'개')
