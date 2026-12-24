// 物理計算（Rapier）: S 目玉10倍のたけるが坂を転がる→段ボールの山 / C 10円玉が降る
import R from '@dimforge/rapier3d-compat'; import fs from 'fs';
await R.init(); const r3=v=>Math.round(v*1000)/1000; let sd=7; const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
const quat=b=>{const p=b.translation(),q=b.rotation();return[p.x,p.y,p.z,q.x,q.y,q.z,q.w].map(r3);};
{ const TH=28*Math.PI/180,LS=+process.argv[2]||24,FPS=48,w=new R.World({x:0,y:-9.8,z:0});w.timestep=1/240;
  const X1=LS*Math.cos(TH),Y1=-LS*Math.sin(TH);const fx=(x,y,z,a,b,c,rz=0)=>w.createCollider(R.ColliderDesc.cuboid(a,b,c).setFriction(.9).setRestitution(.25),w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(x,y,z).setRotation({x:0,y:0,z:Math.sin(rz/2),w:Math.cos(rz/2)})));
  fx(X1/2-Math.sin(TH)*.5,Y1/2-Math.cos(TH)*.5,0,LS/2+.3,.5,12,-TH);fx(X1+20,Y1-.5,0,20,.5,12);fx(-6,-.5,0,6,.5,12);
  const B=[],K=[];const at=(s,h)=>[s*Math.cos(TH)+h*Math.sin(TH),-s*Math.sin(TH)+h*Math.cos(TH)];
  const add=(k,x,y,z,col,rz=0,m=1)=>{const b=w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x,y,z).setRotation({x:0,y:0,z:Math.sin(rz/2),w:Math.cos(rz/2)}).setLinearDamping(.1).setAngularDamping(.2));w.createCollider(col.setMass(m).setFriction(.7).setRestitution(.2),b);B.push(b);K.push(k);};
  // コーン・オレンジ・箱（坂の途中）
  for(let i=0;i<14;i++){const s=7+i*1.25,[x,y]=at(s,.36);add('cone',x,y,((i%3)-1)*.75+rnd()*.2,R.ColliderDesc.cuboid(.17,.35,.17),-TH,.3);}
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let h=0;h<2-(j%2);h++){const[x,y]=at(LS*.8+i*.0+j*.52,.26+h*.51);add('box',x,y,(i-1)*.56,R.ColliderDesc.cuboid(.25,.25,.25),-TH,.15);}
  for(let i=0;i<40;i++){const s=LS*.55+rnd()*1.6,[x,y]=at(s,.16+Math.floor(i/14)*.24);add('org',x,y,-1.3+(i%14)*.2,R.ColliderDesc.ball(.1),0,.05);}
  // 段ボールの山（坂の下）
  for(let h=0;h<5;h++)for(let i=0;i<5-h;i++)for(let j=0;j<4;j++)add('box2',X1+3.4+j*.82,Y1+.41+h*.81,(i-(4-h)/2)*.84,R.ColliderDesc.cuboid(.4,.4,.4),0,.12);
  const P=w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(...at(.6,.62),0).setLinvel(1.6,-.6,0).setAngvel({x:0,y:0,z:-4}).setCcdEnabled(true).setAngularDamping(0));
  // 体の原点＝頭のまん中。目玉2つ＋頭＋胴
  const bl=(x,y,z,r,m)=>w.createCollider(R.ColliderDesc.ball(r).setTranslation(x,y,z).setMass(m).setFriction(.95).setRestitution(.2),P);bl(.24,0,.3,.36,60);bl(.24,0,-.3,.36,60);bl(0,0,0,.3,30);bl(.08,-.3,0,.3,30);
  const F=[];let hit=null;for(let f=0;f<FPS*16;f++){F.push([...quat(P),...B.flatMap(quat)]);const p=P.translation();if(hit===null&&p.x>X1+2.45)hit=f/FPS;for(let s=0;s<5;s++){const v=P.linvel(),z=P.translation().z;P.applyImpulse({x:0,y:0,z:-(z*2.2+v.z*1.2)*2.4},true);w.step();}if(hit!==null&&f/FPS>hit+4.2)break;}
  fs.writeFileSync('simS.json',JSON.stringify({fps:FPS,TH,LS,X1,Y1,kinds:K,hit,frames:F}));console.log('hit',hit,'frames',F.length,'vmax',Math.max(...F.slice(1).map((a,i)=>Math.hypot(a[0]-F[i][0],a[1]-F[i][1])*FPS)).toFixed(1),'end',F.at(-1).slice(0,3),'z range',Math.min(...F.map(f=>f[2])),Math.max(...F.map(f=>f[2])));}
{ const FPS=24,w=new R.World({x:0,y:-9.8,z:0});w.timestep=1/240;w.createCollider(R.ColliderDesc.cuboid(20,.5,20).setFriction(.6),w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(0,-.5,0)));w.createCollider(R.ColliderDesc.capsule(.55,.3).setFriction(.3),w.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(0,.85,0)));
  const n=420,B=[];for(let i=0;i<n;i++){const b=w.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation((rnd()-.5)*2.4,3.4+i*.028+rnd()*.3,(rnd()-.5)*2.0).setRotation({x:rnd()*.6,y:rnd(),z:rnd()*.6,w:1}).setLinearDamping(.05));w.createCollider(R.ColliderDesc.cylinder(.018,.16).setMass(.2).setFriction(.5).setRestitution(.25),b);B.push(b);}
  const F=[];for(let f=0;f<FPS*5;f++){F.push(B.flatMap(quat));for(let s=0;s<10;s++)w.step();}fs.writeFileSync('simC.json',JSON.stringify({fps:FPS,n,frames:F}));console.log('C',F.length,(fs.statSync('simC.json').size/1e6).toFixed(1));}
