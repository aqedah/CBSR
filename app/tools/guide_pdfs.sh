#!/usr/bin/env bash
# 가이드북 PDF 열두 권(앱에서 내려받기, 2026-12-26 목사님): app/guide_pdf.json에 적은 판이 이미 올라간 판(.sig)과 다른 달만 새로 만듭니다.
# 한 권이 9–15MB라 원고가 바뀔 때마다 만들면 저장소가 금세 커지므로, 새로 내고 싶은 달의 판만 올립니다.
# 쓰는 법(app 폴더에서): bash tools/guide_pdfs.sh <site 폴더> <이미 올라간 파일이 있는 폴더>
site=$1; pub=$2; T=$(mktemp -d)
one(){ m=$1; v=$2; n=guide2027_$(printf %02d "$m")
  if [ -f "$pub/$n.pdf" ] && [ "$(cat "$pub/$n.sig" 2>/dev/null)" = "$v" ]; then echo "$m월: 그대로"; return; fi
  if node tools/guide_pdf.js "$site" "$T/$n.pdf" "$m" && python3 tools/pdf_slim.py "$T/$n.pdf"; then cp "$T/$n.pdf" "$site/" && echo "$v" > "$site/$n.sig"
  else echo "::warning::$m월 가이드북 PDF를 새로 만들지 못해 앞서 만든 파일을 그대로 둡니다"; fi; }
export -f one; export site pub T
python3 -c "import json;[print(k,v) for k,v in json.load(open('guide_pdf.json')).items() if k!='_']" | xargs -P3 -L1 bash -c 'one "$0" "$1"'
rm -rf "$T"
