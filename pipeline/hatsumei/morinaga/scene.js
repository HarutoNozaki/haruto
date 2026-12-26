// 森永太一郎ものがたり（約5分）。acts.js の表（演技・カット）と tl.json（せりふの時刻）から絵を作る
import {T,person,Act,REST,walk,V,PI,cl,lerp,mat,mesh,sph,G,cap,cy} from '/people.js'; import {light,renderer,LINE} from '/friends.js'; import * as Q from '/morinaga/world.js'; import {bowl} from '/sets.js'; import {POSE,PL,WHOIS,WIDE,ACT} from '/morinaga/acts.js';
const W=1920,H=1080,S=Math.sin,C=Math.cos,ez=k=>{k=cl(k);return k*k*(3-2*k);},eo=k=>1-(1-cl(k))**3;let tl,r,s,cam,c,cv,L,END,A={},ST={},P={},K={},SH=[],LI=[],HOLD=[],EM=[],SC=[],CROWD=[],BIT=[];
const t_=i=>L[i].t,e_=i=>L[i].t+L[i].d,FACES=['normal','smile','happy','grin','surprise','shock','think','angry','trouble','flat','shut','squeeze','spark','side'],SCN={5:'road',15:'road2',16:'road2',21:'sf'};
const sceneOf=i=>SCN[i]??L[i].scene,setOf=k=>PL[k][0],castOf=(sc,w)=>WHOIS[sc]?.[w]??WHOIS._[w];
// 小道具: [つくる, 手からのずれ, 大きさ, 手もとカメラの距離]
const PR={candy:[Q.candy,[0,.06,.08],1.25,1.5],plate:[()=>{const g=Q.plate();g.rotation.x=1.35;return G(g);},[0,.16,.08],1.5],p1:[()=>Q.paper('犬一郎'),[0,.25,.12],.66,1.5],p2:[()=>Q.paper('太一郎',1),[.1,.02,.08],.8],p3x:[()=>Q.paper('大朗'),[0,-.2,.04],.7],p3:[()=>Q.paper('犬郎'),[0,-.14,.05],.8,1.6],p3r:[()=>Q.paper('犬郎',1),[0,.1,.08],.8],furo:[()=>{const m=mat('#4F8A6A'),g=G(mesh(sph(.24,24,18),m,[0,0,0],[1.1,.85,.9]));for(const s of[1,-1])g.add(mesh(sph(.08,14,10),m,[s*.09,.22,0],[1.2,.6,.6],[0,0,s*.5]));return g;},[0,.12,.02],1],
 brush:[Q.brush,[.03,.06,.05],1],coin:[Q.coin,[0,.08,.06],1.1],stack:[()=>Q.stack(9),[0,-.16,.04],1.1],broom:[Q.broom,[.04,.02,.06],1.05],mallow:[()=>Q.mallow(1.25),[0,.08,.08],1],pillow:[Q.pillow,[-.02,.16,-.02],1.1],rock:[Q.rock,[0,.0,.1],1.1],can:[Q.can,[0,-.02,.08],1.15],cbox:[()=>Q.cbox(0),[.02,.2,.12],1.5,1.6],caramel:[Q.caramel,[0,.06,.08],1.2],fake:[Q.fake,[0,.1,.1],1.35,1.75],bean:[Q.bean,[0,.06,.08],1.3],choco:[Q.choco,[0,.12,.08],1.1]};
export async function init(x){tl=x;L=tl.lines;END=e_(115)+3.6;r=renderer(W,H);s=new T.Scene();light(s,{r:6.5});LINE.res.set(W,H);cam=new T.PerspectiveCamera(30,W/H,.3,90);cv=document.createElement('canvas');cv.width=W;cv.height=H;c=cv.getContext('2d');
  Object.assign(ST,{park:Q.park(0),parkj:Q.park(1),home:Q.home(),street:Q.street(),sink:Q.sink(),gate:Q.gate(),fac:Q.fac(),tiny:Q.tiny(),store:Q.store(),town:Q.town(),work:Q.work(0),choc:Q.work(1),expo:Q.expo()});for(const k in ST){ST[k].visible=false;s.add(ST[k]);}
  P.cart=Q.cart();ST.town.add(P.cart);P.rk=Q.rock();P.rk.scale.setScalar(1.25);ST.work.add(P.rk);P.bits=[];for(let i=0;i<16;i++){const q=Q.caramel();ST.work.add(q);P.bits.push(q);}P.bowl=bowl();P.bowl.scale.setScalar(1.5);P.ladle=G(mesh(cy(.018,.018,.5),mat('#8A5232'),[0,.15,0]),mesh(sph(.07,18,12),mat('#C58A54'),[0,-.1,0],[1,.6,1]));ST.fac.add(P.bowl,P.ladle);
  for(const k in PR){const[m,o,z,d]=PR[k],g=G(m());g.scale.setScalar(z);g.visible=false;s.add(g);P[k]={g,o,d};}
  for(const sc in PL)for(const w in PL[sc][1]){const id=castOf(sc,w);if(!A[id]){A[id]=person(id);s.add(A[id].o);}A[id].o.visible=false;}
  const cr=[['kimo',{kimono:'#6FA3D0',shirt:'#6FA3D0',obi:'#E8C04A'},-3.55,.35],['shopo',{kimono:'#8A6A9A',shirt:'#8A6A9A',apron:null,hat:null},3.55,.3],['kid2',{kimono:'#F2B04A',shirt:'#F2B04A',style:'mop',hair:'#2B2028',lash:0},-3.15,1.35],['uncle',{kimono:'#7A8A5A',shirt:'#7A8A5A'},4.35,.9],['kimo',{kimono:'#E8A04A',shirt:'#E8A04A',obi:'#4F7FB8',style:'perm'},-4.4,.9]];cr.forEach(([n,o,x,z],i)=>{const a=person(n,o);ST.expo.add(a.o);CROWD.push([a,x,z,i]);});
  build();shots();return END;}
