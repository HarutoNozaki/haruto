// 「Sleepy Pants」の振り付け。4体が同じ骨組みなので、同じポーズを少しずつ変えて使う。o=始まりの拍
import {P,mir} from '/anim.js';
const FW={fL:[.32,0,.05,.32,0],fR:[-.32,0,.05,-.32,0]},I=q=>q;
const cr=(o={})=>P({hL:[.6,.78,.42],hR:[-.6,.78,.42],y:-.11,sq:.17,hx:.1,g:0,...FW,...o});
export const leap=(b,air,land,h,o={})=>[{b:b-.1,p:cr(o.cr),d:o.d??.28,ov:0},{b:b+.2,p:{...air,y:h,air:1,g:0},d:.28,e:'out'},{b:b+.46,p:{...air,y:h*.95,air:1,g:0},d:.24,e:'soft'},{b:b+.7,p:{...land,y:-.12,sq:.2,g:0},d:.22,e:'in',ov:.1},...(o.rec===0?[]:[{b:b+.9,p:{...land,y:-.03,g:0},d:.18,e:'soft',opt:1}])];
const STAR=P({hL:[.98,1.76,.16],hR:[-.98,1.76,.16],hx:-.12,sq:-.08,fL:[.48,.34,0,.6,.15],fR:[-.48,.34,0,-.6,.15],face:'laugh',tailUp:.25}),LND=P({...FW,hL:[.86,1.0,.4],hR:[-.86,1.0,.4],face:'laugh'});
// 1 おしりフリフリ（手はズボンのゴムのところ）
const HIP=s=>P({x:.15*s,rz:.21*s,hz:-.27*s,hx:-.02,y:-.07,sq:.07,g:0,fL:[.34,0,.05,.4,0],fR:[-.34,0,.05,-.4,0],hL:[.56,.66,.36],hR:[-.56,.66,.36],eL:.5,eR:.5,face:'laugh',tail:1.1*s,tailUp:.15});
// 2 ねむいポーズ（両手をほっぺの横に）→ パッとひらく「pants!」
const NAP=P({x:-.06,rz:.12,hz:.3,hx:.05,y:-.07,sq:.06,g:0,...FW,hL:[.56,1.12,.5],hR:[.3,1.0,.66],face:'sleep',ear:.2,tail:.2});
export const shake=(o,s=1)=>{const m=s>0?I:mir;return [{b:o,p:m(HIP(1)),d:.36,ov:.2},{b:o+.5,p:m(HIP(-1)),d:.34,ov:.15},{b:o+1,p:m(HIP(1)),d:.34,ov:.2},{b:o+1.5,p:m(HIP(-1)),d:.34,ov:.15},{b:o+2,p:m(HIP(1)),d:.34,ov:.2},{b:o+2.5,p:m(HIP(-1)),d:.34,ov:.15},{b:o+3,p:m({...HIP(1),face:'smile'}),d:.36,ov:.15},{b:o+4,p:m(NAP),d:.46,ov:.1},{b:o+5,p:m({...NAP,hz:.36,y:-.1,sq:.1}),d:.4,e:'soft'},...leap(o+5.4,STAR,LND,.34,{d:.26,cr:{face:'surprise'}}),{b:o+6.7,p:P({...FW,rz:-.08*s,hz:.1*s,hL:[.9,1.36,.36],hR:[-.9,1.36,.36],face:'spark',g:.6}),d:.34}];};
// 3 ナナナ: 両手を上げて左右にゆれる → パン！
const WAV=(s,f)=>P({x:.17*s,rz:-.2*s,hz:.18*s,hx:-.08,y:-.03,g:.35,...FW,hL:[.62+.34*s,1.86-.12*s,.26],hR:[-.62+.34*s,1.86+.12*s,.26],face:f,tail:-.8*s,tailUp:.1});
const CLP=P({y:-.08,sq:.1,g:0,...FW,hL:[.1,.98,.62],hR:[-.1,.98,.62],hx:.02,face:'laugh'}),OPN=P({y:.02,sq:-.05,g:0,...FW,hL:[.86,1.16,.4],hR:[-.86,1.16,.4],face:'smile'});
export const nana=(o,s=1)=>[0,1].flatMap(k=>{const m=(k?-1:1)*s;return [{b:o+k*4,p:WAV(m,'laugh'),d:.42},{b:o+k*4+1,p:WAV(-m,'laugh'),d:.44},{b:o+k*4+2,p:WAV(m,'cheer'),d:.44},{b:o+k*4+2.7,p:OPN,d:.4,ov:.05},{b:o+k*4+2.97,p:CLP,d:.2,e:'in',ov:.12},{b:o+k*4+3.24,p:OPN,d:.2,e:'out'},{b:o+k*4+3.47,p:CLP,d:.18,e:'in',ov:.15}];});
// 4 Shake it up and → 小さくなって細かくふるえる → とんで FREEZE（ポーズは1匹ずつちがう）
export const FRZP={
  dozo:P({x:.04,rz:.15,ry:-.18,hz:-.1,hy:.12,hx:-.05,hL:[1.0,1.72,.34],hR:[-.6,.7,.28],eR:.3,fL:[.3,0,.04,.35,0],fR:[-.46,0,.16,-.6,0],y:-.07,g:0,face:'pose',tail:.7}),
  hoppo:P({rz:-.14,hz:.2,hx:-.06,y:.02,sq:-.06,g:0,hL:[.3,1.72,.34],hR:[-.3,1.72,.34],fL:[.2,0,.05,.2,0],fR:[-.34,.3,-.14,-.3,.7],face:'spark',tail:.4}),
  waddo:P({rz:.2,hz:-.22,x:.05,y:-.08,sq:.08,g:0,hL:[1.02,1.12,-.05],hR:[-1.02,1.12,-.05],fL:[.4,0,.05,.6,0],fR:[-.4,0,.05,-.6,0],face:'cheer',tailUp:.4}),
  ribbo:P({y:-.15,sq:.18,hx:-.08,rz:-.05,hz:.08,g:0,hL:[1.0,1.5,.24],hR:[-1.0,1.5,.24],fL:[.54,0,.06,.8,0],fR:[-.54,0,.06,-.8,0],face:'laugh'})};
