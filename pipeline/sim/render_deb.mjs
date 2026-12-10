import {createRequire} from 'module'; const {chromium}=createRequire('/opt/node22/lib/node_modules/')('playwright'); import fs from 'fs'; import {spawn} from 'child_process'; import path from 'path';
const D=process.argv[2], mode=process.argv[3]||'still', arg=process.argv[4];
const TL=JSON.parse(fs.readFileSync(D+'/timeline.json'));
const font=path.resolve('../moshimo/fonts/ZenMaruGothic-Bold.ttf');
let html=fs.readFileSync(process.env.SCENE||'deb_scene.html','utf8').replace('FONTURL','file://'+font).replace('THREEURL','file://'+path.resolve('../node_modules/three/build/three.module.js'));
fs.writeFileSync(D+'/out/scene.html',html);
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1080,height:1920}}); p.on('console',m=>console.error('page:',m.text())); p.on('pageerror',e=>console.error('err',e));
await p.goto('file://'+path.resolve(D+'/out/scene.html')); await p.waitForFunction('window.ready===true'); await p.evaluate(j=>setTL(j),TL); await p.evaluate(()=>document.fonts.ready);
if(mode==='still'){for(const t of arg.split(',')){await p.evaluate(t=>renderFrame(t),+t); await p.screenshot({path:`${D}/out/still_${t}.png`});}}
else{const N=Math.round(TL.T*30); const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','30','-i','-','-i',D+'/audio/mix.wav','-c:v','libx264','-pix_fmt','yuv420p','-crf','18','-c:a','aac','-b:a','160k','-shortest',D+'/out/raw.mp4'],{stdio:['pipe','inherit','inherit']});
 const t0=Date.now(); for(let i=0;i<N;i++){await p.evaluate(t=>renderFrame(t),i/30); const buf=await p.screenshot({type:'jpeg',quality:92}); if(!ff.stdin.write(buf))await new Promise(r=>ff.stdin.once('drain',r)); if(i%150==0)console.error(i,N,((Date.now()-t0)/1000).toFixed(0)+'s');}
 ff.stdin.end(); await new Promise(r=>ff.on('close',r));}
await b.close();