// ---- 表を読む
const sceneStart={};
function build(){const keys={};L.forEach((l,i)=>{SC[i]=sceneOf(i);});
  const first={};SC.forEach((k,i)=>{if(!(k in first))first[k]=i;});
  for(const[i,cuts]of ACT){const k=SC[i];if(first[k]===i){const o=Array.isArray(cuts)?cuts[0][0]:-.12;sceneStart[k]=Math.max(0,t_(i)+o);}}
  for(const sc in PL)for(const w in PL[sc][1]){const[x,z,ry]=PL[sc][1][w];keys[sc+w]=[[sceneStart[sc]-.01,{...REST,x,z,ry,tear:0,sweep:0},.001,'soft']];}
  for(const[i,,spec]of ACT){const sc=SC[i];for(const seg of spec.split(';')){const tk=seg.trim().split(/\s+/);if(!tk[0])continue;const[w,o]=tk[0].split('@');const st=o==='-9',t=st?sceneStart[sc]:t_(i)+(o==null?-.12:o[0]==='e'?L[i].d+parseFloat(o.slice(1)):parseFloat(o)),p={};let d=st?.001:.24,e='snap';if(!PL[sc][1][w])throw Error('だれ? '+i+seg);
    for(const q of tk.slice(1)){const[a,b]=q.split('=');if(b!=null){if(a==='d')d=+b;else p[a]=b.includes(',')?b.split(',').map(Number):isNaN(+b)?b:+b;}else if(q==='soft')e='soft';else if(q==='-')HOLD.push({t,sc,w,n:null});else if(q[0]==='+'){const[n,h]=q.slice(1).split('/');if(!PR[n])throw Error('小道具? '+q);HOLD.push({t,sc,w,n,h:h??'R'});}else if('!?♪#'.includes(q))EM.push({t,sc,w,s:q});else{const[f,m]=q.split('/');if(POSE[f])Object.assign(p,POSE[f]);else if(FACES.includes(f)){p.face=f;if(m)p.mouth=m;}else throw Error('ことば? '+i+' '+q);}}
    keys[sc+w].push([t,p,d,e]);}}
  for(const k in keys){keys[k].sort((a,b)=>a[0]-b[0]);K[k]=new Act(keys[k]);}HOLD.sort((a,b)=>a.t-b.t);}
const held=(sc,w,t)=>{let q=null;for(const h of HOLD){if(h.t>t)break;if(h.sc===sc&&h.w===w)q=h;}return q?.n?q:null;};
// ---- カメラ
function shots(){const pos=(sc,w,t)=>{const q=K[sc+w].at(t+.3),z=A[castOf(sc,w)].P.size;return{x:q.x,z:q.z,y:q.y*z,s:z,ry:q.ry};};
  for(const[i,cuts]of ACT){const sc=SC[i],set=setOf(sc);LI.push([Math.max(0,t_(i)+(Array.isArray(cuts)?cuts[0][0]:-.12)),i]);for(let[o,n]of(Array.isArray(cuts)?cuts:[[-.12,cuts]])){const t=Math.max(0,t_(i)+o);n=n.replace(/^road2?:/,'');if(n==='=')continue;const[m,ar]=n.split(':');let f,sd=i%2?1:-1;
    const push=(p,l,fv,k=.05)=>(u)=>[[lerp(p[0],l[0],k*u),lerp(p[1],l[1],k*u),lerp(p[2],l[2],k*u)],l,fv];
    if(m==='w'){const[a,b,fv,a2]=WIDE[set];f=u=>[[0,1,2].map(j=>lerp(a[j],a2[j],ez(u)*.9)),b,fv];}
    else if(m==='c'||m==='m'){const q=pos(sc,ar,t),k=m==='c'?3.25:4.5,ly=q.y+(m==='c'?1.40:1.13)*q.s,sx=.16*sd+S(q.ry)*.35;f=push([q.x+k*q.s*sx,ly+.12*q.s,q.z+k*q.s],[q.x,ly,q.z],30,m==='c'?.07:.05);}
    else if(m==='d'){const[a,b]=ar.split(',').map(w=>pos(sc,w,t)),x=(a.x+b.x)/2,z=(a.z+b.z)/2,w=Math.abs(a.x-b.x)+1.75,hh=Math.max(2.35*Math.max(a.s,b.s),w/1.62),ly=Math.max(a.s*1.17+a.y*.7,b.s*1.17+b.y*.7);f=push([x+.12*sd*hh,ly+.12,z+hh*1.86],[x,ly,z],30);}
    else if(m==='h'){const q=K[sc+ar].at(t+.32),a=A[castOf(sc,ar)];if(q.y<-.1){q.hL=[q.hL[0],q.hL[1]+q.y,q.hL[2]];q.hR=[q.hR[0],q.hR[1]+q.y,q.hR[2]];}a.set(q);a.o.updateMatrixWorld(true);const h=held(sc,ar,t+.32),pp=h?hpos(a,h,q):a.hand.R.getWorldPosition(V(0,0,0)),D=h?P[h.n].d??1.6:1.6,k=a.P.size/1.0;f=push([pp.x+S(q.ry)*D*.9,pp.y+.06,pp.z+D],[pp.x,pp.y,pp.z],30,.12);}
    else if(m==='mont')f=push([1.6,1.6,5.0],[1.35,1.42,.05],30,.08);
    else if(m==='tilt')f=(u,v)=>{const k=ez(v/.7);return[[.2,1.7,lerp(5.4,6.4,k)],[.1,lerp(1.5,3.15,k),-.8],34];};
    else if(m==='dr')f=u=>[[1.55,1.75,3.4-.2*u],[2.35,1.62,-1.4],32];else throw Error('カット? '+n);
    SH.push([t,sc,f,i]);}}SH.sort((a,b)=>a[0]-b[0]);}
