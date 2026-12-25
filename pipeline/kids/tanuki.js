// 主人公タヌキ（子ども向け英語動画）。1体の3Dモデルだけを使い、色は palette.json だけから取る。前=+z、足もと=y0、背たけ 約2.2
import * as T from 'three'; export {T};
export const PAL=await fetch('/palette.json').then(r=>r.json());
export const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,k)=>a+(b-a)*k,PI=Math.PI,V=(...a)=>new T.Vector3(...a);
// やわらかいおもちゃの質感（ふちが少し明るい）
export const mat=(c,o={})=>{const m=new T.MeshStandardMaterial({color:c,roughness:.72,metalness:0,...o});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','float rk=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),2.6);outgoingLight+=diffuseColor.rgb*rk*.42;\n#include <opaque_fragment>');};return m;};
const mesh=(g,m,p,s,r)=>{const q=new T.Mesh(g,m);if(p)q.position.set(...p);if(s)q.scale.set(...s);if(r)q.rotation.set(...r);q.castShadow=q.receiveShadow=true;return q;};
const sph=(r=1,a=48,b=36)=>new T.SphereGeometry(r,a,b),G=(...a)=>{const g=new T.Group();g.add(...a);return g;};
// ---------- 顔の絵（頭の前の面に、正面からまっすぐ写す）。W×H の範囲＝頭の座標 ±FX, ±FY
const CW=1200,CH=1000,FX=.66,FY=.55,PX=CW/(2*FX),FC={};
const X=x=>CW/2+x*PX,Y=y=>CH/2-y*PX;
// part: 'eye'=頭の面（目・まゆ・ほお） / 'mouth'=口もとの面（口だけ）
function drawFace(c,ex,mo,bk,part){const P=PAL;c.lineCap=c.lineJoin='round';
  const el=(x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(X(x),Y(y),a*PX,b*PX,r,0,7);c.fillStyle=f;c.fill();};
  const curve=(w,col,x0,y0,cx,cy,x1,y1)=>{c.lineWidth=w*PX;c.strokeStyle=col;c.beginPath();c.moveTo(X(x0),Y(y0));c.quadraticCurveTo(X(cx),Y(cy),X(x1),Y(y1));c.stroke();};
  const EX=.235,EY=.0;
  if(part==='eye'){
  for(const s of[-1,1])el(s*(EX+.028),EY-.03,.178,.2,P.furDark,s*.42);               // タヌキの目のまわり
  for(const s of[-1,1]){const q=c.createRadialGradient(X(s*.43),Y(-.17),2,X(s*.43),Y(-.17),.095*PX);q.addColorStop(0,P.cheek);q.addColorStop(.55,P.cheek);q.addColorStop(1,P.cheek+'00');c.fillStyle=q;c.fillRect(X(s*.43)-110,Y(-.17)-110,220,220);}
  for(const s of[-1,1]){const x=s*EX,wink=ex==='pose'&&s===1;
    const shut=bk||ex==='laugh'||ex==='sleep'||wink;
    if(shut){el(x,EY,.118,.126,P.lid);
      if((ex==='laugh'||wink)&&!(bk&&!wink&&ex!=='laugh'))curve(.03,P.ink,x-.078,EY-.03,x,EY+.095,x+.078,EY-.03);
      else curve(.03,P.ink,x-.078,EY-.01,x,EY-.075,x+.078,EY-.01);
    }else{const big=ex==='surprise',r=big?1.13:1,rx=.126*r,ry=.146*r;el(x,EY,rx,ry,P.white);
      c.save();c.beginPath();c.ellipse(X(x),Y(EY),rx*PX,ry*PX,0,0,7);c.clip();
      const k=big?.62:1,px=x-s*.012,py=EY+(ex==='trouble'?-.012:-.004);el(px,py,.094*k,.115*k,P.ink);el(px,py-.045*k,.05*k,.036*k,'#7B4A52');
      el(px-.028*k,py+.04*k,.032*k,.038*k,P.white);el(px+.034*k,py-.036*k,.014*k,.016*k,P.white);
      if(ex==='sleepy'){c.fillStyle=P.lid;c.fillRect(X(x)-200,Y(EY+.2),400,.2*PX);}
      c.restore();if(ex==='smile')el(x,EY-.163,.118,.062,P.furDark);
      if(ex==='sleepy')curve(.024,P.ink,x-.105,EY,x,EY,x+.105,EY);
    }
    // まゆ
    const b={normal:[.215,.23,.215],smile:[.22,.25,.22],laugh:[.215,.25,.215],surprise:[.235,.28,.235],trouble:[.18,.23,.262],pose:[.215,.25,.225],sleepy:[.2,.212,.2],sleep:[.2,.212,.2]}[ex];
    curve(.036,P.furDark,x+s*.075,EY+b[0],x,EY+b[1],x-s*.075,EY+b[2]);
  }
  return;}
  // 口（鼻の下）
  const my=-.262;curve(.016,P.ink,0,-.17,0,-.2,0,my+.035);
  const open=(w,h,o={})=>{c.save();c.beginPath();c.moveTo(X(-w),Y(my+.03));if(o.round){c.ellipse(X(0),Y(my-h*.4),w*PX,h*.62*PX,0,0,7);}else{c.quadraticCurveTo(X(0),Y(my-.005),X(w),Y(my+.03));c.bezierCurveTo(X(w*1.02),Y(my-h*1.05),X(-w*1.02),Y(my-h*1.05),X(-w),Y(my+.03));}
    c.closePath();c.fillStyle=P.mouth;c.fill();c.clip();el(0,my-h*(o.round?.95:.83),w*.72,h*.42,P.tongue);if(o.teeth){c.fillStyle=P.white;c.beginPath();c.roundRect(X(-w*.62),Y(my+.05),w*1.24*PX,(.062+h*.06)*PX,14);c.fill();}c.restore();
    c.lineWidth=.016*PX;c.strokeStyle=P.ink;c.beginPath();if(o.round)c.ellipse(X(0),Y(my-h*.4),w*PX,h*.62*PX,0,0,7);else{c.moveTo(X(-w),Y(my+.03));c.quadraticCurveTo(X(0),Y(my-.005),X(w),Y(my+.03));c.bezierCurveTo(X(w*1.02),Y(my-h*1.05),X(-w*1.02),Y(my-h*1.05),X(-w),Y(my+.03));}c.closePath();c.stroke();};
  const m=mo??{normal:'rest',smile:'grin',laugh:'A',surprise:'o',trouble:'wavy',pose:'grin2',sleepy:'flat',sleep:'flat'}[ex];
  if(m==='rest'){curve(.018,P.ink,-.1,my+.025,-.05,my-.035,0,my+.02);curve(.018,P.ink,.1,my+.025,.05,my-.035,0,my+.02);}
  else if(m==='grin')open(.125,.105);else if(m==='grin2')open(.14,.11,{teeth:1});
  else if(m==='flat')curve(.018,P.ink,-.05,my,0,my-.012,.05,my);
  else if(m==='wavy'){c.lineWidth=.018*PX;c.strokeStyle=P.ink;c.beginPath();c.moveTo(X(-.09),Y(my-.03));c.quadraticCurveTo(X(-.055),Y(my+.035),X(-.02),Y(my-.008));c.quadraticCurveTo(X(.015),Y(my-.045),X(.045),Y(my));c.quadraticCurveTo(X(.07),Y(my+.025),X(.092),Y(my-.03));c.stroke();}
  else if(m==='o')open(.06,.115,{round:1});else if(m==='O')open(.085,.15,{round:1});
  else if(m==='e')open(.13,.075,{teeth:1});else if(m==='a')open(.095,.1);else if(m==='A')open(.145,.138,{teeth:1});
  else if(m==='m')curve(.02,P.ink,-.07,my+.005,0,my-.02,.07,my+.005);
}
export const faceTex=(ex,mo,bk,part)=>FC[[ex,part==='eye'?'':mo,part==='eye'?bk:0,part]]??=(()=>{const c=document.createElement('canvas');c.width=CW;c.height=CH;drawFace(c.getContext('2d'),ex,mo,bk,part);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;})();
const planar=(g,ox=0,oy=0,sx=1,sy=1)=>{const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)*sx+ox)/(2*FX)+.5,(p.getY(i)*sy+oy)/(2*FY)+.5);return g;};
// ---------- ゴムみたいに曲がる手足（肩→手、腰→足を1本の管で毎フレームつなぐ。関節がはずれない）
const tube=(m,n=14,k=18)=>{const g=new T.BufferGeometry(),pos=new Float32Array((n+1)*(k+1)*3),ix=[];for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=i*(k+1)+j,b=a+k+1;ix.push(a,b,a+1,b,b+1,a+1);}g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(ix);const q=new T.Mesh(g,m);q.castShadow=q.receiveShadow=true;q.frustumCulled=false;
  q.bend=(P,rad)=>{let N0=null;for(let i=0;i<=n;i++){const t=i/n,c=P(t),d=P(Math.min(1,t+.01)).sub(P(Math.max(0,t-.01))).normalize();if(!N0){N0=Math.abs(d.z)<.9?V(0,0,1):V(1,0,0);}N0=N0.clone().addScaledVector(d,-N0.dot(d)).normalize();const B=d.clone().cross(N0),r=rad(t);for(let j=0;j<=k;j++){const a=j/k*PI*2,o=(i*(k+1)+j)*3,x=Math.cos(a)*r,y=Math.sin(a)*r;pos[o]=c.x+N0.x*x+B.x*y;pos[o+1]=c.y+N0.y*x+B.y*y;pos[o+2]=c.z+N0.z*x+B.z*y;}}g.attributes.position.needsUpdate=true;g.computeVertexNormals();
    // つぎ目の法線をそろえる
    const nm=g.attributes.normal;for(let i=0;i<=n;i++){const a=i*(k+1),b=a+k;const x=nm.getX(a)+nm.getX(b),y=nm.getY(a)+nm.getY(b),z=nm.getZ(a)+nm.getZ(b),l=Math.hypot(x,y,z)||1;nm.setXYZ(a,x/l,y/l,z/l);nm.setXYZ(b,x/l,y/l,z/l);}};return q;};
