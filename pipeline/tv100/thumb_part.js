// ---------- サムネ（window.thumb('A'|'B')）答え（テレビ）は見せない
window.thumb=k=>{const at=(id,dt,ov)=>{const sh=TL.shots.find(s=>s.id===id);g.setTransform(1,0,0,1,0,0);const r=DR[id](sh.t+dt,dt,sh);R3.render(SC[r[0]].s,cam);return r[1];};
  if(k==='A'){at('nande',.35);g.drawImage(R3.domElement,-925,-100,W*1.5,H*1.5);g.fillStyle='rgba(10,12,40,.08)';g.fillRect(0,0,W,H);
    const x=1390,y=610,r=430,S=r*2,h=S/NN,n=11.6,o=150;g.save();g.beginPath();g.arc(x,y,r,0,7);g.clip();g.fillStyle='#07140f';g.fillRect(x-r,y-r,S,S);g.save();g.beginPath();g.rect(x-r,y-r,S,o+n*h);g.clip();g.fillStyle='#a5f5cf';g.fillRect(x-r,y-r,S,o+3);g.drawImage(monoE,x-r,y-r+o,S,S);g.fillStyle='rgba(4,16,12,.4)';for(let i=-8;i<n;i++)g.fillRect(x-r,y-r+o+(i+.72)*h,S,h*.28);g.restore();g.shadowColor='#8fffd8';g.shadowBlur=30;g.fillStyle='#d8fff0';g.fillRect(x-r,y-r+o+n*h,S,10);g.restore();
    for(const[c,w]of[['#fff',34],['#e8483f',18]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,0,7);g.stroke();}
    txt('だれ！？',x+20,y+190,230,'#fff',{st:60});txt('プリン、5日連続で消えた',W/2,110,140,'#ffe14d',{st:48});}
  else{at('fall',1.0);g.drawImage(R3.domElement,0,0);txt('電球1600個で',W/2,130,170,'#ffe14d',{st:54});txt('見張った結果…',W/2,960,170,'#fff',{st:54});}
  return cv.toDataURL('image/jpeg',.95);};
