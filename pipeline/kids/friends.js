// 4体のなかま（くま Dozo・うさぎ Hoppo・あひる Waddo・かえる Ribbo）。同じ骨組みなので同じ振り付けで踊れる。色は friends.json だけ。前=+z、足もと=y0
import * as T from 'three'; export {T};
export const CAST=await fetch('/friends.json').then(r=>r.json());
export const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),lerp=(a,b,k)=>a+(b-a)*k,PI=Math.PI,V=(...a)=>new T.Vector3(...a);
// アニメ塗り: 光が当たる所＝パレットの色そのまま、かげ＝1段だけ濃い色（ぼかさない）
const GM=(()=>{const t=new T.DataTexture(new Uint8Array([0,0,0,255,255,255,255,255]),8,1,T.RedFormat);t.minFilter=t.magFilter=T.LinearFilter;t.needsUpdate=true;return t;})();
// LOOK.ex=全部の素材に足す仕上げ、ex=その素材だけの仕上げ（lr=ぼかす前の明るさ, lm=0かげ〜1ひなた）
export const LOOK={ex:'',post:''};   // post=いちばん最後（髪のつやのあと）に足す仕上げ（夜の明かりなど）
export const cel=(m,sh='vec3(.80,.62,.66)',ex='')=>{const lk=LOOK.ex,po=LOOK.post??'';m.gradientMap=GM;m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>','vec3 dc=max(diffuseColor.rgb,vec3(.004));float lm=dot(reflectedLight.directDiffuse/dc,vec3(.3333));float lr=lm;lm=smoothstep(.40,.60,lm);outgoingLight=diffuseColor.rgb*mix('+sh+',vec3(1.),lm);'+lk+ex+po+'\n#include <opaque_fragment>');};m.customProgramCacheKey=()=>'cel'+sh+lk+ex+po;return m;};
export const mat=(c,o={})=>{const{roughness,metalness,shade,...q}=o;return cel(new T.MeshToonMaterial({color:c,...q}),shade);};
// 線画のふちどり: 形をひとまわり大きくした裏側だけを、こい線の色で描く（太さは画面のピクセルで一定）
export const LINE={res:new T.Vector2(1080,1920)};const OLM={};
export const outline=(q,px=5,col='#4A2416',back=.0)=>{const k=[px,col,back].join();const m=OLM[k]??=new T.ShaderMaterial({side:T.BackSide,uniforms:{px:{value:px},res:{value:LINE.res},col:{value:new T.Color(col).convertLinearToSRGB()},back:{value:back}},vertexShader:'uniform float px,back;uniform vec2 res;void main(){vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);vec3 n=normalize(normalMatrix*normal);p.xy+=n.xy*px*2./res*p.w;p.z+=back*p.w;gl_Position=p;}',fragmentShader:'uniform vec3 col;void main(){gl_FragColor=vec4(col,1.);}'});const o=new T.Mesh(q.geometry,m);o.frustumCulled=false;o.castShadow=o.receiveShadow=false;o.userData.ol=1;q.add(o);return q;};
export const outlineAll=(g,px,col,back,skip=()=>false)=>{const L=[];g.traverse(q=>{if(q.isMesh&&!q.userData.ol&&!q.userData.nol&&!q.material.transparent&&!skip(q))L.push(q);});L.forEach(q=>outline(q,px,col,back));return g;};
export const mesh=(g,m,p,s,r)=>{const q=new T.Mesh(g,m);if(p)q.position.set(...p);if(s)q.scale.set(...s);if(r)q.rotation.set(...r);q.castShadow=q.receiveShadow=true;return q;};
export const sph=(r=1,a=48,b=36)=>new T.SphereGeometry(r,a,b),G=(...a)=>{const g=new T.Group();g.add(...a);return g;};
// ---------- 顔の絵（頭の前の面に、正面からまっすぐ写す）。W×H の範囲＝頭の座標 ±FX, ±FY
const CW=1200,CH=1000,FX=.66,FY=.55,PX=CW/(2*FX),FC={};
const X=x=>CW/2+x*PX,Y=y=>CH/2-y*PX;
const frog0=P=>P.kind==='frog';
// part: 'eye'=頭の面（目・まゆ・ほお） / 'mouth'=口もとの面（口だけ）
function drawFace(c,ex,mo,bk,part,P){c.lineCap=c.lineJoin='round';
  const el=(x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(X(x),Y(y),a*PX,b*PX,r,0,7);c.fillStyle=f;c.fill();};
  const curve=(w,col,x0,y0,cx,cy,x1,y1)=>{c.lineWidth=w*PX;c.strokeStyle=col;c.beginPath();c.moveTo(X(x0),Y(y0));c.quadraticCurveTo(X(cx),Y(cy),X(x1),Y(y1));c.stroke();};
  const frog=P.kind==='frog',EX=frog?.29:P.kind==='duck'?.215:.225,EY=frog?.36:P.kind==='duck'?.05:.02,CX=frog?.5:.43,CY=frog?-.06:-.15;
  if(part==='eye'){
  for(const s of[-1,1]){const q=c.createRadialGradient(X(s*CX),Y(CY),2,X(s*CX),Y(CY),.1*PX);q.addColorStop(0,P.cheek);q.addColorStop(.55,P.cheek);q.addColorStop(1,P.cheek+'00');c.fillStyle=q;c.fillRect(X(s*CX)-110,Y(CY)-110,220,220);}
  for(const s of[-1,1]){const x=s*EX,wink=ex==='pose'&&s===1;
    const shut=bk||ex==='laugh'||ex==='sleep'||wink;
    if(ex==='cheer'){el(x,EY,.125,.135,P.lid);c.lineWidth=.036*PX;c.strokeStyle=P.ink;c.beginPath();c.moveTo(X(x+s*.075),Y(EY+.07));c.lineTo(X(x-s*.07),Y(EY));c.lineTo(X(x+s*.075),Y(EY-.07));c.stroke();}
    else if(shut){el(x,EY,.125,.135,P.lid);
      if((ex==='laugh'||wink)&&!(bk&&!wink&&ex!=='laugh'))curve(.036,P.ink,x-.088,EY-.035,x,EY+.115,x+.088,EY-.035);
      else curve(.034,P.ink,x-.088,EY-.005,x,EY-.085,x+.088,EY-.005);
    }else{const big=ex==='surprise',r=big?1.1:1,rx=.131*r,ry=.158*r;el(x,EY,rx,ry,P.white);
      c.save();c.beginPath();c.ellipse(X(x),Y(EY),rx*PX,ry*PX,0,0,7);c.clip();
      const k=big?.55:1,px=x-s*.014,py=EY-.012;el(px,py,.104*k,.134*k,P.ink);
      const g=c.createLinearGradient(0,Y(py+.02*k),0,Y(py-.125*k));g.addColorStop(0,P.iris[0]);g.addColorStop(1,P.iris[1]);el(px,py-.03*k,.084*k,.092*k,g);el(px,py-.004*k,.05*k,.062*k,P.ink);
      if(ex==='spark'){c.fillStyle=P.white;const st=(sx,sy,R)=>{c.beginPath();for(let q=0;q<8;q++){const a=q*PI/4,d=q%2?R*.36:R;c.lineTo(X(sx)+Math.cos(a)*d*PX,Y(sy)+Math.sin(a)*d*PX);}c.closePath();c.fill();};st(px-.03,py+.045,.056);st(px+.042,py-.05,.034);}
      else{el(px-.036*k,py+.055*k,.038*k,.045*k,P.white);el(px+.04*k,py-.055*k,.018*k,.021*k,P.white);}
      if(ex==='half'){c.fillStyle=P.lid;c.fillRect(X(x)-240,Y(EY+.22),480,.2*PX);}
      c.restore();
      if(ex==='half')curve(.03,P.ink,x-.12,EY+.015,x,EY+.022,x+.12,EY+.015);
      else{c.lineWidth=.034*PX;c.strokeStyle=P.ink;c.beginPath();c.ellipse(X(x),Y(EY-.004),rx*PX,ry*PX,0,PI*1.12,PI*1.88);c.stroke();if(P.kind==='bunny'){c.lineWidth=.026*PX;c.beginPath();c.moveTo(X(x+s*rx*.93),Y(EY+.055));c.lineTo(X(x+s*(rx+.035)),Y(EY+.085));c.stroke();}}
    }
    if(!frog){// まゆ
    const b={normal:[.215,.23,.215],smile:[.22,.25,.22],laugh:[.215,.25,.215],surprise:[.235,.28,.235],trouble:[.18,.23,.262],pose:[.215,.25,.225],sleep:[.2,.212,.2],half:[.2,.225,.24],cheer:[.21,.25,.23],spark:[.235,.275,.235]}[ex];
    curve(.042,P.ink,x+s*.075,EY+b[0],x,EY+b[1],x-s*.075,EY+b[2]);}
  }
  return;}
  // 口（鼻の下）
  const my=P.kind==='frog'?-.12:-.262,MW=P.kind==='frog'?1.75:1;if(!frog0(P))curve(.016,P.ink,0,-.17,0,-.2,0,my+.035);
  const open=(w,h,o={})=>{w*=o.round?1.15*(MW>1?1.2:1):MW;h*=MW>1?1.25:1;if(P.kind==='bunny')o={...o,teeth:0,buck:!o.round};c.save();c.beginPath();c.moveTo(X(-w),Y(my+.03));if(o.round){c.ellipse(X(0),Y(my-h*.4),w*PX,h*.62*PX,0,0,7);}else{c.quadraticCurveTo(X(0),Y(my-.005),X(w),Y(my+.03));c.bezierCurveTo(X(w*1.02),Y(my-h*1.05),X(-w*1.02),Y(my-h*1.05),X(-w),Y(my+.03));}
    c.closePath();c.fillStyle=P.mouth;c.fill();c.clip();el(0,my-h*(o.round?.95:.83),w*.72,h*.42,P.tongue);if(o.teeth){c.fillStyle=P.white;c.beginPath();c.roundRect(X(-w*.62),Y(my+.05),w*1.24*PX,(.062+h*.06)*PX,14);c.fill();}if(o.buck){c.fillStyle=P.white;c.strokeStyle=P.ink;c.lineWidth=.008*PX;for(const q of[-1,0]){c.beginPath();c.roundRect(X(q*.036),Y(my+.03),.036*PX,.062*PX,6);c.fill();c.stroke();}}c.restore();
    c.lineWidth=.016*PX;c.strokeStyle=P.ink;c.beginPath();if(o.round)c.ellipse(X(0),Y(my-h*.4),w*PX,h*.62*PX,0,0,7);else{c.moveTo(X(-w),Y(my+.03));c.quadraticCurveTo(X(0),Y(my-.005),X(w),Y(my+.03));c.bezierCurveTo(X(w*1.02),Y(my-h*1.05),X(-w*1.02),Y(my-h*1.05),X(-w),Y(my+.03));}c.closePath();c.stroke();};
  const m=mo??{normal:'rest',smile:'grin',laugh:'A',surprise:'o',trouble:'wavy',pose:'grin2',sleep:'flat',half:'flat',cheer:'A',spark:'grin'}[ex];
  if(m==='rest'&&frog0(P))curve(.02,P.ink,-.2,my+.03,0,my-.07,.2,my+.03);else if(m==='rest'){curve(.018,P.ink,-.1,my+.025,-.05,my-.035,0,my+.02);curve(.018,P.ink,.1,my+.025,.05,my-.035,0,my+.02);}
  else if(m==='grin')open(.125,.105);else if(m==='grin2')open(.14,.11,{teeth:1});
  else if(m==='flat')curve(.018,P.ink,-.05,my,0,my-.012,.05,my);
  else if(m==='wavy'){c.lineWidth=.018*PX;c.strokeStyle=P.ink;c.beginPath();c.moveTo(X(-.09),Y(my-.03));c.quadraticCurveTo(X(-.055),Y(my+.035),X(-.02),Y(my-.008));c.quadraticCurveTo(X(.015),Y(my-.045),X(.045),Y(my));c.quadraticCurveTo(X(.07),Y(my+.025),X(.092),Y(my-.03));c.stroke();}
  else if(m==='o')open(.06,.115,{round:1});else if(m==='O')open(.085,.15,{round:1});
  else if(m==='e')open(.13,.075,{teeth:1});else if(m==='a')open(.095,.1);else if(m==='A')open(.145,.138,{teeth:1});
  else if(m==='m')curve(.02,P.ink,-.07,my+.005,0,my-.02,.07,my+.005);
}
export const faceTex=(P,ex,mo,bk,part)=>FC[[P.kind,ex,part==='eye'?'':mo,part==='eye'?bk:0,part]]??=(()=>{const c=document.createElement('canvas');c.width=CW;c.height=CH;drawFace(c.getContext('2d'),ex,mo,bk,part,P);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t;})();
const planar=(g,ox=0,oy=0,sx=1,sy=1)=>{const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,(p.getX(i)*sx+ox)/(2*FX)+.5,(p.getY(i)*sy+oy)/(2*FY)+.5);return g;};
// ---------- ゴムみたいに曲がる手足（肩→手、腰→足を1本の管で毎フレームつなぐ。関節がはずれない）
export const tube=(m,n=14,k=18)=>{const g=new T.BufferGeometry(),pos=new Float32Array((n+1)*(k+1)*3),ix=[];for(let i=0;i<n;i++)for(let j=0;j<k;j++){const a=i*(k+1)+j,b=a+k+1;ix.push(a,a+1,b,b,a+1,b+1);}g.setAttribute('position',new T.BufferAttribute(pos,3));g.setIndex(ix);const q=new T.Mesh(g,m);q.castShadow=q.receiveShadow=true;q.frustumCulled=false;
  q.bend=(P,rad)=>{let N0=null;for(let i=0;i<=n;i++){const t=i/n,c=P(t),d=P(Math.min(1,t+.01)).sub(P(Math.max(0,t-.01))).normalize();if(!N0){N0=Math.abs(d.z)<.9?V(0,0,1):V(1,0,0);}N0=N0.clone().addScaledVector(d,-N0.dot(d)).normalize();const B=d.clone().cross(N0),r=rad(t);for(let j=0;j<=k;j++){const a=j/k*PI*2,o=(i*(k+1)+j)*3,x=Math.cos(a)*r,y=Math.sin(a)*r;pos[o]=c.x+N0.x*x+B.x*y;pos[o+1]=c.y+N0.y*x+B.y*y;pos[o+2]=c.z+N0.z*x+B.z*y;}}g.attributes.position.needsUpdate=true;g.computeVertexNormals();
    // つぎ目の法線をそろえる
    const nm=g.attributes.normal;for(let i=0;i<=n;i++){const a=i*(k+1),b=a+k;const x=nm.getX(a)+nm.getX(b),y=nm.getY(a)+nm.getY(b),z=nm.getZ(a)+nm.getZ(b),l=Math.hypot(x,y,z)||1;nm.setXYZ(a,x/l,y/l,z/l);nm.setXYZ(b,x/l,y/l,z/l);}};return q;};
