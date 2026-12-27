import {make,S,C,cl,lerp,eo,G} from '/drama.js'; import * as Q from '/rooms.js'; import {PL,WHOIS,WIDE,ENV,ACT} from './acts.js';
const COL={z:'#CBF58A',o:'#FFB0E0',u:'#9BEBD0',m:'#FFD6A8',j:'#F2EEE4',b:'#FFC4D0',a:'#FFE27A'};
const PR={poch:[Q.poch,[0,.08,.05],1.25,1.6],sara:[Q.sara,[0,.05,.03],1.25,1.5]};
// 白い板: [だれ, せりふ, 出る秒, 消える秒, 文, 高さの番号, 大きさ]
const PLT=[['o',0,.28,'n1',['だれだっけ']],['o',2,.55,'n3',['名前…','名前…']],['u',5,1.0,'n6',['ほんとに','少ない']],['m',10,-.62,'n10',['味が、ない'],0,1,-.05],['o',11,-.95,'n11',['398円'],0,1.2,.1],['m',11,.35,'n12',['高い'],0,1.2],
 ['u',12,.42,'n13',['ことわれ','ことわれ','ことわれ']],['u',13,'e.25','n14',['腰よ、いま、','痛くなれ']],['j',15,'e.35','x',['3日前から、待ってた'],0,.72],['j',15,'e1.35','x',['こたつ、朝5時に、つけた'],1,.72],['j',15,'e2.25','x',['みかん、甘いのだけ、よけた'],2,.72],['j',15,'e3.2','x',['帰らんで ほしい'],3,.95],
 ['j',17,.62,'n18',['出とる'],0,1.2],['j',19,'e.2','k6',['やったああああ！'],0,1.15],['j',24,'e.85','end',['知っとった'],0,1.1]];
function plate(A,txt,x,y,k,rot=0){const {c}=A,fs=100*k,lh=fs*1.22;c.save();c.font=`900 ${fs}px Zen`;const w=Math.max(...txt.map(q=>c.measureText(q).width))+fs*1.0,h=txt.length*lh+fs*.62;c.translate(x,y);c.rotate(rot);c.fillStyle='rgba(58,24,16,.28)';c.beginPath();c.roundRect(-w/2+8,-h+12,w,h,fs*.34);c.fill();
  c.beginPath();c.roundRect(-w/2,-h,w,h,fs*.34);c.moveTo(-fs*.3,-2);c.lineTo(0,fs*.42);c.lineTo(fs*.3,-2);c.lineWidth=fs*.16;c.strokeStyle='#3A2430';c.lineJoin='round';c.stroke();c.fillStyle='#FFFFFF';c.fill();c.beginPath();c.roundRect(-w/2,-h,w,h,fs*.34);c.fill();c.fillStyle='#3A2430';c.textAlign='center';c.textBaseline='middle';txt.forEach((q,i)=>c.fillText(q,0,-h+fs*.31+lh*(i+.5)));c.restore();return h;}
const tm=(A,i,o)=>typeof o==='string'?A.e_(i)+parseFloat(o.slice(1)):A.t_(i)+o;
// ずんだもん本人の板（はじめから出ている）。見えるカットでは画面の上ぎりぎりに、下だけ見せる
const own=(A,t)=>t<A.t_(7)-.45?5:t<A.t_(24)-.60?4:3;
function ownPlate(A,F,t,full){const {W,c}=A,a=A.A.zunH;if(!a.o.visible)return;const q=A.headAt(a,0,.80,0),n=own(A,t),tc=n===4&&t<A.t_(8)?A.t_(7)-.45:A.t_(24)-.60,v=t-tc,k=full?1:.92;
  const y=full?Math.max(q[1],330):F.peek,x=cl(q[0],300,W-300);const fl=v>=0&&v<.22?Math.abs(C(v/.22*Math.PI)):1;c.save();c.translate(x,y);c.scale(1,Math.max(.05,fl));c.translate(-x,-y);plate(A,['お年玉',`あと${n}人`],x,y,k*(full?1.15:.95));c.restore();}
