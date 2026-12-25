// ダンスの動き（シリーズで使い回す）。b=拍（小数）→ tanuki.set() に渡す姿勢。足は床の座標で固定するので、すべらない・浮かない
import {cl,lerp,PI} from '/tanuki.js';
const S=Math.sin,C=Math.cos,ez=k=>{k=cl(k);return k*k*(3-2*k);},eo=k=>1-(1-cl(k))**3,bk=k=>{k=cl(k);const c=1.7;return 1+(c+1)*(k-1)**3+c*(k-1)**2;};
export const mix=(a,b,k)=>{const o={};for(const q of new Set([...Object.keys(a),...Object.keys(b)])){const x=a[q]??D[q],y=b[q]??D[q];o[q]=Array.isArray(x)?x.map((v,i)=>lerp(v,y[i],k)):typeof x==='number'?lerp(x,y,k):(k<.5?x:y);}return o;};
const D={x:0,y:0,z:0,ry:0,rx:0,rz:0,sq:0,hx:0,hy:0,hz:0,hL:[.62,.66,.22],hR:[-.62,.66,.22],hLr:0,hRr:0,fL:[.25,0,.06,.22,0],fR:[-.25,0,.06,-.22,0],eL:0,eR:0,tail:0,tailUp:0,ear:0,face:'smile'};
const P=o=>({...D,...o}),mir=q=>({...q,x:-(q.x??0),ry:-(q.ry??0),rz:-(q.rz??0),hy:-(q.hy??0),hz:-(q.hz??0),hL:[-q.hR[0],q.hR[1],q.hR[2]],hR:[-q.hL[0],q.hL[1],q.hL[2]],fL:[-q.fR[0],q.fR[1],q.fR[2],-q.fR[3],q.fR[4]],fR:[-q.fL[0],q.fL[1],q.fL[2],-q.fL[3],q.fL[4]],eL:q.eR,eR:q.eL,tail:-(q.tail??0)});
// 拍で沈むリズム（拍ちょうどでいちばん低い）
const groove=(b,a=1)=>{const k=(C(b*2*PI)+1)/2;return {sq:.07*k*a,y:-.035*k*a};},add=(q,o)=>{const r={...q};for(const k in o)r[k]=(typeof r[k]==='number'?r[k]:0)+o[k];return r;};
const OPEN=P({hL:[.98,1.42,.28],hR:[-.98,1.42,.28],hx:-.08,face:'smile',tailUp:.12});                     // はじめ・終わりの「両手を広げる」
const ARMSUP=P({hL:[.88,1.98,.22],hR:[-.88,1.98,.22],hx:-.12,face:'laugh',tailUp:.2,ear:-.1});
export const HERO=P({hL:[.86,1.98,.3],hR:[-.6,.72,.3],eR:.24,rz:.0,ry:-.12,hz:.1,hy:.08,hx:-.06,fL:[.3,0,.02,.3,0],fR:[-.42,0,.26,-.45,-.0],face:'pose',tailUp:.26,tail:.35}); // シリーズの決めポーズ「Tumbo freeze」
// 1拍ジャンプ: 拍ちょうどで踏み切り → .68拍で着地 → つぶれる → しゃがんで次へ
const jump=(u,h=.34)=>{const a=.68;if(u<a){const k=u/a,y=4*h*k*(1-k);return {air:1,y,sq:-.13*(1-k)**1.5-.05*k,arm:eo(k*2.4)};}const k=(u-a)/(1-a),s=.2*S(Math.min(1,k*1.15)*PI*.86)+.05*k;return {air:0,y:-.05*S(k*PI)-.04*k,sq:s,arm:1-ez(k*1.2)};};
const jumpPose=(u,h)=>{const j=jump(u,h),lo=P({hL:[.66,.6,.3],hR:[-.66,.6,.3],face:'smile',hx:.05}),q=mix(lo,ARMSUP,j.arm),fy=j.air?j.y:0;return {...q,y:j.y,sq:j.sq,fL:[.25+.05*(fy>0?1:0)*S(PI*cl(u/.68)),fy*.96,.06-.1*(fy/.34||0)*.5,.24,.35*(fy/.34)],fR:[-.25-.05*(fy>0?1:0)*S(PI*cl(u/.68)),fy*.96,.06-.1*(fy/.34||0)*.5,-.24,.35*(fy/.34)],face:u<.72?'laugh':'smile',ear:j.air?.12*(u/.68-.4):-.05,tailUp:.25*j.arm};};
export function stretch(u){// 0:左手 1:右手 2〜3:両手で大きくのび
  const L=P({hL:[.72,2.12,.2],hR:[-.62,.7,.24],rz:-.1,hz:-.1,face:'smile'}),Rr=mir(L),UP=P({hL:[.7,2.2,.16],hR:[-.7,2.2,.16],sq:-.15,y:.0,hx:-.2,face:'laugh',tailUp:.25}),R0=P({sq:.09,y:-.05});
  let q=u<1?mix(R0,L,bk(u*2.2)):u<2?mix(L,Rr,bk((u-1)*2)):u<3.4?mix({...Rr,...{}},UP,bk((u-2)*1.8)):mix(UP,R0,ez((u-3.4)/.6));
  if(u>=2.5&&u<3.4)q.rz=.05*S((u-2.5)*PI*2);return u<2?add(q,groove(u,.6)):q;}
