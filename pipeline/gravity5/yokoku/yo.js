// 予告の文字・効果（1080x1920）
(()=>{const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pop=(t,t0,d=.22)=>{const u=cl((t-t0)/d);return u<=0?0:1+Math.sin(u*Math.PI)*.2*(1-u)-(1-u)*(1-u);};
const tx=(g,s,x,y,z,c,o={})=>{if(z<2)return;g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);g.font=`900 ${z}px Zen`;while(g.measureText(s).width>(o.max??960)){z-=3;g.font=`900 ${z}px Zen`;}g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=o.st??z*.26;g.strokeStyle=o.sc??'#1d1a2b';g.strokeText(s,0,0);g.fillStyle=c;g.fillText(s,0,0);g.restore();};
const Y='#ffe14d';
window.drawYo=(g,t,TL)=>{const {T,E,boom,dur}=TL,W=1080,H=1920;
 for(const b of boom){const u=t-b-(b===boom[1]?.36:.12);if(u>0&&u<.13){g.fillStyle=`rgba(255,255,255,${.8*(1-u/.13)})`;g.fillRect(0,0,W,H);}if(u>0&&u<1.15)tx(g,'ドーン！',W/2,520,230*pop(t,t-u,.15),'#ff5a4d',{sc:'#fff',st:50,rot:-.07});}
 if(t>=T[13]-.1&&t<E[15]+.15){g.save();g.translate(W/2,900);const n=Math.floor(t*24);for(let i=0;i<46;i++){const a=(i*2.399+n*.7)%6.283,r0=560+((i*97+n*53)%240),l=220+((i*61)%260);g.rotate(0);g.strokeStyle=`rgba(255,255,255,${.25+.35*((i*31+n*7)%10)/10})`;g.lineWidth=3+(i%4)*2;g.beginPath();g.moveTo(Math.cos(a)*r0,Math.sin(a)*r0*1.35);g.lineTo(Math.cos(a)*(r0+l),Math.sin(a)*(r0+l)*1.35);g.stroke();}g.restore();}
 if(t<2.75){const k=t<.2?1+.25*(1-t/.2):1;tx(g,'重力を10秒',W/2,420,168*k,Y,{st:44,rot:-.03});tx(g,'消した結果…',W/2,605,150*k,'#fff',{st:40,rot:-.03});}
 else if(t<E[15]+.1)tx(g,'もしも、重力を消せたら？',W/2,250,62,'#fff',{st:18});
 if(t>T[1]&&t<T[2]-.1)tx(g,'10秒だけ',W/2,470,170*pop(t,T[1]+.05),Y);
 if(t>=T[2]&&t<E[2]){const n=Math.max(1,3-Math.floor((t-T[2])/((E[2]-T[2])/3)));tx(g,'あと'+n+'秒',W/2,470,190,'#ff5a4d',{sc:'#fff',st:44});}
 if(t>T[7]+.7&&t<T[8]-.1)tx(g,'高さ 100m',W/2,480,130*pop(t,T[7]+.7),'#fff');
 if(t>T[8]+1.2&&t<T[9]-.05)tx(g,'浮いてる！？',W/2,480,160*pop(t,T[8]+1.2),Y,{rot:-.05});
 if(t>T[9]&&t<T[10]-.05)tx(g,'4.5秒だけ',W/2,480,165*pop(t,T[9]+.05),Y);
 if(t>T[12]+2.4&&t<T[13]-.1){tx(g,'新幹線の',W/2,440,120*pop(t,T[12]+2.4),'#fff');tx(g,'約90倍の速さ',W/2,590,150*pop(t,T[12]+3.1),Y);}
 if(t>T[14]&&t<T[15]-.12)tx(g,'終わらない',W/2,480,185*pop(t,T[14]+.05),Y,{sc:'#8a1020',st:50});
 const e0=E[15]+.1;if(t>e0){g.fillStyle=`rgba(10,10,35,${.62*cl((t-e0)/.2)})`;g.fillRect(0,0,W,H);tx(g,'落ちてるのに、',W/2,560,122*pop(t,e0+.05),'#fff');tx(g,'落ちてこない。',W/2,715,130*pop(t,e0+.45),'#fff');tx(g,'なぜ？',W/2,900,190*pop(t,e0+1.0),Y);const k=pop(t,T[16]-.05);if(k){g.save();g.translate(W/2,1160);g.scale(k,k);g.fillStyle='#e8183a';g.beginPath();g.roundRect(-430,-105,860,210,50);g.fill();g.restore();tx(g,'続きは本編で！',W/2,1135,104*k,'#fff',{st:0.01});tx(g,'今日の17時に公開しました',W/2,1218,44*k,'#fff',{st:0.01});}}
 else{const l=TL.lines.find(l=>t>=l.t-.03&&t<l.t+l.dur+.14);if(l){const q=l.text.split('／'),L0=q.length>1?q[t<l.t+l.dur*.5?0:1]:l.text,p=L0.split(' '),c=l.who==='t'?'#ffd08a':'#ffffff';let rows=p;if(p.length===1){const m=L0.match(/^(.{6,}?[、。])(.+)$/);if([...L0].length>13&&m)rows=[m[1],m[2]];}if(rows.length>2)rows=[rows[0],rows.slice(1).join(' ')];rows.forEach((s,i)=>tx(g,s,W/2,1330+(i-(rows.length-1)/2)*106,84,c,{st:26,max:940}));}}
 const nt=t<E[2]?'浮く高さはアニメの演出です':t>T[7]&&t<E[11]?'空気抵抗なしの計算・まねしないでね':t>T[12]&&t<E[15]?'空気なしの計算':'';if(nt)tx(g,nt,W/2,1490,34,'#fff',{st:10});};})();
