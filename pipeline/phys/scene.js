import * as T from 'three'; import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
const W=1920,H=1080; let D,TL,R3,scene,cam,sun,cv,g; const upd=[];
const grad=(()=>{const d=new Uint8Array([150,205,255]);const t=new T.DataTexture(d,3,1,T.RedFormat);t.minFilter=t.magFilter=T.NearestFilter;t.needsUpdate=true;return t;})();
const toon=(c,o={})=>new T.MeshToonMaterial({color:c,gradientMap:grad,...o});
const olMat=(w,c=0x2b2338)=>new T.ShaderMaterial({side:T.BackSide,uniforms:{w:{value:w},c:{value:new T.Color(c)}},vertexShader:'uniform float w;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);float d=clamp(-p.z,2.,40.);p.xyz+=n*w*d*.1;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);}'});
const OL=olMat(.016);
const mesh=(geo,mat,o={})=>{const m=new T.Mesh(geo,mat);m.castShadow=o.cast??true;m.receiveShadow=o.recv??true;if(o.ol!==false){const e=new T.Mesh(geo,OL);e.castShadow=false;m.add(e);}if(o.p)m.position.set(...o.p);if(o.r)m.rotation.set(...o.r);if(o.s)m.scale.set(...o.s);return m;};
const rbox=(x,y,z,r=.06)=>new RoundedBoxGeometry(x,y,z,3,r); const G=(...a)=>{const q=new T.Group();a.forEach(m=>q.add(m));return q;};
const texCanvas=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t;};
let sd=11;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647;};
// ---------- 町
function town(){
  const sky=new T.Mesh(new T.SphereGeometry(240,32,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 v;void main(){float t=clamp(v.y*1.7,0.,1.);gl_FragColor=vec4(mix(vec3(.80,.93,1.),vec3(.25,.60,.95),t),1.);}'}));scene.add(sky);
  const road=mesh(new T.PlaneGeometry(300,8.2),toon(0x6d7480),{ol:false,cast:false,r:[-Math.PI/2,0,0],p:[0,.005,0]});scene.add(road);
  scene.add(mesh(new T.PlaneGeometry(400,300),toon(0x93c47d),{ol:false,cast:false,r:[-Math.PI/2,0,0],p:[0,-.02,0]}));
  const wl=toon(0xffffff);for(let x=-80;x<80;x+=4)scene.add(mesh(new T.PlaneGeometry(2.2,.14),wl,{ol:false,cast:false,r:[-Math.PI/2,0,0],p:[x,.012,0]}));
  for(let i=0;i<7;i++)scene.add(mesh(new T.PlaneGeometry(3.4,.52),wl,{ol:false,cast:false,r:[-Math.PI/2,0,0],p:[14.8,.014,-3.3+i*1.1]}));
  const tile=texCanvas(256,256,(c,w,h)=>{c.fillStyle='#e6d8c4';c.fillRect(0,0,w,h);c.strokeStyle='#cbb99f';c.lineWidth=5;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(0,i*64);c.lineTo(w,i*64);c.stroke();for(let k=0;k<3;k++){const x=(k*128+(i%2)*64);c.beginPath();c.moveTo(x,i*64);c.lineTo(x,i*64+64);c.stroke();}}});tile.wrapS=tile.wrapT=T.RepeatWrapping;tile.repeat.set(150,2.2);
  for(const [z,d] of [[-6.2,4.4],[6.6,5.2]])scene.add(mesh(new T.BoxGeometry(300,.14,d),[0,1,3,4,5].reduce((a,i)=>(a[i]=toon(0xbfb3a2),a),(()=>{const a=[];a[2]=toon(0xffffff,{map:tile});return a;})()),{ol:false,cast:false,p:[0,.07,z]}));
  const cols=['#f7c59f','#a8d8ea','#ffe0ac','#cdb4db','#b5e2c4','#f4a6a6','#e8e4d9','#9fc5e8'];
  const bld=(x,w,h,z,d,i)=>{const col=cols[i%cols.length];const t=texCanvas(512,Math.round(512*h/w),(c,cw,ch)=>{c.fillStyle=col;c.fillRect(0,0,cw,ch);const n=Math.max(2,Math.round(w/1.7)),fl=Math.round((h-3.2)/2.6),u=ch/h;for(let f=0;f<fl;f++)for(let k=0;k<n;k++){const ww=cw/n*.62,x0=cw/n*(k+.19),y0=(.7+f*2.6)*u;c.fillStyle='#fff';c.fillRect(x0-7,y0-7,ww+14,1.5*u+14);const g2=c.createLinearGradient(x0,y0,x0+ww,y0+1.5*u);g2.addColorStop(0,'#7fb9dd');g2.addColorStop(.5,'#bfe4f7');g2.addColorStop(1,'#6aa7d0');c.fillStyle=g2;c.fillRect(x0,y0,ww,1.5*u);c.fillStyle='rgba(255,255,255,.55)';c.fillRect(x0+ww*.47,y0,6,1.5*u);if((f*7+k*3+i)%4===0){c.fillStyle='rgba(255,240,200,.85)';c.fillRect(x0,y0,ww*.36,1.5*u);}}});
    const m=toon(0xffffff,{map:t}),s=toon(col);scene.add(mesh(new T.BoxGeometry(w,h,d),[s,s,toon(0xd9d4cc),s,m,m],{ol:false,p:[x,h/2,z]}));scene.add(mesh(new T.BoxGeometry(w+.2,.3,d+.2),toon(0xf3efe8),{ol:false,p:[x,h,z]}));};
  let x=-56,i=0;while(x<58){const w=x<-6.2&&x+7>-6.2?99:0;let ww=5.4+rnd()*3;bld(x+ww/2,ww-.12,8+rnd()*9,-12.5,8,i++);x+=ww;}
  x=-70;while(x<75){const ww=9+rnd()*6;bld(x+ww/2,ww,17+rnd()*17,-31,8,i++);x+=ww;}
  // 店
  const shop=(x,w,name,col,col2)=>{const f=G();f.add(mesh(rbox(w,2.9,.3,.05),toon(0xfff6e6),{p:[0,1.6,-8.42]}));f.add(mesh(new T.PlaneGeometry(w-.7,2),toon(0x5b7f94),{ol:false,p:[0,1.3,-8.25]}));
    for(let k=0;k<4;k++)f.add(mesh(new T.PlaneGeometry(.5,.38),toon([0xffd23f,0xff8c61,0x8bd17c,0xf7a1c4][k]),{ol:false,cast:false,p:[-w/2+1+k*(w-2)/3,1.5+(k%2)*.35,-8.235]}));
    const s=texCanvas(1024,190,(c,W0,H0)=>{c.fillStyle=col;c.fillRect(0,0,W0,H0);c.fillStyle='#fff';c.font='900 130px Zen';c.textAlign='center';c.textBaseline='middle';c.fillText(name,W0/2,H0/2+4);});
    const m=toon(0xffffff,{map:s}),e=toon(col);f.add(mesh(new T.BoxGeometry(w,.85,.3),[e,e,e,e,m,e],{p:[0,3.55,-8.2]}));f.position.x=x;scene.add(f);
    const st=texCanvas(512,64,(c,W0,H0)=>{for(let k=0;k<10;k++){c.fillStyle=k%2?'#fff':col;c.fillRect(k*51.2,0,52,H0);}});if(col2)f.add(mesh(new T.BoxGeometry(w,.06,2.3),toon(0xffffff,{map:st}),{p:[0,2.62,-7.2],r:[.38,0,0]}));};
  shop(-3.4,3.8,'くだもの','#e8483f',1);shop(2,5,'パン・ケーキ','#e08a2e',0);shop(8.2,5.5,'ドラッグ','#2f8fd0',0);shop(-9.4,5.6,'喫茶もしも','#7a5a44',0);
  // くだもの台
  scene.add(mesh(rbox(3,.76,.84,.03),toon(0xc98f55),{p:[-3.4,.52,-7.4]}));[[-6.95],[-7.84]].forEach(([z])=>scene.add(mesh(rbox(3.04,.14,.06,.02),toon(0xa8713d),{p:[-3.4,.94,z]})));
  // 街路樹・街灯
  for(const tx of [-12.5,12.3,24,-24]){const t=G(mesh(new T.CylinderGeometry(.13,.18,2.4,10),toon(0x8a5a3b),{p:[0,1.3,0]}));[[0,3.1,0,1.15],[.7,2.8,.2,.8],[-.7,2.9,-.1,.85],[.1,3.8,.1,.85]].forEach(a=>t.add(mesh(new T.SphereGeometry(a[3],18,14),toon(0x5cb860),{p:a.slice(0,3)})));t.position.set(tx,.1,-5);scene.add(t);}
  for(const lx of [-15,17]){scene.add(mesh(new T.CylinderGeometry(.06,.09,5.4,10),toon(0x5d6675),{p:[lx,2.8,-4.4]}));scene.add(mesh(rbox(.3,.16,1.2,.05),toon(0x5d6675),{p:[lx,5.5,-3.9]}));}
  for(let k=0;k<9;k++){const c=G();for(let j=0;j<5;j++)c.add(new T.Mesh(new T.SphereGeometry(4+rnd()*3,14,10),new T.MeshBasicMaterial({color:0xffffff})));c.children.forEach((m,j)=>m.position.set(j*5-10,rnd()*2.5,rnd()*3));c.position.set(-130+k*33,52+rnd()*28,-130-rnd()*30);scene.add(c);}
}
// ---------- 車
const helix=(()=>{class C extends T.Curve{getPoint(t){const a=t*Math.PI*2*5;return new T.Vector3(Math.cos(a)*.1,t,Math.sin(a)*.1);}}return new T.TubeGeometry(new C(),90,.034,7);})();
function mkCar(it){const {hx,hy,hz,color,wr,name}=it;const body=G(),mats=[];const P=(c)=>{const m=toon(c);mats.push(m);return m;};
  if(name==='truck'){body.add(mesh(rbox(hx*1.3,hy*2+.7,hz*2,.06),P(0xfafafa),{p:[-hx*.33,.35,0]}));body.add(mesh(rbox(hx*.62,hy*2+.15,hz*1.96,.14),P(color),{p:[hx*.68,.07,0]}));body.add(mesh(rbox(.06,.62,hz*1.7,.02),P(0x35506b),{p:[hx*.985,.36,0],ol:false}));for(const s of [1,-1])body.add(mesh(rbox(.7,.55,.04,.02),P(0x35506b),{p:[hx*.7,.36,s*hz*.985],ol:false}));body.add(mesh(rbox(hx*1.3,.22,hz*2.02,.04),P(color),{p:[-hx*.33,-hy*.55,0],ol:false}));}
  else{body.add(mesh(rbox(hx*2,hy*1.5,hz*2,.16),P(color),{p:[0,-hy*.12,0]}));const kei=name==='kei';body.add(mesh(rbox(hx*(kei?1.45:1.12),.68,hz*1.72,.17),P(color),{p:[-hx*(kei?.18:.08),hy+.2,0]}));
    for(const s of [1,-1]){body.add(mesh(rbox(hx*(kei?.62:.48),.4,.04,.02),P(0x35506b),{p:[hx*(kei?.12:.17),hy+.24,s*hz*.862],ol:false}));body.add(mesh(rbox(hx*(kei?.55:.42),.4,.04,.02),P(0x35506b),{p:[-hx*(kei?.52:.33),hy+.24,s*hz*.862],ol:false}));}
    body.add(mesh(rbox(.05,.42,hz*1.45,.02),P(0x35506b),{p:[hx*(kei?.55:.485),hy+.24,0],ol:false}));body.add(mesh(rbox(.05,.4,hz*1.45,.02),P(0x35506b),{p:[-hx*(kei?.91:.645),hy+.24,0],ol:false}));}
  for(const s of [1,-1]){body.add(mesh(rbox(.08,.17,.36,.03),P(0xfff4b8),{p:[hx-.01,-.03,s*hz*.66],ol:false}));body.add(mesh(rbox(.08,.17,.3,.03),P(0xff4a4a),{p:[-hx+.01,-.03,s*hz*.7],ol:false}));}
  body.add(mesh(rbox(.1,.16,hz*1.94,.04),P(0xd6dae0),{p:[hx,-hy*.62,0],ol:false}),mesh(rbox(.1,.16,hz*1.94,.04),P(0xd6dae0),{p:[-hx,-hy*.62,0],ol:false}));
  const under=mesh(rbox(hx*1.8,.12,hz*1.7,.03),toon(0x3b3f4a),{p:[0,-hy+.05,0],ol:false});const wh=[],sp=[];const root=G(body,under);
  [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([sx,sz])=>{const w=G(mesh(new T.CylinderGeometry(wr,wr,.24,24),toon(0x2e3038),{r:[Math.PI/2,0,0]}),mesh(new T.CylinderGeometry(wr*.58,wr*.58,.255,16),toon(0xdfe4ea),{r:[Math.PI/2,0,0],ol:false}),mesh(new T.CylinderGeometry(.06,.06,.27,8),toon(0x7d8590),{r:[Math.PI/2,0,0],ol:false}));w.userData={x:sx*hx*.64,z:sz*(hz-.08)};root.add(w);wh.push(w);const s=mesh(helix,toon(0xffb300),{cast:false});s.visible=false;root.add(s);sp.push(s);});
  root.userData={wh,sp,mats,hy,xray(v){mats.forEach(m=>{if(m.transparent!==v)m.needsUpdate=true;m.transparent=v;m.opacity=v?.3:1;m.depthWrite=!v;});body.traverse(o=>{if(o.material===OL)o.visible=!v;});sp.forEach(s=>s.visible=v);}};return root;}
// ---------- 人
const skin=0xffd9b8; const LOOK={takeru:{top:0xff8a3d,pants:0x3f5f9a,hair:0x4a3226},woman:{top:0xf27ea9,pants:0x7a6bb0,hair:0x2d2433},ojisan:{top:0x7f95a8,pants:0x4c5563,hair:0x9a9a9a}};const faces={};
function mkPart(it){const L=LOOK[it.person];const p=it.part;
  if(p==='torso')return G(mesh(new T.CapsuleGeometry(.185,.32,8,18),toon(L.top)),...(it.person==='ojisan'?[mesh(rbox(.05,.34,.07,.02),toon(0xc0392b),{p:[.175,.06,0],ol:false})]:[mesh(new T.CapsuleGeometry(.05,.18,4,10),toon(0xffffff),{p:[.155,-.08,0],r:[Math.PI/2,0,0],ol:false,s:[.5,1,1]})]));
  if(p.startsWith('arm'))return G(mesh(new T.CapsuleGeometry(.068,.26,6,12),toon(L.top),{p:[0,.04,0]}),mesh(new T.SphereGeometry(.078,14,10),toon(skin),{p:[0,-.19,0]}));
  if(p.startsWith('leg'))return G(mesh(new T.CapsuleGeometry(.09,.36,6,12),toon(L.pants)),mesh(new T.SphereGeometry(.12,14,10),toon(0xf5f5f5),{p:[.05,-.25,0],s:[1.35,.68,.85]}));
  const h=G(mesh(new T.SphereGeometry(.27,28,20),toon(skin)));const hm=toon(L.hair);h.add(mesh(new T.SphereGeometry(.292,28,16,0,Math.PI*2,0,Math.PI*.46),hm,{p:[-.02,.03,0],r:[0,0,.42]}));
  if(it.person==='takeru')for(let k=0;k<7;k++)h.add(mesh(new T.ConeGeometry(.075,.2,8),hm,{p:[-.06+Math.cos(k*.9)*.13,.27-Math.abs(k-3)*.012,Math.sin(k*.9)*.15],r:[Math.sin(k*.9)*.6,0,-Math.cos(k*.9)*.6],ol:false}));
  if(it.person==='woman')h.add(mesh(new T.SphereGeometry(.24,20,14),hm,{p:[-.14,-.12,0],s:[.7,1.25,1.12]}));
  const f=G();const blk=toon(0x2b2338),eye=s=>mesh(new T.SphereGeometry(.036,12,10),blk,{p:[.252,.0,s*.092],s:[.45,1.3,1],ol:false,cast:false});const e=[eye(1),eye(-1)];
  const wh=[1,-1].map(s=>mesh(new T.SphereGeometry(.075,14,12),toon(0xffffff),{p:[.238,.01,s*.1],s:[.4,1,1],ol:false,cast:false}));const mo=mesh(new T.SphereGeometry(.05,14,10),toon(0xa83246),{p:[.246,-.115,0],s:[.35,.5,1.2],ol:false,cast:false});
  const bl=[1,-1].map(s=>mesh(new T.SphereGeometry(.042,10,8),toon(0xffa59a),{p:[.225,-.07,s*.165],s:[.3,.6,1],ol:false,cast:false}));const br=[1,-1].map(s=>mesh(rbox(.02,.022,.09,.008),hm,{p:[.248,.115,s*.1],r:[s*.25,0,0],ol:false,cast:false}));
  f.add(...e,...wh,mo,...bl,...br);h.add(f);faces[it.person]={set(m){const sh=m==='shock';wh.forEach(q=>q.visible=sh);e.forEach((q,i)=>{q.scale.set(.45,sh?.75:1.3,sh?.6:1);q.position.x=sh?.268:.252;});mo.scale.set(.35,sh?1.7:.42,sh?1.25:1.1);br.forEach((q,i)=>q.position.y=sh?.15:.105);}};return h;}
const mkWheel=wr=>G(mesh(new T.CylinderGeometry(wr,wr,.24,24),toon(0x2e3038),{r:[Math.PI/2,0,0]}),mesh(new T.CylinderGeometry(wr*.58,wr*.58,.255,16),toon(0xdfe4ea),{r:[Math.PI/2,0,0],ol:false}),mesh(new T.CylinderGeometry(.06,.06,.27,8),toon(0x7d8590),{r:[Math.PI/2,0,0],ol:false}));
const mk={car:mkCar,part:mkPart,wheel:it=>mkWheel(it.wr),orange:()=>mesh(new T.SphereGeometry(.068,14,10),toon(0xff9a1f)),melon:()=>G(mesh(new T.SphereGeometry(.15,20,14),toon(0x3f9b4a)),...[0,1,2,3].map(k=>mesh(new T.TorusGeometry(.149,.012,5,24),toon(0x1f5e2c),{r:[0,k*Math.PI/4,0],ol:false}))),
  box:()=>G(mesh(rbox(.5,.46,.5,.02),toon(0xd9a566)),mesh(rbox(.505,.465,.09,.01),toon(0xf0d9a8),{ol:false})),cone:()=>G(mesh(new T.ConeGeometry(.17,.62,18),toon(0xff6a2b),{p:[0,.02,0]}),mesh(new T.CylinderGeometry(.075,.11,.13,18),toon(0xffffff),{p:[0,.02,0],ol:false}),mesh(rbox(.42,.05,.42,.02),toon(0xff6a2b),{p:[0,-.3,0]})),
  vend:()=>G(mesh(rbox(1,1.83,.76,.04),toon(0xe8483f)),mesh(rbox(.84,.85,.04,.01),toon(0xeaf6ff),{p:[0,.36,.37],ol:false}),...Array.from({length:12},(_,k)=>mesh(new T.CylinderGeometry(.045,.045,.17,10),toon([0x3fa7e8,0xffd23f,0x57b85c,0xff7aa8][k%4]),{p:[-.31+(k%6)*.125,.55-Math.floor(k/6)*.36,.41],ol:false})),mesh(rbox(.5,.2,.04,.01),toon(0x4a2320),{p:[0,-.6,.37],ol:false})),
  ball:()=>G(mesh(new T.SphereGeometry(.13,20,14),toon(0xffffff)),...[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].map(a=>mesh(new T.SphereGeometry(.05,10,8),toon(0x2b2338),{p:a.map(v=>v*.092),ol:false}))),
  dog:()=>{const c=toon(0xe0a45a),w=toon(0xfff3dd);return G(mesh(new T.CapsuleGeometry(.12,.3,6,14),c,{r:[0,0,Math.PI/2],p:[-.02,.02,0]}),mesh(new T.SphereGeometry(.155,18,14),c,{p:[.24,.17,0]}),mesh(new T.SphereGeometry(.075,12,10),w,{p:[.37,.13,0]}),mesh(new T.SphereGeometry(.028,8,8),toon(0x2b2338),{p:[.44,.155,0],ol:false}),...[1,-1].flatMap(s=>[mesh(new T.ConeGeometry(.055,.13,8),c,{p:[.2,.33,s*.09]}),mesh(new T.SphereGeometry(.02,8,8),toon(0x2b2338),{p:[.365,.215,s*.062],ol:false}),mesh(new T.CapsuleGeometry(.036,.14,4,8),w,{p:[.13,-.16,s*.07]}),mesh(new T.CapsuleGeometry(.036,.14,4,8),w,{p:[-.17,-.16,s*.07]})]),mesh(new T.CapsuleGeometry(.032,.15,4,8),c,{p:[-.27,.16,0],r:[0,0,.7]}));}};
// ---------- 初期化
window.init=async()=>{[D,TL]=await Promise.all(['sim.json','tl.json'].map(f=>fetch('/'+f).then(r=>r.json())));
  const ff=new FontFace('Zen','url(/font.ttf)');document.fonts.add(await ff.load());
  R3=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R3.setSize(W,H);R3.shadowMap.enabled=true;R3.shadowMap.type=T.PCFSoftShadowMap;scene=new T.Scene();scene.fog=new T.Fog(0xcfe8f7,45,150);cam=new T.PerspectiveCamera(45,W/H,.1,600);
  sun=new T.DirectionalLight(0xfff3dc,2.5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;scene.add(sun,sun.target,new T.HemisphereLight(0xe4f2ff,0xc9bda8,1.9));
  town();for(const it of D.items){it.o=mk[it.kind](it);scene.add(it.o);}
  const puff=texCanvas(128,128,(c)=>{for(let i=0;i<9;i++){const a=i*2.4,r=i?22:0,x=64+Math.cos(a)*r,y=64+Math.sin(a)*r;const q=c.createRadialGradient(x,y,2,x,y,36);q.addColorStop(0,'rgba(226,211,188,.42)');q.addColorStop(1,'rgba(226,211,188,0)');c.fillStyle=q;c.fillRect(0,0,128,128);}});D.dust=D.events.filter(e=>e.y<4&&(e.kind==='car'||e.kind==='vend'||e.kind==='part')).flatMap((e,k)=>Array.from({length:e.kind==='car'?9:4},(_,i)=>{const m=new T.Sprite(new T.SpriteMaterial({map:puff,transparent:true,depthWrite:false,rotation:i*1.3+k}));m.visible=false;scene.add(m);const a=i*2.4+k;return{m,t:e.t,x:e.x+Math.cos(a)*(e.kind==='car'?1.5:.2),z:e.z+Math.sin(a)*.8,vx:Math.cos(a)*2.4,vz:Math.sin(a)*2.4,s:e.kind==='car'?.42:.18};}));
  cv=document.createElement('canvas');cv.width=W;cv.height=H;g=cv.getContext('2d');return TL.dur;};
const lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ez=t=>{t=cl(t);return t*t*(3-2*t);};
const qa=new T.Quaternion(),qb=new T.Quaternion(); const posOf=n=>{const i=D.items.find(n);return i.o.position;};
function setSim(s){const f=cl((s-D.t0)*D.fps,0,D.frames.length-1.001),i=Math.floor(f),u=f-i,A=D.frames[i],B=D.frames[i+1];
  D.items.forEach((it,k)=>{const o=k*7;it.o.position.set(lerp(A[o],B[o],u),lerp(A[o+1],B[o+1],u),lerp(A[o+2],B[o+2],u));qa.set(A[o+3],A[o+4],A[o+5],A[o+6]);qb.set(B[o+3],B[o+4],B[o+5],B[o+6]);it.o.quaternion.copy(qa.slerp(qb,u));
    if(it.part&&s<0&&it.person==='takeru'){const sw=Math.sin(s*6.5+1.2);const d={armL:sw,armR:-sw,legL:-sw,legR:sw}[it.part];if(d){const len=it.part.startsWith('arm')?.2:.26,a=d*.5;it.o.rotateZ(a);const dx=Math.sin(a)*len*-1;it.o.position.x+=dx;}}
    if(it.kind==='car'){const c=D.comp[i],ud=it.o.userData;const a=it.hit?s-it.hit:-1;const sq=a<0?1:1-.2*(1-Math.exp(-a*16))-.13*Math.exp(-a*6)*Math.cos(a*26);const bd=it.o.children[0];bd.scale.set(1+(1-sq)*.18,sq,1+(1-sq)*.3);bd.position.y=-(1-sq)*ud.hy*.9;ud.wh.forEach((w,j)=>{w.visible=!(a>=0&&it.lost?.includes(j));w.rotation.x=a>0?(w.userData.z>0?1:-1)*Math.min(.3,a*3):0;const cp=c[k*4+j],y=-ud.hy+.12-(a>0?.16:D.L0)+cp;w.position.set(w.userData.x,y,w.userData.z);const sp=ud.sp[j];const z=w.userData.z-Math.sign(w.userData.z)*.24;sp.position.set(w.userData.x,y,z);sp.scale.y=D.L0-cp+.12;});}});
  const gu=ez((s-12.5)/.6);if(gu>0){for(const n of ['takeru','woman','ojisan']){const T0=D.items.find(i=>i.person===n&&i.part==='torso').o.position.clone();const by=T0.z<-4?.14:0,th={takeru:Math.atan2(-3.2,1.7),woman:-Math.PI/2,ojisan:-1.15}[n];const Q=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),th);
    for(const it of D.items)if(it.person===n){const sd=it.part.endsWith('L')?1:-1,p=it.part;const l=p==='torso'?[0,.36,0]:p==='head'?[.02,.9+Math.sin(s*9)*.012,0]:p[0]==='a'?[-.05,.36,sd*.27]:[.3,.13,sd*.13];const v=new T.Vector3(...l).applyQuaternion(Q).add(new T.Vector3(T0.x,by,T0.z));const q=Q.clone();if(p[0]==='l'&&p!=='torso')q.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),Math.PI/2));if(p[0]==='a')q.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-sd*.25));it.o.position.lerp(v,gu);it.o.quaternion.slerp(q,gu);}}
    const dg=D.items.find(i=>i.kind==='dog').o;dg.position.y=lerp(dg.position.y,(dg.position.z<-4?.14:0)+.3+Math.max(0,Math.sin((s-13)*9))*.05*(s>13?1:0),gu);dg.quaternion.slerp(new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),-1.0),gu);}
  for(const d of D.dust){const a=s-d.t;d.m.visible=a>0&&a<1.1;if(d.m.visible){const k=1-Math.exp(-a*3.2);d.m.position.set(d.x+d.vx*k*.5,.25+k*.55,d.z+d.vz*k*.5);d.m.scale.setScalar(d.s*(1.6+k*5.2));d.m.material.opacity=.85*(1-a/1.1);}}}
