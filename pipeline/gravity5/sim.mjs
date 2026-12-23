// 本編後半の物理計算（Rapier）: A 箱→ボールのクッション / B 飛行機の中（0G→2G）。結果を simA.json / simB.json へ
import R from '@dimforge/rapier3d-compat'; import fs from 'fs';
await R.init(); const r3=v=>Math.round(v*1000)/1000; let sd=7; const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const quat=b=>{const p=b.translation(),q=b.rotation();return[p.x,p.y,p.z,q.x,q.y,q.z,q.w].map(r3);};
{ // A: 100mから落ちた箱（秒速44m）が、ボールのクッションへ
  const FPS=60,w=new R.World({x:0,y:-9.8,z:0});w.timestep=1/240;const L=7,H=5.2;const fix=(x,y,z,a,b,c)=>{w.createCollider(R.ColliderDesc.cuboid(a,b,c).setFriction(.4).setRestitution(.2),w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(x,y,z)));};
  fix(0,-.5,0,60,.5,60);fix(L+.5,H/2,0,.5,H/2,L+1);fix(-L-.5,H/2,0,.5,H/2,L+1);fix(0,H/2,L+.5,L+1,H/2,.5);fix(0,H/2,-L-.5,L+1,H/2,.5);
  const r=.42,B=[];const n=1500;for(let i=0;i<n;i++){const k=i%196,lay=Math.floor(i/196);const b=w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(-6.4+(k%14)*.985+rnd()*.1,.6+lay*.95,-6.4+Math.floor(k/14)*.985+rnd()*.1).setLinearDamping(.25));w.createCollider(R.ColliderDesc.ball(r).setMass(3).setFriction(.12).setRestitution(.45),b);B.push(b);}
  for(let s=0;s<240*5;s++)w.step();
  const V=9.8*4.515,y0=5.2+1.7+V*.35;const box=w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(0,y0,0).setLinvel(0,-V+9.8*.35,0).setCcdEnabled(true).setAngularDamping(.6).setLinearDamping(.05));w.createCollider(R.ColliderDesc.cuboid(1.55,1.55,1.55).setMass(1500).setFriction(.3).setRestitution(.05),box);
  const F=[];let vmax=0,g=0,pv=null;for(let f=0;f<FPS*4;f++){F.push([...quat(box),...B.flatMap(b=>{const p=b.translation();return[r3(p.x),r3(p.y),r3(p.z)];})]);for(let s=0;s<4;s++){w.step();const v=box.linvel().y;if(pv!==null)g=Math.max(g,(v-pv)*240/9.8);pv=v;}}
  fs.writeFileSync('simA.json',JSON.stringify({fps:FPS,n,r,frames:F}));console.log('A box y',F.filter((_,i)=>i%24===0).map(f=>f[1]).join(' '),'maxG',g.toFixed(1),'balls y max',Math.max(...F.at(-1).filter((_,i)=>i>7&&(i-7)%3===1)));}
{ // B: 客室 12×2.6×3.4。0Gで T0秒ただよい、そのあと 2G
  const FPS=60,T0=+process.argv[2]||16,w=new R.World({x:0,y:0,z:0});w.timestep=1/240;const fix=(x,y,z,a,b,c)=>w.createCollider(R.ColliderDesc.cuboid(a,b,c).setFriction(.6).setRestitution(.5),w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(x,y,z)));
  fix(0,-.5,0,8,.5,4);fix(0,3.1,0,8,.5,4);fix(-5.9,1.3,0,.5,2,4);fix(5.9,1.3,0,.5,2,4);fix(0,1.3,-2.1,8,2,.5);fix(0,1.3,2.1,8,2,.5);
  const n=46,r=.1,B=[];for(let i=0;i<n;i++){const b=w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(-1.9+(i%8)*.23+rnd()*.03,.12+Math.floor(i/24)*.22,-.9+Math.floor(i%24/8)*.23+rnd()*.03).setCcdEnabled(true).setCanSleep(false));w.createCollider(R.ColliderDesc.ball(r).setMass(.3).setFriction(.6).setRestitution(.45),b);b.setLinvel({x:(rnd()-.42)*.5,y:.1+rnd()*.3,z:(rnd()-.3)*.3},true);b.setAngvel({x:rnd()*2-1,y:rnd()*2-1,z:rnd()*2-1},true);B.push(b);}
  // たける（床にはりついた後の体）
  w.createCollider(R.ColliderDesc.capsule(.62,.24).setRotation({x:0,y:0,z:Math.SQRT1_2,w:Math.SQRT1_2}).setFriction(.8).setRestitution(.2),w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(.6,.2,.2)));
  const F=[];for(let f=0;f<FPS*(T0+6);f++){if(f===FPS*T0)w.gravity={x:0,y:-19.6,z:0};F.push(B.flatMap(b=>{const p=b.translation();return[r3(p.x),r3(p.y),r3(p.z)];}));for(let s=0;s<4;s++)w.step();}
  fs.writeFileSync('simB.json',JSON.stringify({fps:FPS,n,r,T0,frames:F}));console.log('B',F.length,'mean y before',(F[FPS*T0-1].filter((_,i)=>i%3===1).reduce((a,b)=>a+b)/n).toFixed(2));}
console.log(['simA.json','simB.json'].map(f=>(fs.statSync(f).size/1e6).toFixed(1)+'MB'));
