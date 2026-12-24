// ---------- サムネ（window.thumb('A'|'B')）
const EYE_SH=v=>tkW.EYE.forEach(q=>q.children[0].castShadow=v);
window.thumb=k=>{const t=4.0;g.clearRect(0,0,W,H);
  const eyes=()=>{hill(t,{yaw:-1.22,eye:.36,pu:.42,m:'shock',pose:'up'});tkW.o.rotation.x=0;};
  if(k==='A'){eyes();EYE_SH(false);setCam([.95,HY+1.5,2.85],[.62,HY+1.47,0],36);g.drawImage(rend('W'),0,0);
    EYE_SH(true);boss(t,'broom');broom.visible=false;mgr.aR.rotation.set(.2,0,0);mgr.h.rotation.y=0;const e=tele(1.9,.42,.0);const x=1500,y=665,r=345;g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();g.drawImage(e,420,0,1080,1080,x-r,y-r,r*2,r*2);g.restore();g.strokeStyle='#fff';g.lineWidth=30;g.beginPath();g.arc(x,y,r,0,7);g.stroke();g.strokeStyle='#e8483f';g.lineWidth=16;g.beginPath();g.arc(x,y,r,0,7);g.stroke();
    txt('目玉、10倍',545,130,205,'#ffe14d',{st:58});txt('1km先の店長',1505,215,122,'#fff',{st:40});}
  else{hill(t,{yaw:-1.42,eye:.1,pu:1.05,m:'shock',pose:'up'});setCam([.62,HY+1.5,1.55],[.33,HY+1.43,0],36);g.drawImage(rend('W'),0,0);lines44();txt('視力10の',1370,300,210,'#fff',{st:60});txt('目に…',1370,560,260,'#ffe14d',{st:70});}
  return cv.toDataURL('image/jpeg',.95);};
