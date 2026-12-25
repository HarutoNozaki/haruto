// 45秒ダンス（縦 1080x1920・ループ）。拍の表 tl.json だけを見て、動き・口・テロップ・カメラを決める
import {T,tanuki,light,renderer,cl,lerp,PI,V} from '/tanuki.js';
import * as M from '/moves.js'; import {garden} from '/garden.js';
const W=1080,H=1920,S=Math.sin,ez=k=>{k=cl(k);return k*k*(3-2*k);};let tl,r,s,cam,me,gd,cv,c,BEATS,FZ;
const SEG=[[0,4,M.intro],[4,8,M.stretch],[8,12,M.stretch],[12,20,M.jumps],[20,28,M.clap],[28,32,M.spin],[32,52,M.chorus],[52,60,M.stomp],[60,64,M.spin],[64,68,M.jumps],[68,86,M.chorus],[86,90,M.morning]];
// 区間のつなぎ: 次の区間の「拍ちょうど」に間に合うよう、前の区間の最後の.4拍で移る。足の位置が変わるときは足を上げて運ぶ（すべらせない）
function raw(b){b=(b+BEATS)%BEATS;const i=SEG.findIndex(a=>b<a[1]),[a,e,f]=SEG[i],u=b-a,K=.4;let q=f(u);if(e-b<K&&!(q.y>.02)){const n=SEG[(i+1)%SEG.length][2](0),k=ez(1-(e-b)/K),o=M.mix(q,n,k);for(const m of['fL','fR']){const d=Math.hypot(n[m][0]-q[m][0],n[m][2]-q[m][2]);if(d>.02){const v=cl((1-(e-b)/K)*2-(m==='fL'?0:1)),h=ez(v);o[m]=q[m].map((x,j)=>lerp(x,n[m][j],h));o[m][1]=Math.max(o[m][1],.6*Math.min(d,.25)*S(v*PI));}}q=o;}
  q={...q,hL:[...q.hL],hR:[...q.hR]};q.hL[1]+=q.y;q.hR[1]+=q.y;return q;}
// 手・頭・しっぽ・つぶれは前後のコマとならして、速い動きでも飛ばないようにする（足と体の高さはそのまま＝接地がずれない）
const GH=2.1,GB=1.3,WIN=[-5,-4,-3,-2,-1,0,1,2,3,4,5],gw=s=>{const w=WIN.map(i=>Math.exp(-i*i/2/s/s)),t=w.reduce((a,b)=>a+b);return w.map(v=>v/t);},WH=gw(GH),WB=gw(GB),WS=gw(.9),WC=gw(1.15);
export function pose(b){const df=tl.bpm/60/30,Q=WIN.map(i=>raw(b+i*df)),q={...Q[5]},sm=(f,w)=>Q.reduce((a,x,i)=>a+f(x)*w[i],0);
  if(!q.spinning)for(const k of['hL','hR'])q[k]=[0,1,2].map(j=>sm(x=>x[k][j],b>19.3&&b<27.6?WC:WH));for(const k of['hx','hy','hz','rz','x','ear','tail','tailUp','eL','eR'])q[k]=sm(x=>x[k]??0,WB);q.sq=sm(x=>x.sq,WS);return q;}
const fz=b=>FZ.find(z=>b>=z[0]&&b<z[1]);
// 口: 歌の声が出ている間だけ、その母音の形で開く
export function mouth(t){const w=tl.words.find(w=>t>=w.on-.03&&t<w.off);if(!w){const n=tl.words.find(w=>w.on-w.pre<=t&&t<w.on);return n?(/^[wm]/i.test(n.w)?'m':'e'):null;}const k=(t-w.on)/(w.off-w.on);if(w.m==='A'||w.m==='o')return k>.82?(w.m==='A'?'a':'o'):w.m==='o'?'O':'A';return k>.85?'grin':w.m;}
export async function init(x){tl=x;BEATS=tl.beats;FZ=tl.freeze;const f=new FontFace('Fredoka','url(/fredoka.woff2)',{weight:'700'});await f.load();document.fonts.add(f);
  r=renderer(W,H);r.setPixelRatio(1);s=new T.Scene();s.fog=new T.Fog('#CDEBFF',11,34);light(s,{r:3.6});me=tanuki();gd=garden(s);s.add(me.o);cam=new T.PerspectiveCamera(30,W/H,.1,80);cv=document.createElement('canvas');cv.width=W;cv.height=H;c=cv.getContext('2d');return tl.dur;}