export const bez=(a,b,c)=>t=>V(...['x','y','z'].map(k=>(1-t)*(1-t)*a[k]+2*(1-t)*t*b[k]+t*t*c[k]));
export const ARM=.68,LEG=.42;   // 腕・足の長さ（固定）
export const REST={x:0,y:0,z:0,ry:0,rx:0,rz:0,sq:0,hx:0,hy:0,hz:0,hL:[.66,.5,.2],hR:[-.66,.5,.2],hLr:0,hRr:0,fL:[.24,0,.06,.22,0],fR:[-.24,0,.06,-.22,0],eL:0,eR:0,tail:0,tailUp:0,ear:0,face:'normal',mouth:null,blink:0};
// 星がらのパジャマズボン
const starTex=(bg,fg)=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,1024,512);x.fillStyle=fg;const st=(X,Y,R,a)=>{x.beginPath();for(let i=0;i<10;i++){const r=i%2?R*.48:R,t=a-PI/2+i*PI/5;x.lineTo(X+Math.cos(t)*r*1.0,Y+Math.sin(t)*r);}x.closePath();x.lineJoin='round';x.lineWidth=6;x.strokeStyle=fg;x.stroke();x.fill();};for(let r=0;r<3;r++){const w=[1,.86,.62][r];for(let i=0;i<9;i++){x.save();x.translate((i+(r%2)*.5+.25)*113.8,[95,215,335][r]);x.scale(1/w*.62,1.3);st(0,0,38,(i*7+r*3)%5*.3);x.restore();}}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.wrapS=T.RepeatWrapping;return t;};
export function animal(name){const P={white:'#FFFFFF',ink:'#3A2430',mouth:'#B83A4B',tongue:'#FF8E8E',cheek:'#FF8F8A',nose:'#3A2430',...CAST[name]},K=P.kind,fur=mat(P.fur),dk=mat(P.paw??P.fur),cr=mat(P.cream),pt=mat(P.pants),R=.56,HS=P.head;
  const fm=cel(new T.MeshToonMaterial({transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
  const mm=cel(fm.clone()),patch=(r,s,p,M=fm)=>{const g=new T.SphereGeometry(r,64,48);const m=new T.Mesh(planar(g,p[0],p[1],s[0],s[1]),M);m.scale.set(...s.map(v=>v*1.004));m.position.set(...p);m.receiveShadow=true;m.renderOrder=2;
    const ps=g.attributes.position,ix=g.index.array,k=[];for(let i=0;i<ix.length;i+=3){if((ps.getZ(ix[i])+ps.getZ(ix[i+1])+ps.getZ(ix[i+2]))/3>r*.12)k.push(ix[i],ix[i+1],ix[i+2]);}g.setIndex(k);return m;};
  const head=G(mesh(sph(R),fur,null,HS),patch(R,HS,[0,0,0])),ears=[];let jaw=null,cap=null,pom=null;
  const add=(...a)=>head.add(...a);
  if(K==='bear'||K==='bunny'){const MZ=K==='bear'?[0,-.2,.445]:[0,-.21,.45],MS=K==='bear'?[.27,.2,.18]:[.22,.165,.16];add(mesh(sph(1),cr,MZ,MS),patch(1,MS,MZ,mm),mesh(sph(.066),mat(P.nose),[0,K==='bear'?-.11:-.125,K==='bear'?.635:.615],K==='bear'?[1.4,.95,.8]:[.95,.7,.7]));}
  if(K==='bear')for(const s of[1,-1]){const e=G(mesh(sph(.175),fur,[0,.07,0],[1,1,.62]),mesh(sph(.112),mat(P.inner),[0,.07,.06],[1,1,.6]));e.position.set(s*.47,.36,-.03);add(e);ears.push([e,s,-.5]);}
  if(K==='bunny')for(const s of[1,-1]){const e=G(mesh(sph(1),fur,[0,.36,0],[.135,.44,.1]),mesh(sph(1),mat(P.inner),[0,.36,.045],[.08,.34,.075]));e.position.set(s*.22,.4,-.05);add(e);ears.push([e,s,-.16]);}
  if(K==='duck'){const bk=mat(P.beak);add(mesh(sph(1),bk,[0,-.13,.52],[.25,.075,.24]));jaw=G(mesh(sph(1),mat(P.mouth),[0,.012,.13],[.185,.03,.16]),mesh(sph(1),bk,[0,-.02,.13],[.2,.05,.19]));jaw.position.set(0,-.16,.42);add(jaw);for(const[a,l]of[[-.5,.15],[0,.2],[.5,.15]]){const q=mesh(sph(1),fur,[Math.sin(a)*-.08,.56+l*.35,-.02],[.05,l,.05]);q.rotation.z=a;add(q);}}
  if(K==='frog'){const r=.215;for(const s of[1,-1]){const p=[s*.29,.36,.17];add(mesh(sph(r),fur,p),patch(r,[1,1,1],p));}add(patch(R,HS,[0,0,0],mm));for(const s of[1,-1])add(mesh(sph(.014,12),mat(P.ink),[s*.05,-.0,.565]));}
  if(K==='bear'){// ナイトキャップ（横にたれて、先に黄色い星）
    cap=tube(pt,18,24);const rim=mesh(new T.TorusGeometry(.375,.062,14,48),mat(P.star),[.0,.415,-.03],[1.12,1,1]);rim.rotation.set(PI/2-.12,0,0);{const q=new T.Shape();for(let i=0;i<10;i++){const r=i%2?.085:.16,t=PI/2+i*PI/5;q[i?'lineTo':'moveTo'](Math.cos(t)*r,Math.sin(t)*r);}q.closePath();const X=(d,b,c)=>mesh(new T.ExtrudeGeometry(q,{depth:d,bevelEnabled:true,bevelSize:b,bevelThickness:.03,bevelSegments:4}),c),in1=X(.05,.03,mat(P.star)),bk1=X(.02,.055,new T.MeshBasicMaterial({color:'#4A2416'}));in1.userData.nol=bk1.userData.nol=1;bk1.castShadow=false;pom=G(in1,bk1);}add(cap,rim,pom);}
  // 体＋ズボン
  const BR=.5,BS=P.body,belly=mesh(new T.SphereGeometry(BR*1.012,48,24,0,PI*2,0,.92),cr);belly.rotation.x=PI/2+.12;
  const pm=cel(new T.MeshToonMaterial({map:starTex(P.pants,P.star)})),pants=mesh(new T.SphereGeometry(BR*1.045,64,32,0,PI*2,PI*.56,PI*.44),pm),belt=mesh(new T.TorusGeometry(BR*1.035*Math.sin(PI*.56),.03,12,56),mat(P.trim),[0,BR*1.045*Math.cos(PI*.56),0]);belt.rotation.x=PI/2;
  const body=G(mesh(sph(BR),fur),belly,pants,belt);body.scale.set(...BS);const torso=G(body);
  const aL=tube(fur),aR=tube(fur),lL=tube(pt),lR=tube(pt),lm=P.limb??1;
  const sdL=mesh(sph(.128*lm),fur),sdR=mesh(sph(.128*lm),fur);const hand=()=>G(mesh(sph(.135),dk,null,[1,1.02,.86]),mesh(sph(.058),dk,[.0,.05,.11],[.9,1.25,.9]));
  const fc=mat(P.foot??P.paw??P.fur),foot=()=>{const g=G(mesh(sph(.17),fc,[0,.105,.075],K==='bunny'?[.85,.6,1.5]:K==='duck'||K==='frog'?[1.15,.42,1.45]:[.95,.64,1.3]));if(K==='duck'||K==='frog')for(const a of[-.55,0,.55])g.add(mesh(sph(.065),fc,[Math.sin(a)*.2,.06,.13+Math.cos(a)*.2],[1,.7,1.1]));if(K==='bear'||K==='bunny')g.add(mesh(sph(.05),cr,[0,.115,.285],[1.3,.9,.45]));g.add(mesh(new T.TorusGeometry(.142,.034,10,32),mat(P.trim),[0,.2,0]));g.children.at(-1).rotation.x=PI/2;return g;};
  for(const m of[aL,aR,sdL,sdR])m.receiveShadow=false;
  const hL=hand(),hR=hand(),fL=foot(),fR=foot();
  const tail=K==='duck'?mesh(sph(1),fur,null,[.13,.1,.2]):mesh(sph(K==='bunny'?.17:.12),K==='bunny'?cr:fur);if(K==='frog')tail.visible=false;
  // 影（足ごと・体）
  const st=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),q=x.createRadialGradient(64,64,3,64,64,62);q.addColorStop(0,'rgba(50,30,60,.6)');q.addColorStop(1,'rgba(50,30,60,0)');x.fillStyle=q;x.fillRect(0,0,128,128);return new T.CanvasTexture(c);})();
  const sh=(w,d)=>{const m=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:st,transparent:true,depthWrite:false}));m.rotation.x=-PI/2;m.position.y=.006;m.renderOrder=1;return m;};
  const sB=sh(1.5,1.2),sL=sh(.52,.68),sR=sh(.52,.68);
  const upper=G(torso,head,hL,hR),o=G(upper,aL,aR,sdL,sdR,lL,lR,fL,fR,tail,sB,sL,sR);
  const me={o,head,name,P,
    // 姿勢 q は REST の上書き。手・足の位置は根もとの座標で指定（足の y=0 が接地）
    set(q={}){const p={...REST,...q},k=p.sq,sy=1-k,sx=1+k*.55;                         // sq>0 つぶれる / <0 のびる（体積はほぼ一定）
      const base=.215+p.y;torso.position.set(p.x,base+.52*sy,p.z);torso.scale.set(sx,sy,sx);torso.rotation.set(p.rx,p.ry,p.rz);
      const up=V(0,1,0).applyEuler(torso.rotation),piv=torso.position;head.position.copy(piv).addScaledVector(up,.89*sy+.0);head.rotation.set(p.rx*.6+p.hx,p.ry+p.hy,p.rz*.6+p.hz);const hk=k*.35;head.scale.set(1+hk*.5,1-hk,1+hk*.5);
      const at=(x,y,z)=>V(x*sx,y*sy,z*sx).applyEuler(torso.rotation).add(piv);
      // 腕: 長さはいつも同じ（上腕 ARM/2・前腕 ARM/2）。近い手はひじを曲げ、届かない所へは伸ばさない
      for(const[s,ar,h,t,e,hr]of[[1,aL,hL,p.hL,p.eL,p.hLr],[-1,aR,hR,p.hR,p.eR,p.hRr]]){const a=at(s*.36,.27,.04),b=V(...t),d=b.clone().sub(a);if(d.length()>ARM)d.setLength(ARM);b.copy(a).add(d);const l=d.length(),u=d.clone().normalize(),pole=V(s*(1+e),-.75,-.35).applyEuler(torso.rotation);pole.addScaledVector(u,-pole.dot(u)).normalize();const bend=Math.sqrt(Math.max(0,ARM*ARM-l*l))/2,m=a.clone().add(b).multiplyScalar(.5).addScaledVector(pole,bend*1.7);h.position.copy(b);h.rotation.set(0,s*.3,s*-.2+hr);h.scale.x=s;const B=bez(a,m,b);ar.bend(B,u=>lerp(.125,.1,u)*lm);(s>0?sdL:sdR).position.copy(a);}
      for(const[s,lg,f,t0,sw]of[[1,lL,fL,p.fL,sL],[-1,lR,fR,p.fR,sR]]){const a=at(s*.21,-.36,.02),t=[...t0],b=V(t[0],t[1]+.12,t[2]);if(t[1]>.004){const d=b.clone().sub(a);if(d.length()>LEG){d.setLength(LEG);b.copy(a).add(d);t[0]=b.x;t[1]=Math.max(0,b.y-.12);t[2]=b.z;b.y=t[1]+.12;}}const m=a.clone().add(b).multiplyScalar(.5);m.z+=.05;f.position.set(t[0],t[1],t[2]);f.rotation.set(t[4],t[3],0);lg.bend(bez(a,m,b),()=>.15);sw.position.set(t[0],.007,t[2]+.06);const w=1/(1+t[1]*2.6);sw.material.opacity=.95*w*w;sw.scale.setScalar(1+t[1]*.5);}
      sB.position.set(p.x,.006,p.z);sB.material.opacity=.62/(1+p.y*2.2);
      tail.position.copy(at(p.tail*.05,K==='duck'?-.02:-.08,K==='bunny'?-.56:-.53));tail.rotation.set(p.rx+(K==='duck'?.7:0)+p.tailUp*.5,p.ry+p.tail*.35,p.rz);
      for(const[e,s,z]of ears){e.rotation.z=s*(z-p.ear*(K==='bunny'?1.1:1));if(K==='bunny')e.rotation.x=-.08-Math.abs(p.ear)*.5+(s>0?.0:.0);}
      if(cap){const w=p.tail*.16,u=p.tailUp*.2,A=V(0,.42,-.03),M=V(-.05-w*.3,1.02,-.08),C=V(.62-w,.80+u,-.06),Bz=t=>V((1-t)**2*A.x+2*(1-t)*t*M.x+t*t*C.x,(1-t)**2*A.y+2*(1-t)*t*M.y+t*t*C.y,(1-t)**2*A.z+2*(1-t)*t*M.z+t*t*C.z);cap.bend(Bz,t=>.375*(1-t)**.85+.045);pom.position.copy(Bz(1));pom.position.y-=.05;pom.rotation.z=p.tail*.4-.3;}
      const mo=p.mouth??{laugh:'A',surprise:'o',cheer:'A',smile:'grin',spark:'grin',pose:'grin'}[p.face];if(jaw)jaw.rotation.x={A:.62,a:.42,O:.6,o:.42,e:.28,grin:.2,grin2:.2}[mo]??0;
      fm.map=faceTex(P,p.face,p.mouth,p.blink?1:0,'eye');mm.map=faceTex(P,p.face,p.mouth,0,'mouth');if(!me._m){fm.needsUpdate=mm.needsUpdate=true;me._m=1;}me.p=p;return me;}};
  sdL.userData.nol=sdR.userData.nol=belly.userData.nol=1;head.traverse(q=>{if(q.isMesh)q.receiveShadow=false;});outlineAll(o,5.5,'#4A2416',.0012);
  me.set();o.scale.setScalar(P.size);return me;}
export function light(s,o={}){const k=new T.DirectionalLight(0xffffff,PI);k.position.set(-3.2,6.5,6.5);k.castShadow=true;k.shadow.mapSize.set(2048,2048);const r=o.r??3;Object.assign(k.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:22});k.shadow.radius=2;k.shadow.bias=-.0008;k.shadow.normalBias=.04;s.add(k);return k;}
export function renderer(w,h){const r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true,alpha:true});r.setSize(w,h);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NoToneMapping;return r;}