const now=t=>{let i=0;while(i<SH.length-1&&t>=SH[i+1][0])i++;return i;};
function hpos(a,h,q){const R=a.hand.R.getWorldPosition(V(0,0,0)),Lh=a.hand.L.getWorldPosition(V(0,0,0)),b=h.h==='B'?R.clone().add(Lh).multiplyScalar(.5):h.h==='L'?Lh:R,o=P[h.n].o,y=q.ry,k=a.P.size;return b.add(V((o[0]*C(y)+o[2]*S(y))*k,o[1]*k,(-o[0]*S(y)+o[2]*C(y))*k));}
// ---- 人を動かす: 口パク・まばたき・話している人を見る・歩き
const line=t=>{let l=null;for(const q of L){if(q.t-.15<=t)l=q;else break;}return l;};
function look(sc,w,t,q){const f=tt=>{const l=line(tt);if(!l||SC[l.i]!==sc||l.who==='n')return 0;let g=l.who===w?null:l.who;if(!g){const o=Object.keys(PL[sc][1]).filter(k=>k!==w);if(!o.length)return 0;let b=1e9;for(const k of o){const p=K[sc+k].at(tt),dd=Math.hypot(p.x-q.x,p.z-q.z);if(dd<b){b=dd;g=k;}}}if(!K[sc+g])return 0;const p=K[sc+g].at(tt);let a=Math.atan2(p.x-q.x,p.z-q.z)-q.ry;a=Math.atan2(S(a),C(a));return cl(a,-1,1)*(l.who===w?.28:.5);};return(f(t)+f(t-.08)+f(t-.16)+f(t-.24))/4;}
function put(sc,w,t){const id=castOf(sc,w),a=A[id],k=K[sc+w];let q=k.at(t);const q2=k.at(t-.05),sp=Math.hypot(q.x-q2.x,q.z-q2.z)/.05;q.hy+=look(sc,w,t,q);
  if(sc==='road'){walk(q,t*1.15,.16);}else if(sc==='cart'&&w==='t'){const m=1-ez((t-t_(62)+.1)/.5);if(m>.02)walk(q,t*1.0,.2,m);}else if(sp>.35){q.ry+=(Math.atan2(q.x-q2.x,q.z-q2.z)-q.ry)*0;walk(q,(q.x+q.z)*.95,.18,cl(sp/1.2));}
  if(q.sweep){const v=S(t*7.5);q.hL=[.16,1.02,.46];q.hR=[-.12+.12*v,.78,.46];q.rz=.05*v;q.hz=-.05*v;q.y+=.015*Math.abs(v);}
  if(q.tear&&q.face==='squeeze'){q.hx+=.03*S(t*23);q.sq+=.012*S(t*19);}
  const l=L.find(l=>t>=l.t-.02&&t<l.t+l.d&&l.who===w&&SC[l.i]===sc);if(l){const m=l.mo.find(m=>t-l.t>=m[0]-.03&&t-l.t<m[1]-.03),v=m?m[2]:'n',loud=/！！|しません！|出せん！|ですか！|食べます|食べもの|社長！$|いらんだろ|おことわり|ぜんぶ、ちょ|あまーい|ニセモノ！/.test(l.text);if(v){let z=v;if(loud&&v==='a')z='laugh';if(loud&&v==='o'&&['shock','angry','squeeze'].includes(q.face))z='scream';q.mouth=z;const o='aeo'.includes(v);q.hx+=o?-.022:.012;q.sq-=o?(loud?.016:.008):0;}else q.mouth='n';}
  if(q.y<-.1){q.hL=[q.hL[0],q.hL[1]+q.y,q.hL[2]];q.hR=[q.hR[0],q.hR[1]+q.y,q.hR[2]];}
  const i=id.length*1.7+id.charCodeAt(0)+w.charCodeAt(0),bt=(t+i)%3.1;q.blink=bt<.12&&!['shock','surprise'].includes(q.face)?1:0;q.sq+=.007*S(t*2.4+i);q.hz+=.008*S(t*1.3+i);a.o.visible=true;a.set(q);a.o.updateMatrixWorld(true);a.w=w;return q;}
const prj=(x,y,z)=>{const v=V(x,y,z).project(cam);return [(v.x+1)*W/2,(1-v.y)*H/2];},vis=(o,v)=>{o.visible=v;};
// ---- 絵の効果
const txt=(s0,x,y,fs,col,o={})=>{c.save();c.translate(x,y);c.rotate(o.r??0);c.scale(o.k??1,o.k??1);c.globalAlpha=o.a??1;c.font=`${o.w??900} ${fs}px Zen`;c.textAlign=o.al??'center';c.textBaseline='middle';c.lineJoin='round';for(const[st,lw]of o.st??[['#3A1E18',.3],['#FFFFFF',.16]]){c.strokeStyle=st;c.lineWidth=fs*lw;c.strokeText(s0,0,0);}c.fillStyle=col;c.fillText(s0,0,0);c.restore();};
const pop=v=>v<0?0:v<.12?.4+.85*v/.12:1+.25*Math.exp(-(v-.12)*12)*C((v-.12)*30);
const speed=(a,cx=W/2,cy=H/2,col='#FFFFFF',r0=560)=>{c.save();c.globalAlpha=a;c.fillStyle=col;for(let i=0;i<54;i++){const h=(i*.61803)%1,q=(i+h*.6)/54*PI*2,w=.01+.02*((i*.377)%1),R0=r0+360*((i*.7549)%1);c.beginPath();c.moveTo(cx+C(q)*R0*1.25,cy+S(q)*R0*.85);c.lineTo(cx+C(q-w)*1700,cy+S(q-w)*1700);c.lineTo(cx+C(q+w)*1700,cy+S(q+w)*1700);c.fill();}c.restore();};
const ring=(x,y,R,a,col='#FFFFFF',w=10)=>{c.save();c.globalAlpha=a;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(x,y,R,0,7);c.stroke();c.restore();};
const tag=(s1,s2,v,end,x=70,y=78)=>{const k=eo(v/.35),o=cl((end-v)/.3);if(v<0||o<=0)return;c.save();c.globalAlpha=o;c.translate((1-k)*-500,0);c.font='900 60px Zen';const w1=c.measureText(s1).width;c.font='700 36px Zen';const w=Math.max(w1,s2?c.measureText(s2).width:0)+70,h=s2?146:100;c.fillStyle='#3A2430';c.beginPath();c.roundRect(x+8,y-42,w,h,18);c.fill();c.fillStyle='#FFF7E3';c.beginPath();c.roundRect(x,y-50,w,h,18);c.fill();c.lineWidth=5;c.strokeStyle='#3A2430';c.stroke();c.fillStyle='#C9402F';c.fillRect(x+18,y-28,8,h-44);c.fillStyle='#3A2430';c.textAlign='left';c.textBaseline='middle';c.font='900 60px Zen';c.fillText(s1,x+44,y+2);if(s2){c.font='700 36px Zen';c.fillText(s2,x+44,y+60);}c.restore();};
const note=(s0,a)=>{c.save();c.globalAlpha=a;c.font='700 27px Zen';c.textAlign='right';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=7;c.strokeStyle='#3A2430';c.strokeText(s0,W-44,48);c.fillStyle='#FFFFFF';c.fillText(s0,W-44,48);c.restore();};
const COL={t:'#FFE27A',b:'#FFE27A',u:'#D8CBE8',g:'#E3C9FF',a:'#A8F0D8',d:'#FFC9A0',r:'#FFD9A8',o:'#B9E39A',y:'#FFB6D2',w:'#E6C0FF',m:'#A8D4FF',k:'#FFC98A',n:'#C9F59A'};
function caption(t){const l=L.find((l,i)=>t>=l.t-.03&&t<Math.min(l.t+l.d+.15,(L[i+1]?.t??1e9)-.03));if(!l)return;let s0=l.text.replace(/（.*?）/g,'').replace(/^…+/,'…');let R=s0.split('/');if(R.length<2&&[...s0].length>19){const m=s0.length/2;let b=-1;for(let i=3;i<s0.length-3;i++)if('、。！？'.includes(s0[i])&&!'！？'.includes(s0[i+1])&&(b<0||Math.abs(i+1-m)<Math.abs(b-m)))b=i+1;if(b>0)R=[s0.slice(0,b),s0.slice(b)];}
  R.forEach((q,i)=>{q=q.replace(/、$/,'');c.font='900 64px Zen';const w=c.measureText(q).width,fs=Math.min(64,64*1720/w);txt(q,W/2,H-(R.length===2?158-i*84:104),fs,COL[l.who],{st:[['#2A1620',.26]]});});}
