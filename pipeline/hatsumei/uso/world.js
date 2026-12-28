// 初売りの店（福袋の山・紅白の幕）と、福袋・変な顔のセーター
import {T,G,WHO,mat,tmat,tex,mesh,sph,cy,cap,rbox,outlineAll} from '/people.js'; import {tiles} from '/sets.js'; import {room,done,pl} from '/rooms.js';
const S=Math.sin,C=Math.cos,PI=Math.PI,bx=(w,h,d)=>new T.BoxGeometry(w,h,d),B=(c,p,s,r)=>mesh(sph(1,24,18),typeof c==='string'?mat(c):c,p,s,r),ol=(g,px=2.2)=>outlineAll(g,px,'#4A2416',.0005);
const T2=(w,h,f)=>tmat(tex(w,h,f)),tx=(c,s,x,y,fs,col='#3A2430',w=900)=>{c.font=`${w} ${fs}px Zen`;c.fillStyle=col;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y);};
const SK={skin:'#F6C9A2',cheek:'#F08F78'};
Object.assign(WHO,{
 tsu:{...WHO.girl,shirt:'#FFFFFF',apron:'#E0452F',pants:'#4C5F7A',skirt:null,size:.95,hair:'#F2B84B',cheek:'#FF9E86'},
 ten2:{...SK,skin:'#F1C49A',hair:'#2E2A33',style:'part',brow:.05,fat:1.12,shirt:'#FFFFFF',apron:'#E0452F',pants:'#4A5264',shoe:'#3A2A2A',tie:'#2E2A3A',size:1.02,head:[1.05,1,.98],iris:['#2A2020','#6A4838'],glass:'#2A2832',sleeve:.95},
 zunW:{...WHO.zunH,shirt:'#3FA36B',collar:'#E8604C',sus:null,sleeve:1.0,fat:1.02}});
