const {chromium}=require('playwright');const path=require('path');
(async()=>{const ids=process.argv.slice(2);const b=await chromium.launch();const p=await b.newPage({viewport:{width:1024,height:1536},deviceScaleFactor:1});
for(const id of ids){await p.goto('file://'+path.resolve('index.html')+'?s='+id);await p.waitForFunction(()=>window.done,null,{timeout:60000});const st=await p.evaluate(()=>window.done);if(st!=='ok'){console.log(id,st);continue;}
require('fs').mkdirSync('out',{recursive:true});await (await p.$('#c')).screenshot({path:`out/${id}.png`});console.log(id,'ok');}
await b.close();})();
