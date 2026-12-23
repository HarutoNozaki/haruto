// もしも重力が10秒だけ消えたら — 剛体シミュレーション（Rapier）。結果を sim.json に書き出して render が読む
import R from '@dimforge/rapier3d-compat'; import fs from 'fs';
await R.init();
const G=9.8, UP=0.0222;           // UP: 地球の自転で見かけ上うく加速度（東京の緯度・上向き成分 m/s^2）
const PRE=1.2, OFF=10, POST=7, FPS=60, SUB=4;
const w=new R.World({x:0,y:-G,z:0}); w.timestep=1/(FPS*SUB); w.numSolverIterations=8;
const items=[]; let seed=7; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;}; const rr=(a,b)=>a+(b-a)*rnd();
const fix=(x,y,z,hx,hy,hz,o={})=>{const b=w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(x,y,z)); w.createCollider(R.ColliderDesc.cuboid(hx,hy,hz).setFriction(.8).setRestitution(o.e||.1),b);return b;};
fix(0,-.5,0,150,.5,60);                      // 地面
fix(0,.07,-6.2,150,.07,2.2); fix(0,.07,6.6,150,.07,2.6); // 歩道
fix(0,8,-12.5,60,8,4.1);                     // 建物の列
const dyn=(kind,x,y,z,q,opt={})=>{const d=R.RigidBodyDesc.dynamic().setTranslation(x,y,z).setCcdEnabled(true).setCanSleep(false).setAngularDamping(opt.ad??.05);if(q)d.setRotation(q);const b=w.createRigidBody(d);items.push({kind,b,...opt.meta});return b;};
const yaw=a=>({x:0,y:Math.sin(a/2),z:0,w:Math.cos(a/2)});
// ---- 車（4本のばね＋ダンパー）
const cars=[]; const car=(name,x,z,dir,m,hx,hy,hz,color,sag,comx)=>{
  const L0=.34, wr=.33, y=.14+hy+wr+L0-sag-.12;
  const b=dyn('car',x,y+.0,z,yaw(dir>0?0:Math.PI),{ad:.02,meta:{name,hx,hy,hz,color,wr}});
  b.setAdditionalMassProperties(m,{x:comx,y:-.15,z:0},{x:m*(hy*hy+hz*hz)/3,y:m*(hx*hx+hz*hz)/3,z:m*(hx*hx+hy*hy)/3},{x:0,y:0,z:0,w:1});
  w.createCollider(R.ColliderDesc.roundCuboid(hx-.1,hy-.1,hz-.1,.1).setDensity(0).setFriction(.5).setRestitution(.18),b);
  if(name!=='truck')w.createCollider(R.ColliderDesc.roundCuboid(hx*.5,.22,hz*.8,.08).setTranslation(-hx*.08,hy+.24,0).setDensity(0).setFriction(.5).setRestitution(.18),b);
  const k=m*G/(4*sag), c=2*.30*Math.sqrt(k*m/4);
  cars.push({b,m,k,c,L0,wr,hx,hy,hz,item:items.at(-1),comp:[0,0,0,0],air:false});};
