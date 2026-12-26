import {T,person,WHO,V} from '/people.js'; import {light,renderer,LINE} from '/friends.js';
const W=1920,H=1080;let r,s,cam,A;const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');
const N=['percy','joe','sailor','eng','lady','kid','man1','man2','girl','rider'];
export async function init(){r=renderer(W,H);s=new T.Scene();light(s,{r:7});A=N.map((n,i)=>{const a=person(n);a.i=i;s.add(a.o);return a;});LINE.res.set(W,H);cam=new T.PerspectiveCamera(22,W/H,1,60);return 9;}
const F=['normal','smile','surprise','shock','angry','trouble','happy','grin','think','flat','squeeze','spark'];
export function frame(t){const m=Math.floor(t);A.forEach((a,i)=>{const row=i<5?0:1;a.o.visible=m===3?i<2:m===0||m===2||row===(m-4);let x=(i%5-2)*1.35,z=row*-0;const q={x,z,face:F[(i+m*3)%12],ry:m===2?1.5:.0};if(m===0){a.o.visible=row===0;}if(m===1){a.o.visible=row===1;}if(m===2){a.o.visible=row===0;}
   if(m===3){q.x=(i-.5)*1.3;q.face=i?'shock':'grin';q.hR=[-.55,1.55,.2];q.gR='point';q.hL=[.2,.95,.42];q.gL='fist';a.stain&&(a.stain.visible=true);}else{q.hL=[.62,1.1,.25];q.gL='spread';}a.set(q);});
  const cl=m===3;cam.position.set(0,cl?1.45:1.3,cl?7:11);cam.lookAt(0,cl?1.25:1.05,0);c.fillStyle='#EAF3FA';c.fillRect(0,0,W,H);r.render(s,cam);c.drawImage(r.domElement,0,0);return cv.toDataURL('image/jpeg',.92);}
