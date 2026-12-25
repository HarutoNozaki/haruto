// 庭のセット（使い回し）。garden(scene) → {set(b, sway)}  b=拍・sway=ゆれの強さ（FREEZE では0）
import {T,mat,V,PI,outlineAll} from '/tanuki.js';
const m=(g,c,p,s,o)=>{const q=new T.Mesh(g,typeof c==='string'?mat(c,o):c);if(p)q.position.set(...p);if(s)q.scale.set(...s);q.castShadow=true;q.receiveShadow=true;return q;},sp=(r,a=32)=>new T.SphereGeometry(r,a,Math.round(a*.7)),cy=(a,b,h)=>new T.CylinderGeometry(a,b,h,24);
const rr=(w,h,d,r=.05)=>{const s=new T.Shape();const x=-w/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:3});g.translate(0,0,-d/2);return g;};
export function bird(){// 小鳥 Pico（黄色）
  const o=new T.Group(),y='#FFD43B',b=m(sp(.2),y,[0,.2,0],[1,.95,.95]),be=m(sp(.14),'#FFF6D6',[0,.15,.085],[1,.9,.85]),eye=s=>{const g=new T.Group();g.add(m(sp(.034,16),'#3A2430',[0,0,0],[1,1.2,.6]),m(sp(.011,10),'#FFFFFF',[.008,.014,.021]));g.position.set(s*.078,.262,.166);return g;},bk=m(new T.ConeGeometry(.045,.09,18),'#FF8A3D',[0,.215,.215],[1.15,1,.8]);bk.rotation.x=PI/2;
  const wg=s=>{const w=m(sp(.1,20),'#FFBE2E',[s*.19,.2,0],[.4,.95,.75]);return w;},wl=wg(1),wr=wg(-1),cr=[-.35,0,.35].map((a,i)=>{const q=m(sp(.03,12),'#FFBE2E',[a*.09,.41,0],[.6,1.5,.6]);q.rotation.z=-a;return q;}),ck=s=>m(sp(.03,12),'#FF9C8A',[s*.13,.215,.14],[1,.7,.4]);
  o.add(b,be,eye(1),eye(-1),bk,wl,wr,...cr,ck(1),ck(-1),...[1,-1].map(s=>m(cy(.012,.012,.06),'#FF8A3D',[s*.06,.0,.02])));
  o.pose=(h,wing,lean)=>{wl.rotation.z=.25+wing;wr.rotation.z=-.25-wing;wl.position.y=wr.position.y=.2+wing*.05;o.scale.set(1+h*.4,1-h,1+h*.4);o.rotation.z=lean;};return o;}
