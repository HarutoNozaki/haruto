// 予告の文字・効果（1080x1920）
(()=>{const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pop=(t,t0,d=.22)=>{const u=cl((t-t0)/d);return u<=0?0:1+Math.sin(u*Math.PI)*.2*(1-u)-(1-u)*(1-u);};
const tx=(g,s,x,y,z,c,o={})=>{if(z<2)return;g.save();g.translate(x,y);if(o.rot)g.rotate(o.rot);g.font=`900 ${z}px Zen`;while(g.measureText(s).width>(o.max??960)){z-=3;g.font=`900 ${z}px Zen`;}g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=o.st??z*.26;g.strokeStyle=o.sc??'#1d1a2b';g.strokeText(s,0,0);g.fillStyle=c;g.fillText(s,0,0);g.restore();};
const Y='#ffe14d';
window.drawYo=(g,t,TL)=>{const {T,E,boom,dur,k0,kend}=TL,W=1080,H=1920,r=Math.floor(t*24);
 if(t<T[1]-.05||(t>T[11]&&t<boom)){g.save();g.translate(W/2,900);for(let i=0;i<46;i++){const a=(i*2.399+r*.7)%6.283,r0=620+((i*97+r*53)%240),l=220+((i*61)%260);g.strokeStyle=`rgba(255,255,255,${.3+.4*((i*31+r*7)%10)/10})`;g.lineWidth=3+(i%4)*2;g.beginPath();g.moveTo(Math.cos(a)*r0,Math.sin(a)*r0*1.35);g.lineTo(Math.cos(a)*(r0+l),Math.sin(a)*(r0+l)*1.35);g.stroke();}g.restore();}
 {const u=t-boom;if(u>0&&u<.13){g.fillStyle=`rgba(255,255,255,${.8*(1-u/.13)})`;g.fillRect(0,0,W,H);}if(u>0&&u<1.5)tx(g,'ドシャーーッ！',W/2,520,170*pop(t,boom,.15),'#ff5a4d',{sc:'#fff',st:46,rot:-.06,max:1000});}
 if(t<T[2]-.05){const k=t<.2?1+.25*(1-t/.2):1;tx(g,'プリンが 5日連続',W/2,380,126*k,Y,{st:42,rot:-.03,max:1010});tx(g,'消える部屋',W/2,545,150*k,'#fff',{st:42,rot:-.03,max:1000});}
 else if(t<kend)tx(g,'もしも、遠くの景色がここで見られたら？',W/2,250,62,'#fff',{st:18});
 const on=(a,b,s,z,c,o)=>{if(t>a&&t<b)tx(g,s,W/2,460,z*pop(t,a),c,o);};
 on(T[2],T[3]-.05,'一人暮らし なのに',118,Y); on(T[3]+1.7,T[4]-.05,'ボコッ',190,'#fff',{rot:-.05}); on(T[4],T[5]-.05,'賃貸！！',190,'#ff5a4d',{sc:'#fff',st:46}); on(T[5],T[6]-.05,'ビュ〜〜',170,'#bfe4f7'); on(T[6],T[7]-.05,'ふさいで！！',160,'#ff5a4d',{sc:'#fff',st:46});
 on(T[7]+1.6,T[8]-.05,'電線 1600本',150,Y); on(T[8],T[9]-.05,'足場 ゼロ',170,'#ff5a4d',{sc:'#fff',st:46}); on(T[9]+1.0,T[10]-.05,'ペコリ',190,'#fff',{rot:.06}); on(T[10]+1.2,T[11]-.05,'グラ…',210,'#ff5a4d',{sc:'#fff',st:46}); on(T[12]+.3,T[13]-.05,'1本で OK',140,Y);
 on(T[14],k0-.05,'また ない！',170,'#ff5a4d',{sc:'#fff',st:46}); if(t>k0&&t<kend)tx(g,'だれ？',W/2,390,130,Y);
 if(t>kend){g.fillStyle=`rgba(10,10,35,${.62*cl((t-kend)/.2)})`;g.fillRect(0,0,W,H);tx(g,'一人暮らしの部屋に',W/2,600,104*pop(t,kend+.05),'#fff');tx(g,'だれが いる？',W/2,790,160*pop(t,kend+.4),Y);const k=pop(t,T[17]+.5);if(k){g.save();g.translate(W/2,1080);g.scale(k,k);g.fillStyle='#e8183a';g.beginPath();g.roundRect(-430,-105,860,210,50);g.fill();g.restore();tx(g,'続きは本編で！',W/2,1055,104*k,'#fff',{st:0.01});tx(g,'今日の17時に公開しました',W/2,1138,44*k,'#fff',{st:0.01});}}
 {const l=TL.lines.find(l=>t>=l.t-.03&&t<l.t+l.dur+.14);if(l){const q=l.text.split('／'),L0=q.length>1?q[t<l.t+l.dur*(l===TL.lines[0]?.3:.62)?0:1]:l.text,p=L0.split(' '),c=l.who==='t'?'#ffd08a':'#ffffff';let rows=p;if(p.length===1){const m=L0.match(/^(.{6,}?[、。])(.+)$/);if([...L0].length>13&&m)rows=[m[1],m[2]];}rows.forEach((s,i)=>tx(g,s,W/2,1330+(i-(rows.length-1)/2)*106,84,c,{st:26,max:940}));}}
 if(t>T[11]-.05&&t<boom+1.5)tx(g,'1600個の電球の物理演算（アニメの演出です）',W/2,1490,34,'#fff',{st:10});};})();
