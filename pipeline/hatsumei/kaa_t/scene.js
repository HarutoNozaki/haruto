import {make} from '/drama.js'; import {CFG} from '/kaa/scene.js'; import {PL,WHOIS,WIDE,ENV,ACT} from './acts.js';
export const {init,frame,probe}=make({W:1920,H:1080,tail:1,PR:{},PL,WHOIS,WIDE,ENV,ACT,COL:CFG.COL,loud:/@@/,rooms:{dai:CFG.rooms.dai},dof:()=>null,stage(A,F){A.ST.dai.win.set('day');F.nocap=1;},mul:()=>[[0,'#FFFFFF'],[.55,'#E9D9D6'],[1,'#8A6A78']],
 over(A){const st=[['#FFFFFF',.40],['#2A1016',.30]],s2=[['#2A1016',.36]];A.txt('中身30歳で小1に戻ったら',960,122,146,'#FFE95A',{st:s2});A.txt('母が、知りすぎてる',960,960,196,'#FF4A3A',{st});}});