export function garden(s){
  const gr=m(new T.CircleGeometry(40,64),'#8FD65A');gr.rotation.x=-PI/2;gr.castShadow=false;const lawn=m(new T.CircleGeometry(2.35,72),'#A9E56E',[0,.003,0]);lawn.rotation.x=-PI/2;lawn.castShadow=false;s.add(gr,lawn);
  // 丘
  for(const[x,z,r,h,c]of[[-6,-15,7,3.1,'#7CCB52'],[6.5,-17,8,3.9,'#6FC04A'],[0,-21,9,4.6,'#93D873']]){const q=m(sp(1,48),c,[x,-.4,z],[r,h,3]);q.castShadow=false;s.add(q);}
  // さく
  const fence=new T.Group();for(let i=-9;i<=9;i++){const p=m(rr(.2,.86,.07,.085),'#F3F6FA',[i*.36,.44,0]);fence.add(p);}for(const y of[.3,.62])fence.add(m(rr(6.9,.09,.05,.03),'#DCE4EC',[0,y,-.06]));fence.position.z=-2.9;s.add(fence);
  // 家（赤い丸屋根・Tumbo の家）
  const h=new T.Group();h.add(m(cy(1.0,1.05,1.7),'#FFF1D6',[0,.85,0]),m(new T.SphereGeometry(1.42,48,24,0,PI*2,0,PI/2),'#F2665E',[0,1.62,0],[1,.86,1]),m(cy(.15,.17,.6),'#D9A066',[.72,2.75,-.1]),m(rr(.62,1.0,.08,.28),'#5AA9E6',[0,.52,1.03]),m(sp(.045,12),'#FFD93B',[.19,.52,1.13]));for(const[a,b]of[[-.62,.66],[.62,.66]]){const w=m(sp(.2),'#BFE9FF',[a,1.12,b+.16],[1,1,.3]);w.rotation.y=a*1.1;h.add(w);}for(const[a,e,r]of[[.3,.75,.2],[-.55,.6,.17],[.95,.42,.15],[-.15,.32,.13]]){const v=V(Math.sin(a)*Math.cos(e),Math.sin(e)*.86,Math.cos(a)*Math.cos(e)).multiplyScalar(1.415);const d=m(sp(r,20),'#FFF7E8',[v.x,1.62+v.y,v.z],[1,1,.25]);d.lookAt(v.x*3,1.62+v.y*3,v.z*3);h.add(d);}h.position.set(-1.75,0,-6.2);h.rotation.y=.22;h.scale.setScalar(1.16);s.add(h);
  // 木
  const trees=[];const tree=(x,z,k,c,c2)=>{const g=new T.Group(),t=new T.Group();g.add(m(cy(.13,.19,1.1),'#A8693A',[0,.55,0]));t.add(m(sp(.72),c,[0,.62,0]),m(sp(.52),c2,[-.5,.3,.12]),m(sp(.5),c2,[.5,.34,.1]),m(sp(.46),c,[.12,1.1,.05]));for(const[a,b,d]of[[-.3,.75,.6],[.35,.55,.6],[.05,1.15,.45],[-.62,.3,.5],[.62,.3,.5]])t.add(m(sp(.075,14),'#FF5D5D',[a,b,d]));t.position.y=1;g.add(t);g.position.set(x,0,z);g.scale.setScalar(k);s.add(g);trees.push([t,x]);};
  tree(2.35,-5.2,1.35,'#4DB856','#5FC766');tree(-3.9,-7.5,1.5,'#58BF5E','#4DB856');tree(4.6,-9,1.7,'#66CB6A','#58BF5E');
  // 花
  const fl=[];const F=(x,z,c,k=1)=>{const g=new T.Group(),hd=new T.Group();g.add(m(cy(.014,.016,.3),'#4DA34A',[0,.15,0]),m(sp(.055,12),'#5FBF55',[.06,.1,0],[1.4,.4,.7]));for(let i=0;i<6;i++){const a=i/6*PI*2;hd.add(m(sp(.052,14),c,[Math.cos(a)*.075,Math.sin(a)*.075,0],[1,1,.5]));}hd.add(m(sp(.046,14),'#FFD93B',[0,0,.02],[1,1,.6]));hd.position.y=.33;hd.rotation.x=-.25;g.add(hd);g.position.set(x,0,z);g.scale.setScalar(k);s.add(g);fl.push([g,x]);};
  [[-1.5,-2.2,'#FF7FB2'],[-1.15,-2.5,'#FFFFFF'],[1.2,-2.4,'#FF7FB2'],[1.62,-2.1,'#C79BFF'],[-1.95,-1.6,'#C79BFF'],[1.95,-1.5,'#FFFFFF'],[-1.32,.95,'#FFFFFF',1.05],[1.35,1.05,'#FF7FB2',1.05],[-1.12,1.45,'#FF7FB2',1.1],[1.1,1.55,'#C79BFF',1.1],[.55,-2.6,'#FFFFFF'],[-.6,-2.55,'#C79BFF']].forEach(a=>F(...a));
  // 雲（光の影響なし）
  const cm=new T.MeshBasicMaterial({color:'#FFFFFF'}),cl=[];for(const[x,y,z,k]of[[-2.5,6.9,-18,.95],[.9,7.6,-19,.62]]){const g=new T.Group();for(const[a,b,r]of[[0,0,.8],[-.8,-.15,.55],[.8,-.12,.6],[.35,.35,.55],[-.4,.3,.5]]){const q=m(sp(r,24),cm,[a,b,0],[1,.8,.5]);q.castShadow=false;g.add(q);}g.position.set(x,y,z);g.scale.setScalar(k);s.add(g);cl.push([g,x]);}
  const pico=bird();pico.position.set(1.08,.855,-2.9);pico.scale.setScalar(1);const pw=new T.Group();pw.add(pico);s.add(pw);
  outlineAll(pico,4,'#7A4A10',.0004);outlineAll(h,3.2,'#7C3B34',.0004);outlineAll(fence,2.4,'#B9A58C',.0003);for(const[t]of trees)outlineAll(t.parent,3.2,'#1F6B3A',.0004);for(const[q]of fl)outlineAll(q,2.4,'#5C3A5E',.0002);
  return {pico,fl,set(b,sw,L){const S=Math.sin;for(const[g,x]of fl)g.rotation.z=.2*sw*S(b*PI+x*.9);for(const[g,x]of trees){g.rotation.z=.035*sw*S(b*PI/2+x);g.scale.set(1+.018*sw*S(b*PI*2),1-.018*sw*S(b*PI*2),1);}for(const[g,x]of cl)g.position.x=x+.7*S(b/L*PI*2+x);
    const k=(Math.cos(b*PI*2)+1)/2;pico.pose(.16*k*sw,sw*(.5+.5*S(b*PI*2))*.55+(1-sw)*1.7,.16*sw*S(b*PI));pico.position.y=.855+(1-k)*.03*sw;}};}
