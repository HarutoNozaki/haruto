// 能力はっぴょう会の教室・ものさし・宇宙から見た地球と、隕石
import {T,G,mat,tmat,tex,mesh,sph,cy,cap,rbox,outlineAll} from '/people.js'; import {kyo,pl} from '/rooms.js';
const S=Math.sin,C=Math.cos,PI=Math.PI,B=(c,p,s,r)=>mesh(sph(1,24,18),typeof c==='string'?mat(c):c,p,s,r),ol=(g,px=2.2)=>outlineAll(g,px,'#4A2416',.0005),glow=c=>new T.MeshBasicMaterial({color:c});
const T2=(w,h,f)=>tmat(tex(w,h,f)),tx=(c,s,x,y,fs,col='#3A2430',w=900)=>{c.font=`${w} ${fs}px Zen`;c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y);};
export function cls(){const g=kyo();g.desks.forEach(d=>d.visible=false);g.desk.visible=false;
 g.bb.material=T2(1320,402,c=>{c.fillStyle='#2F6B52';c.fillRect(0,0,1320,402);c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<9;i++)c.fillRect(i*160,40+30*S(i),120,300);tx(c,'能力',650,120,150,'#FFE27A');tx(c,'はっぴょう会',650,280,120,'#FFFFFF');});
 // ものさし（床に立てる）
 const j=G(mesh(rbox(.16,.34,.02,.01),mat('#FFE27A'),[0,.17,0]),pl(.15,.32,T2(150,320,c=>{c.fillStyle='#FFE27A';c.fillRect(0,0,150,320);c.fillStyle='#3A2430';for(let i=0;i<=10;i++)c.fillRect(0,316-i*32,i%5?46:74,5);[1,2,3,4,5,6,7,8,9].forEach(i=>tx(c,String(i),108,318-i*32,30,i===3?'#E8352E':'#3A2430'));}),[0,.17,.0125]));ol(j,1.8);j.visible=false;g.add(j);g.jg=j;
 // 窓の外の隕石
 g.wm=meteor(.30);g.wm.visible=false;g.add(g.wm);return g;}
export const meteor=k=>{const g=G(),r=B('#8A6250',[0,0,0],[1,.92,.95]);g.add(r);for(const[x,y,z,q]of[[.5,.45,.62,.24],[-.45,.2,.80,.20],[.1,-.45,.82,.26],[-.3,.7,.5,.15],[.72,-.15,.55,.16]])g.add(B('#6A4638',[x,y,z],[q,q,q*.5]));for(let i=0;i<8;i++){const a=i*.8;g.add(B('#9A7260',[.86*C(a),.8*S(a),.1],[.24,.22,.24]));}ol(g,3);
 const f=G();for(const[c,r0,l,z,o=-.1]of[['#FF7A3A',1.15,3.2,-.35],['#FFB43A',.72,2.2,.30,.5],['#FFE27A',.42,1.5,.55,.7]]){const q=mesh(new T.ConeGeometry(r0,l,30),glow(c),[0,l*.5+o,z]);q.castShadow=false;q.userData.nol=1;f.add(q);}f.rotation.z=-.95;g.f=f;g.add(f);g.scale.setScalar(k);return g;};
export function uchu(){const g=G(),st=G();for(let i=0;i<150;i++){const u=(i*.61803+.13)%1,v=(i*.75488+.37)%1,r=.018+.04*((i*.377)%1)**4;const q=mesh(sph(1,8,6),glow(i%7?'#FFF9E2':'#BFE3F4'),[(u-.5)*11,(v-.5)*15+1.3,-6],[r,r,.02]);q.castShadow=false;st.add(q);}g.add(st);
 const m=T2(1024,512,c=>{c.fillStyle='#4F9FDC';c.fillRect(0,0,1024,512);c.fillStyle='#7CC96A';for(const[x,y,a,b,r]of[[200,170,110,70,.3],[270,320,60,90,-.2],[520,150,90,60,.1],[545,290,70,95,.2],[720,170,150,75,-.1],[850,340,75,45,.2],[930,200,40,70,.4],[60,130,60,40,0]]){c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.fill();c.beginPath();c.ellipse(x+a*.5,y-b*.4,a*.5,b*.5,r+.6,0,7);c.fill();}c.fillStyle='#FFFFFF';c.fillRect(0,0,1024,34);c.fillRect(0,482,1024,30);});
 const e=G(mesh(sph(1,60,44),m));for(const[a,b,k]of[[.4,.5,.16],[-.6,.2,.2],[.1,-.4,.18],[.9,-.1,.15],[-.3,.75,.14]]){const d=[S(a)*C(b)*1.04,S(b)*1.04,C(a)*C(b)*1.04];e.add(B('#FFFFFF',d,[k*1.4,k*.6,k*.35],[-b,a,0]));}ol(e,3);e.scale.setScalar(.92);g.e=e;g.add(e);
 // 地球にしがみつく虎太郎のかげ（小さな点）と、あせマーク
 g.m=meteor(.36);g.add(g.m);return g;}
