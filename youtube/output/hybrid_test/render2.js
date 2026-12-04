const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+'/scene2.html');await p.evaluate(d=>{bg.src=d},'data:image/jpeg;base64,'+fs.readFileSync('bg.jpg').toString('base64'));await p.waitForTimeout(300);await p.waitForFunction(()=>bg.complete);fs.mkdirSync('frames2',{recursive:true});
for(let i=0;i<240;i++){const d=await p.evaluate(t=>draw(t),i/30);fs.writeFileSync(`frames2/${String(i).padStart(4,'0')}.png`,Buffer.from(d.split(',')[1],'base64'));}
await b.close();})();
