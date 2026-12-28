// 「もしも、だれも、うそをつけなかったら？」（縦）
import {make,S,C,cl} from '/drama.js'; import * as U from '/uso/world.js'; import {PL,WHOIS,WIDE,ENV,ACT} from './acts.js';
const COL={z:'#CBF58A',y:'#FFE08A',d:'#A9D8FF'},st=[['#3A1E18',.34]];
export const {init,frame,probe}=make({W:1080,H:1920,dn:-.10,tail:1.0,PL,WHOIS,WIDE,ENV,ACT,COL,loud:/売れ残り|言っちゃう|なんなのだ|よぶのだ|ほしいのだ|セーター|あったかいのだ|入れとき/,free:[],thick:['fuku','seta'],
 PR:{fuku:[()=>U.fuku(),[0,.02,.12],1.0,1.7],seta:[U.seta,[0,.04,.10],1.0,1.7]},rooms:{uri:U.uri},
 setup(A){const a=A.A.zunW,k=U.kao(1.15);k.position.set(0,.27,.86*a.rt(.27)+.004);k.rotation.x=-.06;a.tr.add(k);
  const f=U.fuku(.40,.42,.24);f.position.set(0,.70,-.02);f.rotation.z=.1;A.A.ten2.head.add(f);A.hat=f;},
 stage(A,F){const {t,sc}=F;if(t<.22)F.sk=.03*(1-t/.22);if(t<1.95)F.nocap=1;A.hat.visible=sc==='uri';
  const p=t-A.t_(6)+.62;const fk=A.ST.uri.fk;fk.forEach((q,i)=>{q.userData.p??=[q.position.x,q.position.y,q.rotation.z];const[x,y,r]=q.userData.p;let dx=0,rr=0;if(sc==='uri'&&p>-.55&&p<0)rr=.03*S(t*40+i);if(sc==='uri'&&p>=0&&p<.5){dx=Math.sign(x)*.04*S(cl(p/.5)*Math.PI);rr=.06*S(p*30+i)*(1-p/.5);}q.position.x=x+dx;q.rotation.z=r+rr;});if(sc==='uri'&&p>0&&p<.25)F.sk=.03*(1-p/.25);},
 dof:F=>null,
 fx(A,F){const {t,li,sc}=F,{c,W,H,t_,e_}=A;
  if(t<1.95){const o=cl((1.95-t)/.12);A.txt('福袋、ぜんぶ',540,240,120,'#FFFFFF',{a:o,st});A.txt('売れ残りでーす！',540,392,116,'#FFE27A',{k:t<.45?1:A.pop(t-.45),a:o,st});}
  else if(t>e_(1)+.02&&t<t_(2)-.02){const v=t-e_(1);c.save();c.globalAlpha=.45;c.fillStyle='#2A1218';c.fillRect(0,0,W,H);c.restore();A.txt('もしも、だれも',540,800,118,'#FFFFFF',{k:A.pop(v),st});A.txt('うそをつけなかったら？',540,950,80,'#CBF58A',{k:A.pop(v-.08),st});}
  else if(t>=t_(2)-.02){A.txt('もしも、だれも',540,166,74,'#FFFFFF',{st});A.txt('うそをつけなかったら？',540,262,84,'#CBF58A',{st});}
  if(li===2){A.txt('1万円',540,500,190,'#FFE27A',{k:A.pop(t-t_(2)-.05),r:-.04,st});const v=t-t_(2)-1.35;if(v>0){c.save();c.strokeStyle='#E8402F';c.lineWidth=20;c.lineCap='round';c.beginPath();c.moveTo(280,530);c.lineTo(280+520*cl(v/.12),470);c.stroke();c.restore();A.txt('中身 2千円ぶん',540,690,124,'#FFFFFF',{k:A.pop(v),st});}}
  if(li===4&&t>t_(4)+.35){A.twinkle(t,[[170,520],[910,560],[240,900],[860,860]],52,'#FFF3C2');}
  if(li===7&&t>t_(7)+.98){A.speed(.5,W/2,H*.42,'#FFFFFF',600);A.twinkle(t,[[150,600],[930,640],[210,980],[880,1000]],60,'#FFF3C2');}
  if(sc==='ki'&&t<t_(12)-.1)A.speed(.35,W/2,H*.5,'#FFFFFF',640);
  if(li===13&&t<t_(13)-.12)A.txt('シーン…',540,1240,120,'#FFFFFF',{a:cl((t-t_(13)+.85)/.2)*.95,st});
  if(li===14&&t>t_(14)+.75)A.twinkle(t,[[190,620],[890,660]],56,'#FFF3C2');},
 over(){}});