const bez=(a,b,c)=>t=>V(...['x','y','z'].map(k=>(1-t)*(1-t)*a[k]+2*(1-t)*t*b[k]+t*t*c[k]));
export const REST={x:0,y:0,z:0,ry:0,rx:0,rz:0,sq:0,hx:0,hy:0,hz:0,hL:[.6,.62,.2],hR:[-.6,.62,.2],hLr:0,hRr:0,fL:[.24,0,.06,.22,0],fR:[-.24,0,.06,-.22,0],eL:0,eR:0,tail:0,tailUp:0,ear:0,face:'normal',mouth:null,blink:0};
export function tanuki(){const P=PAL,fur=mat(P.fur),dk=mat(P.furDark),cr=mat(P.cream),bd=mat(P.band,{roughness:.6}),bdd=mat(P.bandDark,{roughness:.6}),R=.56,HS=[1.14,.96,1];
  // 頭
  const fm=new T.MeshStandardMaterial({transparent:true,roughness:.55,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  const mm=fm.clone(),patch=(r,s,p,M=fm)=>{const g=new T.SphereGeometry(r,64,48);const m=new T.Mesh(planar(g,p[0],p[1],s[0],s[1]),M);m.scale.set(...s.map(v=>v*1.004));m.position.set(...p);m.receiveShadow=true;m.renderOrder=2;
    const ps=g.attributes.position,ix=g.index.array,k=[];for(let i=0;i<ix.length;i+=3){if((ps.getZ(ix[i])+ps.getZ(ix[i+1])+ps.getZ(ix[i+2]))/3>r*.12)k.push(ix[i],ix[i+1],ix[i+2]);}g.setIndex(k);return m;};
  const MZ=[0,-.2,.445],MS=[.27,.2,.18];
  const ear=s=>{const e=G(mesh(sph(.155),fur,[0,.07,0],[1,1,.62]),mesh(sph(.105),dk,[0,.07,.05],[1,1,.62]));e.position.set(s*.42,.43,-.03);return e;};
  const earL=ear(1),earR=ear(-1);
  // はちまき（頭にそって巻く帯＋うしろ横の結び目）
  const band=mesh(new T.SphereGeometry(R*1.035,72,10,0,PI*2,PI*.228,PI*.108),mat(P.band,{roughness:.6,side:T.DoubleSide}),[0,0,0],HS);band.rotation.x=-.1;
  const kx=.47,ky=.335,kz=-.2,tl=(r1,l)=>{const s=new T.Shape();s.moveTo(-.03,0);s.bezierCurveTo(-.05,-l*.3,-.085,-l*.6,-.085,-l*.9);s.quadraticCurveTo(-.085,-l,-.02,-l);s.lineTo(.05,-l*1.04);s.quadraticCurveTo(.1,-l*1.04,.092,-l*.9);s.bezierCurveTo(.075,-l*.6,.05,-l*.3,.03,0);const q=mesh(new T.ExtrudeGeometry(s,{depth:.022,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:4,curveSegments:16}),bd,[0,0,0]);const g=G(q);g.rotation.set(0,.35,r1);return g;};
  const t1=tl(1.25,.3),t2=tl(.55,.34);const knot=G(mesh(sph(.075),bdd,[0,0,0],[1,1.1,1]),t1,t2);knot.position.set(kx,ky,kz);
  const head=G(mesh(sph(R),fur,null,HS),patch(R,HS,[0,0,0]),mesh(sph(1),cr,MZ,MS),patch(1,MS,MZ,mm),mesh(sph(.066),mat(P.nose,{roughness:.3}),[0,-.11,.635],[1.25,.85,.8]),earL,earR,band,knot);
  // 体
  const BR=.5,BS=[1,1.04,.93],belly=mesh(new T.SphereGeometry(BR*1.012,48,24,0,PI*2,0,.92),cr);belly.rotation.x=PI/2+.12;const body=G(mesh(sph(BR),fur),belly);body.scale.set(...BS);
  const torso=G(body);
  const aL=tube(fur),aR=tube(fur),lL=tube(dk),lR=tube(dk);
  const sdL=mesh(sph(.128),fur),sdR=mesh(sph(.128),fur);const hand=()=>G(mesh(sph(.135),dk,null,[1,1.02,.86]),mesh(sph(.058),dk,[.0,.05,.11],[.9,1.25,.9]));
  const foot=()=>G(mesh(sph(.17),dk,[0,.105,.075],[.92,.62,1.32]),mesh(sph(.05),cr,[0,.115,.285],[1.3,.9,.45]));
  for(const m of[aL,aR,sdL,sdR])m.receiveShadow=false;
  const hL=hand(),hR=hand(),fL=foot(),fR=foot();
  // しっぽ（しま模様はきっちり固定）
  const tn=168,tail=tube(new T.MeshStandardMaterial({vertexColors:true,roughness:.75}),tn,22);{const c=new Float32Array((tn+1)*23*3),a=new T.Color(P.fur),b=new T.Color(P.furDark);for(let i=0;i<=tn;i++){const q=(Math.floor(i/tn*6.999+1)%2)?a:b;for(let j=0;j<=22;j++)q.toArray(c,(i*23+j)*3);}tail.geometry.setAttribute('color',new T.BufferAttribute(c,3));}
  // 影（足ごと・体）
  const st=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=x.createRadialGradient(64,64,3,64,64,62);q.addColorStop(0,'rgba(50,30,60,.6)');q.addColorStop(1,'rgba(50,30,60,0)');x.fillStyle=q;x.fillRect(0,0,128,128);return new T.CanvasTexture(c);})();
  const sh=(w,d)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:st,transparent:true,depthWrite:false}));m.rotation.x=-PI/2;m.position.y=.006;m.renderOrder=1;return m;};
  const sB=sh(1.5,1.2),sL=sh(.52,.68),sR=sh(.52,.68);
  const upper=G(torso,head,hL,hR),o=G(upper,aL,aR,sdL,sdR,lL,lR,fL,fR,tail,sB,sL,sR);
  const me={o,head,parts:{ears:2,hands:2,feet:2,tailBands:7},
    // 姿勢 q は REST の上書き。手・足の位置は根もとの座標で指定（足の y=0 が接地）
    set(q={}){const p={...REST,...q},k=p.sq,sy=1-k,sx=1+k*.55;                         // sq>0 つぶれる / <0 のびる（体積はほぼ一定）
      const base=.215+p.y;torso.position.set(p.x,base+.52*sy,p.z);torso.scale.set(sx,sy,sx);torso.rotation.set(p.rx,p.ry,p.rz);
      const up=V(0,1,0).applyEuler(torso.rotation),piv=torso.position;head.position.copy(piv).addScaledVector(up,.89*sy+.0);head.rotation.set(p.rx*.6+p.hx,p.ry+p.hy,p.rz*.6+p.hz);const hk=k*.35;head.scale.set(1+hk*.5,1-hk,1+hk*.5);
      const at=(x,y,z)=>V(x*sx,y*sy,z*sx).applyEuler(torso.rotation).add(piv);
      for(const[s,ar,h,t,e,hr]of[[1,aL,hL,p.hL,p.eL,p.hLr],[-1,aR,hR,p.hR,p.eR,p.hRr]]){const a=at(s*.36,.27,.04),b=V(...t),m=a.clone().add(b).multiplyScalar(.5);m.x+=s*(.09+e);m.y-=.05-e*.4;h.position.copy(b);h.rotation.set(0,s*.3,s*-.2+hr);h.scale.x=s;const B=bez(a,m,b);ar.bend(B,u=>lerp(.125,.098,u));(s>0?sdL:sdR).position.copy(a);}
      for(const[s,lg,f,t,sw]of[[1,lL,fL,p.fL,sL],[-1,lR,fR,p.fR,sR]]){const a=at(s*.21,-.36,.02),b=V(t[0],t[1]+.12,t[2]),m=a.clone().add(b).multiplyScalar(.5);m.z+=.05;f.position.set(t[0],t[1],t[2]);f.rotation.set(t[4],t[3],0);lg.bend(bez(a,m,b),()=>.135);sw.position.set(t[0],.007,t[2]+.06);const w=1/(1+t[1]*2.6);sw.material.opacity=.95*w*w;sw.scale.setScalar(1+t[1]*.5);}
      sB.position.set(p.x,.006,p.z);sB.material.opacity=.62/(1+p.y*2.2);
      const ta=at(0,-.2,-.36),dirY=.34+p.tailUp,w=p.tail,back=(x,y,z)=>V(x,y,z).applyEuler(torso.rotation),T1=ta.clone().add(back(w*.25,-.1,-.42)),T2=ta.clone().add(back(w*.95+.0,dirY,-.62)),TB=bez(ta,T1,T2),tr=u=>(.1+.12*Math.sin(Math.min(1,u*1.15)*PI*.72))*(u>.78?Math.sqrt(Math.max(0,1-((u-.78)/.22)**2)):1)+.0005;tail.bend(TB,tr);
      earL.rotation.z=-.42-p.ear;earR.rotation.z=.42+p.ear;t1.rotation.z=1.25+Math.sin(p.tail*2)*.12;t2.rotation.z=.55+Math.sin(p.tail*2)*.1;
      fm.map=faceTex(p.face,p.mouth,p.blink?1:0,'eye');mm.map=faceTex(p.face,p.mouth,0,'mouth');if(!me._m){fm.needsUpdate=mm.needsUpdate=true;me._m=1;}me.p=p;return me;}};
  me.set();return me;}
export function light(s,o={}){const k=new T.DirectionalLight(0xfff3df,o.key??2.15);k.position.set(-3,6,5.5);k.castShadow=true;k.shadow.mapSize.set(2048,2048);const r=o.r??3;Object.assign(k.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:18});k.shadow.radius=6;k.shadow.bias=-.0006;k.shadow.normalBias=.03;const f=new T.DirectionalLight(0xcfe3ff,.7);f.position.set(4,2.5,4);s.add(k,f,new T.HemisphereLight(0xffffff,0xffdcc0,o.hemi??1.5));return k;}
export function renderer(w,h){const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true});r.setSize(w,h);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NoToneMapping;return r;}
