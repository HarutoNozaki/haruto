// 「Boom Boom Freeze」45秒（縦 1080x1920・ループ）。拍の表 tl.json だけを見て、動き・口・テロップ・カメラを決める
import {T,tanuki,light,renderer,cl,lerp,PI,V} from '/tanuki.js';
import {Anim} from '/anim.js'; import * as M from '/choreo.js'; import {garden} from '/garden.js';
const W=1080,H=1920,S=Math.sin,ez=k=>{k=cl(k);return k*k*(3-2*k);},eo=k=>1-(1-cl(k))**3;let tl,r,s,cam,me,gd,cv,c,BEATS,FZ,AN;
const KEYS=[...M.intro(0),...M.drum(4),...M.wiggle(8),...M.round(10),...M.count(12),...M.hold(15,5),...M.drum(20),...M.hops(24),...M.round(26),...M.count(28),...M.birdHold(31),...M.drum(36),...M.stomps(40),...M.round(42),...M.count(44),...M.doze(50),...M.drum(60),...M.wiggle(64),...M.round(66),...M.drum(68),...M.hops(72),...M.round(74),...M.drum(76),...M.stomps(80),...M.round(82),...M.count(84)];
const SPINS=[10,26,42,66,74,82],SL=[50,58],BIRD=[31.7,33.1,35.9,37.5];
const fz=b=>FZ.find(z=>b>=z[0]&&b<z[1]);
export function pose(b){const z=fz(b),q=AN.final(b,z?0:1);if(z){const v=b-z[0],n=z[1]-z[0],t=cl((v-(n-1.7))/.4)*cl((n-.35-v)/.3);q.x+=.012*t*S(v*31);q.rz+=.012*t*S(v*27);}return q;}
// 口: 歌の声が出ている間だけ、その母音の形で開く
export function mouth(t){const bt=t*tl.bpm/60;if(bt>=SL[0]&&bt<SL[1])return null;const w=tl.words.find(w=>t>=w.on-.03&&t<w.off);if(!w){const n=tl.words.find(w=>w.on-w.pre<=t&&t<w.on);return n?(/^[wmbp]/i.test(n.w)?'m':'e'):null;}const k=(t-w.on)/(w.off-w.on);if(w.m==='A'||w.m==='o')return k>.82?(w.m==='A'?'a':'o'):w.m==='o'?'O':'A';return k>.85?'grin':w.m;}
export async function init(x){tl=x;BEATS=tl.beats;FZ=tl.freeze;const f=new FontFace('Fredoka','url(/fredoka.woff2)',{weight:'700'});await f.load();document.fonts.add(f);
  r=renderer(W,H);r.setPixelRatio(1);s=new T.Scene();s.fog=new T.Fog('#CDEBFF',11,34);light(s,{r:3.6});AN=new Anim(KEYS,BEATS);me=tanuki();gd=garden(s);s.add(me.o);cam=new T.PerspectiveCamera(30,W/H,.1,80);cv=document.createElement('canvas');cv.width=W;cv.height=H;c=cv.getContext('2d');return tl.dur;}
