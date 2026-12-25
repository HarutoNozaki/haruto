import {T,PAL,tanuki,light,renderer} from '/tanuki.js';
const W=1920,H=1080,r=renderer(W,H),cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');let me,s,cam;
export async function init(){s=new T.Scene();light(s,{r:2.2});me=tanuki();s.add(me.o);cam=new T.PerspectiveCamera(22,1,.1,50);return 1;}
const shot=(w,h,ang,q,cy=1.08,d=6.9,ch=1.25)=>{r.setSize(w,h);cam.aspect=w/h;cam.position.set(Math.sin(ang)*d,ch,Math.cos(ang)*d);cam.lookAt(0,cy,0);cam.updateProjectionMatrix();me.set(q);r.render(s,cam);return r.domElement;};
export function frame(t){if(t>=1){const A=[0,.7,Math.PI/2,Math.PI][Math.floor(t)-1]??0;c.fillStyle='#fff6e6';c.fillRect(0,0,W,H);c.drawImage(shot(1080,1080,A,{face:'smile',tail:.45}),420,0);return cv.toDataURL('image/jpeg',.93);}
  const J="700 26px Zen, sans-serif";c.fillStyle='#FFF7E8';c.fillRect(0,0,W,H);c.textAlign='center';
  c.fillStyle='#FFFFFF';c.beginPath();c.roundRect(24,24,1872,560,28);c.fill();c.beginPath();c.roundRect(24,604,1480,452,28);c.fill();c.beginPath();c.roundRect(1524,604,372,452,28);c.fill();
  [['正面',0],['ななめ',.7],['横',Math.PI/2],['後ろ',Math.PI]].forEach(([n,a],i)=>{c.drawImage(shot(460,520,a,{face:'normal',tail:.45}),34+i*464,30);c.fillStyle='#3A2430';c.font='900 28px Zen, sans-serif';c.fillText(n,264+i*464,566);});
  [['通常','normal'],['笑顔','smile'],['大笑い','laugh'],['驚き','surprise'],['困り顔','trouble'],['決めポーズ','pose']].forEach(([n,f],i)=>{const q={face:f};if(f==='surprise')Object.assign(q,{hL:[.5,1.12,.42],hR:[-.5,1.12,.42],ear:-.12});if(f==='laugh')Object.assign(q,{hx:-.1});if(f==='trouble')Object.assign(q,{hz:.1,ear:.25,hR:[-.2,1.02,.62]});if(f==='pose')Object.assign(q,{hR:[-.7,1.62,.25],hL:[.52,.7,.18],eL:.18,hz:-.09});
    c.drawImage(shot(240,372,.0,q,1.22,6.8,1.45),32+i*244,622);c.fillStyle='#3A2430';c.font='900 26px Zen, sans-serif';c.fillText(n,152+i*244,1032);});
  c.textAlign='left';c.font='900 26px Zen, sans-serif';c.fillStyle='#3A2430';c.fillText('色（固定）',1552,650);
  [['毛','fur'],['もよう・手足','furDark'],['おなか・口もと','cream'],['ハチマキ','band'],['結び目','bandDark'],['線・鼻','ink'],['口の中','mouth'],['舌','tongue'],['ほお','cheek'],['まぶた','lid']].forEach(([n,k],i)=>{const y=676+i*37;c.fillStyle=PAL[k];c.beginPath();c.roundRect(1552,y,44,28,8);c.fill();c.strokeStyle='rgba(0,0,0,.15)';c.lineWidth=2;c.stroke();c.fillStyle='#3A2430';c.font='700 20px Zen, sans-serif';c.fillText(PAL[k],1608,y+22);c.font='700 17px Zen, sans-serif';c.fillText(n,1714,y+21);});
  return cv.toDataURL('image/jpeg',.95);}
