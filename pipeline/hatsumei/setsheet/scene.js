import {T,person,V} from '/people.js'; import {light,renderer,LINE} from '/friends.js'; import * as Q from '/sets.js';
const W=1920,H=1080;let r,s,cam,G=[];const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
export async function init(){r=renderer(W,H);s=new T.Scene();light(s,{r:7});LINE.res.set(W,H);cam=new T.PerspectiveCamera(30,W/H,.5,90);
 const mk=(...a)=>{const g=new T.Group();g.add(...a);g.visible=false;s.add(g);G.push(g);return g;};
 const b=Q.bench();b.position.set(2.0,0,.2);b.set(1,.7);const kd=Q.kernelDish();kd.position.set(1.4,.79,.2);const eg=Q.egg(),ec=Q.eggCup();ec.position.set(1.0,.79,.3);eg.position.set(1.0,.86,.3);const pp=Q.popcorn();pp.position.set(.8,.85,.4);const p=person('percy');p.set({x:-.2});const j=person('joe');j.set({x:-1.6});const ef=Q.eggFace();j.head.add(ef);mk(Q.lab(),b,kd,eg,ec,pp,p.o,j.o);
 const ra=Q.radarange();ra.position.set(.9,0,-1.2);const p2=person('percy');p2.set({x:-.9});const bg=Q.bag();bg.position.set(-2,1,0);mk(Q.lab(),ra,p2.o,bg);
 const n=Q.navy();n.set(2,.5);const sa=person('sailor');sa.set({y:-.22,fL:[.18,0,.3],fR:[-.18,0,.3],hL:[.2,.75,.42],hR:[-.2,.75,.42]});const bk=Q.book();bk.position.set(0,.8,.45);bk.rotation.x=.6;mk(n,sa.o,bk);
 const o6=Q.oven60();o6.position.set(.2,.97,-1);const e=person('eng'),l=person('lady');e.set({x:1.3});l.set({x:-1.3,face:'angry'});const bo=Q.bowl();bo.position.set(-.8,1,-.8);mk(Q.shop(),o6,e.o,l.o,bo);
 const rv=Q.river();rv.set(0);const bi=Q.bicycle();bi.position.x=0;mk(rv,bi);
 const ov=Q.oven();ov.position.set(0,.97,-1.2);ov.set(0,1);const k=person('kid');k.set({x:1,z:.3});mk(Q.kitchen(),ov,k.o);return 6;}
export function frame(t){const m=Math.floor(t);G.forEach((g,i)=>g.visible=i===m);cam.position.set(0,1.7,7);cam.lookAt(0,1.4,0);c.fillStyle='#9AD8FA';c.fillRect(0,0,W,H);r.render(s,cam);c.drawImage(r.domElement,0,0);return cv.toDataURL('image/jpeg',.9);}
