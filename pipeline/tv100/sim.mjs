// 物理計算（Rapier）: 40×40＝1600個の電球の壁が、たける（円柱）の上にたおれる。たおれ始めは1枚の板として、そこからは1個ずつ計算
import R from '@dimforge/rapier3d-compat'; import fs from 'fs';
await R.init(); const N=40,SP=.108,RD=.052,Z0=-1.9,TH=16*Math.PI/180,OM=.75,FPS=24,w=new R.World({x:0,y:-9.8,z:0});w.timestep=1/240;let sd=5;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const fix=(c,x,y,z)=>w.createCollider(c.setFriction(.7).setRestitution(.15),w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(x,y,z)));
fix(R.ColliderDesc.cuboid(20,.5,20),0,-.5,0);fix(R.ColliderDesc.capsule(.45,.32),0,.75,0);fix(R.ColliderDesc.cuboid(20,5,.5),0,5,-3.9);
const B=[];for(let r=0;r<N;r++)for(let c=0;c<N;c++){const h=(N-1-r)*SP+RD+.02,x=(c-(N-1)/2)*SP;const b=w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x+(rnd()-.5)*.002,h*Math.cos(TH),Z0+h*Math.sin(TH)).setLinvel((rnd()-.5)*.1,-OM*h*Math.sin(TH),OM*h*Math.cos(TH)).setLinearDamping(.12).setAngularDamping(1.2));w.createCollider(R.ColliderDesc.ball(RD).setMass(.05).setFriction(.8).setRestitution(.25),b);B.push(b);}
const F=[];for(let f=0;f<FPS*5;f++){F.push(B.flatMap(b=>{const p=b.translation();return[p.x,p.y,p.z].map(v=>Math.round(v*1000)/1000);}));for(let s=0;s<10;s++)w.step();}
fs.writeFileSync('simB.json',JSON.stringify({fps:FPS,N,SP,RD,Z0,TH,OM,frames:F}));const L=F.at(-1);let on=0;for(let i=0;i<1600;i++)if(Math.hypot(L[i*3],L[i*3+2])<1.2)on++;console.log('frames',F.length,'MB',(fs.statSync('simB.json').size/1e6).toFixed(1),'たけるの近く',on);
