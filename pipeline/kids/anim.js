// アニメの動かし方（使い回し）: キメのポーズを拍に置く → ためて・ビュッと動いて・行きすぎて戻る。体→頭→手→耳・しっぽの順に少しずつ遅れる
import {cl,lerp,PI,V,ARM} from '/tanuki.js'; import {Euler} from 'three';
const S=Math.sin,C=Math.cos;
export const D={x:0,y:0,z:0,ry:0,rx:0,rz:0,sq:0,hx:0,hy:0,hz:0,hL:[.66,.5,.22],hR:[-.66,.5,.22],hLr:0,hRr:0,fL:[.25,0,.06,.22,0],fR:[-.25,0,.06,-.22,0],eL:0,eR:0,tail:0,tailUp:0,ear:0,g:1,air:0,face:'smile'};
export const P=(o={})=>({...D,...o});
export const mir=q=>({...q,x:-q.x,ry:-q.ry,rz:-q.rz,hy:-q.hy,hz:-q.hz,hL:[-q.hR[0],q.hR[1],q.hR[2]],hR:[-q.hL[0],q.hL[1],q.hL[2]],hLr:-q.hRr,hRr:-q.hLr,fL:[-q.fR[0],q.fR[1],q.fR[2],-q.fR[3],q.fR[4]],fR:[-q.fL[0],q.fL[1],q.fL[2],-q.fL[3],q.fL[4]],eL:q.eR,eR:q.eL,tail:-q.tail});
const BODY=['x','y','z','ry','rx','rz','sq'],HEAD=['hx','hy','hz'],MISC=['hLr','hRr','eL','eR','tail','tailUp','ear','g'];
// 進み具合 w: 0→1。snap=ためて加速し、着いたあと行きすぎて戻る / out=とび上がる / in=落ちる / soft=ゆっくり
const wt=(k,v,e,ov)=>{if(k<1){if(e==='out')return 1-(1-k)**2.6;if(e==='in')return k**2;if(e==='soft')return k*k*(3-2*k);const a=.32;return k<a?-.07*S(k/a*PI):((k-a)/(1-a))**1.7*(1.75-.75*((k-a)/(1-a)));}
  if(e==='out')return 1;if(e==='soft')return 1;return 1+ov*Math.exp(-v*5.2)*S(v*11);};
