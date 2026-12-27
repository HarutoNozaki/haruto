// 縦ショート「もしも、自分が10人いたら？」。ずんだもん1〜10号が横1列。10号のとなりは壁
const Z=[...'zbcefhijkg'],M=[...'ABCDEFGHIJ'],all=(s,o='',L0=Z)=>L0.map((w,i)=>`${w}${o} ${typeof s==='function'?s(i,w):s}`).join(' ;');
const row={z:[-5.0,0,.12],b:[-3.95,0,.12],c:[-2.9,0,.12],e:[-1.85,0,.12],f:[-0.8,0,.12],h:[0.25,0,.12],i:[1.3,0,.12],j:[2.35,0,.12],k:[3.4,0,.12],g:[4.45,0,.12]},moms={A:[-1.24,1.1,0],B:[0,1.1,0],C:[1.24,1.1,0],D:[-1.86,-0.1,0],E:[-0.62,-0.1,0],F:[0.62,-0.1,0],G:[1.86,-0.1,0],H:[-1.24,-1.3,0],I:[0,-1.3,0],J:[1.24,-1.3,0]};
export const PL={r1:['hiro',row],j:['hiro',row],p:['hiro',row],r2:['hiro',row],d:['hiro',{...row,m:[-4.55,2.3,.25]}],m10:['hiroM',moms],r3:['hiro',row]};
export const WHOIS={_:{z:'bun1',b:'bun2',c:'bun3',e:'bun4',f:'bun5',h:'bun6',i:'bun7',j:'bun8',k:'bun9',g:'bun10',m:'kaa',A:'kaa1',B:'kaa2',C:'kaa3',D:'kaa4',E:'kaa5',F:'kaa6',G:'kaa7',H:'kaa8',I:'kaa9',J:'kaa10'}};
const L=[-6.6,2.35,6.6],W=[[-7.1,2.2,5.6],[-.6,1.0,-.3],38,[-6.7,2.15,5.3]];
export const WIDE={hiro:W,hiroM:[[0,6.2,10.4],[0,.95,0],33,[0,5.8,9.7]],far:[[7.6,2.05,4.5],[2.75,1.0,-.1],36,[7.3,2.0,4.25]],farA:[[8.1,2.15,5.0],[1.2,1.0,-.1],43,[7.7,2.08,4.7]],end:[[1.4,1.9,6.4],[4.0,1.15,0],34,[1.6,1.85,6.0]]};
export const ENV={hiro:[],hiroM:[]};
const P='pointL';
export const ACT=[
 [0,[[-.1,'w:farA'],[1.12,'c:g:1.25']],all('front smile nolook=1','@-9')+';'+all(i=>'pointL grin ry=.35 d=.18','@.12')+';g@1.3 pointL grin'],
 [1,[[-.32,'c:g:1.05'],[1.1,'x:3.4,1.6,5.4,4.75,1.12,0,32,.06']],'g pointL flat ry=.35 ;g@.9 pointL trouble hz=.05'],
 [2,'m:z:1.0',all('front normal nolook=1 ry=.1','@-9')+';z fist grin'],
 [3,[[-.15,'w:farA']],all('fist spark')+';'+all('hR=-.30,1.12,.62 gR=fist grin d=.1','@.42')],
 [4,[[-.95,'='],[-.2,'x:-.7,1.55,5.2,-.8,1.0,0,33,.05']],all((i)=>['rest shut rx=.10 hx=.25','hR=-.26,.9,.5 gR=fist trouble hx=.1','rest squeeze hx=.12','rest flat rx=.05 hx=.3'][i%4],'@-.9')+';f@-.2 hR=-.26,1.0,.55 gR=fist squeeze tear=1 hx=.06 ;f@1.1 flat tear=0 hx=.18'],
 [5,[[-.45,'c:z:1.12'],[1.15,'x:-5.2,1.9,6.2,-3.3,1.05,0,34,.06']],all('front side nolook=1','@-9')+';z@-9 show shock +purin/B ;z@1.0 hL=.42,.9,.3 gL=open angry'],
 [6,'c:z:1.0','z fist angry -'],
 [7,[[-.12,'w:farA'],[.62,'x:3.0,1.7,5.6,3.9,1.12,0,34,.05']],all(i=>i&&i<9?'up happy':'front normal','@-.08')+';g@.3 front side'],
 [8,'c:z:1.0','z hip angry'],
 [9,[[-1.3,'w:far'],[-.45,'x:2.2,1.75,6.0,4.1,1.12,0,33,.05'],[.02,'c:g:1.15']],all('front flat nolook=1 ry=.12','@-9')+';'+all((i)=>i<9?'front flat ry=1.0 d=.5':'front trouble hz=.03','@-1.0')+';g@-.45 surprise ;g@-.1 pointL shut ry=.3'],
 [10,'c:z:1.0','z@-.2 hip flat ry=.4 nolook=1'],
 [11,[[-.8,'x:-2.6,1.7,7.4,-3.6,1.2,.6,33,.05'],[-.1,'c:m:1.0']],all('front trouble nolook=1 ry=-.25','@-9')+';m@-9 rest surprise ;m@-.05 chest surprise ;m@.8 hR=-.30,1.35,.40 gR=open happy hx=-.05'],
 [12,[[-.75,'w']],all('hip smile nolook=1','@-9',M)],
 [13,[[-.1,'w:far'],['e.02','c:g:1.1']],all('front shock nolook=1','@-9')+';'+all(i=>i<9?'pointL angry ry=.85 d=.12':'front shock ry=-.3','@.05')],
 [14,[[-.2,'x:2.9,1.6,5.6,4.6,1.1,0,33,.06']],'g@-.45 give shut +prin ry=.75 hR=-.22,1.0,.60'],
 [15,[[-.62,'='],[-.1,'x:4.2,1.45,4.6,5.05,1.12,0,31,.10']],'g@-.5 - pointL flat ry=.9 hL=.2,.8,.4 ;g@.12 surprise ry=.95 ;g@1.2 shock'],
 [16,[[-.2,'x:2.9,1.6,5.4,4.72,1.14,0,31,.10']],'g@-.1 rest surprise ry=.9 ;g@.75 shock shock ry=.8 !'],
 [17,[[-.1,'c:g:.92'],[.42,'x:5.6,1.65,5.6,3.95,1.15,0,33,.06']],'g pointL angry/open ry=.30 nolook=1 # ;'+all('shock shock ry=.6','@.45',Z.slice(0,9))],
];