// ---------- 文字
const txt=(s,x,y,sz,fill,o={})=>{g.save();g.font=`900 ${sz}px Zen`;g.textAlign=o.al||'center';g.textBaseline='middle';g.lineJoin='round';if(o.rot){g.translate(x,y);g.rotate(o.rot);x=y=0;}if(o.st!==0){g.strokeStyle=o.sc||'#2b2338';g.lineWidth=o.st||sz*.22;g.strokeText(s,x,y);}g.fillStyle=fill;g.fillText(s,x,y);g.restore();};
const pill=(x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill();};
const scr=(v)=>{const p=v.clone().project(cam);return[(p.x+1)*W/2,(1-p.y)*H/2,p.z];};
function hud(t,s){const off=s>=0&&s<10;pill(48,44,392,132,28,off?'rgba(232,72,63,.94)':'rgba(43,35,56,.86)');txt('重力',118,110,48,'#fff',{st:0.01});txt(off?'0':'1',262,108,off?100:92,off?'#ffe14d':'#fff',{st:.01});txt('G',338,120,56,'#fff',{st:.01});
  if(off){const left=10-s;pill(464,44,330,132,28,'rgba(43,35,56,.86)');txt('もどるまで',629,76,30,'#ffd9d4',{st:.01});txt(left.toFixed(1)+'秒',629,132,60,left<3?'#ffe14d':'#fff',{st:.01});}}
