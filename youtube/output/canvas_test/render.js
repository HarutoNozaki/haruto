const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});
await p.goto('file://'+process.cwd()+'/scene.html');fs.mkdirSync('frames',{recursive:true});
for(let i=0;i<240;i++){const d=await p.evaluate(t=>draw(t),i/30);fs.writeFileSync(`frames/${String(i).padStart(4,'0')}.png`,Buffer.from(d.split(',')[1],'base64'));}
await b.close();})();