car('red',-3.4,1.9,1,1200,2.0,.42,.86,0xe8483f,.15,.12);
car('kei',3.0,1.9,1,900,1.65,.5,.74,0xffd23f,.13,.06);
car('truck',10.2,1.9,1,2600,2.7,.75,1.0,0x3f8fe8,.17,-.25);
car('blue',-9.6,-1.9,-1,1300,2.05,.42,.88,0x35b6a6,.15,.1);
car('white',7.0,-1.9,-1,1500,2.1,.5,.9,0xf5f5f5,.16,.12);
const qrot=(q,v)=>{const {x,y,z,w:s}=q;const tx=2*(y*v.z-z*v.y),ty=2*(z*v.x-x*v.z),tz=2*(x*v.y-y*v.x);return{x:v.x+s*tx+y*tz-z*ty,y:v.y+s*ty+z*tx-x*tz,z:v.z+s*tz+x*ty-y*tx};};
const suspend=dt=>{for(const c of cars){const p=c.b.translation(),q=c.b.rotation();const up=qrot(q,{x:0,y:1,z:0});let touch=0;
  [[1,1],[1,-1],[-1,1],[-1,-1]].forEach(([sx,sz],i)=>{const o=qrot(q,{x:sx*c.hx*.64,y:-c.hy+.12,z:sz*(c.hz-.08)});const a={x:p.x+o.x,y:p.y+o.y,z:p.z+o.z};
    let comp=0;if(up.y>.3){const dist=a.y/up.y;comp=c.L0+c.wr-dist;if(c.hit)comp=Math.max(0,comp-(c.L0-c.L0b));}
    if(comp>0){touch++;const v=c.b.velocityAtPoint(a);const vy=v.x*up.x+v.y*up.y+v.z*up.z;const cc=Math.min(comp,c.L0);
      let f=c.k*cc-c.c*vy;if(comp>c.L0*.9)f+=c.k*14*(comp-c.L0*.9);f=Math.max(0,f);
      c.b.applyImpulseAtPoint({x:up.x*f*dt,y:up.y*f*dt,z:up.z*f*dt},a,true);
      const h=c.m*.25*Math.min(1,6*dt);c.b.applyImpulseAtPoint({x:-v.x*h,y:0,z:-v.z*h},a,true);}
    c.comp[i]=Math.max(0,Math.min(comp,c.L0));});
  if(!touch&&!c.air&&c.armed){c.air=true;const v=c.b.linvel(),u=.89;c.b.setLinvel({x:v.x*u,y:v.y*u,z:v.z*u},true);} // 車輪の重さの分だけ遅くなる
  if(touch)c.air=false;}};
const loose=[];cars.forEach((c,ci)=>{for(const i of ({0:[0],1:[2],2:[0,2],3:[1]}[ci]||[])){const b=dyn('wheel',ci*3-6,-30-i,30,null,{ad:.15,meta:{wr:c.wr,car:c.item.name,idx:i}});b.setGravityScale(0,true);w.createCollider(R.ColliderDesc.cylinder(.12,c.wr).setRotation({x:Math.SQRT1_2,y:0,z:0,w:Math.SQRT1_2}).setDensity(300).setFriction(.8).setRestitution(.55),b);loose.push({b,c,i});}});
const crash=t=>{for(const c of cars)if(on&&!c.hit&&Math.max(...c.comp)>.2){c.hit=t;c.item.hit=Math.round(t*1000)/1000;c.L0b=.16;
  for(const l of loose.filter(l=>l.c===c)){const [sx,sz]=[[1,1],[1,-1],[-1,1],[-1,-1]][l.i];const p=c.b.translation(),q=c.b.rotation();const o=qrot(q,{x:sx*c.hx*.64,y:-c.hy,z:sz*(c.hz+.12)});l.b.setTranslation({x:p.x+o.x,y:Math.max(.4,p.y+o.y),z:p.z+o.z},true);l.b.setGravityScale(1,true);const d=c.item.name==='truck'?-1:(sx*(q.w>.5?1:-1));l.b.setLinvel({x:d*(3.2+l.i*.5),y:4.6+l.i*.4,z:c.item.name==='blue'?.5:.75},true);l.b.setAngvel({x:.6,y:.3,z:-d*11},true);(c.item.lost??=[]).push(l.i);}}};
// ---- 人（6つの体の部品を関節でつなぐ）
const people=[]; const person=(name,x,z,face,vel,pose)=>{const base=.14;const parts={};const Q=yaw(face);const at=(lx,ly,lz)=>{const o=qrot(Q,{x:lx,y:0,z:lz});return[x+o.x,base+ly,z+o.z];};
  const mk=(n,lx,ly,lz,shape,mass)=>{const [a,b2,c]=at(lx,ly,lz);const b=dyn('part',a,b2,c,Q,{ad:1.2,meta:{person:name,part:n}});w.createCollider(shape.setMass(mass).setFriction(.7).setRestitution(.25).setCollisionGroups(0x00020005),b);b.setEnabled(true);parts[n]=b;return b;};
  const groups=1; mk('torso',0,.86,0,R.ColliderDesc.capsule(.17,.17),34);mk('head',0,1.42,0,R.ColliderDesc.ball(.27),6);
  mk('armL',0,.9,.25,R.ColliderDesc.capsule(.17,.065),3.5);mk('armR',0,.9,-.25,R.ColliderDesc.capsule(.17,.065),3.5);
  mk('legL',0,.3,.1,R.ColliderDesc.capsule(.21,.085),9);mk('legR',0,.3,-.1,R.ColliderDesc.capsule(.21,.085),9);
  const j=(a,b,pa,pb)=>w.createImpulseJoint(R.JointData.spherical(pa,pb),parts[a],parts[b],true);
  j('torso','head',{x:0,y:.32,z:0},{x:0,y:-.24,z:0});j('torso','armL',{x:0,y:.24,z:.22},{x:0,y:.2,z:-.03});j('torso','armR',{x:0,y:.24,z:-.22},{x:0,y:.2,z:.03});
  j('torso','legL',{x:0,y:-.3,z:.1},{x:0,y:.26,z:0});j('torso','legR',{x:0,y:-.3,z:-.1},{x:0,y:.26,z:0});
  const init=Object.fromEntries(Object.entries(parts).map(([k,b])=>[k,{p:b.translation(),q:b.rotation()}]));for(const b of Object.values(parts))b.setBodyType(R.RigidBodyType.KinematicPositionBased,true);
  people.push({name,parts,init,vel,face,pose});};