function sub(t){let l=TL.lines.find(l=>t>=l.t-.03&&t<l.t+l.dur+.18);if(!l)return;if(l.text.includes('／')){const p=l.text.split('／');l={who:l.who,text:p[t<l.t+l.dur*l.cut?0:1]};}let sz=60;g.font=`900 ${sz}px Zen`;while(g.measureText(l.text).width>W-240&&sz>38){sz-=2;g.font=`900 ${sz}px Zen`;}txt(l.text,W/2,H-96,sz,l.who==='t'?'#ffd08a':'#ffffff',{st:sz*.28});}
const pop=(t,t0,d=.25)=>{const u=cl((t-t0)/d);return u<=0?0:1+Math.sin(u*Math.PI)*.18*(1-u)-(1-u)*(1-u);};
const CAMS={
 wide:(u,s)=>[[lerp(1.5,-.5,u),lerp(2.0,2.7,u),lerp(14.5,15.5,u)],[.2,lerp(1.9,3.2,ez(u)),-3],46],
 low:(u,s)=>{const c=posOf(i=>i.name==='red');return[[lerp(-8.4,-7.6,u),.75,lerp(7.6,8.2,u)],[lerp(-1.6,-1.2,u),lerp(2.6,4.6,u),0],52];},
 spring:(u,s)=>{const c=posOf(i=>i.name==='red');return[[-3.4+lerp(.6,1.5,u),lerp(.75,1.25,ez(u)),lerp(6.9,8.6,ez(u*1.1))],[-3.4,lerp(.62,.75,u)+Math.max(0,c.y-.95)*.9,1.9],34];},
 takeru:(u,s)=>{const p=posOf(i=>i.person==='takeru'&&i.part==='torso');return[[p.x-lerp(3.2,2.6,u),p.y+lerp(-.5,.35,u),p.z+lerp(3.6,3.0,u)],[p.x+.15,p.y+.2,p.z],40];},
 fruit:(u,s)=>[[lerp(-5.6,-2.6,u),1.75,lerp(-3.9,-4.1,u)],[-3.7,lerp(1.25,1.6,u),-7.4],42],
 down:(u,s)=>{const p=posOf(i=>i.person==='takeru'&&i.part==='head');return[[p.x-1.35,p.y+lerp(1.35,1.15,u),p.z-1.05],[p.x+.45,p.y-.55,p.z+.4],56];},
 crash:(u,s)=>{const k=Math.max(0,1-Math.abs(s-11.55)*2.4)*.16*(s>11.2?1:0);return[[lerp(-2.5,-1.2,u)+Math.sin(s*160)*k,lerp(3.3,2.4,ez(u))+Math.cos(s*131)*k,lerp(16.5,14.2,ez(u))],[.4,lerp(4.4,2.0,ez(u*1.4)),-1.5],46];},
 awning:(u,s)=>{const p=posOf(i=>i.person==='takeru'&&i.part==='torso'),k=ez((s-10.9)/1.1);return[[lerp(-6.6,-3.9,k),lerp(2.7,1.5,k),lerp(-.9,.35,k)],[lerp(-3.5,p.x+.35,k),lerp(3.1,Math.max(.6,p.y),k),lerp(-6.6,p.z,k)],lerp(48,40,k)];},
 after:(u,s)=>[[lerp(5.5,-5.6,ez(u)),lerp(4.4,3.6,ez(u)),lerp(12.5,7.4,ez(u))],[lerp(1.2,-4.3,ez(u)),lerp(1.2,.95,ez(u)),lerp(-1.5,-3.4,ez(u))],44]};