const star=(x,y,R,a,col='#FFFFFF')=>{c.save();c.translate(x,y);c.rotate(a*.4);c.globalAlpha=cl(a*2)*1;c.fillStyle=col;c.beginPath();for(let i=0;i<8;i++){const t=i*PI/4,d=i%2?R*.3:R;c.lineTo(C(t)*d,S(t)*d);}c.fill();c.restore();};
const twinkle=(t,L0,R=46,col)=>L0.forEach(([x,y],i)=>{const v=(t*1.5+i*.37)%1;star(x,y,R*S(v*PI)*(.7+.3*(i%2)),1,col);});
const flash=(v,d=.25)=>{if(v<0||v>d)return;c.save();c.globalAlpha=1-v/d;c.fillStyle='#FFFFFF';c.fillRect(0,0,W,H);c.restore();};
const rays=(a,b,t)=>{const g=c.createRadialGradient(W/2,H/2,80,W/2,H/2,1150);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);c.save();c.translate(W/2,H/2);c.rotate(t*.12);c.fillStyle='rgba(255,255,255,.16)';for(let i=0;i<14;i++){c.rotate(PI/7);c.beginPath();c.moveTo(0,0);c.lineTo(1400,-120);c.lineTo(1400,120);c.fill();}c.restore();};
const wrap=(x,y,R,col,rot=0)=>{c.save();c.translate(x,y);c.rotate(rot);c.lineWidth=R*.12;c.strokeStyle='#4A2416';c.lineJoin='round';for(const s of[-1,1]){c.beginPath();c.moveTo(s*R*.85,0);c.lineTo(s*R*1.75,-R*.6);c.lineTo(s*R*1.55,0);c.lineTo(s*R*1.75,R*.6);c.closePath();c.fillStyle='#FFE07A';c.fill();c.stroke();}c.beginPath();c.arc(0,0,R,0,7);c.fillStyle=col;c.fill();c.save();c.clip();c.strokeStyle='#FFFFFF';c.lineWidth=R*.28;for(let i=-2;i<3;i++){c.beginPath();c.moveTo(i*R*.7-R*.5,-R);c.quadraticCurveTo(i*R*.7+R*.3,0,i*R*.7-R*.2,R);c.stroke();}c.restore();c.lineWidth=R*.12;c.strokeStyle='#4A2416';c.beginPath();c.arc(0,0,R,0,7);c.stroke();c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(-R*.36,-R*.42,R*.2,R*.13,-.6,0,7);c.fill();c.restore();};
function title(v,d){rays('#FFD98A','#F08A6A',v);for(let i=0;i<9;i++){const a=i*2.4,x=W/2+C(a)*(620+60*(i%3)),y=H/2+S(a)*(380+20*(i%2))+18*S(v*3+i);wrap(x,y,(44+14*(i%3))*pop(v-.08*i),['#FF7FA6','#7CC0E8','#A8D86A'][i%3],.4*S(v*2+i));}
  const st=[['#7A2A24',.3],['#FFFFFF',.16]];txt('1つぶのキャンディーで',W/2,330,92,'#FFFFFF',{k:pop(v-.1),st:[['#7A2A24',.3]]});txt('日本のおやつを変えた男',W/2,500,142,'#E8483F',{k:pop(v-.4),st:[['#7A2A24',.26],['#FFFFFF',.15]]});txt('森永太一郎ものがたり',W/2,700,88,'#FFF0B8',{k:pop(v-.85),st:[['#7A2A24',.3]]});flash(d-v>.12?1:0,0);}
function voyage(v,d){const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#6FC3EE');g.addColorStop(1,'#3F8FD0');c.fillStyle=g;c.fillRect(0,0,W,H);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=7;c.lineCap='round';for(let j=0;j<7;j++)for(let i=0;i<9;i++){const x=i*240+(j%2)*120+20*S(v*3+j),y=130+j*140;c.beginPath();c.moveTo(x-40,y);c.quadraticCurveTo(x-20,y-18,x,y);c.quadraticCurveTo(x+20,y-18,x+40,y);c.stroke();}
  const land=(P0,f)=>{c.beginPath();P0.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.lineJoin='round';c.fillStyle=f;c.strokeStyle='#3A5A3A';c.lineWidth=26;c.stroke();c.strokeStyle=f;c.lineWidth=14;c.stroke();c.fill();};
  land([[330,250],[400,215],[430,290],[390,330]],'#A8D86A');land([[375,350],[420,420],[400,520],[330,610],[230,665],[150,690],[165,650],[270,600],[330,520],[345,420]],'#A8D86A');land([[150,720],[195,725],[190,800],[145,790]],'#A8D86A');land([[1500,120],[1960,60],[1960,960],[1760,900],[1660,760],[1590,600],[1530,420],[1480,260]],'#F2D08A');
  txt('日本',250,470,76,'#FFFFFF',{st:[['#2A4A2A',.3]]});txt('アメリカ',1722,360,74,'#FFFFFF',{st:[['#6A4A1A',.3]]});const k=ez((v-.1)/(d-.35)),at=u=>[lerp(430,1500,u),lerp(520,560,u)-190*S(u*PI)];c.setLineDash([4,34]);c.lineWidth=15;c.strokeStyle='#FFFFFF';c.beginPath();for(let i=0;i<=40*k;i++){const p=at(i/40);i?c.lineTo(...p):c.moveTo(...p);}c.stroke();c.setLineDash([]);
  const[x,y]=at(k);c.save();c.translate(x,y+8*S(v*8));c.rotate(.06*S(v*6));c.lineWidth=8;c.strokeStyle='#3A2430';c.fillStyle='#FFFFFF';c.fillRect(-60,-70,110,50);c.strokeRect(-60,-70,110,50);c.fillStyle='#E8483F';c.fillRect(-28,-138,40,68);c.strokeRect(-28,-138,40,68);c.fillStyle='#3A4A6A';c.beginPath();c.moveTo(-120,-20);c.lineTo(125,-20);c.lineTo(90,42);c.lineTo(-90,42);c.closePath();c.fill();c.stroke();for(let i=0;i<4;i++){const a=(v*1.2+i/4)%1;c.globalAlpha=1-a;c.fillStyle='#FFFFFF';c.beginPath();c.arc(-10-90*a,-160-70*a,16+26*a,0,7);c.fill();}c.restore();txt('海をわたって、サンフランシスコへ',W/2,H-130,80,'#FFFFFF',{k:pop(v-.15),st:[['#24507E',.3]]});}
