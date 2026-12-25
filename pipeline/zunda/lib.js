// ずんだもん劇場の共通部品（three.js）。前＝+z、足もと＝y0、身長 約1.75（頭が大きいちびキャラ）
import * as T from 'three'; import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'; export {T};
export const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,k)=>a+(b-a)*k,ez=k=>{k=cl(k);return k*k*(3-2*k);},eo=k=>1-Math.pow(1-cl(k),3),ei=k=>Math.pow(cl(k),3),back=k=>{k=cl(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2);},PI=Math.PI;
export const V=(...a)=>new T.Vector3(...a);let sd=11;export const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,seed=s=>sd=s;
const grad=(()=>{const t=new T.DataTexture(new Uint8Array([140,205,250,255]),4,1,T.RedFormat);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t;})();
// ふちに光が回りこむトゥーン（髪・服が立体に見える）
export const toon=(c,o={})=>{const {rim=.22,...q}=o,m=new T.MeshToonMaterial({color:c,gradientMap:grad,...q});if(rim)m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`float rk=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=vec3(1.,.96,.88)*smoothstep(.35,.75,rk)*${rim.toFixed(2)};\n#include <opaque_fragment>`);};return m;};
export const flat=(c,o={})=>new T.MeshBasicMaterial({color:c,...o});
const OL=new T.ShaderMaterial({side:T.BackSide,uniforms:{w:{value:.021},c:{value:new T.Color(0x33283f)}},vertexShader:'uniform float w;void main(){vec4 p=modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);float d=clamp(-p.z,1.5,16.);p.xyz+=n*w*d*.1;gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 c;void main(){gl_FragColor=vec4(c,1.);}'});
export const mesh=(geo,mat,o={})=>{const m=new T.Mesh(geo,mat);m.castShadow=o.cast??true;m.receiveShadow=o.recv??true;if(o.ol!==false)m.add(new T.Mesh(geo,OL));if(o.p)m.position.set(...o.p);if(o.r)m.rotation.set(...o.r);if(o.s)m.scale.set(...o.s);return m;};
export const N={ol:false,cast:false},rbox=(x,y,z,r=.04)=>new RoundedBoxGeometry(x,y,z,3,Math.min(r,x/2.01,y/2.01,z/2.01)),G=(...a)=>{const q=new T.Group();a.forEach(m=>q.add(m));return q;},cyl=(a,b,h,n=28)=>new T.CylinderGeometry(a,b,h,n),sph=(r,a=28,b=20)=>new T.SphereGeometry(r,a,b),cap=(r,l)=>new T.CapsuleGeometry(r,l,8,18);
export const at=(o,x,y,z,ry=0)=>{o.position.set(x,y,z);o.rotation.y=ry;return o;};
export const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;};
export const pic=(w,h,pw,ph,f,o={})=>new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex(pw,ph,f),transparent:true,...o}));
export const glow=(col,s=1,o=1)=>{const m=new T.Sprite(new T.SpriteMaterial({map:tex(128,128,c=>{const q=c.createRadialGradient(64,64,2,64,64,62);q.addColorStop(0,`rgba(${col},1)`);q.addColorStop(.35,`rgba(${col},.4)`);q.addColorStop(1,`rgba(${col},0)`);c.fillStyle=q;c.fillRect(0,0,128,128);}),transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:o}));m.scale.setScalar(s);return m;};
const BL=()=>tex(128,128,c=>{const q=c.createRadialGradient(64,64,4,64,64,62);q.addColorStop(0,'rgba(40,20,60,.55)');q.addColorStop(1,'rgba(40,20,60,0)');c.fillStyle=q;c.fillRect(0,0,128,128);});let BT;
export const blob=(r=.5)=>{const m=new T.Mesh(new T.PlaneGeometry(r*2,r*2),new T.MeshBasicMaterial({map:BT??=BL(),transparent:true,depthWrite:false}));m.rotation.x=-PI/2;m.position.y=.012;m.renderOrder=1;return m;};
// ---------- 顔（球の前にはる絵）
const FW=768,FH=640,FC={};
function drawFace(c,ex,mo,bk,S){const L='#3b2a3e',ey=S.eye,X=[FW/2-134,FW/2+134],Y=300;c.lineCap=c.lineJoin='round';
  const el=(x,y,a,b,f)=>{c.beginPath();c.ellipse(x,y,a,b,0,0,7);c.fillStyle=f;c.fill();},ln=(w,col,...p)=>{c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke();},qd=(w,col,a,b,d,e,f,g)=>{c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(d,e,f,g);c.stroke();};
  for(const s of[0,1]){const q=c.createRadialGradient(X[s]+(s?70:-70),Y+112,4,X[s]+(s?70:-70),Y+112,62);q.addColorStop(0,S.cheek??'rgba(255,120,120,.55)');q.addColorStop(1,'rgba(255,120,120,0)');c.fillStyle=q;c.fillRect(0,0,FW,FH);}
  if(ex==='blue'||ex==='shock'){const q=c.createLinearGradient(0,40,0,250);q.addColorStop(0,'rgba(70,90,190,.62)');q.addColorStop(1,'rgba(70,90,190,0)');c.fillStyle=q;c.fillRect(0,0,FW,260);for(let i=0;i<4;i++)ln(6,'rgba(60,70,150,.55)',FW-190+i*26,90,FW-190+i*26,170+i%2*25);}
  X.forEach((x,s)=>{const d=s?1:-1;
    if(ex==='happy'||(bk&&!['shock','cry','blue','dead'].includes(ex))){ex==='happy'?qd(17,L,x-58,Y+22,x,Y-62,x+58,Y+22):(qd(16,L,x-60,Y+14,x,Y+46,x+60,Y+14));}
    else if(ex==='cry'){qd(17,L,x-58,Y-8,x,Y+46,x+58,Y-8);for(const k of[-34,30]){c.fillStyle='rgba(140,205,255,.95)';c.beginPath();c.roundRect(x+k-17,Y+18,34,250,17);c.fill();}}
    else if(ex==='dead'){ln(17,L,x-50,Y-38,x+12*-d,Y,x-50,Y+38);if(s){c.fillStyle='rgba(0,0,0,0)';}}
    else if(ex==='shock'){el(x,Y,74,86,L);el(x,Y,62,74,'#fff');el(x,Y,17,19,L);}
    else{const h=ex==='smug'||ex==='angry'||ex==='flat'?.74:1,rx=62,ry=88*h,y=Y+(1-h)*34;
      c.save();c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.clip();const q=c.createLinearGradient(0,y-ry,0,y+ry);q.addColorStop(0,ey[0]);q.addColorStop(.5,ey[1]);q.addColorStop(1,ey[2]);c.fillStyle=q;c.fillRect(x-rx,y-ry,rx*2,ry*2);
      if(ex==='iq'||ex==='iq3'||ex==='iqs'){c.fillStyle='#eaffff';c.fillRect(x-rx,y-ry,rx*2,ry*2);const g=c.createRadialGradient(x,y,4,x,y,80);g.addColorStop(0,'#fff');g.addColorStop(1,'#4fe0ff');c.fillStyle=g;c.fillRect(x-rx,y-ry,rx*2,ry*2);c.font='900 92px Zen';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#0a4f8a';c.fillText(ex==='iq3'?'3':'∞',x,y+4);}
      else{el(x,y+4,27,37*h,ey[3]);el(x-22,y-36*h,21,25*h,'#fff');el(x+24,y+36*h,11,12*h,'rgba(255,255,255,.9)');}c.restore();
      c.lineWidth=9;c.strokeStyle=L;c.beginPath();c.ellipse(x,y,rx,ry,0,.35,PI-.35);c.stroke();
      if(ex==='smug'||ex==='flat'){ln(21,L,x-76,y-ry*.72,x+76,y-ry*.72);c.clearRect(x-90,y-ry-20,180,ry*.28+10);ln(21,L,x-74,y-ry*.72,x+74,y-ry*.72);}
      else if(ex==='angry')ln(21,L,x-74*d,y-ry*.42,x+74*d,y-ry*.98);
      else{c.lineWidth=21;c.beginPath();c.ellipse(x,y+3,rx+5,ry+3,0,PI+.32,-.32);c.stroke();ln(12,L,x+d*62,y-50,x+d*84,y-64);}
      if(ex==='tear'){el(x+d*30,y+ry-6,22,17,'rgba(150,215,255,.95)');}}
    const b={smug:[-2,-26],angry:[34,-26],shock:[-30,-44],blue:[-26,2],cry:[-22,6],tear:[-20,4],happy:[-8,-26],flat:[0,0],iq:[6,-20]}[ex]??[-6,-22],yb=Y-124;ln(13,S.brow,x-46*d,yb+b[0],x+46*d,yb+(ex==='smug'&&s?-40:b[1]*.4+ (ex==='angry'?-14:0)));});
  // 口
  const mx=FW/2,my=Y+132,R='#a8324a',tg='#ff8f8f';const open=(w,h)=>{const P=()=>{c.beginPath();c.moveTo(mx-w,my-8);c.quadraticCurveTo(mx,my-20,mx+w,my-8);c.quadraticCurveTo(mx+w*.9,my+h,mx,my+h);c.quadraticCurveTo(mx-w*.9,my+h,mx-w,my-8);c.closePath();};c.save();P();c.fillStyle=R;c.fill();c.clip();el(mx,my+h,w*.75,h*.5,tg);c.restore();P();c.lineWidth=9;c.strokeStyle=L;c.stroke();};
  const big=['shock','cry','angry'].includes(ex);
  if(mo===0){if(ex==='smug')qd(11,L,mx-44,my+6,mx+14,my+34,mx+58,my-14);else if(ex==='flat'||ex==='dead')ln(11,L,mx-30,my+10,mx+30,my+10);else if(ex==='shock'||ex==='blue')qd(11,L,mx-40,my+22,mx,my-16,mx+40,my+22);else if(ex==='cry'||ex==='tear'||ex==='angry')qd(11,L,mx-36,my+22,mx,my-10,mx+36,my+22);else{qd(11,L,mx-42,my,mx-20,my+28,mx,my+4);qd(11,L,mx,my+4,mx+20,my+28,mx+42,my);}}
  else open(mo===1?(big?48:36):(big?72:52),mo===1?(big?52:36):(big?118:72));
  if(ex==='blue'||ex==='sweat'||ex==='iq3'||ex==='iqs'){c.fillStyle='#a9ddff';c.strokeStyle='#5a9bd0';c.lineWidth=6;c.beginPath();c.moveTo(FW-128,150);c.quadraticCurveTo(FW-90,215,FW-128,222);c.quadraticCurveTo(FW-166,215,FW-128,150);c.fill();c.stroke();}
  if(ex==='angry'){c.strokeStyle='#e0304a';c.lineWidth=11;const a=FW-150,b=110;for(const[q,w]of[[1,1],[-1,1],[1,-1],[-1,-1]]){c.beginPath();c.moveTo(a+q*10,b+w*34);c.quadraticCurveTo(a+q*10,b+w*10,a+q*34,b+w*10);c.stroke();}}
}
const faceTex=(id,S,ex,mo,bk)=>FC[[id,ex,mo,bk]]??=tex(FW,FH,c=>drawFace(c,ex,mo,bk,S));
// ---------- 人物。kind: zunda / metan / kid / adult
let UID=0;
export function chara(O={}){const id=O.id??('c'+UID++),S={eye:O.eye??['#4a2f22','#7a4a30','#c98a52','#2a1a18'],brow:O.brow??'#5a4030',cheek:O.cheek},skin=toon(O.skin??0xffe3cf,{rim:.12}),hm=toon(O.hair??0x5a3d2e),top=toon(O.top??0xffffff),bot=toon(O.bot??0x4a5d8a),shoe=toon(O.shoe??0x6b4a3a),sl=O.sleeve?toon(O.sleeve):top;
  const h=new T.Group(),R=.44,hd=mesh(sph(R,48,36),skin,{s:[1.04,.96,1]});h.add(hd);const fm=new T.MeshToonMaterial({gradientMap:grad,transparent:true,depthWrite:false,emissive:0xffffff,emissiveIntensity:.0});const fg=new T.SphereGeometry(R*1.006,40,30,PI*.5-1.02,2.04,PI*.5-.8,1.7);const f=new T.Mesh(fg,fm);f.scale.set(1.04,.96,1);f.rotation.y=0;f.renderOrder=3;h.add(f);
  // 髪
  const tuft=(x,y,z,rx,ry,rz,w,l,m=hm,o={})=>{const e=mesh(sph(1,18,14),m,{p:[x,y,z],r:[rx,ry,rz],s:[w,l,w*.62],...o});h.add(e);return e;};
  if(!O.bald){h.add(mesh(new T.SphereGeometry(R*1.09,44,30,0,PI*2,0,PI*.5),hm,{p:[0,.035,-.035],r:[-.42,0,0],s:[1.05,1,1.04]}));h.add(mesh(sph(R*1.02,32,24),hm,{p:[0,-.0,-.075],s:[1.07,.98,.98]}));
    const B=O.bangs??5;for(let i=0;i<B;i++){const u=(i-(B-1)/2)/((B-1)/2),a=u*1.02;tuft(Math.sin(a)*R*.93,.235-Math.abs(u)*.055,Math.cos(a)*R*.86+.035,.42,a,-u*.38,.115,.165+(i%2)*.02);}
    for(const s of[1,-1])tuft(s*.43,-.05,.1,0,0,s*.1,.075,.24);}
  const ears=[];
  if(O.kind==='zunda'){const pod=toon(0x86c440),bean=toon(0xb5e468);for(const s of[1,-1]){const g=G(mesh(cap(.082,.36),pod,{p:[0,.24,0],s:[1,1,.8]}));for(let k=0;k<3;k++)g.add(mesh(sph(.094,18,14),bean,{p:[0,.09+k*.15,.018],s:[1,.86,.86]}));g.add(mesh(new T.ConeGeometry(.04,.12,12),pod,{p:[0,.52,0]}));at(g,s*.3,.33,-.03);g.rotation.z=-s*.95;h.add(g);ears.push(g);}tuft(.03,.5,.05,.5,0,-.35,.035,.12);tuft(-.05,.5,.02,.3,0,.5,.03,.1);}
  if(O.kind==='metan')for(const s of[1,-1]){const g=new T.Group();for(let k=0;k<6;k++)g.add(mesh(sph(.155-k*.017,20,14),hm,{p:[Math.sin(k*1.4)*.03,-k*.135,Math.cos(k*1.4)*.03],s:[1,.72,1],r:[.35,k,.25]}));g.add(mesh(rbox(.2,.12,.1,.04),toon(0x3a3350),{p:[0,.1,.02]}));at(g,s*.52,.12,-.1);g.rotation.z=s*.12;h.add(g);ears.push(g);}
  if(O.kind==='long')h.add(mesh(cap(.36,.35),hm,{p:[0,-.24,-.16],s:[1.12,1,.6]}));if(O.kind==='bun')h.add(mesh(sph(.17),hm,{p:[0,.42,-.22]}));if(O.kind==='twin')for(const s of[1,-1])h.add(mesh(sph(.13),hm,{p:[s*.5,-.05,-.1],s:[.8,1.5,.8]}));
  if(O.glass)for(const s of[1,-1])h.add(mesh(new T.TorusGeometry(.12,.013,10,32),toon(0x3a3350),{p:[s*.165,.0,.425],r:[0,s*.32,0],...N}));if(O.cap)h.add(mesh(new T.SphereGeometry(R*1.17,32,18,0,PI*2,0,PI*.42),toon(O.cap),{p:[0,.06,-.03],r:[-.14,0,0]}),mesh(cyl(.33,.36,.035),toon(O.capb??0x2b2b44),{p:[0,.27,.27],r:[.22,0,0],s:[1,1,.75]}));
  h.position.y=1.17;h.traverse(q=>{if(q.isMesh&&q.material===skin)q.receiveShadow=true;});
  // 体
  const tall=O.tall??1,bd=G(mesh(new T.CylinderGeometry(.155,.235,.42*tall,28,1),top,{p:[0,.56,0]}),mesh(sph(.156,24,16),top,{p:[0,.56+.21*tall,0],s:[1,.6,1],ol:false}));
  if(O.skirt)bd.add(mesh(new T.CylinderGeometry(.2,.35,.26,28),bot,{p:[0,.36,0]}));else bd.add(mesh(cyl(.236,.245,.16),bot,{p:[0,.36,0]}));
  if(O.kind==='zunda'){const st=toon(0x7a9c3a);for(const s of[1,-1])bd.add(mesh(rbox(.05,.42,.025,.01),st,{p:[s*.095,.56,.2],r:[-.19,0,s*-.06],ol:false}),mesh(rbox(.05,.42,.025,.01),st,{p:[s*.095,.56,-.2],r:[.19,0,s*-.06],ol:false}));bd.add(mesh(new T.TorusGeometry(.15,.03,10,28),toon(0xa9d95a),{p:[0,.75,0],r:[PI/2,0,0],ol:false}),mesh(sph(.03),toon(0xffd54a),{p:[.0,.48,.225],...N}));}
  if(O.tie)bd.add(mesh(rbox(.06,.26,.03,.012),toon(O.tie),{p:[0,.6,.2],r:[-.18,0,0],ol:false}));if(O.apron)bd.add(mesh(rbox(.3,.42,.05,.03),toon(O.apron),{p:[0,.46,.215],r:[-.12,0,0]}));if(O.ribbon)for(const s of[1,-1])bd.add(mesh(sph(.06),toon(O.ribbon),{p:[s*.06,.73,.17],s:[1,.7,.5]}));
  const arm=s=>{const e=G(mesh(cap(.052,.13),O.short===false?sl:skin,{p:[0,-.1,0]}),mesh(sph(.07),skin,{p:[0,-.21,0]})),a=G(mesh(cap(.066,.13),sl,{p:[0,-.08,0]}),e);e.position.y=-.17;a.position.set(s*.185,.56+.17*tall,0);a.e=e;return a;},leg=s=>{const a=G(mesh(cap(.07,.14),O.pants?bot:skin,{p:[0,-.13,0]}),mesh(sph(.1),shoe,{p:[0,-.255,.035],s:[.9,.68,1.3]}));a.position.set(s*.105,.32,0);return a;};
  const aR=arm(-1),aL=arm(1),lR=leg(-1),lL=leg(1),up=G(bd,aL,aR,h),b=G(up,lL,lR);if(tall>1){h.position.y+=(tall-1)*.42;}
  if(O.randoseru){const c=toon(O.randoseru);bd.add(mesh(rbox(.34,.36,.17,.06),c,{p:[0,.58,-.27]}),mesh(rbox(.35,.2,.03,.02),c,{p:[0,.65,-.365]}));for(const s of[1,-1])bd.add(mesh(new T.TorusGeometry(.17,.02,8,20,PI),c,{p:[s*.13,.6,.02],r:[0,PI/2,0],s:[1.25,1,1],ol:false}));}
  const o=G(b,blob(.42));let ex='n',mo=0,bk=0;const me={o,b,up,bd,h,aL,aR,lL,lR,ears,O,talk:false,
    face(e){ex=e;return me;},
    // t:時刻, pose: 名前, ph: ずらし
    set(p,t,q={}){const s=Math.sin,br=s(t*2.6+(O.ph??0)),w=s(t*13);const P={stand:[.18,.18,.2,.2],smug:[-.25,.25,.95,.95,-1.9,-1.9],up:[-.2,-.2,2.75,2.75,0,0],point:[-1.55,.1,.05,.35,0,-.6],think:[-.9,-.55,.1,.25,-1.9,-1.2],run:[s(t*17)*1.1,-s(t*17)*1.1,.25,.25,-1.3,-1.3],sit:[-.55,-.55,.12,.12,-.5,-.5],hold:[-1.0,-1.0,-.05,-.05,-.55,-.55],reach:[-1.5,-1.5,.15,.15,0,0],hug:[-1.1,-1.1,-.3,-.3,-1.1,-1.1],down:[.05,.05,.1,.1],wave:[.1,-.2,.2,2.5+s(t*12)*.3,0,-.2],panic:[-.3+w*.3,-.3-w*.3,2.2,2.2,-.9,-.9],head:[-.6,-.6,1.95,1.95,-1.9,-1.9]}[p]??[0,0,.2,.2];
      aL.rotation.set(P[0],0,P[2]);aR.rotation.set(P[1],0,-P[3]);aL.e.rotation.set(P[4]??-.15,0,0);aR.e.rotation.set(P[5]??-.15,0,0);
      const rn=p==='run'?s(t*17):0,st=p==='sit';lL.rotation.x=st?-1.45:-rn*1.05;lR.rotation.x=st?-1.45:rn*1.05;b.position.y=(p==='run'?Math.abs(s(t*17))*.09:0)+(p==='jump'?0:0);up.scale.set(1-br*.007,1+br*.012,1-br*.007);up.rotation.set(p==='run'?.16:0,0,0);
      const tk=me.talk;h.rotation.set((q.hx??0)+(tk?s(t*11)*.035:0),(q.hy??0),(q.hz??0)+br*.018+(tk?s(t*7.3)*.045:0));
      ears.forEach((e,i)=>{const d=i?-1:1;e.rotation.z=O.kind==='zunda'?-d*(.95+(ex==='shock'||ex==='smug'?-.45:ex==='cry'||ex==='tear'||ex==='blue'?.55:0)+s(t*(tk?9:3)+i)*.05):d*.12+s(t*(tk?7:2.4)+i)*.05;});
      mo=tk?(s(t*24)+s(t*15.7+1)>.55?2:s(t*24)+s(t*15.7+1)>-.75?1:0):(q.mo??0);bk=((t+(O.ph??0)*1.7)%3.3)<.12?1:0;if(q.noblink)bk=0;fm.map=faceTex(id,S,ex,mo,bk);if(!me._m){fm.needsUpdate=true;me._m=1;}fm.emissiveIntensity=0;return me;}};
  return me;}
export const ZUNDA=(o={})=>chara({id:'zunda',kind:'zunda',hair:0xb9dd6c,brow:'#6c8a2e',eye:['#7a3f10','#e08a1e','#ffd964','#4a2208'],top:0xfffdf4,bot:0x8a7a4a,shoe:0x7aa23a,ph:.3,...o});
export const METAN=(o={})=>chara({id:'metan',kind:'metan',hair:0xf59ac0,brow:'#b0527a',eye:['#6a1d3a','#d2467a','#ffb0c8','#3a0e22'],top:0x3c3858,sleeve:0xffffff,bot:0xe8e2ee,skirt:true,shoe:0x3c3858,ribbon:0xe8476c,ph:1.1,bangs:5,...o});
// ---------- 場面（光・空）
export const sky=(a,b,c)=>new T.Mesh(sph(180,32,20),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{a:{value:new T.Color(a)},b:{value:new T.Color(b)}},vertexShader:'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 a,b;varying vec3 v;void main(){gl_FragColor=vec4(mix(a,b,smoothstep(-.05,.55,v.y)),1.);\n#include <colorspace_fragment>\n}'}));
export function scene(o={}){const s=new T.Scene();s.background=new T.Color(o.bg??0xbfe3f5);if(o.fog)s.fog=new T.Fog(...o.fog);const sun=new T.DirectionalLight(o.sc??0xfff0d6,o.sun??2.3),hm=new T.HemisphereLight(o.h1??0xeaf3ff,o.h2??0xe2c6a8,o.hemi??1.75),r=o.r??5;sun.position.set(...(o.sp??[3.5,7,6]));sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.radius=5;sun.shadow.bias=-.0005;sun.shadow.normalBias=.03;const c=sun.shadow.camera;c.left=-r;c.right=r;c.top=r;c.bottom=-r;c.near=.5;c.far=40;if(o.tg)sun.target.position.set(...o.tg);s.add(sun,sun.target,hm);s.sun=sun;s.hemi=hm;return s;}
export const wood=(w,h,a='#d9a86c',b='#c08a50',n=8)=>tex(1024,1024,(c)=>{c.fillStyle=a;c.fillRect(0,0,1024,1024);const q=1024/n;for(let i=0;i<n;i++){c.fillStyle=i%2?'rgba(255,240,210,.12)':'rgba(120,70,30,.07)';c.fillRect(0,i*q,1024,q);c.fillStyle=b;c.fillRect(0,i*q,1024,4);for(let k=0;k<3;k++){const x=(k*380+i*211)%1024;c.fillRect(x,i*q,4,q);}c.strokeStyle='rgba(140,85,40,.16)';c.lineWidth=3;for(let k=0;k<4;k++){c.beginPath();const y=i*q+16+k*q/4.6;c.moveTo(0,y);for(let x=0;x<=1024;x+=64)c.lineTo(x,y+Math.sin(x*.012+i*3+k)*5);c.stroke();}}});
export const floor=(w,d,map,o={})=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),toon(0xffffff,{map,rim:0,...o}));m.rotation.x=-PI/2;m.receiveShadow=true;return m;};
export const wall=(w,h,c,p,ry=0,map)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),toon(c,{map,rim:0}));m.position.set(...p);m.rotation.y=ry;m.receiveShadow=true;return m;};
// 窓（外の空が見える）
export const windowBox=(w,h,o={})=>{const f=toon(o.frame??0xffffff),g=G(pic(w,h,512,Math.round(512*h/w),(c,W,H)=>{const q=c.createLinearGradient(0,0,0,H);q.addColorStop(0,o.a??'#7cc7f2');q.addColorStop(1,o.b??'#e4f6ff');c.fillStyle=q;c.fillRect(0,0,W,H);if(o.draw)return o.draw(c,W,H);c.fillStyle='rgba(255,255,255,.95)';for(const[x,y,r]of[[.2,.32,.1],[.3,.28,.13],[.41,.33,.09],[.7,.5,.08],[.79,.46,.11],[.88,.51,.07]]){c.beginPath();c.arc(x*W,y*H,r*W*.75,0,7);c.fill();}c.fillStyle='#8fcf7a';c.beginPath();c.ellipse(W*.25,H*1.08,W*.5,H*.24,0,0,7);c.fill();c.fillStyle='#74b964';c.beginPath();c.ellipse(W*.85,H*1.1,W*.5,H*.26,0,0,7);c.fill();}));for(const[x,y,a,b]of[[0,h/2,w+.14,.08],[0,-h/2,w+.14,.1],[-w/2,0,.08,h],[w/2,0,.08,h],[0,0,.05,h]])g.add(mesh(rbox(a,b,.08,.02),f,{p:[x,y,.02]}));return g;};
// ---------- 描画・文字
export let R3,cam,cv,g,W=1080,H=1920;
export function boot(w=1080,h=1920){W=w;H=h;R3=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R3.setSize(W,H);R3.shadowMap.enabled=true;R3.shadowMap.type=T.PCFSoftShadowMap;R3.toneMapping=T.NoToneMapping;cam=new T.PerspectiveCamera(40,W/H,.05,400);cv=document.createElement('canvas');cv.width=W;cv.height=H;g=cv.getContext('2d');}
export const look=(p,q,fov=40,roll=0)=>{cam.fov=fov;cam.position.set(...p);cam.up.set(Math.sin(roll),Math.cos(roll),0);cam.lookAt(...q);cam.updateProjectionMatrix();};
let BC;export const show=(s,o={})=>{R3.render(s,cam);g.globalAlpha=1;g.drawImage(R3.domElement,0,0);
  // にじむ光＋うすいふち暗
  if(o.bloom!==0){BC??=Object.assign(document.createElement('canvas'),{width:W/8,height:H/8});const b=BC.getContext('2d');b.filter='brightness(.9) contrast(1.5) blur(3px)';b.drawImage(cv,0,0,W/8,H/8);g.save();g.globalCompositeOperation='screen';g.globalAlpha=o.bloom??.16;g.imageSmoothingQuality='high';g.drawImage(BC,0,0,W,H);g.restore();}
  const q=g.createRadialGradient(W/2,H*.48,H*.32,W/2,H*.5,H*.72);q.addColorStop(0,'rgba(30,10,50,0)');q.addColorStop(1,`rgba(30,10,50,${o.vig??.3})`);g.fillStyle=q;g.fillRect(0,0,W,H);};