let OV=false;
window.frame=(t)=>{const sh=TL.shots.filter(s=>t>=s.t).at(-1),u=cl((t-sh.t)/sh.d);let s=sh.map.at(-1)[1];for(let i=0;i<sh.map.length-1;i++){const [a,b]=[sh.map[i],sh.map[i+1]];if(t-sh.t>=a[0]&&t-sh.t<b[0]){s=lerp(a[1],b[1],(t-sh.t-a[0])/(b[0]-a[0]));break;}}
  setSim(s);D.items.forEach(i=>{if(i.name==='red'){i.o.userData.xray(!!sh.xray);}});faces.takeru.set(s>.1?'shock':'n');faces.woman.set(s>.3?'shock':'n');faces.ojisan.set(s>.5?'shock':'n');
  const [p,l,f]=CAMS[sh.cam](u,s);cam.position.set(...p);cam.lookAt(...l);cam.fov=f;cam.updateProjectionMatrix();cam.updateMatrixWorld();
  const tight=['takeru','fruit','down','awning','spring'].includes(sh.cam),r=tight?9:19,cx=l[0],cz=tight?l[2]:-1.5;sun.position.set(cx+14,26,cz+17);sun.target.position.set(cx,1,cz);sun.target.updateMatrixWorld();const c=sun.shadow.camera;c.left=-r;c.right=r;c.top=r;c.bottom=-r;c.near=1;c.far=70;c.updateProjectionMatrix();
  if(OV)g.clearRect(0,0,W,H);else{R3.render(scene,cam);g.drawImage(R3.domElement,0,0);}
  const vg=g.createRadialGradient(W/2,H/2,H*.55,W/2,H/2,H*1.15);vg.addColorStop(0,'rgba(20,20,50,0)');vg.addColorStop(1,'rgba(20,20,50,.38)');g.fillStyle=vg;g.fillRect(0,0,W,H);
  const lt=t-sh.t;
  if(sh.id==='A'){if(s<1.6){const k=pop(t,.05);if(k)txt('重力、10秒だけOFF',W/2,300,130*k,'#ffe14d',{st:34});}if(s>0&&s<.22){g.fillStyle=`rgba(255,255,255,${.7*(1-s/.22)})`;g.fillRect(0,0,W,H);}}
  if(['low'].includes(sh.cam))for(const it of D.items)if(it.kind==='car'&&['red','kei','blue'].includes(it.name)){const base=it.base??=D.frames[Math.round(-D.t0*D.fps)-1][D.items.indexOf(it)*7+1];const [x,y,z]=scr(it.o.position.clone().add(new T.Vector3(0,1.25,0)));if(z<1&&x>90&&x<W-90&&y>210)txt('↑'+Math.max(0,it.o.position.y-base).toFixed(1)+'m',x,y,54,'#ffe14d');}
  if(sh.cam==='spring'){const it=D.items.find(i=>i.name==='red');const v=new T.Vector3(it.hx*.64,-it.hy+.05,it.hz-.3).applyMatrix4(it.o.matrixWorld);const [x,y]=scr(v);const slow=s<.02;const k=pop(lt,.5);if(k&&slow){txt('バネが ちぢんでる',x+40,y-250,64*k,'#fff');g.strokeStyle='#ffe14d';g.lineWidth=12;g.lineCap='round';g.beginPath();g.moveTo(x+30,y-200);g.lineTo(x+4,y-70);g.moveTo(x-18,y-98);g.lineTo(x+4,y-66);g.lineTo(x+32,y-92);g.stroke();}const k2=pop(lt,sh.boing);if(k2)txt('ビヨーン！',1430,360,150*k2,'#ffe14d',{rot:-.1,st:36});}
  if(sh.cam==='fruit'){const k=pop(lt,1.7);if(k){txt('10秒で 約1m',1500,300,96*k,'#ffe14d',{st:26});}}
  if(sh.cam==='down'&&10-s<3){const n=Math.ceil(10-s),fr=1-((10-s)%1);if(n>0)txt(String(n),W-260,430,300*(1.25-.25*ez(fr*3)),'#ffe14d',{st:44});}
  if(sh.id==='G'&&s>=10&&s<11.0){const k=pop(s,10,.12);txt('重力 ON',W/2,330,170*k,'#ff5a4d',{st:44,sc:'#fff'});}
  if(sh.id==='G'&&s>11.24&&s<11.36){g.fillStyle=`rgba(255,255,255,${.75*(1-(s-11.24)/.12)})`;g.fillRect(0,0,W,H);}
  if(sh.id==='I'&&lt>TL.stat[0]&&lt<TL.stat[1]){const k=pop(lt,TL.stat[0]);txt('高さ 約8m',W/2-370,300,104*k,'#fff',{st:28});const k2=pop(lt,TL.stat[0]+1.5);if(k2)txt('時速 約45km',W/2+370,300,104*k2,'#ffe14d',{st:28});}
  hud(t,s);sub(t);txt(sh.id==='I'?'車によって変わる目安（空気抵抗なしの計算）':'アニメの演出です',W-40,H-28,28,'#fff',{al:'right',st:8});return OV==='dump'?'':OV?cv.toDataURL('image/png'):cv.toDataURL('image/jpeg',.93);};