const SH={hL:[.36,.265,.04],hR:[-.36,.265,.04]},PIV=.735;   // 肩（体の中心から）
const loc=(h,n)=>[h[0]-SH[n][0],h[1]-PIV-SH[n][1],h[2]-SH[n][2]];
// 手は肩を中心に弧をえがく
const arc=(a,b,w)=>{const la=Math.hypot(...a),lb=Math.hypot(...b),u=a.map(v=>v/la),t=b.map(v=>v/lb),d=cl(u[0]*t[0]+u[1]*t[1]+u[2]*t[2],-1,1),o=Math.acos(d),l=lerp(la,lb,w);if(o<.02)return u.map((v,i)=>lerp(v,t[i],w)*l);const s=S(o);return u.map((v,i)=>(S((1-w)*o)*v+S(w*o)*t[i])/s*l);};
export class Anim{
  // keys: {b:着く拍, p:ポーズ, d:移るのにかける拍(.3), e:'snap', ov:行きすぎ(.22), turn:回転数}
  constructor(keys,len){this.L=len;this.K=keys.sort((a,b)=>a.b-b.b).filter((k,i,A)=>!k.opt||(A[i+1]?.b??len)-k.b>.5).map(k=>({d:.36,e:'snap',ov:.22,turn:0,...k}));}
  at(b){const n=this.K.length;b=((b%this.L)+this.L)%this.L;let i=n-1;for(let j=0;j<n;j++)if(this.K[j].b<=b)i=j;const cur=this.K[i],nx=this.K[(i+1)%n],pv=this.K[(i-1+n)%n],nb=nx.b+(nx.b<=cur.b&&i===n-1?this.L:0),bb=b<cur.b?b+this.L:b,gap=nb-cur.b,d=Math.min(nx.d,gap*.92);
    if(bb>nb-d)return {A:cur.p,B:nx.p,k:(bb-(nb-d))/d,v:0,key:nx};let pg=cur.b-pv.b;return {A:pv.p,B:cur.p,k:1,v:bb-cur.b,key:cur};}
  w(b){const s=this.at(b);return [s,wt(s.k,s.v,s.key.e,s.key.ov)];}
  pose(b,sway=1){const q={},[s,w]=this.w(b),{A,B,key}=s,one=cl(w);
    for(const k of BODY)q[k]=lerp(A[k],B[k],k==='y'||k==='x'?(k==='x'?1+(w-1)*(w>1?.5:1):w>1?1:w):w);
    if(key.turn)q.ry=lerp(A.ry-2*PI*key.turn,B.ry,cl(s.k<1?1-(1-s.k)**2:1))+(s.k>=1?.35*Math.exp(-s.v*5)*S(s.v*9):0);
    // 足: 地面にいるときはすべらせず、上げて運ぶ
    const air=A.air||B.air;q.air=air&&s.k<1?1:0;for(const m of['fL','fR']){const a=A[m],c=B[m],k=air?one:cl((cl(s.k)-.15)/.85),kk=air?k:k*k*(3-2*k),f=a.map((v,i)=>lerp(v,c[i],kk)),dis=Math.hypot(a[0]-c[0],a[2]-c[2]);if(!air&&dis>.015&&s.k<1)f[1]=Math.max(f[1],Math.min(.13,.05+dis*.35)*S(k*PI));if(air)f[1]=Math.max(0,f[1]);q[m]=f;}
    // 両足が動くときは小さくホップ（体もいっしょに上がる）
    q.hop=air?0:Math.min(q.fL[1],q.fR[1]);if(A.fL[1]<.03&&B.fL[1]<.03)q.y+=q.hop;
    const hb=.055;{const[t,v]=this.w(b-hb);for(const k of HEAD)q[k]=lerp(t.A[k],t.B[k],1+(v-1)*(v>1?1.25:1));}
    {const[t,v]=this.w(b-.02);for(const m of['hL','hR'])q['_'+m]=arc(loc(t.A[m],m),loc(t.B[m],m),v);}
    for(const k of MISC)q[k]=lerp(A[k],B[k],one);
    q.face=s.k>.45?B.face:A.face;q.mouth0=B.mouth;
    // 拍のノリ（ひざで沈む）
    const bob=(C(b*2*PI)+1)/2*q.g*sway,flo=C(b*PI);q.y-=.045*bob;q.sq+=.055*bob;q.rz+=.018*flo*q.g*sway;q.hz-=.03*flo*q.g*sway;return q;}
  // 最終の姿勢（手を世界の座標に直し、耳・しっぽ・頭に「遅れ」を足す）
  final(b,sway=1){const q=this.pose(b,sway),h1=this.pose(b-.067,sway),h2=this.pose(b+.067,sway);for(const m of['_hL','_hR'])q[m]=q[m].map((v,i)=>v*.44+(h1[m][i]+h2[m][i])*.28);q.y=q.y*.7+(h1.y+h2.y)*.15;const o=this.pose(b-.16,sway),o2=this.pose(b-.3,sway),vy=q.y-o.y,vx=q.x-o.x+(q.rz-o.rz)*-.6;
    q.hx+=cl(vy*.32,-.16,.16);q.ear+=cl(vy*1.5,-.5,.5);q.tailUp-=cl((q.y-o2.y)*1.1,-.45,.45);q.tail+=cl(-(q.x-o2.x)*2.2+(q.rz-o2.rz)*2.6-((q.ry-o2.ry)%(2*PI))*.5,-1.1,1.1);
    const e=new Euler(q.rx,q.ry,q.rz),ky=1-q.sq,kx=1+q.sq*.55,pv=[q.x,.215+q.y+.52*ky,q.z];for(const m of['hL','hR']){const h=q['_'+m],ln=Math.hypot(...h),s=SH[m];if(ln>ARM)for(let i=0;i<3;i++)h[i]*=ARM/ln;const v=V(s[0]*kx+h[0],s[1]*ky+h[1],s[2]*kx+h[2]).applyEuler(e);q[m]=[v.x+pv[0],v.y+pv[1],v.z+pv[2]];delete q['_'+m];}
    return q;}}