export const jumps=u=>{const i=Math.floor(u);return i%4===3?add(P({hL:[.8,1.2,.4],hR:[-.8,1.2,.4],face:'laugh'}),groove(u)):jumpPose(u-i);};
export function clap(u){const i=Math.floor(u),f=u-i,on=i%4!==3,d=on?(i%4===2&&f>.5?.5:Math.min(f,1-f)):(u<7?1-f:.5),near=1-ez(cl((d-.1)/.38)),last=i%4===2&&f>.5;let w=last?0:near;const side=(Math.floor(u/4)%2?1:-1);const o=P({hL:[.74,1.16,.42],hR:[-.74,1.16,.42],face:'smile',hz:.09*side*S(u*PI/2)}),c=P({hL:[.115,.92,.78],hR:[-.115,.92,.78],hLr:.25,hRr:-.25,face:'laugh',hz:.09*side*S(u*PI/2)});return add(mix(o,c,w),{...groove(u),rz:.05*side*S(u*PI/2)});}
export function spin(u){// 0:ひねって踏み切り → 空中で1回転 → 2拍目で着地 → ジャジャーン
  const h=.36,t0=.12,t1=1.55;let a=0,y=0,sq=0,arm=1;if(u<t0){a=-.35*ez(u/t0)*0;sq=.16*(1-u/t0);y=-.05*(1-u/t0);arm=.2;}else if(u<t1){const k=(u-t0)/(t1-t0);a=ez(k)*2*PI;y=4*h*k*(1-k);sq=-.07;arm=.2+.8*S(k*PI);}else{const k=cl((u-t1)/.9);a=0;sq=.2*Math.exp(-k*3.4)*C(k*7);y=-.05*Math.exp(-k*4);arm=ez(k*2);}
  const air=u>=t0&&u<t1,base=air?P({hL:[.86*arm+.3*(1-arm),1.05,.1],hR:[-.86*arm-.3*(1-arm),1.05,.1],face:'laugh',fL:[.22,y*.95,.03,.2,.1],fR:[-.22,y*.95,.03,-.2,.1]}):u<t0?P({hL:[.45,.8,.45],hR:[-.7,.8,-.1]}):mix(P({hL:[.7,.9,.3],hR:[-.7,.9,.3],face:'laugh'}),OPEN,arm);
  const rot=v=>{const c=C(a),s=S(a);return [v[0]*c+v[2]*s,v[1],-v[0]*s+v[2]*c,...(v.length>3?[v[3]+a,v[4]]:[])];};
  return {...base,ry:(base.ry??0)+a,y,sq,hL:rot(base.hL),hR:rot(base.hR),fL:rot(base.fL),fR:rot(base.fR),spinning:air};}
export function stomp(u){// 拍ちょうどで足が床に着く。右・左・右・左
  const i=Math.floor(u),f=u-i,n=f>.42?i+1:i,s=(n%2)?-1:1,k=f>.42?(f-.42)/.58:0,lift=.34*S(cl(k)**.8*PI),hit=Math.exp(-f*7);const q=P({x:-.1*s*S(cl(k)*PI),rz:.09*s*S(cl(k)*PI),sq:.12*hit,y:-.04*hit,face:'smile',hL:[.66,.86+.34*(s>0?-S(k*PI):S(k*PI)),.34],hR:[-.66,.86+.34*(s>0?S(k*PI):-S(k*PI)),.34],hz:-.06*s*S(k*PI)});
  const up=[(.25+lift*.06)*s,lift,.06+lift*.6,.22*s,-.35*lift];if(s>0)q.fL=up;else q.fR=up;return q;}
