// 予告の文字・効果（1080x1920）
(()=>{const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pop=(t,t0,d=.22)=>{const u=cl((t-t0)/d);return u<=0?0:1+Math.sin(u*Math.PI)*.2*(1-u)-(1-u)*(1-u);};
const tx=(g,s,x,y,z,c,o={})=>{if(z<2)return;g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);g.font=`900 ${z}px Zen`;while(g.measureText(s).width>(o.max??960)){z-=3;g.font=`900 ${z}px Zen`;}g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=o.st??z*.26;g.strokeStyle=o.sc??'#1d1a2b';g.strokeText(s,0,0);g.fillStyle=c;g.fillText(s,0,0);g.restore();};
const Y='#ffe14d';
window.drawYo=(g,t,TL)=>{const {T,E,boom,dur}=TL,W=1080,H=1920,r=Math.floor(t*24);
 const wh=t<T[1]-.05?.34+.3*cl((t-.4)/2.6):t>T[3]-.05&&t<T[4]-.05?.8-.25*cl((t-T[3]-1.6)):0;if(wh){const q=g.createRadialGradient(W/2,900,150,W/2,900,1150);q.addColorStop(0,`rgba(255,255,255,${wh*(t<T[1]-.05?.25:1)})`);q.addColorStop(1,`rgba(255,255,255,${Math.min(1,wh*1.5)})`);g.fillStyle=q;g.fillRect(0,0,W,H);}
 if(t<T[1]-.05||(t>T[8]+.5&&t<boom)){g.save();g.translate(W/2,900);for(let i=0;i<46;i++){const a=(i*2.399+r*.7)%6.283,r0=620+((i*97+r*53)%240),l=220+((i*61)%260);g.strokeStyle=`rgba(255,255,255,${.3+.4*((i*31+r*7)%10)/10})`;g.lineWidth=3+(i%4)*2;g.beginPath();g.moveTo(Math.cos(a)*r0,Math.sin(a)*r0*1.35);g.lineTo(Math.cos(a)*(r0+l),Math.sin(a)*(r0+l)*1.35);g.stroke();}g.restore();}
 {const u=t-boom;if(u>0&&u<.13){g.fillStyle=`rgba(255,255,255,${.8*(1-u/.13)})`;g.fillRect(0,0,W,H);}if(u>0&&t<T[10]-.1)tx(g,'ドッシャーン！',W/2,520,170*pop(t,boom,.15),'#ff5a4d',{sc:'#fff',st:46,rot:-.06,max:1000});}
 if(t<2.7){const k=t<.2?1+.25*(1-t/.2):1;tx(g,'視力10の目を',W/2,400,150*k,Y,{st:44,rot:-.03,max:1000});tx(g,'作った結果…',W/2,575,150*k,'#fff',{st:42,rot:-.03,max:1000});}
 else if(t<E[14]+.1)tx(g,'もしも、視力10になれたら？',W/2,250,62,'#fff',{st:18});
 const on=(a,b,s,z,c,o)=>{if(t>a&&t<b)tx(g,s,W/2,460,z*pop(t,a),c,o);};
 on(T[1]+.5,T[2]-.05,'ひとみ＝10円玉',128,Y); on(T[2]+.1,T[3]-.05,'視力 10',190,Y); on(T[3]+.1,T[4]-.05,'まぶしい…',160,'#ffb300',{sc:'#fff',st:40});
 on(T[5]-.02,T[6]+.75,'目玉 10倍',185,Y,{rot:-.04}); on(T[6]+1.25,T[7]-.05,'片目 7kg',185,Y); on(T[7]+.6,T[8]+.45,'坂',220,'#ff5a4d',{sc:'#fff',st:46});
 on(T[10]+1.2,T[12]-.08,'目は そのまま',140,Y); on(T[12]+.5,T[13]-.32,'1キロ先',190,Y);
 const e0=E[14]+.12;if(t>e0){g.fillStyle=`rgba(10,10,35,${.62*cl((t-e0)/.2)})`;g.fillRect(0,0,W,H);tx(g,'目は、そのまま。',W/2,600,122*pop(t,e0+.05),'#fff');tx(g,'どうやって？',W/2,800,165*pop(t,e0+.55),Y);const k=pop(t,T[15]-.05);if(k){g.save();g.translate(W/2,1090);g.scale(k,k);g.fillStyle='#e8183a';g.beginPath();g.roundRect(-430,-105,860,210,50);g.fill();g.restore();tx(g,'続きは本編で！',W/2,1065,104*k,'#fff',{st:0.01});tx(g,'今日の17時に公開しました',W/2,1148,44*k,'#fff',{st:0.01});}}
 {const l=TL.lines.find(l=>t>=l.t-.03&&t<l.t+l.dur+.14);if(l){const q=l.text.split('／'),L0=q.length>1?q[t<l.t+l.dur*(l===TL.lines[0]?.3:.62)?0:1]:l.text,p=L0.split(' '),c=l.who==='t'?'#ffd08a':'#ffffff';let rows=p;if(p.length===1){const m=L0.match(/^(.{6,}?[、。])(.+)$/);if([...L0].length>13&&m)rows=[m[1],m[2]];}rows.forEach((s,i)=>tx(g,s,W/2,1330+(i-(rows.length-1)/2)*106,84,c,{st:26,max:940}));}}
 const nt=t>T[12]&&t<T[13]-.3?'1キロ先が、100m先くらいに見える計算':t<E[14]?'アニメの演出です・まねしないでね':'';if(nt)tx(g,nt,W/2,1490,34,'#fff',{st:10});};})();
