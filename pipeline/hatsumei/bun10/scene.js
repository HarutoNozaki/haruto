// 「もしも、自分が10人いたら？」（縦）
import {make,S,C,T,cl} from '/drama.js'; import {mat,mesh,rbox,cy,G,outlineAll} from '/people.js';
import {room,done,win,paperW,plant,pl} from '/rooms.js'; import {CFG} from '/kaa/scene.js'; import {PL,WHOIS,WIDE,ENV,ACT} from './acts.js';
const ol=(g,px=2.6,col='#4A2416')=>outlineAll(g,px,col,.0005);
const hiro=(m)=>()=>{const W=paperW(m?'#FCE9C8':'#DDF0E4',m?'#F8DDB0':'#CDE6D6',10),g=room({x:5.35,z0:-2.0,z1:7,h:3.9,fl:'#E9C48C',w:W,front:W,base:'#B98A58'});
  g.w1=win(1.9,1.35,[-3.2,2.35,-1.96]);g.w2=win(1.9,1.35,[.6,2.35,-1.96]);g.back.add(g.w1,g.w2);const p=plant(1.25);p.position.set(3.4,0,-1.5);g.mid.add(p);
  const b=ol(G(mesh(rbox(1.5,.10,.42,.03),mat('#C98F55'),[0,.62,0]),mesh(rbox(1.5,.10,.42,.03),mat('#C98F55'),[0,.12,0]),...[-1,1].map(s=>mesh(rbox(.08,.72,.42,.02),mat('#B57A45'),[s*.72,.36,0]))));b.position.set(-1.3,0,-1.72);g.mid.add(b);g.cup=purin();g.cup.scale.setScalar(1.25);g.cup.rotation.set(0,0,.12);g.cup.visible=false;g.add(g.cup);const D=done(g);D.traverse(q=>{if(q.isMesh&&q.material?.map&&Math.abs(q.position.x+5.35)<.01)q.material=new T.MeshBasicMaterial({map:q.material.map,color:m?'#EFE3CF':'#E9EFE4'});});return D;};
const purin=()=>ol(G(mesh(cy(.13,.095,.17,28),mat('#FFF1C9'),[0,0,0]),mesh(cy(.135,.135,.02,28),mat('#FFFFFF'),[0,.085,0]),mesh(cy(.105,.105,.012,28),mat('#8A5A2B'),[0,.092,0]),mesh(cy(.125,.112,.06,28),mat('#F2784B'),[0,.0,0])),2);
const prin=()=>{const c=document.createElement('canvas');c.width=300;c.height=400;const x=c.getContext('2d');x.fillStyle='#FFFDF4';x.fillRect(0,0,300,400);x.fillStyle='#3A2430';x.font='900 52px Zen';x.textAlign='center';x.fillText('しゅくだい',150,70);x.strokeStyle='#9AB8CC';x.lineWidth=5;for(let i=0;i<5;i++){x.beginPath();x.moveTo(34,135+i*54);x.lineTo(266,135+i*54);x.stroke();}const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return ol(G(mesh(rbox(.36,.48,.012,.005),mat('#FFFDF4')),pl(.35,.47,new T.MeshBasicMaterial({map:t}),[0,0,.008])),1.6);};
const NIGHT=[[0,'#EDE4F0'],[.5,'#A9A0CC'],[1,'#3E3C70']];
export const {init,frame,probe}=make({W:1080,H:1920,dn:-.10,tail:.35,PL,WHOIS,WIDE,ENV,ACT,COL:{...CFG.COL,a:'#CBF58A',z:'#CBF58A',g:'#FFE27A',f:'#CBF58A',w:'#9ADCFF',m:'#FFB9D0',M:'#FFB9D0'},free:[],thick:['purin'],OUT:[],loud:/やるのだ！|ないのだ|こいつなのだ！|しょ！|はーい/,
 PR:{purin:[purin,[0,.04,.10],1.25],prin:[prin,[0,.12,.05],1.0,1.5,()=>[-.1,-.55,0]]},rooms:{hiro:hiro(0),hiroM:hiro(1)},
 stage(A,F){const {t,set,sc}=F,{t_}=A,st=A.ST[set],n=sc==='j'&&t>A.t_(4)-.55;F.n=n;F.dark=n?1:0;for(const w of[st.w1,st.w2])w.set?.(n?'night':'day');{const v=t-t_(16)-.5;if(st.cup){st.cup.visible=sc==='r3'&&v>0;const k=1-Math.pow(1-cl(v/.35),3);st.cup.position.set(5.48-.33*k,1.02,.42);}}if(F.li===15||F.li===16)F.sk=.012*(t-t_(15)<.35?1:0);if(t<.2)F.sk=.03*(1-t/.2);if(t<2.0)F.nocap=1;},
 dof:F=>0,mul:(A,F)=>F.n?NIGHT:null,
 fx(A,F){const {t,sc,li}=F,{c,W,H,t_,e_}=A,st=[['#3A1E18',.34]];
  if(t<2.0){const o=cl((2.0-t)/.12);A.txt('宿題は、となりが',540,230,112,'#FFFFFF',{a:o,st});A.txt('やるのだ！',540,390,170,'#FFE27A',{k:t<.5?1:A.pop(t-.5),a:o,st});}
  else if(t<t_(12)-.8){A.txt('もしも、自分が',540,170,76,'#FFFFFF',{st});A.txt('10人いたら？',540,272,104,'#CBF58A',{st});}
  if(sc==='j'){const v=t-t_(4)+.85;if(v>0&&v<.95+.6){const k=A.pop(v);A.txt('3時間後',540,820,190,'#FFFFFF',{k:k*(v>1.4?(1.55-v)/.15:1),st});}}
  if(li===4&&t>t_(4)+.35)A.txt('812回目',540,560,150,'#FFE27A',{k:A.pop(t-t_(4)-.35),r:-.05,st});
  if(li===9&&t<t_(9)-.1)A.txt('シーン…',540,1240,120,'#FFFFFF',{a:cl((t-t_(9)+1.1)/.3)*.95,st});
  if(sc==='m10')A.txt('10人',540,330,230,'#FFB9D0',{k:A.pop(t-t_(12)+.6),st});
  if(li===17&&t>t_(17)+.1&&t<t_(17)+.6)A.speed(.45,W/2,H*.42,'#FFFFFF',620);},
 over(){}});
