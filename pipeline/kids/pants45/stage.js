// 「Sleepy Pants」45秒（ループ）。4体が横一列でおどり、自分の番の子だけ真ん中の前へ出る。wide=横・tall=縦。拍の表 tl.json だけを見て、動き・口・テロップ・カメラを決める
import {T,animal,light,renderer,cl,lerp,PI,V,LINE} from '/friends.js';
import {Anim} from '/anim.js'; import {keys} from '/pants45/moves.js'; import {garden} from '/garden.js';
let W,H,L;const S=Math.sin,ez=k=>{k=cl(k);return k*k*(3-2*k);},eo=k=>1-(1-cl(k))**3;let tl,r,s,cam,gd,cv,c,BEATS,FZ,ME;
// ならび: 小さい子を外、主役の Dozo とうさぎを真ん中に [名前,x,z,動きの遅れ(拍)]
const LAY={wide:{W:1920,H:1080,CAST:[['waddo',-2.95,.1,.04],['dozo',-1.02,-.1,0],['hoppo',1.02,-.1,.02],['ribbo',2.95,.1,.05]],front:1.7,d:11.3,y:2.7,ly:1.62,push:1.1,zoom:.9,cy:640,ty:168,fs:178,one:1,gap:.5},
 tall:{W:1080,H:1920,CAST:[['waddo',-2.02,.35,.04],['dozo',-.7,-.25,0],['hoppo',.7,-.25,.02],['ribbo',2.02,.35,.05]],front:2.1,d:20.6,y:4.6,ly:2.4,push:1.3,zoom:1.7,gap:.42,cy:1120,ty:330,fs:230}};
// 番: [出はじめ,着く,もどりはじめ,もどり終わり]
const SOLO={hoppo:[34,38],waddo:[38,42],ribbo:[42,46]},MOVE={hoppo:[33.9,35.7,38,39.5],waddo:[37.9,39.4,42,43.5],ribbo:[41.9,43.4,46,47.5],dozo:[45.9,47.9,56.35,57.8]},SL=[47.6,55.6];
const fz=b=>FZ.find(z=>b>=z[0]&&b<z[1]);
const pose=(m,b0)=>{const b=(b0-m.lag+BEATS)%BEATS,z=fz(b0),q=m.an.final(z?Math.max(b,z[0]):b,z?0:1);if(z&&m.n==='waddo'){const v=b0-z[0],t=cl((v-2.2)/.5)*cl((5.2-v)/.5);q.rz+=.05*t*S(v*13);q.x+=.02*t*S(v*13);if(t>.3)q.face='surprise';}return q;};
// だれが歌っているか
const sings=(w,n)=>{const b=w.b;for(const k in SOLO)if(b>=SOLO[k][0]&&b<SOLO[k][1])return b<SOLO[k][0]+2||k===n;if(b>=46&&b<57)return n!=='dozo';return true;};
export function mouth(t,n){const w=tl.words.find(w=>t>=w.on-.03&&t<w.off);if(!w||!sings(w,n))return null;const k=(t-w.on)/(w.off-w.on);if(w.w==='shake'||w.w==='Shake')return k<.75?'a':'e';if(w.m==='A'||w.m==='o')return k>.82?(w.m==='A'?'a':'o'):w.m==='o'?'O':'A';return k>.85?'grin':w.m;}
export async function init(x,mode='tall'){tl=x;L=LAY[mode];({W,H}=L);LINE.res.set(W,H);BEATS=tl.beats;FZ=tl.freeze;const f=new FontFace('Fredoka','url(/fredoka.woff2)',{weight:'700'});await f.load();document.fonts.add(f);
  r=renderer(W,H);r.setPixelRatio(1);s=new T.Scene();s.fog=new T.Fog('#CDEBFF',15+L.d-11.3,40+L.d-11.3);light(s,{r:6});gd=garden(s,{wide:1});gd.pico.visible=false;(L.one?[[-4.6,1.7],[4.7,1.6],[-3.6,2.7],[3.7,2.8]]:[[-2.5,3.4],[2.5,3.2],[-1.9,5.6],[1.9,5.4]]).forEach(([x,z],i)=>gd.fl[6+i][0].position.set(x,0,z));ME=L.CAST.map(([n,x,z,lag])=>{const a=animal(n);const g=new T.Group();g.add(a.o);g.position.set(x,0,z);s.add(g);return {n,a,g,x,z,lag,an:new Anim(keys(n,x),BEATS)};});cam=new T.PerspectiveCamera(30,W/H,2.5,80);cv=document.createElement('canvas');cv.width=W;cv.height=H;c=cv.getContext('2d');return tl.dur;}