const headAt=(a,x,y,z)=>{const p=a.head.localToWorld(V(x,y,z));return prj(p.x,p.y,p.z);};
function tears(a,q,t){const big=q.face==='squeeze'&&q.hL[1]-q.y>1.3;for(const s0 of[1,-1]){const e=headAt(a,s0*.2,-.09,.5),d=headAt(a,s0*.2,-.38,.44),u=Math.abs(e[1]-d[1])/.29;
    c.save();c.fillStyle='#BDE8FF';c.strokeStyle='#2C6F9E';c.lineWidth=Math.max(2,u*.012);if(!big){for(let j=0;j<2;j++){const k=(t*1.1+j*.5+(s0>0?.2:0))%1,x=lerp(e[0],d[0],k),y=e[1]+(d[1]-e[1])*k*k*1.1,R=u*.045*Math.min(1,k*5);c.beginPath();c.moveTo(x,y-R*2.1);c.bezierCurveTo(x+R*.7,y-R,x+R,y-R*.3,x+R,y+R*.2);c.arc(x,y+R*.2,R,0,PI);c.bezierCurveTo(x-R,y-R*.3,x-R*.7,y-R,x,y-R*2.1);c.fill();c.stroke();}}
    else for(let j=0;j<7;j++){const k=(t*1.7+j/7)%1,x=e[0]+s0*u*(.1+.75*k)*(1+.2*(j%3)),y=e[1]-u*(1.0*k-1.75*k*k)*(1+.15*(j%2)),R=u*.05*(1-.35*k);c.beginPath();c.arc(x,y,R,0,7);c.fill();c.stroke();}c.restore();}}