person('takeru',1.0,-4.7,Math.PI,{x:-.44,y:.50,z:-.22},'walk');
person('woman',5.3,-5.0,0,{x:.2,y:.07,z:.05},'stand');
person('ojisan',-6.6,-5.1,Math.PI/2*-1,{x:0,y:.05,z:.02},'stand');
// ---- くだもの屋・小物
const stand=(x,z,hx,hy,hz)=>fix(x,.14+hy,z,hx,hy,hz);
stand(-3.4,-7.4,1.5,.38,.42);
for(let i=0;i<9;i++)for(let k=0;k<5;k++)for(let l=0;l<2;l++){const b=dyn('orange',-4.78+i*.15+l*.07,.14+.76+.07+l*.125,-7.72+k*.15+l*.07,null,{ad:.2});w.createCollider(R.ColliderDesc.ball(.068).setDensity(900).setFriction(.7).setRestitution(.45),b);}
for(let i=0;i<4;i++)for(let k=0;k<2;k++){const b=dyn('melon',-3.15+i*.33,.14+.76+.155,-7.6+k*.36,null,{ad:.2});w.createCollider(R.ColliderDesc.ball(.15).setDensity(900).setFriction(.8).setRestitution(.3),b);}
[[-3.4,-7.4,1.52,.84]].forEach(()=>{fix(-3.4,.93,-6.95,1.5,.05,.03);fix(-3.4,.93,-7.84,1.5,.05,.03);fix(-4.9,.93,-7.4,.03,.05,.42);fix(-1.9,.93,-7.4,.03,.05,.42);});
for(let i=0;i<6;i++){const b=dyn('box',1.2+(i%3)*.56,.14+.23+Math.floor(i/3)*.461,-7.6,yaw(rr(-.08,.08)),{ad:.1});w.createCollider(R.ColliderDesc.cuboid(.25,.23,.25).setDensity(70).setFriction(.6).setRestitution(.15),b);}
for(let i=0;i<4;i++){const b=dyn('cone',-1.2+i*1.1,.36,4.6,null,{ad:.1});b.setTranslation({x:-1.2+i*1.1,y:.14+.33,z:4.7},true);w.createCollider(R.ColliderDesc.cone(.33,.2).setDensity(60).setFriction(.7).setRestitution(.35),b);}
const vend=dyn('vend',7.6,.14+.92,-7.75,null,{ad:.05});w.createCollider(R.ColliderDesc.cuboid(.5,.915,.38).setDensity(320).setFriction(.6).setRestitution(.05),vend);
const ball=dyn('ball',2.1,.14+.13,-4.3,null,{ad:.1});w.createCollider(R.ColliderDesc.ball(.13).setDensity(45).setRestitution(.75),ball);
const dog=dyn('dog',-5.6,.14+.3,-5.2,yaw(.3),{ad:.25});w.createCollider(R.ColliderDesc.cuboid(.32,.29,.13).setDensity(120).setFriction(.8).setRestitution(.3),dog);
// 日よけ（やわらかい布＝大きくはねる）
{const a=-.38;const b=w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(-3.4,2.62,-7.2).setRotation({x:Math.sin(-a/2),y:0,z:0,w:Math.cos(a/2)}));w.createCollider(R.ColliderDesc.cuboid(1.9,.03,1.15).setFriction(.4).setRestitution(.55),b);}
// ---- 実行
const frames=[]; const out=[]; const T0=-PRE; const N=Math.round((PRE+OFF+POST)*FPS); let off=false,on=false; const events=[]; const lastV=new Map();
for(let s=0;s<240*2;s++){suspend(w.timestep);w.step();}   // 落ち着くまで
const r3=v=>Math.round(v*1000)/1000, r4=v=>Math.round(v*10000)/10000;
for(let f=0;f<N;f++){const t=T0+f/FPS;
  if(!off&&t>=0){off=true;w.gravity={x:0,y:UP,z:0};items.forEach(i=>i.b.wakeUp());cars.forEach(c=>c.armed=true);
    for(const p of people)for(const [k,b] of Object.entries(p.parts)){b.setBodyType(R.RigidBodyType.Dynamic,true);const sw=k==='armL'||k==='legR'?1:k==='armR'||k==='legL'?-1:0;b.setLinvel(p.vel,true);b.setAngvel({x:p.name==='takeru'?.12:.05,y:.1,z:(p.pose==='walk'?.3:.1)+sw*(p.pose==='walk'?1.6:.3)},true);}
    dog.setLinvel({x:.05,y:.16,z:.03},true);dog.setAngvel({x:.1,y:.25,z:.35},true);ball.setLinvel({x:.1,y:.55,z:.05},true);ball.setAngvel({x:0,y:0,z:-2},true);}
  if(!on&&t>=OFF){on=true;w.gravity={x:0,y:-G,z:0};items.forEach(i=>i.b.wakeUp());}
  if(t<0)for(const p of people){const st=p.pose==='walk',dx=st?p.vel.x*2.6*t:0;const sp=6.5;for(const [k,b] of Object.entries(p.parts)){const i=p.init[k];b.setNextKinematicTranslation({x:i.p.x+dx,y:i.p.y+(st?Math.abs(Math.sin(t*sp))*.03:0),z:i.p.z});}}
  for(let s=0;s<SUB;s++){suspend(w.timestep);
    if(on)for(const p of people)for(const b of Object.values(p.parts))b.setAngularDamping(.8);
    w.step();}
  crash(t);
  for(const it of items){const v=it.b.linvel();const pv=lastV.get(it)||v;const dv=Math.hypot(v.x-pv.x,v.y-pv.y,v.z-pv.z);if(on&&dv>2.2&&it.kind!=='wheel'&&(it.kind!=='part'||it.part==='torso'))events.push({t:r3(t),kind:it.kind,name:it.name||it.person||'',dv:r3(dv),x:r3(it.b.translation().x),y:r3(it.b.translation().y),z:r3(it.b.translation().z)});lastV.set(it,v);}
  frames.push(items.flatMap(it=>{const p=it.b.translation(),q=it.b.rotation();return[r3(p.x),r3(p.y),r3(p.z),r4(q.x),r4(q.y),r4(q.z),r4(q.w)];}));
  out.push(cars.flatMap(c=>c.comp.map(r3)));
}
const at=(t)=>Math.round((t-T0)*FPS);
const Y=(i,t)=>frames[at(t)][i*7+1];
console.log('10秒後の高さ(上がった分 m)');items.forEach((it,i)=>{if(it.kind!=='part'||it.part==='torso')if(!['orange','melon','box','cone'].includes(it.kind)||i%9===0)console.log(it.kind,it.name||it.person||'',r3(Y(i,9.98)-Y(i,-.02)));});
let mx=0;for(let f=at(OFF);f<N-1;f++)for(let c=0;c<5;c++)mx=Math.max(mx,(frames[f][c*7+1]-frames[f+1][c*7+1])*FPS);console.log('車の最大落下速度 km/h',r3(mx*3.6));
fs.writeFileSync('sim.json',JSON.stringify({fps:FPS,t0:T0,off:OFF,items:items.map(({b,...m})=>m),frames,comp:out,L0:.34,events}));
for(const it of items)if(it.part==='torso'||it.kind==='wheel'||it.kind==='car')console.log(it.kind,it.person||it.name||it.car,'end',JSON.stringify(it.b.translation(),(k,v)=>typeof v==='number'?r3(v):v),it.hit||'');console.log('events',events.length,(fs.statSync('sim.json').size/1e6).toFixed(1)+'MB');
