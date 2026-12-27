// 予告（縦）。場面と部屋は kaa と同じ
import {PL as P0,WHOIS as W0,ENV as E0} from '/kaa/acts.js';
export const PL={okayu:P0.okayu,netsu:P0.netsu,asa:P0.asa,ame:['kado',{z:[0,.4,0],k:[-1.35,-.6,.5],t:[1.35,-.6,-.5]}],san:['kyoU',{z:[0,1.02,0],q:[-.72,-1.14,.08],m:[.72,-1.05,-.05],r:[2.0,-1.14,-.05]}],san2:P0.san2,te:P0.te,bare:P0.bare};
export const WHOIS=W0;export const ENV=E0;
export const WIDE={futon:[[0,1.25,6.4],[0,1.20,0],32,[0,1.25,5.9]],daiT:[[.35,1.6,7.0],[.3,1.25,0],33,[.32,1.55,6.4]],kado:[[0,1.5,7.6],[0,1.35,0],33,[0,1.45,7.0]],kyoU:[[0,1.9,8.2],[0,1.2,0],33,[0,1.8,7.6]],genkan:[[0,1.55,7.2],[0,1.2,0],33,[0,1.5,6.7]],kyo:[[0,1.6,7],[0,1.3,0],33,[0,1.6,6.6]]};
export const ACT=[
[0,[[-.1,'c:m:.95'],[1.05,'d:z,m']],'m@-9 front flat gzx=0 +donabe/B ;m@.9 show smile ;z@-9 front smile'],
[1,'c:z:.95','z surprise ;z@.4 chest trouble'],
[2,[[-.75,'w'],[1.45,'c:z:1.1']],'z@-9 y=.50 front trouble tear=0 nolook=1 hz=.06 ;z@1.5 shock ;z@2.6 trouble'],
[3,[[-.45,'d:z,m']],'m@-9 give smile +kasa ;z@-9 fold side ;z surprise ;m@.4 happy'],
[4,'c:z:.95','z flat ;z@.5 think side'],
[5,[[-.75,'w'],[-.1,'c:z'],[1.0,'m:z']],'z@-9 rest normal +kasaO/R hR=-.50,.98,.26 gR=fist ;k@-9 up squeeze walk=1.2 ;t@-9 up trouble walk=1.2 ;z spark ;z@1.0 rest shock hR=-.50,.98,.26 gR=fist ;z@1.9 rest squeeze hR=-.50,.98,.26 gR=fist ;z@2.7 rest trouble hR=-.50,.98,.26 gR=fist'],
[6,[[-.45,'san2>m:s']],'san2>s@-9 show smile ;z@-9 front smile ;m@-9 hide=1 front trouble ;q@-9 rest happy ;r@-9 fold smile'],
[7,[[-.12,'m:z']],'z hL=.38,1.62,.12 gL=open grin ;m@-.1 hide=0'],
[8,[[-.55,'c:m:.95']],'z@-.6 hide=1 ;m@-.6 sob squeeze ;q@-.2 surprise ;r@-.2 surprise'],
[9,[[-.12,'san2>c:s'],[1.15,'x:.1,1.75,8.0,.1,1.28,-.4,30,.06']],'san2>s no shock ;z@1.1 hide=0 front surprise hL=.42,.62,.16 ;m@1.1 sob squeeze'],
[10,[[-.42,'c:z:.92']],'m@-.45 hide=1 ;q@-.45 hide=1 ;r@-.45 hide=1 ;z@-.4 front flat nolook=1 ;z@.5 trouble'],
[11,[[-.6,'w'],[1.9,'c:z:.95']],'z@-9 front normal nolook=1 hx=.12 ;z@1.8 front flat hx=.2'],
[12,[[-.55,'c:z:.85'],['e.1','c:z:.72']],'z@-.5 front trouble hx=.05 ;z@-.1 surprise hx=-.03 ;z@.3 shock'],
[13,[[-.62,'x:0,1.6,7.0,0,1.28,-.3,32,.08'],['e.12','c:z:.9']],'z@-9 front trouble ry=0 nolook=1 ;m@-9 x=-2.4 rest smile ;m@-.35 x=-.64 d=.65 soft ;m@.05 smile ;z@e.08 shock shock !'],
[14,'=','z no shock']];
