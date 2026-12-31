import {make} from '/drama.js'; import {CFG} from '/conbi/scene.js'; import * as W from '/conbi/world.js'; import {PL,WHOIS,WIDE,ENV,ACT} from './acts.js';
export const {init,frame,probe}=make({W:1920,H:1080,tail:1,PR:CFG.PR,POSE:CFG.POSE,free:CFG.free,thick:CFG.thick,OUT:CFG.OUT,PL,WHOIS,WIDE,ENV,ACT,COL:CFG.COL,loud:/@@/,rooms:{hama:CFG.rooms.hama},dof:()=>null,sky:()=>['#1E9AE8','#C8F0FF'],setup(A){W.lights(A.s);},
 stage(A,F){F.nocap=1;const st=A.ST[F.set];st.time('day');st.koya.visible=st.taki.visible=st.toku.visible=st.post.visible=false;st.kon.visible=true;st.door(0);}});