export const {init,frame,probe}=make({W:1080,H:1920,dn:-.10,tail:2.5,rooms:{kot:Q.kotatsu},PR,PL,WHOIS,WIDE,ENV,ACT,COL,POSE:{fold:{hL:[-.12,.85,.43],hR:[.12,.90,.47],gL:'fist',gR:'fist'}},loud:/出てるのだ|数えるな|ちがう|ケチ|おっきく/,thick:['sara'],
 dof:F=>2.5,
 stage(A,F){const {t}=F;if(F.sc==='k2'||F.sc==='k6')F.nocap=0;const v=t-A.t_(24);if(v>0&&v<.35)F.sk=.02;},
 fx(A,F){const {t,sc,nm,W,H}=F,{c,t_,e_}=A;
  if(sc==='k5'&&t>e_(15)&&t<t_(16)-.1){c.save();c.globalAlpha=.25*cl((t-e_(15))/.4);c.fillStyle='#2A1620';c.fillRect(0,0,A.W,A.H);c.restore();}
  for(const[w,i,o,off,txt,lv=0,k=1,r=0]of PLT){const t0=tm(A,i,o),t1=off==='end'?1e9:off==='x'?t_(16)+.86:off==='k6'?t_(20)-.4:t_(+off.slice(1))-(off==='n10'?0:.14),v=t-t0;if(v<0||t>=t1)continue;const id=A.castOf(sc,w),a=A.A[id];if(!a?.o.visible)continue;const q=A.headAt(a,0,.74,0);if(lv===0&&q[1]<-200)continue;const wide=txt.join('').length*100*k;let x=cl(q[0],Math.min(540,wide/txt.length/2+80),1080-Math.min(540,wide/txt.length/2+80)),y=Math.max(q[1],txt.length*124*k+30+ (t<2.2?470:200));if(i===15){x=540;y=q[1]-lv*196*k-6*S(t*3+lv);}
    if(i===19&&t<t_(20)){for(let b=0;b<5;b++){const vv=v-.12-b*.32;if(vv<0||vv>1.1)continue;const bx=[250,830,540,180,900][b],by=[420,360,240,700,640][b],col=['#FF7A5A','#FFE27A','#8FE36A','#7CC8FF','#FF9EC8'][b];for(let n=0;n<26;n++){const an=n/26*6.283,R=(n%2?250:170)*eo(vv/.7);A.star(bx+C(an)*R,by+S(an)*R+90*vv*vv,46*(1.15-vv),1-vv*.5,col);}}}
    plate(A,txt,x,y-4*S(t*4),k*A.pop(v),r+.02*S(t*3+i));}
  if(sc==='k6'&&t>t_(23)-1.1){if(t<t_(24)+A.L[24].d+.42)ownPlate(A,F,t,1);}else if(nm!=='m:b:.95'&&sc==='k2'&&t>t_(6)-.1||nm==='m:z:.95'&&sc==='k1'||sc==='k6'&&nm==='m:z:1.0'){F.peek=F.sc==='k1'?46:62;ownPlate(A,F,t,0);}
  const ka=[t_(7)-.45,t_(24)-.60];for(const k of ka){const v=t-k;if(v>0&&v<.5&&k<t_(8)){A.txt('カシャッ',820,250,64,'#FFFFFF',{k:A.pop(v),r:.12,a:.9});}}
  if(t<2.05){const k=t<.02?1:1,o=cl((2.05-t)/.2);A.txt('もしも、心の声が',540,190,96,'#FFE27A',{a:o,st:[['#3A1E18',.34]]});A.txt('頭の上に出たら？',540,312,108,'#FFFFFF',{a:o,st:[['#3A1E18',.34]]});}
 }});