export function frame(t){c.globalAlpha=1;const T5=t_(5)-.35,T17=t_(17)-.12;
  if(t>e_(4)+.22&&t<T5){title(t-e_(4)-.22,T5-e_(4)-.22);return cv.toDataURL('image/jpeg',.93);}
  if(t>e_(16)+.12&&t<T17){voyage(t-e_(16)-.12,T17-e_(16)-.12);return cv.toDataURL('image/jpeg',.93);}
  let li=0;for(const[a,b]of LI)if(t>=a)li=b;const i=now(t),[t0,sc,cf]=SH[i],t1=SH[i+1]?.[0]??END,v=t-t0,u=cl(v/(t1-t0)),set=setOf(sc),X=t-t_(li);for(const k in ST)vis(ST[k],k===set);for(const k in A)A[k].o.visible=false;let[p,l,f]=cf(u,v),sk=0;const Qs={};
  for(const w in PL[sc][1])Qs[w]=put(sc,w,t);
  // 舞台ごとのしかけ
  if(sc==='door'){let o=0;for(const[j,a,b]of[[29,-.28,.12],[31,-.06,.05],[33,-.06,.12]]){const x=t-t_(j);o=Math.max(o,cl((x-a)/.12)*(1-cl((x-L[j].d-b)/.09)));}ST.gate.door.rotation.y=-1.75*o;A.guard.o.visible=o>.02;for(const j of[29,31,33]){const x=t-e_(j)-(j===31?.05:.12)-.07;if(x>0&&x<.22)sk=.06*(1-x/.22);}}
  if(sc==='shop1'||sc==='shop2'){const b=ST.tiny.boxes;b.forEach((q,j)=>{if(sc==='shop1')return vis(q,false);const x=t-t_(55)+.1-j*.17;vis(q,x>0);const h=Math.max(0,1.5*(1-cl(x/.22))**2);q.position.y=q.userData.y+h;});if(sc==='shop1'){const x=t-t_(45)+.35;if(x>0&&x<.3)sk=.1*(1-x/.3);}else if(t<t_(55)+2.3)sk=.012;}
  if(set==='town'){const go=sc==='road'?1.05:sc==='cart'?1:0,ts=sc==='cart'?Math.min(t,t_(62)+.1):t,x=(ts-sceneStart[sc])*go*1.05+(sc==='road2'?7:0);ST.town.set(x);vis(P.cart,sc==='cart');P.cart.position.set(.35-1.45,0,.35);P.cart.set(x);}
  if(set==='work'){const D=t-t_(72)+.47,mel=t-t_(74)+.12,on=sc==='cara'&&t>t_(72)-.49&&t<t_(75)-.12;vis(P.rk,on);if(on){const h=D<.14?.5*(1-D/.14):.07*Math.abs(S(cl((D-.14)/.3)*PI))*(1-cl((D-.14)/.3));P.rk.position.set(.35,.77+h,.72);if(D>.14&&D<.4&&sc==='cara')sk=.05*(1-(D-.14)/.26);}const ml=mel>0&&t<t_(75)-.12,k=ez((mel-.7)/2.2);P.bits.forEach((q,j)=>{vis(q,ml);const a=j*2.4,x=((j%8)-3.5)*.2,z=(Math.floor(j/8)-.5)*.2;q.position.set(lerp(x,.35+.2*C(a)*Math.sqrt(j/16),k),.82-.02*k+.012*S(t*9+j)*(1-k),lerp(.7+z,.72+.13*S(a),k));q.scale.set(1+.9*k,1-.45*k,1+.9*k);});if(ml){P.rk.scale.set(1.25*ez((k-.55)/.4),1.25*ez((k-.55)/.4),1.25*ez((k-.55)/.4));vis(P.rk,k>.56);}else P.rk.scale.setScalar(1.25);}
  if(set==='choc'){ST.choc.set(t>t_(99)-.8?t*1.6:0);ST.choc.bars.forEach(b=>{if(t<t_(99)-.8)b.visible=false;});const x=t-t_(102)-1.34;if(x>0&&x<.3)sk=.1*(1-x/.3);}
  if(set==='expo'){CROWD.forEach(([a,x,z,j])=>{const w=t-t_(84)+1.2-j*.28,q={...REST,x:x+(x<0?-1:1)*2.6*(1-ez(w/1.1)),z,ry:x<0?.75:-.75,face:['happy','grin','spark','smile','happy'][j]};if(w>0&&w<1.1)walk(q,w*2,.18);const b=t*2.6+j*.7;if(w>1.1){q.y=.07*Math.abs(S(b*PI/1.3));Object.assign(q,j%2?POSE.wave:POSE.banzai);}a.set(q);a.o.visible=w>0;});const n=30-Math.floor(cl((t-t_(84))/(t_(89)-t_(84)))*25);ST.expo.pile.forEach((b,j)=>vis(b,j<Math.max(5,n)||false));}
  if(set==='fac'){vis(ST.fac.shine,true);const mo=li===41;vis(P.bowl,mo);vis(P.ladle,mo);if(mo){const a=A.taiA,q=Qs.t,w=t*9;q.hL=[.2,.98,.5];q.hR=[-.05+.07*C(w),1.14,.5+.07*S(w)];q.gL='cup';q.gR='fist';a.set(q);a.o.updateMatrixWorld(true);const h=a.hand.L.getWorldPosition(V(0,0,0)),h2=a.hand.R.getWorldPosition(V(0,0,0));P.bowl.position.set(h.x-.2,h.y-.02,h.z+.06);P.ladle.position.set(h2.x,h2.y-.02,h2.z+.03);}}
  // 小道具を手に持たせる
  for(const k in PR)vis(P[k].g,false);for(const w in PL[sc][1]){const h=held(sc,w,t);if(!h||!A[castOf(sc,w)].o.visible)continue;if(h.n==='rock'&&t>t_(72)-.49)continue;const q=Qs[w],a=A[castOf(sc,w)],g=P[h.n].g,pp=hpos(a,h,q);vis(g,true);g.position.copy(pp);g.rotation.set(0,q.ry+(['p1','p2','p3','p3x','fake','cbox'].includes(h.n)?-q.ry*.6:0),h.n==='broom'?(q.sweep?.25*S(t*7.5):.12):h.n==='brush'?.35:h.n==='stack'?q.rz*1.2:h.n==='choco'?.15:0);if(h.n==='broom'){g.position.x+=.06;g.position.y=.94;}if(h.n==='pillow')g.rotation.z=1.25;}
  if(sk)p=[p[0]+sk*S(t*91),p[1]+sk*S(t*77+1),p[2]];cam.fov=f;cam.position.set(...p);cam.lookAt(...l);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  if(['park','parkj','street','town','expo'].includes(set)){const g=c.createLinearGradient(0,0,0,H*.62);g.addColorStop(0,'#5CC0F6');g.addColorStop(1,'#E3F6FF');c.fillStyle=g;}else c.fillStyle=set==='tiny'?'#7A5236':set==='gate'?'#B4684C':'#F2E2C0';c.fillRect(0,0,W,H);r.render(s,cam);c.drawImage(r.domElement,0,0);
  const mul=(...st)=>{c.save();c.globalCompositeOperation='multiply';const g=c.createRadialGradient(W*.5,H*.42,200,W*.5,H*.5,1250);st.forEach(([a,q])=>g.addColorStop(a,q));c.fillStyle=g;c.fillRect(0,0,W,H);c.restore();};
  if(set==='tiny')mul([0,'#FFFFFF'],[.5,'#FFF0DA'],[1,'#B08A74']);else if(['fac','store','work','choc','home'].includes(set))mul([0,'#FFFFFF'],[.6,'#FFF7E8'],[1,'#DCC3A6']);else if(set==='sink')mul([0,'#F4F6FF'],[.5,'#C9D2EE'],[1,'#7F8CC0']);
  if(sc==='sf'&&t>t_(21)-.12)mul([0,'#FFD9B0'],[1,'#E88A70']);if(sc==='last'){const k=ez((t-t_(110))/6);if(k>0){c.save();c.globalAlpha=k;mul([0,'#FFF0D0'],[1,'#F7B98A']);c.restore();}}
  if(sc==='door'){if(t>t_(30)-.12&&t<t_(32)-.12)mul([0,'#FFD9B0'],[1,'#E88A70']);else if(t>=t_(32)-.12&&t<t_(34)-.2)mul([0,'#B9C4F2'],[1,'#5F6CB4']);}
  if(li===41){const k=(t*1.3)%1;if(k>.5)mul([0,'#C9D2F6'],[1,'#7F8CC8']);}if(li===74)mul([0,'#FFF0C8'],[1,'#F29A5A']);
  fx(t,sc,li,v,X,Qs);caption(t);return cv.toDataURL('image/jpeg',.93);}
