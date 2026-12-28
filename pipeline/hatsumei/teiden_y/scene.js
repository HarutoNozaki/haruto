// 本編「30日後に停電」の予告（縦）。部屋は /teiden/world.js のもの
import {make,S,C,cl,lerp,ez} from '/drama.js'; import * as W from '/teiden/world.js'; import * as U from './world.js'; import {PL,WHOIS,WIDE,ENV,ACT} from './acts.js';
const COL={z:'#CBF58A',n:'#CBF58A',t:'#FFB6CE',s:'#D8DCF0'},st=[['#3A1E18',.34]],RED=['tobi','shi2','aka','aka2'];
const CLOSE=A=>A.t_(16)-1.30;
export const {init,frame,probe}=make({W:1080,H:1920,dn:-.10,tail:1.0,PL,WHOIS,WIDE,ENV,ACT,COL,loud:/出してーー|停電なのだ！|そなえる|発電機は|やったー|開けてーー/,free:[],thick:['kane','fukuro','tanmatsu'],
 PR:{kane:[W.P1.kane,[0,-.02,.12],1.0,1.7],satsu:[U.satsu,[0,.12,.06],1.15,1.5],tanmatsu:[U.tanmatsu,[0,.10,.14],1.0,1.7],fukuro:[U.fukuro,[0,.06,.14],1.15,1.8]},
 rooms:{naka:()=>W.tobira(1),soto:()=>W.tobira(0),apart:W.apart,shell:W.shell},setup(A){W.lights(A.s);},
 dof:F=>F.nm.startsWith('w:')?0:null,
 stage(A,F){const {t,sc,set}=F,R=A.ST[set],{t_}=A;[0,1,2].forEach(i=>W.LAMP(i,null));let li=[1,1,1];F.dark=0;const fl=.94+.06*S(t*13)*S(t*7.3),pu=.55+.45*S(t*5.2);if(t<.25)F.sk=.03*(1-t/.25);if(t<1.95||F.li===26)F.nocap=1;
  if(set==='apart'){R.win.set('day');R.lampM.color.set('#FFF6CC');R.cans.visible=R.water.visible=R.stove.visible=R.cand.visible=R.wari.visible=false;}
  if(set==='shell'){R.ch.visible=R.cv.visible=false;R.sp&&(R.sp.visible=false);R.cur.forEach(q=>{q.scale.x=.42;q.position.x=q.s*1.32-(q.s<0?0:.27);});R.kei.material.color.set('#FFFFFF');R.led.color.set('#FFFFFF');}
  if(set==='naka'||set==='soto'){const inn=set==='naka',c0=CLOSE(A),lit=sc==='ken'||sc==='shi'&&t<c0;let op=sc==='ken'?1:sc==='shi'?1-cl((t-c0)/.75)**2:0;R.set(op);R.lamp.color.set(lit?'#FFFFFF':'#4A4A5A');R.se.forEach(q=>q.m.color.set(lit?'#6FE08A':'#3A3A46'));R.red.color.set(lit||!inn?'#5A2A2A':pu>.5?'#FF4A3A':'#A02A24');F.dark=lit?0:1;
   if(!lit){if(inn){li=[.44,.32,.44];W.LAMP(0,[0,2.9,.4],'#FF5040',.8+.3*pu);W.LAMP(1,[.1,1.3,2.6],'#FFD0B4',.85);}else{li=[.38,.42,.66];W.LAMP(0,sc==='soto3'?[.2,1.0,1.6]:[1.5,1.0,1.7],'#FFB45A',1.5*fl);}}
   const v=t-c0-.75;if(sc==='shi'&&v>0&&v<.35)F.sk=.06*(1-v/.35);}
  W.LIT(...li);},
 mul(A,F){return F.dark?[[0,'#FFFFFF'],[.55,'#E9E5F4'],[1,'#8E8CB8']]:null;},
 fx(A,F){const {t,li,sc,set}=F,{c,W:w,H,t_,e_}=A;
  if(t<1.95){const o=cl((1.95-t)/.12);A.txt('1億円の部屋から',540,232,118,'#FFFFFF',{a:o,st});A.txt('出してーー！！',540,392,136,'#FFE27A',{k:t<.7?1:A.pop(t-.7),a:o,st});}
  else if(li<26&&t>t_(2)-.6){A.txt('もしも、30日後に',540,166,78,'#FFFFFF',{st});A.txt('日本中の電気が消えたら？',540,264,80,'#CBF58A',{st});}
  if(sc==='asa'){const v=t-t_(2)+.72;if(v<.16)A.flash(v,.16);if(v>.05&&t<t_(2)+.7)A.txt('30日前',540,470,170,'#FFE27A',{k:A.pop(v-.05),st});}
  if(li===3&&t>t_(3))A.txt('1億円',540,470,190,'#FFE27A',{k:A.pop(t-t_(3)),st});if(li===4)A.txt('1万円',540,470,190,'#CBF58A',{k:A.pop(t-t_(4)+.05),st});
  if(li===6&&t>t_(6)+.42)A.txt('冷蔵庫 8台',540,470,150,'#FFE27A',{k:A.pop(t-t_(6)-.42),st});
  if(sc==='shi'){const v=t-t_(16)+2.12;if(v>0&&v<.82){c.save();c.globalAlpha=.42;c.fillStyle='#1A1020';c.fillRect(0,0,w,H);c.restore();A.txt('30日後',540,760,250,'#FFE27A',{k:A.pop(v),st});}const g=t-CLOSE(A)-.75;if(g>0&&g<.55){A.flash(g,.08);A.speed(.5*(1-g/.55),w/2,H*.5,'#FFFFFF',540);A.txt('ガシャーン！',540,600,150,'#FF7A5A',{k:A.pop(g),r:-.05,st});}}
  if(li===22&&t>t_(22)+.75)A.txt('停電中',540,470,150,'#FF7A5A',{k:A.pop(t-t_(22)-.75),r:-.05,st});
  if(li===23&&t>t_(23)+.55)A.txt('なにを？',540,470,150,'#FFE27A',{k:A.pop(t-t_(23)-.55),st});},
 over(A,F){const v=F.t-A.e_(25)-.12;if(v<0)return;const {c,W:w,H}=A;c.save();c.globalAlpha=.66*cl(v/.2);c.fillStyle='#140E1C';c.fillRect(0,0,w,H);c.restore();A.txt('1万円で',540,560,150,'#CBF58A',{k:A.pop(v),st});A.txt('1億円の扉は',540,740,150,'#FFE27A',{k:A.pop(v-.18),st});A.txt('開くのか？',540,930,176,'#FFFFFF',{k:A.pop(v-.4),st});if(v>.62)A.txt('今日17時 本編で！',540,1190,104,'#FF9DB8',{k:A.pop(v-.62),st});}
});
