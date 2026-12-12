const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:900,height:1200}});
const f=process.argv[2];await p.goto('file://'+f);await p.waitForFunction(()=>document.title.startsWith('FIT'),null,{timeout:60000});console.log(await p.title());
if(process.argv[3]){await p.pdf({path:process.argv[3],width:'148mm',height:'210mm',printBackground:true});}
await b.close()})()