const prj=(x,y,z)=>{const v=V(x,y,z).project(cam);return [(v.x+1)*W/2,(1-v.y)*H/2];};
const star=(x,y,R,a,col)=>{c.save();c.translate(x,y);c.rotate(a);c.beginPath();for(let i=0;i<10;i++){const q=i%2?R*.5:R,t=-PI/2+i*PI/5;c.lineTo(Math.cos(t)*q,S(t)*q);}c.closePath();c.lineJoin='round';c.lineWidth=R*.42;c.strokeStyle='#FFFFFF';c.stroke();c.lineWidth=R*.12;c.strokeStyle=col;c.stroke();c.fillStyle=col;c.fill();c.restore();};
const puff=(x,y,k,d=1)=>{if(k<=0||k>=1)return;for(const q of[-1,1])for(let i=0;i<3;i++){const e=1-(1-k)**2,R=(26-i*5)*(1-k*.55)*d;c.globalAlpha=(1-k)*.85;c.fillStyle='#FFFFFF';c.beginPath();c.arc(x+q*(60+e*(70+i*42))*d,y-14-e*(10+i*13),R,0,7);c.fill();}c.globalAlpha=1;};
const HIT=[];
function fx(b,q){const dust=(b0,x=0,d=1)=>{const k=(b-b0)/.6;if(k>0&&k<1){const p=prj(x,0,.12);puff(p[0],p[1],k,d);}};
  // ジャンプの着地（踏み切り＋.68拍）・足ぶみ・回転の着地
  for(const w of tl.words){const x=w.b;if(w.w==='Jump!'||w.w==='dance!')dust(x+.68);if(w.w==='up!')dust(x+.68,0,.8);if(w.w==='Spin')dust(x+1.55);if(w.w==='Freeze!')dust(x);
    if(/STOMP|FEET/.test(w.cap)&&Number.isInteger(x))dust(x,(x%2?-.25:.25),.75);
    if(w.w==='Clap!'){const k=(b-x)/.45;if(k>=0&&k<1){const p=prj(me.p.x,.92,.8);c.strokeStyle='#FFFFFF';c.lineCap='round';for(let i=0;i<6;i++){const a=(i<3?0:PI)+(i%3-1)*.5,r0=105+70*k,r1=r0+46*(1-k);c.lineWidth=15*(1-k)+2;c.beginPath();c.moveTo(p[0]+Math.cos(a)*r0,p[1]+S(a)*r0);c.lineTo(p[0]+Math.cos(a)*r1,p[1]+S(a)*r1);c.stroke();}}}
    if(w.w==='Wake'){const k=b-x;if(k>=0&&k<1){const m=((x-(x>=68?68:32))%4)>=2?-1:1,p=prj(m*.5,1.98,0);c.font='700 112px Fredoka';c.textAlign='center';for(let i=0;i<2;i++){const e=cl(k*1.6-i*.35);if(e<=0)continue;c.globalAlpha=e<.75?1:(1-e)*4;c.lineWidth=16;c.lineJoin='round';c.strokeStyle='#FFFFFF';c.fillStyle='#4F7BD9';const X=p[0]+m*(i*78+e*26),Y=p[1]-i*62-e*34;c.strokeText('z',X,Y);c.fillText('z',X,Y);}c.globalAlpha=1;}}}
  // FREEZE: 星がぱっと出て、そのまま空中で止まる → ふわっと消える
  const z=fz(b);if(z){const v=b-z[0],k=1-(1-cl(v*2.2))**3,o=cl((z[1]-b)*3);[[-.95,2.05],[.98,1.62],[-1.12,1.32],[1.1,2.3],[-1.02,.62],[1.08,.78]].forEach(([x,y],i)=>{const p=prj(lerp(0,x,k),lerp(1.2,y,k),.1);c.globalAlpha=o;star(p[0],p[1],(i%2?26:36)*k,.3*(i%3-1)+(1-k)*3,['#54C7FF','#FFD93B','#FF7FB2'][i%3]);});c.globalAlpha=1;}}