function fx(t,sc,li,v,X,Qs){
  for(const w in Qs){const a=A[castOf(sc,w)];if(a.o.visible&&Qs[w].tear)tears(a,Qs[w],t);}
  for(const m of EM){const w=t-m.t;if(m.sc!==sc||w<0||w>.95)continue;const a=A[castOf(sc,m.w)];if(!a.o.visible)continue;const q=headAt(a,.42,.62,0),q0=headAt(a,0,0,0),z=Math.abs(q[1]-q0[1])*.42;txt({'#':'怒'}[m.s]??{'!':'！','?':'？','♪':'♪'}[m.s],Math.min(W-110,q[0]+z*.3),Math.max(80,q[1])-14*w,Math.max(80,Math.min(190,z)),{'!':'#FF5A3C','?':'#6FC3FF','♪':'#FF8FB8','#':'#FF3C2C'}[m.s],{k:pop(w)*(w>.8?(.95-w)/.15:1),r:.12});}
  if(t<t_(5)-2.5)note('※実話をもとにしたお話。会話や細かい場面は創作です（諸説あり）',cl(t/.2));if(sc==='expo'&&li>=92)note('※ニセモノが出たのは記録にあり、名前は創作です',1);
  const tg=(a,b,i,o,d)=>tag(a,b,t-t_(i)-o,d);tg('伊万里（いまり）','いまの佐賀県',5,-.1,3.6);tg('伯父（おじ）','商売の先生',6,.0,2.0);tg('24才','',15,-.2,4.0);tg('1888年','サンフランシスコ',17,.1,3.0);tg('1899年 東京・赤坂','',44,-.2,3.8);tg('森永の、さいしょの工場','広さ 2坪',46,0,2.6);tg('公使のおくさん','アメリカから',63,.0,2.7);tg('松崎半三郎','1905年 入社',68,.2,4.0);tg('1914年','上野の博覧会',83,.0,3.4);tg('1918年','',99,-.1,3.2);
  if(li===1&&X>-.1&&X<.25)speed(.6*(1-ez((X)/.25)));
  if(li===4){const w=t-t_(4);if(w>.35){txt('森永太一郎',W/2,175,w<1.5?170:170,'#FFE27A',{k:pop(w-.35),st:[['#7A2A24',.28],['#FFFFFF',.15]]});}if(w>0&&w<.6)speed(.8*(1-ez(w/.6)),W/2,H*.5,'#FFF3A8');}
  if(li===3&&v<1.7)twinkle(t,[[620,300],[1290,280],[540,620],[1400,600],[960,190]],70,'#FFF3A8');
  if(li===8&&X<-.03){txt('犬…？',W*.79,H*.24,130,'#FFD23F',{k:pop(X+.4),r:.08});}
  if(li===9)txt('わん！',W*.8,H*.24,170,'#FFD23F',{k:pop(X),r:.08});
  if(li===11&&X>.2)txt('？',W*.72,H*.22,130,'#6FC3FF',{k:pop(X-1.6),r:.1});
  if(li===14&&X>0&&X<1.35)speed(.35,W/2,H*.42,'#FFFFFF',640);
  if(li===17)twinkle(t,[[840,560],[990,520],[1130,570]],50);
  if(li===19&&X>.0)txt('$$$',W*.78,H*.25,150,'#7CE08A',{k:pop(X),r:.08});
  if(li===21&&X>1.6)txt('売れた数 0まい',W/2,170,120,'#FFFFFF',{k:pop(X-1.7),st:[['#3A2430',.3]]});
  if(li===24&&X>-.1){const w=X+.08;if(w<.5)flash(w,.18);speed(.75,W/2,H*.45,'#FFF3A8',620);for(let j=0;j<8;j++){const a=j*.785+t*.25;wrap(W/2+C(a)*760,H*.44+S(a)*400,(46+10*(j%2))*pop(w-.04*j),['#FF7FA6','#7CC0E8','#A8D86A'][j%3],a);}txt('あまーい！！',W*.5,150,150,'#FF7FA6',{k:pop(w),r:-.04});}
  if(li===27&&X>.75)speed(.55,W/2,H*.45,'#FFF3A8',600);
  if([29,31,33].includes(li)&&X<.6)txt('おことわり！',W*.5,95,li===33?165:135,'#FF5A3C',{k:pop(X),r:li===31?.06:-.06});if(sc==='door'){for(const j of[29,31,33]){const w=t-e_(j)-.16;if(w>0&&w<.45&&li!==34)txt('バタン！',W*.72,H*.62,120,'#FFFFFF',{k:pop(w),r:.1,a:cl((.45-w)*8)});}}
  if(sc==='fac'&&li>=36&&li!==41&&li!==43){const q=[[.75,.62],[1.95,.3],[1.2,.75],[1.7,.8],[2.15,.6]].map(([x,z])=>prj(x,.03,z));twinkle(t,q,54,'#FFFFFF');}
  if(li===36&&v<3)txt('ピカーン',...(()=>{const q=prj(2.25,.35,.5);return[q[0]+60,q[1]-40];})(),76,'#FFF3A8',{k:pop(v-.5),r:.1});
  if(li===38)txt('3時間',W*.79,H*.25,140,'#FFD23F',{k:pop(X-.1),r:.06});
  if(li===41){const n=1+Math.floor(cl(X/2.9)*10);txt('アメリカに来て',W*.27,H*.3,72,'#FFFFFF');txt(n+'年',W*.27,H*.46,n===11?230:190,'#FFD23F',{k:n===11?pop(X-2.9):1,r:-.04});for(let j=0;j<5;j++){const a=(t*.7+j/5)%1;wrap(1180+j*120,H*(1.0-1.1*a),40,['#FF7FA6','#7CC0E8','#A8D86A'][j%3],t*2+j);}}
  const gon=(w,x,y)=>{if(w<0||w>.85)return;if(w<.12)flash(w,.12);txt('ゴン！',x,y,230,'#FF5A3C',{k:pop(w),r:-.1,a:cl((.85-w)*8)});const q=[[-.3,.1],[.3,0],[0,-.35]];q.forEach(([a,b],j)=>star(x+a*900,y+b*300,70*pop(w),1,'#FFD23F'));};
  gon(t-t_(45)+.33,W*.72,H*.24);if(li===102&&v>.4)gon(t-t_(102)-1.32,W*.3,H*.28);
  if(li===45&&X>.5||li===46&&0)for(let j=0;j<4;j++){const a=t*4+j*1.57,q=headAt(A.taiB,0,.62,0);star(q[0]+C(a)*120,q[1]+S(a)*32,30,1,'#FFD23F');}
  if(li===46){const a=prj(-2.05,.02,1.35),b=prj(2.05,.02,1.35);c.save();c.strokeStyle='#FFE27A';c.lineWidth=10;c.setLineDash([26,18]);const q=[[-2.02,-1.2],[2.02,-1.2],[2.02,1.35],[-2.02,1.35]].map(([x,z])=>prj(x,.03,z));c.beginPath();q.forEach((z,j)=>j?c.lineTo(...z):c.moveTo(...z));c.closePath();c.globalAlpha=cl(X*4);c.stroke();c.restore();txt('たたみ 4まい分',W*.5,H*.74,110,'#FFE27A',{k:pop(X-.1)});}
  if(li===47)twinkle(t,[[600,330],[760,220],[1380,300],[1300,560]],54);
  if(li===50)txt('zzz',W*.8,H*.2+8*S(t*4),110,'#BFE3FF',{k:pop(v-.3),r:.1});
  if([49,51].includes(li))speed(.5*(1-ez(v/.6)),W/2,H*.45);
  if(li===52&&X>.85)speed(.5,W/2,H*.45,'#FFFFFF',640);
  if(li===55&&X>.4)txt('返品',W*.5,H*.2,170,'#FF6A4A',{k:pop(X-.6),r:-.06});
  if(li===58&&X>.6){}
  if(li===61&&X<1.3)txt('マシュマロー！',W*.66,170,130,'#FFFFFF',{k:pop(X),r:.05,st:[['#C9402F',.3]]});
  if(li===62&&v>.1&&X<.95)txt('とまってー！',W*.7,170,110,'#E6C0FF',{k:pop(X+.35),r:.05});
  if(li===64||li===66)speed(.7*(1-ez((v-.4)/.5)),W/2,H*.45,'#FFF3A8');
  if(li===67){const w=X;for(let j=0;j<9;j++){const b=w-.35-j*.22;if(b>0){const x=[330,1560,560,1330,220,1690,760,1140,960][j],y=[260,240,440,430,560,560,250,240,130][j];txt('注文！',x,y+10*S(t*3+j),78+(j%3)*14,['#FFD23F','#FFFFFF','#FF9AB8'][j%3],{k:pop(b),r:.14*S(j*3)});}}}
  if(li===72&&X>-.4&&X<.45)txt('ドスン！',W*.74,H*.25,170,'#FF8A3C',{k:pop(X+.33),r:.08});
  if(li===73&&X>0)speed(.6*(1-ez((X-.4)/.4)),W/2,H*.45,'#FFF3A8');
  if(li===74){for(let j=0;j<9;j++){const a=(t*.35+j/9)%1,x=150+j*205+40*S(t*2+j);c.save();c.globalAlpha=.35*S(a*PI);c.strokeStyle='#FFFFFF';c.lineWidth=16;c.lineCap='round';c.beginPath();for(let k=0;k<=20;k++){const y=H*.86-a*500-k*9;c.lineTo(x+16*S(k*.5+t*4),y);}c.stroke();c.restore();}txt('ムシ',300,250,130,'#FF9A5A',{k:pop(X),r:-.1});txt('ムシ',1620,250,130,'#FF9A5A',{k:pop(X-.25),r:.1});}
  if(li===76)txt('値段 2ばい！',W*.5,160,130,'#FF6A4A',{k:pop(X-.45),r:-.04});
  if(li===77&&X>.7)txt('ガリッ',W*.78,H*.33,120,'#FFFFFF',{k:pop(X-.95),r:.1});
  if(li===80&&X<0)twinkle(t,[[600,300],[1330,300],[700,700],[1280,680]],80,'#FFF3A8');if(li===81&&X>.8)txt('1箱 20つぶ',W*.5,150,120,'#FFE27A',{k:pop(X-.85)});if(li===82)txt('10銭',W*.8,H*.24,170,'#FFD23F',{k:pop(X-.35),r:.08});
  if(li===83&&X>2.4||li===86){for(let j=0;j<6;j++){const a=((t*.9+j/6)%1);txt('ください！',[300,1600,520,1420,200,1720][j],[430,400,250,260,620,600][j]-60*a,62,'#FFFFFF',{a:S(a*PI)*(li===86?1:cl((X-2.6)*2)),r:.1*S(j*5)});}}
  if(li===91&&X<.75)speed(.6,W/2,H*.45,'#FFFFFF',620);if(li===93){if(X>0)speed(.6*(1-ez((X-.6)/.5)),W/2,H*.45,'#FFF3A8');txt('おしい！',W*.79,H*.22,150,'#FFD23F',{k:pop(X),r:.08});}
  if(li===96&&X>-.05){speed(.7,W/2,H*.45,'#8A6A9A',600);txt('にがっ！！',W*.5,150,170,'#B98AE0',{k:pop(X),r:-.05});}
  if(li===99){if(X>3.6){txt('日本で、はじめて！',W*.5,170,150,'#FFE27A',{k:pop(X-3.7),r:-.03});twinkle(t,[[300,420],[1620,420],[480,250],[1450,560]],70,'#FFF3A8');}for(let j=0;j<5;j++){const a=(t*.6+j/5)%1,q=prj(-1.2,2.15,-1.35);c.save();c.globalAlpha=.5*(1-a);c.fillStyle='#FFFFFF';c.beginPath();c.arc(q[0]+30*S(j*3+t),q[1]-190*a,22+46*a,0,7);c.fill();c.restore();}}
  if(li===100&&X>-.05){speed(.6*(1-ez((X-.8)/.6)),W/2,H*.45,'#FFF3A8');}
  if(li===101&&X>.95)txt('たかーい！',W*.5,H*.62,120,'#FFFFFF',{k:pop(X-1.0),r:-.04});
  if(li===107&&X>-.05){speed(.7,W/2,H*.45,'#FFF3A8',620);for(let j=0;j<8;j++){const a=j*.785+t*.25;wrap(W/2+C(a)*760,H*.44+S(a)*400,(42+10*(j%2))*pop(X-.03*j),['#F2A35A','#FFD23F','#E8784A'][j%3],a);}txt('あまーい！！',W*.5,150,150,'#FF8A3C',{k:pop(X),r:-.04});}
  if(li===112&&X>0)txt('…',W*.76,H*.24,170,'#FFFFFF',{k:pop(X)});if(li===113)txt('わん！',W*.8,H*.24,170,'#FFD23F',{k:pop(X),r:.08});
  if(li===115){const w=t-e_(115);for(let j=0;j<16;j++){const a=(t*.13+j*.0777*3)%1,x=(j*271+a*260)%W,y=-40+a*(H+80);c.save();c.translate(x,y);c.rotate(t+j);c.globalAlpha=.85;c.fillStyle='#FFC4DA';c.beginPath();c.ellipse(0,0,17,10,0,0,7);c.fill();c.restore();}
    if(w>.3){txt('おしまい',W/2,190,150,'#FFFFFF',{k:pop(w-.35),st:[['#C9402F',.3]]});}if(w>.9){c.save();c.globalAlpha=cl((w-.9)*3);c.font='700 28px Zen';c.textAlign='center';c.lineJoin='round';c.lineWidth=8;c.strokeStyle='#3A2430';c.fillStyle='#FFFFFF';['声：VOICEVOX（玄野武宏・ずんだもん・白上虎太郎・満別花丸・青山龍星・九州そら・もち子さん・雀松朱司','ちび式じい・麒ヶ島宗麟・春日部つむぎ・四国めたん・小夜/SAYO）　※森永製菓の公式動画ではありません'].forEach((q,j)=>{c.strokeText(q,W/2,H-90+j*42);c.fillText(q,W/2,H-90+j*42);});c.restore();}
    const o=t-END+.5;if(o>0){c.fillStyle=`rgba(0,0,0,${cl(o/.45)})`;c.fillRect(0,0,W,H);}}}