const prj=v=>{v=v.clone().project(cam);return [(v.x+1)*W/2,(1-v.y)*H/2];};
const star=(x,y,R,a,col)=>{c.save();c.translate(x,y);c.rotate(a);c.beginPath();for(let i=0;i<10;i++){const q=i%2?R*.5:R,t=-PI/2+i*PI/5;c.lineTo(Math.cos(t)*q,S(t)*q);}c.closePath();c.lineJoin='round';c.lineWidth=R*.42;c.strokeStyle='#FFFFFF';c.stroke();c.lineWidth=R*.12;c.strokeStyle=col;c.stroke();c.fillStyle=col;c.fill();c.restore();};
const puff=(x,y,k,d=1)=>{if(k<=0||k>=1)return;for(const q of[-1,1])for(let i=0;i<3;i++){const e=1-(1-k)**2,R=(20-i*4)*(1-k*.55)*d;c.globalAlpha=(1-k)*.85;c.fillStyle='#FFFFFF';c.beginPath();c.arc(x+q*(46+e*(52+i*30))*d,y-10-e*(8+i*10),R,0,7);c.fill();}c.globalAlpha=1;};
const lines=(k,cx,cy,col='#FFFFFF')=>{if(k<=0||k>=1)return;const a=k<.12?k/.12:1-ez((k-.35)/.65);c.save();c.globalAlpha=.9*a;c.fillStyle=col;for(let i=0;i<46;i++){const h=(i*.61803)%1,t=(i+h*.6)/46*PI*2,w=.012+.022*((i*.377)%1),r0=(620+330*((i*.7549)%1))*(1+.25*k),R=1700;c.beginPath();c.moveTo(cx+Math.cos(t)*r0,cy+S(t)*r0*1.25);c.lineTo(cx+Math.cos(t-w)*R,cy+S(t-w)*R);c.lineTo(cx+Math.cos(t+w)*R,cy+S(t+w)*R);c.fill();}c.restore();};
const drop=(x,y,R)=>{c.save();c.translate(x,y);c.beginPath();c.moveTo(0,-R*1.5);c.bezierCurveTo(R*.5,-R*.6,R,-R*.1,R,R*.35);c.arc(0,R*.35,R,0,PI);c.bezierCurveTo(-R,-R*.1,-R*.5,-R*.6,0,-R*1.5);c.fillStyle='#BDEBFF';c.fill();c.lineWidth=4;c.strokeStyle='#2C5F8A';c.stroke();c.restore();};
const NOTE=(x,y,k,col,a)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(k,k);for(const[w,cc]of[[20,'#FFFFFF'],[8,col]]){c.strokeStyle=c.fillStyle=cc;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(12,0);c.lineTo(12,-62);c.quadraticCurveTo(34,-52,34,-30);c.stroke();c.beginPath();c.ellipse(0,0,15,11,-.35,0,7);c.fill();c.stroke();}c.restore();};
const headPt=(m,x,y,z)=>prj(m.a.head.localToWorld(V(x,y,z)));
function fx(b){const foot=(m,b0,d=1)=>{const k=(b-b0)/.55;if(k>0&&k<1){const p=prj(V(m.g.position.x,0,m.g.position.z+.12));puff(p[0],p[1],k,d);}},get=n=>ME.find(m=>m.n===n);
  for(const w of tl.words){const x=w.b;if(w.w==='pants!')for(const m of ME)foot(m,x+.62,.9);if(w.w==='dance!')for(const m of ME)foot(m,x+.7,.8);if(w.w==='hop')foot(get('hoppo'),x,.8);if(w.w==='boing')foot(get('ribbo'),x,1);
    if(w.w==='pants!'){const k=(b-x)/1.1;if(k>0&&k<1)for(const m of ME){const p=prj(V(m.x,.5*m.a.P.size,m.z));for(let i=0;i<4;i++){const a=PI*(1.12+.253*i),e=1-(1-k)**3,R=(150+70*(i%2))*e*m.a.P.size;c.globalAlpha=1-k**3;star(p[0]+Math.cos(a)*R*1.2,p[1]+S(a)*R,17*(1-k*.4),a+k*3,m.a.P.star==='#FFFFFF'?m.a.P.pants:m.a.P.star);}}c.globalAlpha=1;}
    if(w.w==='na'&&w.cap){for(let i=0;i<3;i++){const k=(b-x-i*.8)/2.6;if(k>0&&k<1){const sd=(i+x/4)%2?1:-1,X=W/2+sd*(W*.42+S(k*6+i)*40),Y=L.cy+(L.one?80:-190)-k*420-i*30;c.globalAlpha=cl(k*6)*cl((1-k)*3);NOTE(X,Y,1.15,['#FF7FB2','#54C7FF','#FF9A3C'][i],.2*S(k*8+i));}}c.globalAlpha=1;}
    if(w.w==='freeze!')lines((b-x+.06)/1.1,W/2,L.cy);}
  // zzz と 鼻ちょうちん
  if(b>SL[0]&&b<SL[1]){const m=get('dozo'),u=b-SL[0],a0=cl(u*2)*cl((SL[1]-b)*4),h=headPt(m,-.3,.5,0),g=cl(u/8),R=(12+58*g)*(1+.14*S(u*PI)),p=headPt(m,-.06,-.12,.66);c.globalAlpha=a0;c.save();c.translate(p[0]+R*.7,p[1]+R*.6);c.beginPath();c.arc(0,0,R,0,7);c.fillStyle='rgba(190,235,255,.78)';c.fill();c.lineWidth=4;c.strokeStyle='#2C5F8A';c.stroke();c.fillStyle='#FFFFFF';c.beginPath();c.ellipse(-R*.38,-R*.38,R*.17,R*.28,.7,0,7);c.fill();c.restore();
    c.font='700 92px Fredoka';c.textAlign='center';c.textBaseline='alphabetic';for(let i=0;i<3;i++){const e=(u*.36+i/3)%1,a=cl(e*5)*cl((1-e)*3)*a0;c.globalAlpha=a;c.save();c.translate(h[0]-20-e*110+S(e*9)*14,h[1]-6-e*160);c.scale(.6+.6*e,.6+.6*e);c.lineWidth=18;c.lineJoin='round';c.strokeStyle='#2C3F8A';c.strokeText('z',0,0);c.fillStyle='#FFFFFF';c.fillText('z',0,0);c.restore();}c.globalAlpha=1;}
  lines((b-SL[1]+.02)/1.0,W/2,L.cy,'#FFF7C9');
  const z=fz(b);if(z){const v=b-z[0],k=eo(v*2.2),o=cl((z[1]-b)*3);const g=c.createRadialGradient(W/2,L.cy,Math.max(H*.34,W*.42),W/2,L.cy,Math.hypot(W,H)*.56);g.addColorStop(0,'rgba(190,238,255,0)');g.addColorStop(1,'rgba(214,246,255,.92)');c.globalAlpha=k*o;c.fillStyle=g;c.fillRect(0,0,W,H);
    [[.07,.43],[.93,.4],[.06,.7],[.94,.7],[.2,.33],[.8,.32]].forEach(([x,y],i)=>{x*=W;y*=H;if(!L.one&&(i===2||i===3))y+=H*.1;c.globalAlpha=o;star(lerp(W/2,x,k),lerp(L.cy,y,k),(i%2?24:34)*k,.3*(i%3-1)+(1-k)*3,['#54C7FF','#FFD93B','#FF7FB2'][i%3]);});c.globalAlpha=1;
    const w=(v-2.4)/2.4;if(w>0&&w<1){const p=headPt(get('waddo'),-.52,.16,.3);drop(p[0]-10,p[1]+40*w,18*cl(w*6));}}}