export const pop=(t,t0,d=.22)=>{const u=cl((t-t0)/d);return u<=0?0:1+Math.sin(u*PI)*.2*(1-u)-(1-u)*(1-u);};
export const tx=(s,x,y,z,c,o={})=>{if(z<2)return;g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);g.globalAlpha=o.a??1;g.font=`900 ${z}px Zen`;while(g.measureText(s).width>(o.max??960)){z-=2;g.font=`900 ${z}px Zen`;}g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(o.sh!==0){g.shadowColor='rgba(20,10,40,.45)';g.shadowOffsetY=z*.07;g.shadowBlur=z*.08;}g.lineWidth=(o.st??.26)*z;g.strokeStyle=o.sc??'#1d1a2b';g.strokeText(s,0,0);g.shadowColor='transparent';if(o.sc2){g.lineWidth=(o.st??.26)*z*.55;g.strokeStyle=o.sc2;g.strokeText(s,0,0);}g.fillStyle=c;g.fillText(s,0,0);g.restore();};
export const speed=(t,a=1,col='255,255,255',cx=.5,cy=.45)=>{const r=Math.floor(t*24);g.save();g.translate(W*cx,H*cy);for(let i=0;i<54;i++){const an=(i*2.399+r*.7)%6.283,r0=W*.62+((i*97+r*53)%260),l=260+((i*61)%320);g.strokeStyle=`rgba(${col},${(.3+.45*((i*31+r*7)%10)/10)*a})`;g.lineWidth=3+(i%4)*3;g.beginPath();g.moveTo(Math.cos(an)*r0,Math.sin(an)*r0*1.35);g.lineTo(Math.cos(an)*(r0+l),Math.sin(an)*(r0+l)*1.35);g.stroke();}g.restore();};
export const flash=(t,t0,d=.16,c='255,255,255')=>{const u=t-t0;if(u>=0&&u<d){g.fillStyle=`rgba(${c},${.85*(1-u/d)})`;g.fillRect(0,0,W,H);}};
// 字幕: 「／」で前後に分ける、空白で改行。色は話す人ごと
export const caps=(t,L,col,y=1395)=>{const l=L.find(l=>t>=l.t-.03&&t<l.t+l.dur+.12);if(!l||l.nocap)return;const q=l.text.split('／'),n=q.length;let i=0;if(n>1){const len=q.map(s=>s.replace(/[ 、。！？…]/g,'').length+1),tot=len.reduce((a,b)=>a+b);let acc=0,u=(t-l.t)/l.dur;for(;i<n-1;i++){acc+=len[i]/tot;if(u<acc)break;}}q[i].split(' ').forEach((s,k,a)=>tx(s,W/2,y+(k-(a.length-1)/2)*104,84,col[l.who]??'#fff',{st:.32,max:960}));};

