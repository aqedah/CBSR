// make.py가 만든 html을 A4 PDF로 찍습니다: node tools/plan_pdf/pdf.js <html> <pdf>  (playwright가 있어야 함)
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+require('path').resolve(process.argv[2]));await p.waitForLoadState('networkidle');await p.evaluate(()=>document.fonts.ready);
await p.pdf({path:process.argv[3],preferCSSPageSize:true,printBackground:true});await b.close()})()