let CAPS=null;function telop(b){CAPS??=tl.words.filter(x=>x.cap);let w=null;for(const x of CAPS)if(b>=x.b-.02)w=x;if(!w)return;const n=CAPS[CAPS.indexOf(w)+1],z=fz(b),end=z?z[1]-.25:Math.min(w.b+3,n?n.b:BEATS-.3);if(b>end)return;
  const u=(b-w.b)*.5,k=cl(u/.12),pop=k<1?.72+.36*S(k*PI*.62):1.02+.05*Math.exp(-(u-.12)*9)*Math.cos((u-.12)*34)-.02,o=n&&n.b<=end?1:cl((end-b)/.12);
  const T2=w.cap.split(' '),Q=L.one?[w.cap]:T2.length>2?[T2.slice(0,-1).join(' '),T2.at(-1)]:T2.length===2&&w.cap.length>9?T2:[w.cap];let fs=L.fs;c.font=`700 ${fs}px Fredoka`;const ww=Math.max(...Q.map(q=>c.measureText(q).width));fs=Math.min(Q.length>1?200:fs,fs*(W-180)/ww);c.save();c.translate(W/2,L.ty);c.rotate(CAPS.indexOf(w)%2?.035:-.035);c.scale(pop,pop);c.globalAlpha=o;c.font=`700 ${fs}px Fredoka`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  for(const[st,lw,dy]of[['#3A2430',.27,.045],['#FFFFFF',.17,0],['#3A2430',.055,0]])Q.forEach((q,i)=>{const y=(i-(Q.length-1)/2)*fs*.95;c.strokeStyle=st;c.lineWidth=fs*lw;c.strokeText(q,0,y+fs*dy);});Q.forEach((q,i)=>{c.fillStyle=w.col;c.fillText(q,0,(i-(Q.length-1)/2)*fs*.95);});c.restore();}
