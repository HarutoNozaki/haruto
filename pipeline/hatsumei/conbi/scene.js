// 本編「もしも、無人島に「コンビニ」を持っていけたら？」
import {make,S,C,cl,lerp,ez,eo,G,T} from '/drama.js'; import * as W from './world.js'; import {futon} from '/rooms.js'; import {PL,WHOIS,WIDE,ENV,ACT} from './acts.js';
const COL={z:'#CBF58A',n:'#E9FFC4',k:'#A8E8FF',t:'#FFB6CE',s:'#D8DCF0',v:'#FFF0A0'};
const PR={makura:[W.makura,[0,.06,.13],1.0,1.7],coin:[W.coin500,[0,.11,.05],1.25,1.1],onig:[W.onigiri,[.02,.05,.06],.95],onig2:[W.onigiri,[.02,.05,.06],.95],onig3:[W.onigiri,[.02,.05,.06],.95],hako:[W.hako,[0,.04,.2],1.0,1.9],kasa:[W.kasa,[0,.0,.03],1.15]};
const X=(c,s,x,y,fs,col,w=900,al='center')=>{c.font=`${w} ${fs}px Zen`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;c.fillText(s,x,y);};
const NIGHT=['taki','taki2','taki3','kani'],SUWA={y:-.36,fL:[.1,0,-.1],fR:[-.1,0,-.1]};
const LINE_=(A,i)=>A.t_(i);
export const CFG={W:1920,H:1080,tail:5.6,PR,PL,WHOIS,WIDE,ENV,ACT,COL,free:['kasa','makura'],thick:['makura','hako','kasa'],OUT:['hama'],
 POSE:{suwa:{hL:[.16,.80,.40],hR:[-.16,.80,.40],gL:'open',gR:'open',...SUWA},suwaB:{hL:[.20,.98,.46],hR:[-.20,.98,.46],gL:'cup',gR:'cup',...SUWA},suwaP:{hR:[-.40,1.10,.52],gR:'point',hL:[.16,.80,.40],...SUWA},kasaP:{hR:[-.16,1.02,.44],gR:'fist',hL:[.42,.62,.16],gL:'open'},kata:{hL:[.17,1.14,.50],hR:[-.17,1.14,.50],gL:'cup',gR:'cup'}},
 loud:/あるのだー|なのだーー|魚！|しいれるのだー|しいれるのだ！|とられちゃう|売っちゃった|おまえか|えええ|いらっしゃいませ！！|はやく|いるのだ！|まくらー|コンビニがある|ちょうだい！|しいれなさい/,
 rooms:{hama:W.hama,futon,con:W.mise},
 setup(A){W.lights(A.s);A.K9=W.kani();A.K9.visible=false;A.s.add(A.K9);A.K8=W.kaigara('#F7B7A0');A.K8.visible=false;A.K8.scale.setScalar(1.2);A.s.add(A.K8);},
 sky:(A,F)=>F.set!=='hama'?['#5CC0F6','#E3F6FF']:NIGHT.includes(F.sc)?['#0C1238','#3A4A8A']:F.sc==='koya'?['#242E42','#5C6C82']:['#4DB8F4','#D8F4FF'],
 dof:F=>F.set==='futon'||F.set==='hama'||F.nm.startsWith('w:')?0:null,
 stage(A,F){const {t,sc,set}=F,st=A.ST[set],{t_,e_}=A;[0,1,2].forEach(i=>W.LAMP(i,null));F.dark=0;let li=[1,1,1];const fl=.94+.06*S(t*13)*S(t*7.3),K=A.K9;K.visible=false;A.K8.visible=false;
  const kani=(x,z,ry,o={})=>{K.visible=true;K.position.set(x,o.y??0,z);K.rotation.y=ry;K.set(t,o);};
  if(set==='futon'){st.kake.position.y=.26;F.dark=1;li=[.34,.36,.60];W.LAMP(0,[-1.2,2.6,2.2],'#8FA6E0',.75);}
  if(set==='hama'){const n=NIGHT.includes(sc),sto=sc==='koya';st.time(n?'night':sto?'storm':'day');st.koya.visible=sto;st.taki.visible=sc.startsWith('taki');st.kon.visible=sc!=='kani';st.toku.visible=sc==='kani';st.post.visible=sc==='hari';st.wv.forEach((q,i)=>q.position.z=-8.9-i*i*.75-i*.6+.28*S(t*.9+i));st.gl.forEach(q=>q.material.color.set(n||sto?'#FFF3CC':'#FFFFFF'));
   let o=0;if(sc==='hama')o=ez((t-t_(1)+.75)/.45);if(sc==='hari')o=ez((t-t_(28)+.55)/.3);if(sc==='hama2')o=0;st.door(o);
   if(n){F.dark=1;li=[.34,.38,.64];if(sc.startsWith('taki')){const k=sc==='taki3'&&t>t_(111)-.2?1+4*ez((t-t_(111))/3.2):1;W.LAMP(0,[0,.75,1.15],'#FFA850',1.75*fl);W.LAMP(1,[0,1.6,-1.7],'#FFF0C0',.85);li=li.map(v=>Math.min(1.1,v*k));st.fl.forEach((q,i)=>{q.scale.y=q.h*(.9+.16*S(t*(11+i*3)+i*2));q.scale.x=q.scale.z*(1+.08*S(t*(9+i*2)));q.position.x=.02*S(t*8+i);});}else{W.LAMP(0,[.2,1.7,2.0],'#CFE0FF',.75);}}
   if(sto){F.dark=1;li=[.50,.55,.70];const L=[t_(51)-1.6,t_(51)-1.45,t_(52)-.6];for(const q of L){const v=t-q;if(v>0&&v<.22)li=[1.1,1.1,1.15];}W.LAMP(0,[0,1.6,-1.8],'#FFF0C0',.7);}
   if(sc==='kani'){const u=t-t_(121),up=ez((u-1.75)/.45);kani(.25,.9,lerp(0,.35,up),{up:[.15+.1*S(t*3),lerp(.15,2.2,up)],tilt:0});}}
  if(set==='con'){const nt=['con5','con6','con6b','con8','con8b','yoru','conE','conE2','conE3'].includes(sc),tw=['yoru','conE','conE2','conE3'].includes(sc),q=st.vw[tw?'town':sc==='con6'||sc==='con6b'?'storm':nt?'night':'day'],m=st.out.material;if(m.map!==q){m.map=q;m.needsUpdate=true;}
   st.tana.visible=!['con8','con8b'].includes(sc);st.tana2.visible=st.ten.visible=['con8','con8b'].includes(sc);if(nt)li=[.93,.93,.99];
   let o=0;const od=(a,b)=>{const v=t-a;if(v>0&&t<b+.4)o=Math.max(o,Math.min(ez(v/.3),1-ez((t-b)/.35)));};
   if(sc==='con3'){od(t_(33)-.95,t_(33)+.5);od(t_(35)-1.0,t_(35)-.1);}if(sc==='con4')od(t_(37)-.9,t_(37)+.9);if(sc==='con7b')od(t_(68)-1.6,t_(68)-.7);if(sc==='con7c')od(t_(79)-2.2,t_(79)-1.2);if(sc==='conE'){od(t_(112)-1.45,t_(112)+1);od(t_(114)-1.1,t_(114)+.6);}if(sc==='conE2')od(t_(120)-1.3,t_(120)+.4);st.door(o);
   // カニ
   if(sc==='con3'){const a=t_(33)-.85,b=t_(35)-2.1;if(t<a+2.2&&t>a-.05){const u=ez((t-a)/1.2);kani(lerp(-3.4,-2.6,u),lerp(-2.6,-.5,u),1.1,{walk:1});}else if(t>=a+2.2){const v=t-b,p=v<0?0:cl(v/2.0);const R=p<.55?[lerp(-2.6,-.9,p/.55),lerp(-.2,1.1,S(p/.55*3.14/2))]:[lerp(-.9,-3.2,(p-.55)/.45),lerp(1.1,-1.6,(p-.55)/.45)];if(p<1)kani(R[0],R[1],p<.55?.2:.4,{walk:v>0?1:0});}}
   if(sc==='con7c'){const a=t_(79)-2.1,p=ez((t-a)/1.0);if(t<t_(79)-1.12){kani(lerp(-3.4,-2.5,p),lerp(-2.6,-.6,p),.9,{walk:1,up:[1.3,1.3]});A.K8.visible=true;A.K8.position.set(lerp(-3.4,-2.5,p)+.1,.62,lerp(-2.6,-.6,p)+.22);}else{kani(.15,.05,.5,{y:.85,up:[1.5,1.5]});}}
   if(sc==='conE2'||sc==='conE3')kani(lerp(-3.4,-1.75,sc==='conE3'?1:ez((t-t_(120)+1.25)/1.3)),lerp(-2.5,.75,sc==='conE3'?1:ez((t-t_(120)+1.25)/1.3)),.3,{walk:sc==='conE2'&&t<t_(120)+.1?1:0,up:sc==='conE3'?[1.7+.2*S(t*4),1.7+.2*S(t*4+1)]:null,tilt:sc==='conE3'?-.04:0});
   // レジ台の上の物
   const I=st.it;for(const k in I)I[k].visible=false;st.uri.visible=false;let d='0';const drop=(q,t0,y)=>{if(t<t0)return;q.visible=true;const v=t-t0;q.position.y=.85+y+(v<.16?(1-v/.16)**2*.9:.05*Math.exp(-v*9)*Math.abs(S(v*26)));};
   if(sc==='con1'){if(t<t_(17)-.45){drop(I.kago,t_(9)-.5,.13);d=t>t_(10)-.2?'2,480':'0';}}
   if(sc==='con2'){if(t<t_(20)-.5)drop(I.kai,t_(18)-.55,.10);else if(t<t_(22)-1.0)drop(I.sak,t_(20)-.35,.09);else if(t<t_(24)-.45)drop(I.yas,t_(22)-.4,.19);else if(t<t_(26)-.15)drop(I.mak,t_(24)-.3,.19);}
   if(sc==='con6'){if(t>t_(53)-1.15)drop(I.oni,t_(53)-1.1,.11);d=t>t_(55)-.1?'400':'0';}
   if(sc==='con7'){d=t>t_(64)+2.45||t<t_(64)?'0':'400';if(t<t_(63)-.1)d='0';}
   if(sc==='con7b'){const T_=[[68,-.35,'sak',.09,69,1.2],[72,-.3,'yas',.19,73,.5]];for(const[i,o1,k,y,j,o2]of T_)if(t>t_(i)+o1&&t<e_(j)+o2-.4)drop(I[k],t_(i)+o1,y);const inR=t<t_(69)+1.0||t>t_(71)+1.0&&t<t_(73)-.1||t>t_(74)+1.0;d=inR?'500':'0';if(t>t_(77)-1.35&&t<t_(77)-.1){I.coin.visible=true;I.coin.rotation.y=t*7;}}
   if(sc==='con7c'){d='500';if(t>=t_(79)-1.12)drop(I.kk,t_(79)-.75,.12);}
   if(sc==='con8'){const a=t_(86)-.4;if(t>a)drop(I.mak,a,.19);d=t<t_(89)-1.85?'500':'0';if(t>t_(89)-1.0)I.mak.visible=false;}
   if(sc==='con8b'){st.uri.visible=true;st.fu.visible=t>t_(90)-1.15;d='0';}
   if(sc==='conE'){if(t>t_(117)-.5)drop(I.oni1,t_(117)-.45,.13);if(t>t_(117)-.05)drop(I.coin,t_(117)-.05,.10);I.coin.rotation.y=0;d=t>t_(118)?'500':'0';}
   if(st.disp.material.map!==st.rg[d]){st.disp.material.map=st.rg[d];st.disp.material.needsUpdate=true;}
   if(sc==='con8'||sc==='yoru')F.dark=0;}
  W.LIT(...li);},
 mul(A,F){if(F.set==='futon'||NIGHT.includes(F.sc))return[[0,'#FFFFFF'],[.55,'#E4E0F2'],[1,'#7A78A8']];if(F.sc==='koya')return[[0,'#F4F8FF'],[1,'#8A96B0']];return null;},
 fx(A,F){const {t,sc,set}=F,{c,W:w,H,t_,e_}=A;
  const gl=(x,y,z,R,col,a)=>{const p=A.prj(x,y,z),q=A.prj(x,y+1,z),u=Math.abs(p[1]-q[1])*R;if(u<4||p[0]<-u||p[0]>w+u)return;c.save();c.globalCompositeOperation='screen';const g=c.createRadialGradient(p[0],p[1],0,p[0],p[1],u);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.35,`rgba(${col},${a*.35})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(p[0]-u,p[1]-u,u*2,u*2);c.restore();};
  if(sc.startsWith('taki')){gl(0,.35,1.05,1.7,'255,150,60',.62*(.9+.1*S(t*13)));gl(0,1.4,-2.7,3.0,'255,240,190',.28);for(let i=0;i<9;i++){const v=(t*.42+i/9)%1,p=A.prj(.25*S(i*2.4+v*3),.4+v*2.2,1.05);c.save();c.globalAlpha=1-v;c.fillStyle='#FFC46A';c.beginPath();c.arc(p[0],p[1],4.5*(1-v*.5),0,7);c.fill();c.restore();}}
  if(sc==='kani'){gl(5.2,1.4,-16.4,3.2,'255,236,170',.75);}
  if(set==='hama'&&!['taki','taki2','taki3','kani','koya'].includes(sc))A.twinkle(t,[0,1,2,3,4,5].map(i=>{const p=A.prj(-7+i*2.9,.05,-10-i%3*3);return[p[0],p[1]];}),20,'#FFFFFF');
  // あらし
  if(sc==='koya'){c.save();c.strokeStyle='rgba(214,230,250,.5)';c.lineWidth=3;c.beginPath();for(let i=0;i<130;i++){const v=(t*2.3+((i*.618)%1))%1,x=((i*.754)%1)*(w+500)-120-v*260,y=v*(H+260)-160;c.moveTo(x,y);c.lineTo(x-26,y+96);}c.stroke();c.restore();for(const q of[t_(51)-1.6,t_(51)-1.45,t_(52)-.6])A.flash(t-q,.16);gl(0,1.4,-2.7,3.0,'255,240,190',.25);}
  // ぬれている2人
  if(sc==='con4'||sc==='con6')for(const k of['t','s'])if(sc==='con4'||t<t_(58)){const id=A.castOf(sc,k),a=A.A[id];if(a.o.visible)for(let i=0;i<4;i++){const v=(t*.9+i*.27+(k==='s'?.13:0))%1,p=A.headAt(a,-.42+i*.28,.1-v*.9,.42);c.save();c.globalAlpha=.85*(1-v);c.fillStyle='#8FD3F4';c.strokeStyle='#2C6F9E';c.lineWidth=2.5;c.beginPath();c.ellipse(p[0],p[1],6.5,10,0,0,7);c.fill();c.stroke();c.restore();}}
  // 夢のふきだし（なぞの声）
  if(F.li===5||F.li===101||F.li===107||F.li===121){const i=F.li,v=t-t_(i)+.1;if(v>0&&t<e_(i)+.5){const q=cl((e_(i)+.5-t)/.25);A.txt('？',i===121?460:1500,300+16*S(t*2.2),230,'#FFF0A0',{k:A.pop(v),a:.9*q,r:.10*S(t*1.8),st:[['#2A2050',.24]]});}}
  if(F.li===111){const v=t-t_(111)-1.7;if(v>0){c.save();c.globalAlpha=cl(v/.8);c.fillStyle='#FFFDF0';c.fillRect(0,0,w,H);c.restore();}}
  if(sc==='conE'){const v=t-t_(112)+3.5;if(v<.7){c.save();c.globalAlpha=1-cl(v/.7);c.fillStyle='#FFFDF0';c.fillRect(0,0,w,H);c.restore();}}
  if(sc==='hama2'){const v=t-t_(7)+.85;if(v<.5){c.save();c.globalAlpha=1-cl(v/.5);c.fillStyle='#FFFDF0';c.fillRect(0,0,w,H);c.restore();}}
  // ピロロン
  for(const[i,o,x,y]of[[1,-.72,960,170],[33,-.9,1330,230],[37,-.85,1330,230],[79,-2.1,1330,230],[112,-1.4,960,190],[120,-1.25,1330,230]]){const v=t-t_(i)-o;if(v>0&&v<.85)A.txt('ピロロン♪',x,y,110,'#FFF3A8',{k:A.pop(v),r:-.05,a:cl((.85-v)/.15),st:[['#1E5A50',.3]]});}
  // ドン！
  for(const[i,o]of[[9,-.5],[20,-.35],[22,-.4],[24,-.3],[68,-.35],[72,-.3],[86,-.4]]){const v=t-t_(i)-o-.12;if(v>0&&v<.5&&set==='con'){A.txt('ドン！',i===86?1250:1330,300,i===86?210:150,'#FFFFFF',{k:A.pop(v),r:.08,a:cl((.5-v)/.12),st:[['#3A1E18',.3]]});if(v<.3)A.speed(.35*(1-v/.3),w/2,H*.55,'#FFFFFF',420);}}
  // ぐう
  {const v=t-t_(45)+1.75;if(v>0&&v<1.4)[['ぐう〜',560,330,0],['ぐう〜',330,480,.25],['ぐう〜',860,300,.5]].forEach(([s,x,y,d],i)=>{const q=v-d;if(q>0)A.txt(s,x,y,92,['#FFB6CE','#D8DCF0','#CBF58A'][i],{k:A.pop(q),r:.06*S(t*9+i),a:cl((1.4-v)/.2),st:[['#3A1E18',.3]]});});}
  // 本部へ送信
  for(const[a,b]of[[t_(64)+2.4,1.0],[t_(89)-.95,.9]]){const v=t-a;if(v>0&&v<b){A.flash(v,.22);A.txt('本部へ 送りました',w/2,250,104,'#8FF0B0',{k:A.pop(v),a:cl((b-v)/.15),st:[['#123A2C',.3]]});}}
  // 500円の回る回数
  const R9=[[69,1.05,'店 → ずんだもん'],[70,.05,'ずんだもん → 店'],[73,-.05,'店 → めたん'],[74,.0,'めたん → 店'],[76,.55,'店 → 執事']];if(sc==='con7b'&&t<t_(77)-1.35){let q=null,n=0;for(const[i,o,s]of R9)if(t>=t_(i)+o){q=[t-t_(i)-o,s];n++;}if(q){const v=q[0];c.save();c.fillStyle='rgba(40,24,40,.82)';c.beginPath();c.roundRect(70,40,620,150,30);c.fill();c.restore();c.save();c.translate(150,115);const k=v<.5?1+.4*Math.exp(-v*7):1;c.scale(k*Math.max(.12,Math.abs(C(Math.min(v,.6)/.6*6.283))),k);c.fillStyle='#F2D27A';c.strokeStyle='#8A6420';c.lineWidth=7;c.beginPath();c.arc(0,0,54,0,7);c.fill();c.stroke();X(c,'500',0,4,46,'#7A5A1A');c.restore();X(c,q[1],440,92,52,'#FFFFFF');X(c,`この500円玉、${n}回目`,440,152,38,'#FFE27A',700);}}
  // 時計（11時59分）
  if(sc==='con8'&&t>t_(81)-1.0&&t<t_(89)-.2){const Z=t_(89)-.95,left=Math.max(0,Z-t),tot=Z-(t_(81)-1.0),sec=left<=0?60:Math.min(59.9,60-left*Math.max(1,1)*(left>12?1:1)),s0=left>30?30:Math.floor(60-left),off=left<=0;const k=A.pop(t-t_(81)+1.0),bl=!off&&left<6?1+.06*Math.abs(S(t*6.28)):1;c.save();c.translate(1560,120);c.scale(k*bl,k*bl);c.fillStyle='rgba(30,18,34,.88)';c.beginPath();c.roundRect(-290,-76,580,152,34);c.fill();c.lineWidth=7;c.strokeStyle=left<6?'#FF6A5A':'#8FF0B0';c.stroke();X(c,off?'0:00:00':`23:59:${String(s0).padStart(2,'0')}`,0,6,108,left<6?'#FF8A7A':'#8FF0B0');c.restore();}
  if(F.li===83||F.li===82||F.li===86&&t>t_(86))A.speed(.42,w/2,H*.45,'#FFFFFF',640);if(F.li===65||F.li===103||F.li===109&&t>t_(109))A.speed(.4,w/2,H*.45,'#FFFFFF',640);if(F.li===122&&t>t_(122)-.1)A.speed(.5,w/2,H*.45,'#FFFFFF',640);
  if(F.li===79&&t>t_(79)-.1)A.twinkle(t,[[230,200],[1690,220],[480,120],[1440,130],[960,90]],34,'#FFF3C2');
  // 4人・0人
  {const v=t-e_(44)-.05;if(v>0&&sc==='con4b'){A.txt('店員 4人',640,240,130,'#8FF0D8',{k:A.pop(v),st:[['#123A34',.3]]});A.txt('お客さん 0人',1300,240,130,'#FFB6A0',{k:A.pop(v-.35),st:[['#3A1E18',.3]]});}}
  for(const[i,o,a,b,e]of[[9,-1.0,'1日目','',1.6],[18,-.85,'2日目','お金を使わない作戦',2.0],[32,-.85,'3日目','はじめての仕事',2.0],[45,-1.95,'5日目の夜','おにぎり、きょうが期限',2.0],[62,-1.05,'7日目','',1.6],[80,-1.1,'20日目の夜','棚の中身が、かわった',2.1],[93,-1.45,'29日目の夜','あした、帰れる',2.1],[112,-3.3,'もとの町','いつもの夜勤',2.0]]){const v=t-t_(i)-o;if(v>0&&v<e)A.tag(a,b,v,e);}},
 over(A,F){const {t}=F,{c,W:w,H,t_,e_}=A,st=[['#3A1E18',.32]];
  {const a=t-e_(8)-.10,b=t_(9)-1.0-t;if(a>0&&b>0){c.save();c.globalAlpha=.55*cl(a/.12);c.fillStyle='#123A34';c.fillRect(0,0,w,H);c.restore();}}
  {const a=t-t_(0)-1.35,b=t_(1)-.98-t;}
  const v=t-e_(123)-.45;if(v>0){A.txt('新しい「もしも」は、毎日 17時',w/2,880,84,'#FFFFFF',{k:A.pop(v),st});A.txt('声：VOICEVOX（ずんだもん・玄野武宏・四国めたん・麒ヶ島宗麟・冥鳴ひまり）',w/2,980,34,'#FFFFFF',{k:1,a:cl(v/.4),w:700,st:[['#3A1E18',.3]]});const f=cl((t-A.END+.6)/.5);c.save();c.globalAlpha=f;c.fillStyle='#0E1020';c.fillRect(0,0,w,H);c.restore();}
 }};
export const {init,frame,probe}=make(CFG);