const prj=(x,y,z)=>{const v=V(x,y,z).project(cam);return [(v.x+1)*W/2,(1-v.y)*H/2];};
const star=(x,y,R,a,col)=>{c.save();c.translate(x,y);c.rotate(a);c.beginPath();for(let i=0;i<10;i++){const q=i%2?R*.5:R,t=-PI/2+i*PI/5;c.lineTo(Math.cos(t)*q,S(t)*q);}c.closePath();c.lineJoin='round';c.lineWidth=R*.42;c.strokeStyle='#FFFFFF';c.stroke();c.lineWidth=R*.12;c.strokeStyle=col;c.stroke();c.fillStyle=col;c.fill();c.restore();};
const puff=(x,y,k,d=1)=>{if(k<=0||k>=1)return;for(const q of[-1,1])for(let i=0;i<3;i++){const e=1-(1-k)**2,R=(26-i*5)*(1-k*.55)*d;c.globalAlpha=(1-k)*.85;c.fillStyle='#FFFFFF';c.beginPath();c.arc(x+q*(60+e*(70+i*42))*d,y-14-e*(10+i*13),R,0,7);c.fill();}c.globalAlpha=1;};
// 集中線（ふちから中心へ。画面のまん中はあける）
const lines=(k,cx,cy,col='#FFFFFF')=>{if(k<=0||k>=1)return;const a=k<.12?k/.12:1-ez((k-.35)/.65);c.save();c.globalAlpha=.9*a;c.fillStyle=col;for(let i=0;i<46;i++){const h=(i*.61803)%1,t=(i+h*.6)/46*PI*2,w=.012+.022*((i*.377)%1),r0=(560+330*((i*.7549)%1))*(1+.25*k),R=1700;c.beginPath();c.moveTo(cx+Math.cos(t)*r0,cy+S(t)*r0*1.25);c.lineTo(cx+Math.cos(t-w)*R,cy+S(t-w)*R);c.lineTo(cx+Math.cos(t+w)*R,cy+S(t+w)*R);c.fill();}c.restore();};
// 手の残像: 速く動いたときだけ、手のうしろに先細りの線を3本
function swoosh(b){const df=tl.bpm/60/30,n=8;for(const m of['hL','hR']){const L=[];for(let i=0;i<=n;i++)L.push(prj(...pose(b-i*df*.5)[m]));const sp=Math.hypot(L[0][0]-L[3][0],L[0][1]-L[3][1]),a=cl((sp-95)/90);if(a<=0)continue;c.save();c.lineCap='round';c.strokeStyle='#FFFFFF';for(const[o,st,w]of[[-34,2,9],[0,3,13],[34,2,9]])for(let i=st;i<n;i++){const p=L[i],q=L[i+1],r0=L[i-1],nx=q[1]-r0[1],ny=r0[0]-q[0],l=Math.hypot(nx,ny)||1,x2=q[1]-(L[i+2]??p)[1]||nx,f=(1-(i-st)/(n-st));c.globalAlpha=.95*a*f;c.lineWidth=w*f+1;const e=o*(1-i/n*.5),g=o*(1-(i+1)/n*.5);c.beginPath();c.moveTo(p[0]+nx/l*e,p[1]+ny/l*e);c.lineTo(q[0]+nx/l*g,q[1]+ny/l*g);c.stroke();}c.restore();}}
const headPt=(x,y,z)=>{const v=me.head.localToWorld(V(x,y,z));return prj(v.x,v.y,v.z);};
const drop=(x,y,R,a)=>{c.save();c.translate(x,y);c.rotate(a);c.beginPath();c.moveTo(0,-R*1.5);c.bezierCurveTo(R*.5,-R*.6,R,-R*.1,R,R*.35);c.arc(0,R*.35,R,0,PI);c.bezierCurveTo(-R,-R*.1,-R*.5,-R*.6,0,-R*1.5);c.fillStyle='#BDEBFF';c.fill();c.lineWidth=5;c.strokeStyle='#2C5F8A';c.stroke();c.fillStyle='#FFFFFF';c.beginPath();c.ellipse(-R*.35,R*.2,R*.18,R*.36,.3,0,7);c.fill();c.restore();};
const boom=(b,b0,x,y,R,col)=>{const k=(b-b0)/.55;if(k<=0||k>=1)return;const e=1-(1-k)**3;for(let i=0;i<5;i++){const a=-PI*(.12+.19*i);c.globalAlpha=1-k**3;star(x+Math.cos(a)*R*e,y+S(a)*R*e*.7,24*(1-k*.5),a+k*3,col);}c.globalAlpha=1;};
const bubble=(p,R,m)=>{c.save();c.translate(p[0]+m*R*.72,p[1]+R*.62);c.beginPath();c.arc(0,0,R,0,7);c.fillStyle='rgba(190,235,255,.72)';c.fill();c.lineWidth=5;c.strokeStyle='#2C5F8A';c.stroke();c.fillStyle='#FFFFFF';c.beginPath();c.ellipse(-R*.38,-R*.38,R*.17,R*.28,.7,0,7);c.fill();c.restore();};
const ring=(p,k,r0,w)=>{for(let i=0;i<8;i++){const a=(i<4?0:PI)+(i%4-1.5)*.36,a0=r0+80*k,a1=a0+64*(1-k);for(const[lw,cc]of[[24,'#4A2416'],[13,'#FFF27A']]){c.strokeStyle=cc;c.lineCap='round';c.lineWidth=(lw*(1-k)+1)*w;c.beginPath();c.moveTo(p[0]+Math.cos(a)*a0,p[1]+S(a)*a0);c.lineTo(p[0]+Math.cos(a)*a1,p[1]+S(a)*a1);c.stroke();}}};
function fx(b,q){const dust=(b0,x=0,d=1)=>{const k=(b-b0)/.55;if(k>0&&k<1){const p=prj(x,0,.12);puff(p[0],p[1],k,d);}};
  for(const w of tl.words){const x=w.b;if(w.w==='jum'||w.w==='dance!'){dust(x-.06,0,.7);dust(x+.7);}if(w.w==='round')dust(x+.98);if(w.w==='Freeze!'){dust(x,0,1.1);lines((b-x+.06)/1.1,W/2,1010);}
    if(w.w==='stom'){const m=x%2?.4:-.4,p=prj(m,0,.2);dust(x,m,1.05);boom(b,x,p[0],p[1]-20,220,'#FFD93B');}
    if(w.w==='boom'){const k=(b-x)/.45,v=me.o.children[0];if(k>=0&&k<1)ring(prj(q.x,.76+q.y,.62),k,200,1);}}
  // いねむり: 鼻ちょうちんがどんどん大きくなる・zzz → 58拍で パチン
  const u=b-SL[0];if(b>SL[0]+.5&&b<SL[1]){const g=cl((u-.5)/7.2),R=(24+130*g)*(1+.13*S(u*PI)),p=headPt(-.05,-.12,.7);bubble(p,R,1);const h=headPt(.42,.52,0);c.font='700 124px Fredoka';c.textAlign='center';c.textBaseline='alphabetic';for(let i=0;i<3;i++){const e=((u*.36+i/3)%1),a=cl(e*5)*cl((1-e)*3)*cl(u-.5);c.globalAlpha=a;const X=h[0]+30+e*150+S(e*9)*18,Y=h[1]-10-e*210;c.save();c.translate(X,Y);c.scale(.6+.6*e,.6+.6*e);c.lineWidth=22;c.lineJoin='round';c.strokeStyle='#2C3F8A';c.strokeText('z',0,0);c.fillStyle='#FFFFFF';c.fillText('z',0,0);c.restore();}c.globalAlpha=1;}
  {lines((b-SL[1]+.02)/1.0,W/2,1010,'#FFF7C9');dust(SL[1]-.06,0,.8);dust(SL[1]+.7);}
  // FREEZE: こおった感じのふち・止まった星・がまんの汗
  const z=fz(b);if(z){const v=b-z[0],n=z[1]-z[0],k=eo(v*2.2),o=cl((z[1]-b)*3);const g=c.createRadialGradient(W/2,1000,620,W/2,1000,1240);g.addColorStop(0,'rgba(190,238,255,0)');g.addColorStop(1,'rgba(214,246,255,.92)');c.globalAlpha=k*o;c.fillStyle=g;c.fillRect(0,0,W,H);
    [[-1.12,1.95],[1.18,1.18],[-1.2,1.3],[1.02,2.18],[-1.08,.35],[1.12,.5]].forEach(([x,y],i)=>{const p=prj(lerp(0,x,k),lerp(1.2,y,k),.1);c.globalAlpha=o;star(p[0],p[1],(i%2?26:38)*k,.3*(i%3-1)+(1-k)*3,['#54C7FF','#FFD93B','#FF7FB2'][i%3]);});c.globalAlpha=1;
    const w=z[0]>40?0:(v-(n-1.7))/1.4;if(w>0&&w<1){const p=headPt(-.5,.12,.3);drop(p[0]-14,p[1]+50*w,27*cl(w*6),.15);}}}