const lab=k=>T2(256,256,c=>{c.fillStyle='#FFFDF4';c.fillRect(0,0,256,256);c.strokeStyle='#E8BE4A';c.lineWidth=14;c.strokeRect(12,12,232,232);tx(c,'福',128,136,172,'#D9281E');});let LB;
export const fuku=(w=.44,h=.5,d=.2)=>{LB??=lab();const g=G(mesh(rbox(w,h,d,.02),mat('#E0352A')),mesh(rbox(w*1.01,h*.09,d*1.02,.015),mat('#F2C14E'),[0,h*.40,0]));const hd=mat('#FFF3D0');for(const s of[-1,1])g.add(mesh(new T.TorusGeometry(w*.17,.012,8,18,PI),hd,[0,h*.5,s*d*.32]));ol(g);g.add(pl(w*.62,w*.62,LB,[0,-h*.08,d/2+.006]));return g;};
// 変な顔: 左右で大きさのちがう目・ギザギザの口・ぽんぽんの鼻
export const kao=(k=1)=>{const g=G(B('#FFFFFF',[-.075,.05,0],[.062,.066,.022]),B('#FFFFFF',[.082,.035,0],[.040,.043,.022]),B('#2A1C22',[-.055,.035,.018],[.024,.026,.012]),B('#2A1C22',[.072,.05,.018],[.018,.02,.012]),B('#E8402F',[.004,-.02,.012],[.03,.03,.03]));const L=[[-.12,-.075],[-.072,-.11],[-.024,-.07],[.024,-.112],[.072,-.068],[.12,-.10]];for(let i=0;i<5;i++){const a=L[i],b=L[i+1],l=Math.hypot(b[0]-a[0],b[1]-a[1]);g.add(mesh(cap(.011,l),mat('#FFE27A'),[(a[0]+b[0])/2,(a[1]+b[1])/2,.006],null,[0,0,Math.atan2(b[1]-a[1],b[0]-a[0])+PI/2]));}g.scale.setScalar(k);return g;};
export const seta=()=>{const m=mat('#3FA36B'),r=mat('#E8604C'),g=G(mesh(rbox(.44,.44,.10,.05),m));for(const s of[-1,1]){g.add(mesh(cap(.075,.24),m,[s*.29,.06,0],[1,1,.75],[0,0,s*.62]),mesh(cy(.075,.078,.05,18),r,[s*.385,-.075,0],[1,1,.75],[0,0,s*.62]));}g.add(mesh(rbox(.45,.055,.11,.03),r,[0,-.205,0]),mesh(new T.TorusGeometry(.085,.026,10,24),r,[0,.215,0],[1,1,.8],[PI/2,0,0]));const k=kao(1.25);k.position.set(0,.0,.055);g.add(k);return ol(g,2);};
export function uri(){const g=room({x:4.4,z0:-2.3,z1:4.6,h:3.8,fl:tiles('#F4F1E6','#EAE6D8','#D0CABA',5,4,6),w:mat('#FFF3C9'),side:mat('#FBE9B0'),front:mat('#FBE9B0'),base:'#E8604C'}),b=g.back;
 // 紅白の幕
 b.add(pl(8.8,1.5,T2(1760,300,c=>{for(let i=0;i<22;i++){c.fillStyle=i%2?'#FFFDF6':'#E0352A';c.fillRect(i*80,0,80,300);}const q=c.createLinearGradient(0,0,0,300);q.addColorStop(0,'rgba(90,20,20,.0)');q.addColorStop(1,'rgba(90,20,20,.16)');c.fillStyle=q;c.fillRect(0,0,1760,300);}),[0,1.35,-2.27]));
 b.add(pl(3.0,.86,T2(1200,344,c=>{c.fillStyle='#E0352A';c.fillRect(0,0,1200,344);c.strokeStyle='#F2C14E';c.lineWidth=18;c.strokeRect(14,14,1172,316);tx(c,'新春 初売り',600,182,196,'#FFFFFF');}),[0,2.72,-2.24]));
 for(const s of[-1,1]){const l=G(mesh(sph(.26,24,18),mat('#F25A3C'),[0,0,0],[1,1.15,1]),mesh(cy(.13,.13,.06,20),mat('#2E2A3A'),[0,.29,0]),mesh(cy(.13,.13,.06,20),mat('#2E2A3A'),[0,-.29,0]));for(const y of[-.12,0,.12])l.add(mesh(new T.TorusGeometry(.262,.008,6,30),mat('#C93E26'),[0,y,0],null,[PI/2,0,0]));l.position.set(s*1.95,2.75,-1.6);b.add(l);}
 // 台と福袋の山（まん中のうしろに、人がかくれられる）
 const d=G(mesh(rbox(3.3,.56,.72,.03),mat('#FFFDF4'),[0,.28,0]),mesh(rbox(3.36,.06,.78,.02),mat('#D9A35F'),[0,.59,0]));for(let i=0;i<8;i++)if(i%2)d.add(mesh(rbox(.40,.50,.02,.01),mat('#E0352A'),[-1.44+i*.411,.29,.362]));d.position.set(0,0,-.95);ol(d);g.add(d);
 const P=[];for(const s of[-1,1]){for(let i=0;i<3;i++)P.push([s*(.34+i*.48),.87,-.90,.02*S(i*3+s)]);for(let i=0;i<2;i++)P.push([s*(.60+i*.48),1.37,-.95,.03*S(i*5+s)]);P.push([s*.86,1.87,-.95,.03*s]);}
 g.fk=P.map(([x,y,z,r])=>{const q=fuku();q.position.set(x,y,z);q.rotation.z=r;g.add(q);return q;});
 // 床の福袋
 for(const[x,z,r]of[[-1.75,-.25,.3],[1.8,-.3,-.35],[2.25,-.1,.2],[-2.25,-.05,-.2]]){const q=fuku();q.position.set(x,.25,z);q.rotation.y=r;g.add(q);}
 return done(g);}