export const freeze=(o,n)=>{const F=FRZP[n],S=s=>P({...FW,x:.05*s,rz:.1*s,hz:-.12*s,y:-.08,sq:.1,g:0,hL:[.5,.8,.5],hR:[-.5,.8,.5],face:'laugh',tail:s}),k=[];for(let i=0;i<4;i++)k.push({b:o+i*.4,p:{...S(i%2?-1:1),y:-.05-.04*i,sq:.05+.05*i},d:.3,ov:.15});return [...k,{b:o+1.73,p:{...F,y:n==='ribbo'?.2:.3,air:1,fL:[.3,.3,0,.3,.3],fR:[-.4,.38,0,-.4,.4],face:'laugh',sq:-.12},d:.27,e:'out'},{b:o+2,p:{...F,sq:F.sq+(n==='ribbo'?.04:.12),y:F.y-.05},d:.24,e:'in',ov:0},{b:o+2.4,p:F,d:.34,e:'soft'}];};
export const intro=(o,s)=>[{b:o,p:P({...FW,hL:[.5,1.05,.52],hR:[-.5,1.05,.52],rz:.06*s,face:'spark',g:.6}),d:.4},...leap(o+1,{...STAR,rz:.1*s},LND,.3,{d:.34})].slice(0,-1);
// ---------- 1匹ずつ
const SPOT=[34,38,42];
const look=(o,dx)=>P({...FW,hy:.5*dx,ry:.22*dx,hL:[.5,.92,.5],hR:[-.5,.92,.5],face:'smile',g:.7});
const cheerClap=(o,dx)=>[{b:o,p:look(o,dx),d:.4},...[2,2.5,3].flatMap(k=>[{b:o+k-.26,p:{...look(o,dx),hL:[.6,1.0,.5],hR:[-.6,1.0,.5],g:.2},d:.2,e:'out'},{b:o+k-.02,p:{...look(o,dx),hL:[.1,.96,.62],hR:[-.1,.96,.62],y:-.05,face:'laugh',g:.2},d:.2,e:'in',ov:.1}])];
const ME=P({...FW,hL:[.78,1.5,.36],hR:[-.34,.86,.56],rz:-.1,hz:.1,face:'spark',g:.5});   // 「わたし！」
const EARS=P({hL:[.36,1.66,.3],hR:[-.36,1.66,.3],hx:-.06,sq:-.06,fL:[.24,.34,.05,.2,.2],fR:[-.24,.34,.05,-.2,.2],face:'laugh'});   // うさぎの耳のまね
const hop=o=>[{b:o,p:ME,d:.4},...[0,.5,1].flatMap(k=>[{b:o+2+k-.03,p:{...EARS,y:-.1,sq:.16,fL:[.26,0,.05,.2,0],fR:[-.26,0,.05,-.2,0],g:0},d:.2,e:'in',ov:0},{b:o+2+k+.2,p:{...EARS,y:.36,air:1,g:0,hz:k%1?.14:-.14},d:.22,e:'out'}]),{b:o+3.47,p:{...LND,y:-.1,sq:.16,g:0},d:.24,e:'in'}];
const FLP=(s,u)=>P({x:.12*s,rz:.26*s,hz:-.2*s,g:0,y:-.05,hL:[1.04,u?1.42:.72,-.05],hR:[-1.04,u?1.42:.72,-.05],fL:[.34,s<0?.14:0,.06,.6,0],fR:[-.34,s>0?.14:0,.06,-.6,0],face:'laugh',tail:s,tailUp:.4});
const quack=o=>[{b:o,p:ME,d:.4},{b:o+1.5,p:FLP(-1,1),d:.36},{b:o+2,p:FLP(1,0),d:.3},{b:o+2.25,p:FLP(0,1),d:.2},{b:o+2.5,p:FLP(-1,0),d:.22},{b:o+2.75,p:FLP(0,1),d:.2},{b:o+3,p:{...FLP(1,0),face:'cheer'},d:.22},{b:o+3.6,p:{...LND,g:.4},d:.36}];
const FRG=P({hL:[.98,1.7,.1],hR:[-.98,1.7,.1],sq:-.12,hx:-.1,fL:[.6,.34,0,1,.2],fR:[-.6,.34,0,-1,.2],face:'laugh'}),SQT=P({y:-.14,sq:.2,g:0,hL:[.72,.72,.5],hR:[-.72,.72,.5],fL:[.5,0,.05,.8,0],fR:[-.5,0,.05,-.8,0],face:'smile'});
const boing=o=>[{b:o,p:ME,d:.4},{b:o+1.5,p:SQT,d:.4},...[0,.5,1].flatMap((k,i)=>[{b:o+2+k-.02,p:i?{...SQT,hL:[.95,1.2,.3],hR:[-.95,1.2,.3],sq:.2,y:-.1}:{...SQT,sq:.24},d:.22,e:'in',ov:0},{b:o+2+k+.24,p:{...FRG,sq:-.06,y:.32+.06*i,air:1,g:0},d:.25,e:'out'}]),{b:o+3.52,p:{...SQT,sq:.22},d:.28,e:'in'},{b:o+3.85,p:{...LND,g:.4},d:.3}];
const NOD=(k={})=>P({...FW,x:-.05,rz:.12,hz:.24,hx:.24,hL:[.5,.52,.3],hR:[-.6,.5,.24],y:-.1,sq:.1,g:0,face:'sleep',ear:.35,tail:.1,tailUp:-.3,...k});
const CALL=(s,u)=>P({...FW,hy:.5*s,ry:.35*s,rz:-.1*s,hx:u?-.12:.1,hL:[.34,1.1,.62],hR:[-.34,1.1,.62],y:u?.0:-.08,sq:u?-.05:.1,face:u?'laugh':'smile',g:0});
export const verse=(n,dx)=>{const K=[],solo={hoppo:[34,hop],waddo:[38,quack],ribbo:[42,boing]};
  for(const o of SPOT){if(n==='dozo'){if(o<42)K.push(...cheerClap(o,.8));else K.push({b:42,p:look(42,.7),d:.4},{b:43.6,p:NOD({hx:.08,face:'half',y:-.04}),d:.9,e:'soft'},{b:45.2,p:NOD({hx:.16,face:'half',hz:-.12,rz:-.04,x:0}),d:1,e:'soft'},{b:46.6,p:NOD({hx:.1,face:'half',hz:.12,rz:.03,x:0,y:-.03}),d:.8,e:'soft'});}
    else if(solo[n][0]===o)K.push(...solo[n][1](o));else K.push(...cheerClap(o,-Math.sign(dx)*.8));}
  if(n==='dozo')K.push({b:48.1,p:NOD({hx:.34,y:-.14,sq:.15}),d:.8,e:'soft'},{b:49.2,p:NOD({hz:-.2,rz:-.1,x:.05}),d:1,e:'soft'},{b:50.2,p:NOD({hx:.36,y:-.14,sq:.15,hz:-.2,rz:-.1,x:.05}),d:1,e:'soft'},{b:51.4,p:NOD({hx:.2,hz:.22}),d:.9,e:'soft'},{b:53.4,p:NOD({hx:.34,y:-.14,sq:.15,hz:.24}),d:1,e:'soft'},{b:54.6,p:NOD({hx:.14,face:'half',hz:.12}),d:.7,e:'soft'},...leap(55.6,{...STAR,face:'spark'},{...LND,face:'spark'},.42,{d:.3,cr:{hx:.2,face:'surprise'}}),{b:56.9,p:P({...FW,hL:[.9,1.36,.36],hR:[-.9,1.36,.36],face:'spark',g:.6}),d:.34});
  else{const s=-Math.sign(dx)||1;K.push({b:46.2,p:P({...FW,hy:.45*s,ry:.25*s,hx:.06,hL:[.2,1.0,.62],hR:[-.55,.6,.35],face:'surprise',g:.3}),d:.5},{b:48,p:P({...FW,hy:.45*s,ry:.25*s,hz:.16*s,hx:.06,hL:[.5,.7,.4],hR:[-.55,.6,.35],face:'trouble',g:.3}),d:.4});for(let i=0;i<4;i++)K.push({b:50+i-.3,p:CALL(s,0),d:.3},{b:50+i+.03,p:CALL(s,1),d:.24,ov:.2});K.push({b:54,p:{...CALL(s,0),face:'laugh'},d:.36},{b:55,p:{...CALL(s,1),face:'surprise'},d:.4},...leap(55.95,{...STAR,rz:.1*s},LND,.3,{d:.3}),{b:57.1,p:P({...FW,hL:[.9,1.36,.36],hR:[-.9,1.36,.36],face:'spark',g:.6}),d:.3});}
  return K;};
export const keys=(n,dx)=>{const s=dx>0?-1:1,A=o=>[...shake(o,s),...shake(o+8,-s),...nana(o+16,1),...freeze(o+24,n)];return [...intro(0,s),...A(2),...verse(n,dx),...A(58)];};