let CAPS=null;function telop(b,t){CAPS??=tl.words.filter(x=>x.cap);let w=null;for(const x of CAPS)if(b>=x.b-.02)w=x;if(!w)return;const z=fz(b),n=CAPS[CAPS.indexOf(w)+1],end=z&&w.w==='Freeze!'?(w.b===31?32.9:z[1]-.25):Math.min(w.b+(w.w==='Freeze!'?0:w.w==='dance!'?2.4:w.w==='Wake'?3.4:w.cap==='TUMBO!'&&w.b===58?1.7:3),n?n.b:BEATS-.3);if(b>end)return;
  const u=(b-w.b)*.5,k=cl(u/.12),pop=k<1?.72+.36*S(k*PI*.62):1.02+.05*Math.exp(-(u-.12)*9)*Math.cos((u-.12)*34)-.02,o=n&&n.b<=end?1:cl((end-b)/.12);
  let fs=/^\d$/.test(w.cap)?400:236;c.font=`700 ${fs}px Fredoka`;const ww=c.measureText(w.cap).width;fs=Math.min(fs,fs*880/ww);c.save();c.translate(W/2,330);c.rotate((w.b*2)%2?.04:-.04);c.scale(pop,pop);c.globalAlpha=o;c.font=`700 ${fs}px Fredoka`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
  c.strokeStyle='#3A2430';c.lineWidth=fs*.27;c.strokeText(w.cap,0,fs*.045);c.strokeStyle='#FFFFFF';c.lineWidth=fs*.17;c.strokeText(w.cap,0,0);c.strokeStyle='#3A2430';c.lineWidth=fs*.055;c.strokeText(w.cap,0,0);c.fillStyle=w.col;c.fillText(w.cap,0,0);c.restore();}
