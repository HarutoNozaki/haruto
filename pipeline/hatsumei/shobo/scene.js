// 「もしも、全員が、能力を1つだけ持っていたら？」（縦）
import {make,S,C,cl,lerp,eo} from '/drama.js'; import * as U from '/shobo/world.js'; import {PL,WHOIS,WIDE,ENV,ACT,POSE} from './acts.js';
const COL={z:'#CBF58A',t:'#FFB6CE',k:'#FFC48A',s:'#FFF0A0'},st=[['#3A1E18',.34]];
const U0=A=>A.e_(16)-.35;
export const {init,frame,probe}=make({W:1080,H:1920,dn:-.10,tail:1.75,PL,WHOIS,WIDE,ENV,ACT,COL,POSE,loud:/飛んでる|3センチだ|隕石|にげるわ|つかむのだ|うおお|たすかった|見た！？/,free:[],thick:[],OUT:['uchu'],
 PR:{},rooms:{cls:U.cls,uchu:U.uchu},
 sky:(A,F)=>F.set==='uchu'?['#0B1036','#2A2E6E']:['#5CC0F6','#E3F6FF'],
 dof:F=>F.set==='uchu'?0:null,
 stage(A,F){const {t,sc,set}=F,R=A.ST[set],{t_,e_}=A;if(t<.22)F.sk=.025;if(t<2.0)F.nocap=1;
  if(set==='cls'){const lo=sc==='a'&&t>t_(2)+.6;R.jg.visible=sc==='a'&&t>t_(2)-.1;R.jg.position.set(.74,0,.52);
   const v=t-t_(10)+1.0;R.wm.visible=sc==='c';const k=cl(v/1.1);R.wm.position.set(-3.05-.42*k,2.30-.42*k,-1.72);R.wm.scale.setScalar(.10+.22*k*k);R.wm.rotation.z=.04*S(t*30);
   if(sc==='c')F.sk=.004+.010*cl((t-t_(10))/6);if(sc==='c'&&t>t_(16)-.1)F.sk=.02;}
  if(set==='uchu'){const v=t-U0(A),e=R.e,s=v-1.05,k=s<0?0:1-Math.exp(-s*9)*C(s*22);e.position.set(-.30*k,1.2,0);e.rotation.set(.25,-.5+.10*v,.08*(s>0?Math.exp(-s*4)*S(s*26):0));const p=v<1.3?lerp(0,.34,v/1.3):v<2.25?lerp(.34,.62,(v-1.3)/.95):lerp(.62,1.1,(v-2.25)/.6);R.m.position.set(lerp(1.62,.34,p)+.0,lerp(4.8,-2.4,p),.1);R.m.f.rotation.z=-.18+.05*S(t*31);R.m.f.scale.y=1+.12*S(t*43);R.m.children[0].rotation.z=t*3;if(s>0&&s<.3)F.sk=.05*(1-s/.3);F.nocap=1;}},
 mul(A,F){if(F.sc==='c'){const p=.5+.5*S(F.t*6);return[[0,`rgb(255,${226-16*p|0},${206-20*p|0})`],[.6,`rgb(255,${196-26*p|0},${170-26*p|0})`],[1,'#C06A58']];}return null;},
 fx(A,F){const {t,li,sc,set}=F,{c,W,H,t_,e_}=A;
  if(t<2.0){const o=cl((2.0-t)/.12);A.txt('見ろ！',540,232,120,'#FFFFFF',{a:o,st});A.txt('おれ、飛んでる',540,392,132,'#FFE27A',{k:t<.4?1:A.pop(t-.4),a:o,st});}
  else if(t>e_(2)+.06&&t<t_(3)-.35){const v=t-e_(2)-.06;c.save();c.globalAlpha=.5;c.fillStyle='#2A1218';c.fillRect(0,0,W,H);c.restore();A.txt('もしも、全員が、',540,720,120,'#FFFFFF',{k:A.pop(v),st});A.txt('能力を1つだけ',540,880,136,'#CBF58A',{k:A.pop(v-.08),st});A.txt('持っていたら？',540,1036,120,'#FFFFFF',{k:A.pop(v-.16),st});}
  else if(t>=t_(3)-.35&&set!=='uchu'){A.txt('もしも、全員が、能力を',540,166,74,'#FFFFFF',{st});A.txt('1つだけ持っていたら？',540,264,84,'#CBF58A',{st});}
  if(li===2&&t>t_(2)+.66&&t<=e_(2)+.06){const v=t-t_(2)-.66,p=A.prj(.74,.10,.54),q=A.prj(.46,.10,.45);c.save();c.strokeStyle='#E8352E';c.lineWidth=10;c.setLineDash([26,16]);c.beginPath();c.moveTo(q[0]-160,p[1]);c.lineTo(p[0]+90,p[1]);c.stroke();c.restore();A.txt('3センチ',540,520,190,'#FFE27A',{k:A.pop(v),r:-.05,st});}
  if(li===10&&t<t_(10)-.08){const v=t-t_(10)+.98;if(v>.35)A.txt('ゴゴゴゴ…',540,560,150,'#FF7A5A',{k:A.pop(v-.35),r:.02*S(t*40),st});}
  if(li===10&&t>=t_(10))A.speed(.35,W/2,H*.45,'#FFFFFF',560);
  if(li===15&&t>t_(15))A.speed(.5,W/2,H*.42,'#FFFFFF',540);
  if(li===16&&sc==='c'&&t>t_(16)-.1)A.speed(.6,W/2,H*.6,'#FFE27A',520);
  if(set==='uchu'){const v=t-U0(A);if(v>1.05){A.txt('3センチ',540,330,210,'#FFE27A',{k:A.pop(v-1.05),r:-.04,st});if(v<1.22)A.flash(v-1.05,.12);const p=A.prj(-1.25,1.2,0);if(v<1.8)A.txt('ズッ',150,1420,130,'#FFFFFF',{k:A.pop(v-1.05),r:-.1,st});}if(v>1.55&&v<2.4)A.txt('すれすれ…',620,1560,120,'#FFFFFF',{k:A.pop(v-1.55),st});}
  if(li===17||li===18||li===19)A.twinkle(t,[[110,480],[960,520],[90,860],[540,450]],60,'#FFF3C2');
  if(li===22&&t>e_(22)+.62){const v=t-e_(22)-.62,p=A.prj(.52,1.35,.45);A.ring(p[0],p[1],120+260*v,cl(1-v*1.4),'#FFFFFF',12);A.twinkle(t,[[p[0]-90,p[1]-120],[p[0]+90,p[1]-60],[p[0],p[1]+120]],54,'#FFF3C2');A.txt('ほんとに、消えた',540,520,100,'#FFE27A',{k:A.pop(v-.12),st});}
 },
 over:()=>{}
});