// カット割り: [開始秒, 位置, 見る点, 画角, (終わりの位置, 終わりの見る点, 終わりの画角)]
export const cams=(u,L,end)=>{let i=0;while(i<L.length-1&&u>=L[i+1][0]-1e-4)i++;const c=L[i],e=L[i+1]?.[0]??end,k=ez((u-c[0])/Math.max(.1,e-c[0])),m=(a,b)=>b?a.map((v,j)=>lerp(v,b[j],k)):a,pu=1+.07*(1-eo((u-c[0])/.22)),d=Math.sin(u*1.3)*.012;const p=m(c[1],c[4]),q=m(c[2],c[5]);if(c[7])for(let j=0;j<2;j++)p[j]+=Math.sin(u*(47+j*13))*c[7];look([p[0]+d,p[1]+d*.7,p[2]],q,lerp(c[3],c[6]??c[3],k)*pu*(cams.z??1.14),c[8]??0);return i;};
export const title=(t,s,a=1)=>tx(s,W/2,232,60,'#fff',{st:.34,a,max:940});
export const hook=(t,end,A,B)=>{if(t>end)return;const k=t<.14?1+.22*(1-t/.14):1,o=1-cl((t-end+.12)/.12);tx(A,W/2,345,118*k,'#fff',{st:.36,rot:-.03,max:1000,a:o});tx(B,W/2,505,158*k,'#ffe14d',{st:.34,rot:-.03,max:1010,a:o});};
export const big=(t,a,b,s,z,c='#ffe14d',o={})=>{if(t>a&&t<b)tx(s,W/2,o.y??430,z*pop(t,a,.18),c,{st:.34,...o});};
export const quake=(u,t0,a=26,d=.5)=>{const k=u-t0;if(k<0||k>d)return;const m=a*(1-k/d),x=Math.sin(k*90)*m,y=Math.cos(k*73)*m;const c=quake.c??=document.createElement('canvas');c.width=W;c.height=H;c.getContext('2d').drawImage(cv,0,0);g.drawImage(c,x-m,y-m,W+2*m,H+2*m);};