// 自分の番: 2回ぴょんぴょんして真ん中の前へ → おどる → 2回とんで列へもどる（Dozo は眠くてとぼとぼ歩く）
function place(m,q,b){const[a0,a1,z0,z1]=MOVE[m.n],on=b<z0,u=on?cl((b-a0)/(a1-a0)):cl((b-z0)/(z1-z0)),n=2,f=u*n,h=Math.floor(f),e=f-h,air=cl((e-.16)/.68),st=u>=1?1:(h+ez(air))/n,k=on?st:1-st,mv=u>0&&u<1,dir=Math.sign(-m.x)*(on?1:-1),slow=m.n==='dozo'&&on;
  let y=0;if(mv&&!slow){y=.34*S(PI*air);q.sq+=.16*(1-S(PI*cl(e*1.0)))-.07*S(PI*air);q.y-=.06*(1-S(PI*e));q.ry+=.42*dir*S(PI*u);q.rz-=.1*dir*S(PI*air);}
  if(slow&&mv){q.ry+=.4*dir*S(PI*u);q.rz+=.09*S(u*PI*4)*S(PI*u);for(const[s,ft]of[[1,'fL'],[-1,'fR']])q[ft]=[q[ft][0],q[ft][1]+.1*Math.max(0,s*S(u*PI*4)),...q[ft].slice(2)];}
  const kk=slow&&mv?ez(u):k,inn=m.n==='dozo'||m.n==='hoppo',o1=cl((b-34.6)/.8),o2=cl((b-56.6)/.8),sp=inn?1+L.gap*(ez(o1)-ez(o2)):1;if(inn&&!mv&&u!==1||inn&&!mv&&!on)y+=.16*(S(PI*o1)+S(PI*o2));m.g.position.set(lerp(m.x*sp,0,kk),y,lerp(m.z,L.front,kk));m.a.set(q);}
const mx=(b,a,e,i=.5,o=.5)=>ez((b-a)/i)*(1-ez((b-e)/o));
export function frame(t){const b=(t*tl.bpm/60)%BEATS;
  for(const[i,m]of ME.entries()){const q=pose(m,b),bt=(t+1.1+i*.71)%2.73;q.blink=bt<.12&&['smile','pose','normal'].includes(q.face)?1:0;const mo=mouth(t,m.n);if(mo)q.mouth=mo;
    place(m,q,b);}
  let sw=1;for(const[a,e]of FZ){if(b>=a&&b<e)sw=1-ez((b-a)*4);else if(b>=e&&b<e+.6)sw=ez((b-e)/.6);}gd.set(b,sw,BEATS);
  let push=0;for(const[a,e]of FZ){if(b>=a-.1&&b<e)push=.6*eo((b-a+.1)/.45)+.4*ez((b-a)/(e-a));else if(b>=e&&b<e+1)push=1-ez(b-e);}
  const zm=mx(b,34.2,56.6,1.6,1.4),d=L.d-L.push*push-L.zoom*zm;cam.position.set(0,L.y,d);cam.lookAt(0,L.ly+(L.one?.34:0)*zm,0);cam.updateMatrixWorld();cam.updateProjectionMatrix();
  const g=c.createLinearGradient(0,0,0,H*.6);g.addColorStop(0,'#58BDF5');g.addColorStop(.7,'#B5E4FF');g.addColorStop(1,'#E4F6FF');c.globalAlpha=1;c.fillStyle=g;c.fillRect(0,0,W,H);
  r.render(s,cam);c.drawImage(r.domElement,0,0);fx(b);telop(b);return cv.toDataURL('image/jpeg',.93);}
export const probe=t=>{const b=(t*tl.bpm/60)%BEATS,o={b};for(const m of ME)o[m.n]={q:pose(m,b),mo:mouth(t,m.n)};return o;};
