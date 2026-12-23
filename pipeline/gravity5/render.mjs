// node render.mjs still t1,t2,...   |   node render.mjs part k n  （n分割のk番目を out/pk.mp4 へ）
import {createRequire} from 'module'; import http from 'http'; import fs from 'fs'; import path from 'path'; import {spawn} from 'child_process';
const require=createRequire(import.meta.url); const {chromium}=require('playwright'); const [,,mode,a,b]=process.argv; const FPS=24;
const srv=http.createServer((q,r)=>{let f=path.join(process.cwd(),decodeURIComponent(q.url.split('?')[0]));if(q.url==='/'){r.writeHead(200,{'content-type':'text/html'});return r.end('<meta charset=utf8><script type="importmap">{"imports":{"three":"/node_modules/three/build/three.module.js","three/addons/":"/node_modules/three/examples/jsm/"}}</script><script type="module" src="/scene2.js"></script>');}if(!fs.existsSync(f)){r.writeHead(404);return r.end();}r.writeHead(200,{'content-type':f.endsWith('js')?'text/javascript':'application/octet-stream'});r.end(fs.readFileSync(f));}).listen(0);
const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await br.newPage();
p.on('pageerror',e=>console.log('ERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log(m.text());});
await p.goto('http://127.0.0.1:'+srv.address().port+'/');await p.waitForFunction('window.ready',null,{timeout:20000});const dur=await p.evaluate(()=>init());fs.mkdirSync('out',{recursive:true});
const shot=async t=>Buffer.from((await p.evaluate(t=>frame(t),t)).split(',')[1],'base64');
if(mode==='still'){const t0=Date.now();for(const t of a.split(','))fs.writeFileSync(`out/s_${t}.jpg`,await shot(+t));console.log((Date.now()-t0)/a.split(',').length,'ms/枚');}
else if(mode==='dump'){const [t0,t1,f]=a.split(',').map(Number);fs.mkdirSync(b,{recursive:true});fs.writeFileSync(b+'/anim.json',await p.evaluate(x=>dump(...x),[t0,t1,f]));const n=Math.round((t1-t0)*f);for(let i=0;i<n;i++)fs.writeFileSync(`${b}/ov_${String(i).padStart(4,'0')}.png`,Buffer.from((await p.evaluate(t=>overlay(t),t0+i/f)).split(',')[1],'base64'));console.log('dump',n);}
else if(mode==='glb'){fs.writeFileSync(b,Buffer.from(await p.evaluate(t=>exportGLB(t),+a),'base64'));console.log(b,fs.statSync(b).size);}
else{const N=Math.round(dur*FPS),k=+a,n=+b,i0=Math.floor(N*k/n),i1=Math.floor(N*(k+1)/n);const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate',FPS,'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p',`out/p${k}.mp4`],{stdio:['pipe','inherit','inherit']});
  for(let i=i0;i<i1;i++){const d=await shot(i/FPS);if(!ff.stdin.write(d))await new Promise(r=>ff.stdin.once('drain',r));}ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('part',k,i1-i0);}
await br.close();srv.close();
