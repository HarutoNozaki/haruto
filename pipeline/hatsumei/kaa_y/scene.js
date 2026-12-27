// 本編「30歳の記憶のまま小1」の予告ショート（縦）。部屋・小道具は /kaa/scene.js のものを使う
import {make,S,C,cl} from '/drama.js'; import {CFG} from '/kaa/scene.js'; import {PL,WHOIS,WIDE,ENV,ACT} from './acts.js';
const {rooms:R}=CFG,LAMP=[[0,'#FFF3D8'],[.45,'#D9C8D8'],[1,'#5A5C94']],DARK=[[0,'#E9DCD8'],[.5,'#9A8CB0'],[1,'#33305C']],NI=['netsu','te','bare'];
const T1=1.05,T2=3.2;
export const {init,frame,probe}=make({W:1080,H:1920,dn:-.10,tail:1.1,PR:CFG.PR,PL,WHOIS,WIDE,ENV,ACT,COL:CFG.COL,free:CFG.free,thick:CFG.thick,OUT:CFG.OUT,loud:/ないのだ！|わかったのだ|当たった|返事だけ/,
 rooms:{daiT:R.daiT,futon:R.futon,genkan:R.genkan,kado:R.kado,kyoU:R.kyoU,kyo:R.kyo},setup:CFG.setup,sky:(A,F)=>F.set==='kado'?['#8697AA','#C9D3DB']:['#5CC0F6','#E3F6FF'],dof:F=>F.set==='futon'?0:null,
 stage(A,F){const {t,sc,set}=F,st=A.ST[set],n=NI.includes(sc);F.dark=n?1:0;if(st.win)st.win.set(n?'night':'day');if(set==='daiT')st.te.visible=n;if(set==='futon')st.kake.position.y=.26;if(set==='genkan')st.gl.material.color.set('#E6F6FF');if(t<.25)F.sk=.03*(1-t/.25);if(t<1.95||F.li===14)F.nocap=1;},
 mul(A,F){if(F.sc==='bare')return DARK;if(NI.includes(F.sc))return LAMP;if(F.set==='kado')return[[0,'#EEF2F8'],[.6,'#C6D0DE'],[1,'#7C8AA0']];return null;},
 fx(A,F){const {t,sc,set}=F,{c,W,H,t_,e_}=A,st=[['#3A1E18',.34]];
  if(set==='kado'){c.save();c.strokeStyle='rgba(225,238,250,.62)';c.lineWidth=3.6;c.lineCap='round';for(let i=0;i<110;i++){const x=((i*.618)%1)*(W+300)-100,p=((i*.377)%1+t*(1.9+.5*(i%3)))%1,y=p*(H+200)-100;c.beginPath();c.moveTo(x-p*90,y);c.lineTo(x-p*90-13,y+62+20*(i%3));c.stroke();}c.restore();}
  if(sc==='netsu'){const v=t-t_(2)+.55,k=v>0?A.pop(v):0;if(k>0){c.save();c.translate(540,430);c.rotate(.04);c.scale(k,k);c.fillStyle='#3A2430';c.beginPath();c.roundRect(-256,-106,520,224,50);c.fill();c.fillStyle='#FFFFFF';c.beginPath();c.roundRect(-260,-114,520,224,50);c.fill();c.lineWidth=8;c.strokeStyle='#3A2430';c.stroke();c.fillStyle='#D6EBD0';c.fillRect(-206,-68,412,132);c.font='900 112px Zen';c.textAlign='center';c.textBaseline='middle';c.fillStyle='#D9483B';c.fillText(v<.4?'- - -':'38.5℃',0,2);c.restore();}}
  if(sc==='bare'&&t>e_(13)+.08&&t<e_(13)+.55)A.speed(.45,W/2,H*.42,'#FFFFFF',620);
  if(t<1.95){const o=cl((1.95-t)/.12),b=t<T1?0:0;A.txt('今夜、熱が出るから',540,250,112,'#FFFFFF',{a:o,st});if(t>.95)A.txt('おかゆね',540,410,150,'#FFE27A',{k:A.pop(t-.95),a:o,st});}
  else if(sc!=='netsu'&&sc!=='bare'&&t<t_(12)-.55){A.txt('もしも、30歳の記憶のまま',540,170,72,'#FFFFFF',{st});A.txt('小1に戻ったら',540,268,92,'#CBF58A',{st});}
 },
 over(A,F){const {t}=F,{c,W,H}=A,v=t-A.t_(14)+.25;if(v>0){c.save();c.globalAlpha=.55*cl(v/.25);c.fillStyle='#140E1C';c.fillRect(0,0,W,H);c.restore();const st=[['#3A1E18',.32]];A.txt('お母さんの様子が',540,640,104,'#FFFFFF',{k:A.pop(v),st});A.txt('おかしい',540,800,168,'#FFE27A',{k:A.pop(v-.15),st});A.txt('続きは、本編で',540,1040,96,'#CBF58A',{k:A.pop(v-.4),st});}}
});