const SLEEP=P({hL:[.56,.56,.34],hR:[-.6,1.12,.5],hz:.24,hx:.12,sq:.11,y:-.06,face:'sleep',ear:.25,rz:.05});
export function chorus(u){// サビ（毎回まったく同じ振り付け）: ねむい→ぱっ ×2、しっぽシェイク、ねむい→ぱっ ×2、しゃがんで…FREEZE!
  const wake=v=>{const i=Math.floor(v),f=v-i,m=i>=2;const A=m?mir(SLEEP):SLEEP;if(i%2===0)return add(mix(i===0&&u<1?OPEN:ARMSUP,A,ez(f*3.4)),{sq:.03*S(f*PI*2),y:0});
      const j=jump(Math.min(f,.999),.24),q=mix(A,ARMSUP,bk(f*3));const fy=j.air?j.y:0;return {...q,y:j.y,sq:j.sq,fL:[.25,fy*.95,.06,.24,.2*(fy/.24)],fR:[-.25,fy*.95,.06,-.24,.2*(fy/.24)],face:'laugh'};};
  if(u<4)return wake(u);
  if(u<8){const v=u-4,a=cl(v*5)*cl((3.9-v)*4),w=S(v*PI*2);return P({x:.09*w*a,rz:-.13*w*a,ry:.16*w*a,hz:.1*w*a,hL:[.6,1.0+.16*w*a,.5],hR:[-.6,1.0-.16*w*a,.5],tail:1.15*S(v*PI*2+.6)*a,tailUp:.12,face:'laugh',...groove(v*2,.5)});}
  if(u<12)return wake(u-8);
  const C0=P({hL:[.42,.62,.56],hR:[-.42,.62,.56],sq:.2,y:-.08,hx:.1,face:'smile',tailUp:-.1});
  if(u<13)return mix(ARMSUP,C0,ez(u-12<.5?(u-12)*2:1));
  if(u<13.55){const k=(u-13)/.55;return {...C0,sq:.2+.05*k,hL:[.42+.1*S(k*9),.62,.56],hR:[-.42-.1*S(k*9),.62,.56],face:'surprise'};}
  if(u<14){const k=(u-13.55)/.45,y=4*.22*k*(1-k),q=mix(C0,HERO,bk(k));return {...q,y:lerp(-.08,0,k)+y,sq:lerp(.12,-.06,k),fL:[HERO.fL[0],y*.95,.04,.3,.1],fR:[lerp(-.25,-.42,k),y*.95,lerp(.06,.26,k),lerp(-.22,-.45,k),0],face:'laugh'};}
  return freeze(u-14);}
export function freeze(v){// 止まる（体は動かさず、着地のつぶれだけ。しばらくすると目と耳だけがぴくっ）
  const q={...HERO,sq:.17*Math.exp(-v*4.2)*C(v*8),y:-.04*Math.exp(-v*5)};q.face=v>2.0&&v<2.9?'surprise':'pose';if(v>2)q.ear=.14*S((v-2)*PI*4)*cl(2.9-v);if(v>1.9&&v<2.9)q.tail=.35+.18*S((v-1.9)*PI*2);return q;}
export const OPENING=OPEN;
export function intro(b){// 0拍: 両手を広げたまま Let's → 1拍 dance! でぴょん → リズム
  if(b<1)return add({...OPEN,hz:.06*S(b*PI)},{sq:.13*ez((b-.55)/.45),y:-.06*ez((b-.55)/.45)});if(b<2)return jumpPose(b-1,.34);const v=b-2;return add(P({hL:[.72,.95+.15*S(v*PI*2),.42],hR:[-.72,.95-.15*S(v*PI*2),.42],rz:.06*S(v*PI),x:.05*S(v*PI),face:'smile'}),groove(b));}
export function morning(u){// 0〜4拍: Good morning! 手をふって、最初の「両手を広げる」に戻る（ループ）
  const w=P({hL:[.86,1.86+.0,.24],hR:[-.62,.72,.3],hz:-.12,face:'laugh',tailUp:.15});w.hL=[.8+.16*S(u*PI*2),1.86,.24];const k0=ez(u*2.2),q=u<2.9?mix(freeze(4),w,k0):mix(w,OPEN,ez((u-2.9)/.8));const fk=ez(cl(u*2)),fl=ez(cl(u*2-1)),st=HERO,ly=.1*S(cl(u*2)*PI);
  q.fR=[lerp(st.fR[0],D.fR[0],fk),ly,lerp(st.fR[2],D.fR[2],fk),lerp(st.fR[3],D.fR[3],fk),0];q.fL=[lerp(st.fL[0],D.fL[0],fl),.05*S(cl(u*2-1)*PI),lerp(st.fL[2],D.fL[2],fl),lerp(st.fL[3],D.fL[3],fl),0];q.face=u<3.2?'laugh':'smile';return add(q,groove(u,u<3?.8:.8*(4-u)));}