window.overlay=t=>{OV=true;const r=frame(t);OV=false;return r;};
window.ready=1;
// Blender へ渡す: その瞬間の町を GLB で書き出す（アウトライン・空・雲はのぞく）
window.exportGLB=async(t)=>{animNodes();const {GLTFExporter}=await import('three/addons/exporters/GLTFExporter.js');frame(t);const rm=[];scene.traverse(o=>{if(o.isMesh&&(o.material===OL||o.material.isShaderMaterial))rm.push(o);});rm.forEach(o=>o.parent.remove(o));
  scene.traverse(o=>{if(!o.isMesh)return;const ms=Array.isArray(o.material)?o.material:[o.material];const nm=ms.map(m=>{if(!m.userData.std){const s=new T.MeshStandardMaterial({color:m.color,map:m.map,metalness:0,roughness:.6});s.name='m_'+m.color.getHexString()+(m.map?'_t':'');m.userData.std=s;}return m.userData.std;});o.material=Array.isArray(o.material)?nm:nm[0];});
  D.dust.forEach(d=>scene.remove(d.m));const c2=cam.clone();c2.name='CAM';scene.add(c2);const buf=await new GLTFExporter().parseAsync(scene,{binary:true,onlyVisible:false});let s='';const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s);};
// 動く部品に名前を付けて、コマごとの位置を書き出す（Blender 用）
const animNodes=()=>{const L=[];D.items.forEach((it,i)=>{const add=(o,n)=>{o.name=n;L.push(o);};add(it.o,'A'+i);if(it.kind==='car')it.o.children.forEach((c,j)=>add(c,'A'+i+'_'+j));if(it.part==='head'){const f=it.o.children.at(-1);f.name='AF'+i;f.children.forEach((c,j)=>add(c,'AF'+i+'_'+j));}});return L;};
window.nameNodes=()=>{animNodes();};
window.dump=(t0,t1,fps)=>{const L=animNodes(),out=[];const n=Math.round((t1-t0)*fps);for(let i=0;i<n;i++){OV='dump';frame(t0+i/fps);OV=false;const m={};L.forEach(o=>{o.updateMatrix();m[o.name]=[o.visible?1:0,...o.matrix.elements.map(v=>+v.toFixed(5))];});cam.updateMatrixWorld();out.push({t:t0+i/fps,cam:cam.matrixWorld.elements.map(v=>+v.toFixed(5)),fov:cam.fov,m,dust:D.dust.filter(d=>d.m.visible).map(d=>[...d.m.position.toArray(),d.m.scale.x*Math.pow(d.m.material.opacity/.85,.6)].map(v=>+v.toFixed(4)))});}return JSON.stringify(out);};