// 小鳥 Pico: 2回目の FREEZE で頭にのってくる → 次のサビでさくへ帰る
let P0=null;function bird(b){const p=gd.pico,[a,l,e,h]=BIRD;P0??=p.position.clone();if(b<a||b>h){p.position.x=P0.x;p.position.z=P0.z;p.scale.setScalar(1);p.rotation.y=0;if(b>SL[0]+1.5&&b<SL[1]+2){const h=Math.abs(S(b*PI)),k=b>64?1:.55;p.position.y=P0.y+.2*h*k;p.pose(.18*(1-h),h*1.5*k,.12*S(b*PI));}return;}me.o.updateMatrixWorld(true);const top=me.head.localToWorld(V(.02,.575,.12)),k=b<l?ez((b-a)/(l-a)):b<e?1:1-ez((b-e)/(h-e)),f=b<l||b>e;
  p.position.set(lerp(P0.x,top.x,k),lerp(P0.y,top.y,k)+.45*S(PI*k)*(f?1:0),lerp(P0.z,top.z,k));p.scale.setScalar(lerp(1,.82,k));const fl=f?Math.abs(S(b*17)):0;p.pose(0,f?fl*1.5:.15+.5*Math.max(0,S(b*PI*2)),f?0:.18*S(b*PI));}
export function frame(t){const b=(t*tl.bpm/60)%BEATS,z=fz(b),q=pose(b);
  // まばたき（約2.7秒ごと。止まっている間も1回だけ）
  const bt=(t+1.1)%2.73;q.blink=bt<.12&&['smile','pose','normal'].includes(q.face)?1:0;const mo=mouth(t);if(mo)q.mouth=mo;
  let sw=1;for(const[a,e]of FZ){if(b>=a&&b<e)sw=1-ez((b-a)*4);else if(b>=e&&b<e+.6)sw=ez((b-e)/.6);}
  me.set(q);gd.set(b,sw,BEATS);bird(b);
  // カメラ: ふだんは固定。FREEZE でグッと寄る・足ぶみで小さくゆれる
  let push=0,sh=0;for(const[a,e]of FZ){if(b>=a-.1&&b<e)push=.62*eo((b-a+.1)/.45)+.38*ez((b-a)/(e-a));else if(b>=e&&b<e+1)push=1-ez(b-e);}if(b>=SL[0]&&b<SL[1]+.6)push=Math.max(push,b<SL[1]?.35+.65*ez((b-SL[0]-1)/7):1-ez((b-SL[1])/.6));for(const w of tl.words)if((w.w==='stom'||w.w==='boom')&&b>=w.b&&b<w.b+.5)sh=(w.w==='boom'?.016:.035)*Math.exp(-(b-w.b)*7)*S((b-w.b)*34);
  const d=9.3-1.15*push;cam.position.set(0,1.62-.05*push+sh,d);cam.lookAt(0,1.33-.06*push+sh,0);cam.updateMatrixWorld();cam.updateProjectionMatrix();
  const g=c.createLinearGradient(0,0,0,1150);g.addColorStop(0,'#58BDF5');g.addColorStop(.7,'#B5E4FF');g.addColorStop(1,'#E4F6FF');c.globalAlpha=1;c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='rgba(255,247,205,.55)';c.beginPath();c.arc(905,205,135,0,7);c.fill();c.fillStyle='#FFE56B';c.beginPath();c.arc(905,205,94,0,7);c.fill();
  r.render(s,cam);c.drawImage(r.domElement,0,0);if(!z&&!q.spinning&&!SPINS.some(o=>b>o+.05&&b<o+1.1)&&!(b>SL[0]-.5&&b<SL[1]))swoosh(b);fx(b,q);telop(b,t);return cv.toDataURL('image/jpeg',.93);}
export const probe=t=>{const b=(t*tl.bpm/60)%BEATS,q=pose(b);return {b,q,mo:mouth(t)};};