function telop(b,t){let w=null;for(const x of tl.words)if(b>=x.b-.02)w=x;if(!w)return;const z=fz(b),n=tl.words[tl.words.indexOf(w)+1],end=z&&w.w==='Freeze!'?z[1]-.25:Math.min(w.b+(w.w==='dance!'?2.4:w.w==='morning!'?2.6:3),n?n.b:BEATS-.3);if(b>end)return;
  const u=(b-w.b)*.5,k=cl(u/.12),pop=k<1?.72+.36*S(k*PI*.62):1.02+.05*Math.exp(-(u-.12)*9)*Math.cos((u-.12)*34)-.02,o=n&&n.b<=end?1:cl((end-b)/.12);
  let fs=236;c.font=`700 ${fs}px Fredoka`;const ww=c.measureText(w.cap).width;fs=Math.min(fs,fs*880/ww);c.save();c.translate(W/2,338);c.scale(pop,pop*(z?1:1));c.globalAlpha=o;c.font=`700 ${fs}px Fredoka`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  c.strokeStyle='#3A2430';c.lineWidth=fs*.27;c.strokeText(w.cap,0,fs*.045);c.strokeStyle='#FFFFFF';c.lineWidth=fs*.17;c.strokeText(w.cap,0,0);c.strokeStyle='#3A2430';c.lineWidth=fs*.055;c.strokeText(w.cap,0,0);c.fillStyle=w.col;c.fillText(w.cap,0,0);c.restore();}
export function frame(t){const b=(t*tl.bpm/60)%BEATS,z=fz(b),q=pose(b);
  // まばたき（約2.7秒ごと。止まっている間も1回だけ）
  const bt=(t+1.1)%2.73;q.blink=bt<.12&&!['laugh','sleep'].includes(q.face)?1:0;const mo=mouth(t);if(mo)q.mouth=mo;
  let sw=1;for(const[a,e]of FZ){if(b>=a&&b<e)sw=1-ez((b-a)*4);else if(b>=e&&b<e+.6)sw=ez((b-e)/.6);}
  me.set(q);gd.set(b,sw,BEATS);
  // カメラ: 固定＋FREEZEでゆっくり寄る（最初と最後は同じ位置）
  let push=0;for(const[a,e]of FZ){if(b>=a&&b<e)push=ez((b-a)/(e-a)*1.1);else if(b>=e&&b<e+3)push=1-ez((b-e)/3);}const d=9.35-1.0*push;cam.position.set(0,1.62-.05*push,d);cam.lookAt(0,1.34-.1*push,0);cam.updateMatrixWorld();cam.updateProjectionMatrix();
  const g=c.createLinearGradient(0,0,0,1150);g.addColorStop(0,'#58BDF5');g.addColorStop(.7,'#B5E4FF');g.addColorStop(1,'#E4F6FF');c.globalAlpha=1;c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='rgba(255,247,205,.55)';c.beginPath();c.arc(905,205,135,0,7);c.fill();c.fillStyle='#FFE56B';c.beginPath();c.arc(905,205,94,0,7);c.fill();
  r.render(s,cam);c.drawImage(r.domElement,0,0);fx(b,q);telop(b,t);return cv.toDataURL('image/jpeg',.93);}
export const probe=t=>{const b=(t*tl.bpm/60)%BEATS,q=pose(b);return {b,q,mo:mouth(t)};};
