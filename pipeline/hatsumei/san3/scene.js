// 「もしも、3秒先の未来が見えたら？」（縦）
import {make,S,C,cl,lerp} from '/drama.js'; import * as U from '/san3/world.js'; import {PL,WHOIS,WIDE,ENV,ACT,POSE} from './acts.js';
const COL={z:'#CBF58A',t:'#FFB6CE'},st=[['#3A1E18',.34]],Q=.32;
// できごとの時刻（3・2・1 のあと）
const EV=A=>[[A.t_(2)-.78,'ゴン！'],[A.t_(7)-.72,'ガッシャーン！'],[A.t_(11)-.30,''],[A.t_(16)-.36,'パクッ']];
let _c;const cake2=()=>{const g=U.cake();g.b.visible=false;return g;};
export const {init,frame,probe}=make({W:1080,H:1920,dn:-.10,tail:1.35,PL,WHOIS,WIDE,ENV,ACT,COL,POSE,loud:/いたーー|ごめんなさい|よけなさい|泣いてたの|ケーキなのだ|せいいっぱい/,free:['hataki'],thick:['cake','cake2','hataki'],
 PR:{cake:[()=>_c=U.cake(),[0,.05,.10],1.15,1.6],cake2:[cake2,[0,.05,.10],1.15,1.6],hataki:[U.hataki,[0,.05,.03],1.0,1.6,()=>[.35,0,-.35]]},rooms:{ie:U.ie},
 stage(A,F){const {t,sc}=F,R=A.ST.ie,ev=EV(A);if(t<.9)F.sk=.025;if(t<2.0)F.nocap=1;
  const v=t-ev[1][0],va=R.va,w=v+.42;va.visible=sc==='a'||v<0;R.wari.visible=sc==='b'&&v>=0;if(sc==='a'||w<0){va.position.set(-1.32,.94,-.72);va.rotation.set(0,0,0);}else{const k=cl(w/.42),f=Math.max(0,(w-.16)/.26);va.rotation.set(1.5*k*k,0,-.3*k);va.position.set(-1.32+.17*k,.94-.72*f*f,-.72+.42*k);}
  for(const[g]of ev)if(g!==ev[2][0]&&g!==ev[3][0]){const x=t-g;if(x>=0&&x<.28)F.sk=.05*(1-x/.28);}{const x=t-A.e_(19)-.04;if(x>=0&&x<.28)F.sk=.05*(1-x/.28);}
  _c.b.visible=t<ev[3][0]-.02;if(t>A.e_(25)+.06)F.nocap=1;},
 fx(A,F){const {t,li,sc}=F,{c,W,H,t_,e_}=A,ev=EV(A);
  if(t<2.0){const o=cl((2.0-t)/.12);A.txt('いたーーーい！！',540,250,112,'#FFE27A',{a:o,st});if(t>1.15)A.txt('まだ、ぶつけてない',540,410,104,'#FFFFFF',{k:A.pop(t-1.15),a:o,st});}
  else if(t>e_(2)+.04&&t<t_(3)-.14){const v=t-e_(2)-.04;c.save();c.globalAlpha=.45;c.fillStyle='#2A1218';c.fillRect(0,0,W,H);c.restore();A.txt('もしも、3秒先の',540,790,124,'#FFFFFF',{k:A.pop(v),st});A.txt('未来が見えたら？',540,950,120,'#CBF58A',{k:A.pop(v-.08),st});}
  else if(t>=t_(3)-.14&&t<e_(25)+.06){A.txt('もしも、3秒先の',540,166,74,'#FFFFFF',{st});A.txt('未来が見えたら？',540,264,92,'#CBF58A',{st});}
  const hit=(x,y,s,v,r=-.05,fs=170)=>{if(v<0||v>.62)return;A.flash(v,.10);A.speed(.5*(1-v/.62),W/2,H*.5,'#FFFFFF',520);A.star(x,y,150*(1-v*.9),1,'#FFE27A');A.txt(s,540,560,fs,'#FFE27A',{k:A.pop(v),r,st});};
  ev.forEach(([g,s],i)=>{for(let k=0;k<3;k++){const v=t-(g-Q*(3-k));if(v>=0&&v<Q){A.ring(540,640,150*(1-.25*v/Q),.95,'#FFFFFF',16);A.txt(String(3-k),540,648,230,['#FFFFFF','#FFE27A','#FF7A5A'][k],{k:A.pop(v),st});}}
   if(s&&i<2){const p=i?A.prj(-1.15,.2,-.2):A.prj(.95,.12,-.2);hit(p[0],p[1],s,t-g,i?.05:-.06,i?132:200);}if(i===3){const v=t-g;if(v>=0&&v<.5)A.txt(s,540,560,170,'#FF8FA8',{k:A.pop(v),r:-.05,st});}if(i===2){const v=t-g;if(v>=0&&v<1.2)A.twinkle(t,[[190,560],[900,600],[260,900],[850,960]],56,'#FFF3C2');}});
  {const p=A.prj(.95,.12,-.15);hit(p[0],p[1],'ゴン！',t-e_(19)-.04,.06,200);}
  if(li===4&&t>t_(4)+.62&&t<t_(4)+1.1)A.speed(.45,W/2,H*.45,'#FFFFFF',560);
  if(li===5&&t<t_(5)+.9){const v=t-t_(5)+.0;if(v>0&&v<.3)A.speed(.4*(1-v/.3),W/2,H*.6,'#FFFFFF',500);}
  if(li===13)A.twinkle(t,[[150,620],[930,660],[230,980],[860,1010]],60,'#FFF3C2');
  if(li===14){c.save();c.globalAlpha=.28*cl((t-t_(14)+.42)/.3);c.fillStyle='#1A2040';c.fillRect(0,0,W,H);c.restore();}
  if(li===24||li===25){const v=cl((t-t_(24)+.6)/1.6),g=c.createRadialGradient(W/2,H*.42,300,W/2,H*.45,1250);g.addColorStop(0,'rgba(60,10,30,0)');g.addColorStop(1,`rgba(60,6,30,${.75*v})`);c.fillStyle=g;c.fillRect(0,0,W,H);}
  if(li===24&&t>t_(24)+.1)A.txt('4秒後',540,560,190,'#FF7A5A',{k:A.pop(t-t_(24)-.1),st});},
 over(A,F){const v=F.t-A.e_(25)-.06;if(v<0)return;const {c,W,H}=A;c.save();c.fillStyle='#120A12';c.fillRect(0,0,W,H);c.restore();if(v>.12)A.txt('ドカーン！！',540,860,176,'#FF7A5A',{k:A.pop(v-.12)*(1+.02*S(v*60)*(1-cl(v/.7))),r:-.04,st:[['#FFFFFF',.10]]});if(v>.12&&v<.22)A.flash(v-.12,.1);}
});
