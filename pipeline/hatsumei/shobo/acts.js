// 「もしも、全員が、能力を1つだけ持っていたら？」（縦）。z=ずんだもん t=めたん k=虎太郎 s=先生
const FL=(t0,n,s='k')=>Array.from({length:n},(_,i)=>`${s}@${(t0+i*.45).toFixed(2)} y=${i%2?.115:.085} d=.45 soft`).join(' ;');
const M={z:[-.50,.55,.2],t:[.52,.45,-.2],s:[1.10,-.80,-.2],k:[-1.12,-.62,.2]};
export const PL={a:['cls',{k:[.46,.20,-.15],z:[-.58,.35,.4]}],b:['cls',M],c:['cls',{...M,k:[-1.05,-.45,.2]}],u:['uchu',{}],d:['cls',M]};
export const WHOIS={_:{z:'zunH',t:'met',k:'k1',s:'sen'}};
export const WIDE={cls:[[0,1.5,7.5],[0,1.14,0],33,[0,1.46,7.1]],uchu:[[0,1.3,9.2],[0,1.3,0],33,[0,1.3,8.8]]};
export const ENV={};
export const POSE={tobu:{hL:[.50,1.14,.10],hR:[-.50,1.14,.10],gL:'open',gR:'open',fL:[.10,-.02,-.12],fR:[-.10,-.02,-.12],rx:.05},doge:{y:-.42,rx:1.12,hx:-.35,hL:[.24,.52,.74],hR:[-.24,.52,.74],gL:'fist',gR:'fist',fL:[.13,0,-.30],fR:[-.13,0,-.30]}};
export const ACT=[
 [0,[[-.1,'c:k:1.12'],[.95,'w']],`k@-9 tobu spark y=.10 ;${FL(0,8)} ;z@-9 rest surprise`],
 [1,'c:z:.95','z think flat hx=.12 ?'],
 [2,[[-.12,'c:k:.95'],[.62,'x:.70,.30,2.3,.66,.20,.25,30,.05']],'k tobu angry y=.10 ;k@.6 tobu grin y=.10'],
 [3,[[-.35,'c:t:.95']],'z@-9 rest normal ;t@-9 hip grin ;s@-9 hold smile ;k@-9 tobu grin y=.10 ;t chest spark ;s@-9 hide=1'],
 [4,'c:z:.95','z fists spark ;t@.3 hip grin ;s@-.1 hide=0'],
 [5,[[-.12,'c:t:.90']],'t fold shut ;t@.8 fold side ;s@-.12 hide=1 ;s@e.1 hide=0'],
 [6,[[-.30,'c:z:.90']],'z@-.3 rest flat nolook=1 ;z@.4 think flat nolook=0'],
 [7,[[-.12,'c:s:.92']],'s point smile ;z@-.1 rest surprise ;t@-.12 hide=1 ;t@e.1 hide=0'],
 [8,[[-.18,'c:z:.88']],'z@-.18 hip shut ;z@.1 hip grin ;z@e-.55 hip flat'],
 [9,[[-.2,'c:s:.90']],'s@-.2 hold flat ;s hold shut ry=.35 ;t@-.2 hide=1'],
 [10,[[-.98,'x:-2.2,1.62,2.3,-3.38,1.90,-1.8,33,.12'],[-.08,'c:s:.92']],'z@-9 rest surprise ;t@-9 rest surprise ;k@-9 rest surprise ;s@-9 shock shock ;s@-.1 shock shock ry=-.35 ;t@-.08 hide=1'],
 [11,'c:t:.92','t@-.12 hide=0 ;s@-.12 hide=1 ;t fists squeeze ;t@.7 up shock ;s@e.1 hide=0 hold trouble'],
 [12,'c:z:.92','z rest flat ;t@e.05 x=1.02 z=.30 rest trouble d=.01'],
 [13,[[-.5,'c:z:.85'],[.6,'x:-.50,1.35,5.3,-.58,1.04,.2,32,.06']],'z@-.5 think side ;z@.0 rest normal ry=-.35 ;z@.5 ry=-1.0 x=-.02 d=.2 ;k@-.4 rest trouble ;k@.5 ry=.5 x=-1.16 z=.15 d=.2'],
 [14,'c:k:.95','k hold trouble ;k@.6 hold surprise'],
 [15,[[-.14,'c:z:.82']],'z@-.14 pointL angry ry=-.2 ;z fists angry'],
 [16,[[-.62,'x:-.35,1.25,4.8,-.74,.72,.3,33,.10'],['e-.35','u>w']],'k@-.62 rest angry z=.55 x=-.92 ry=.3 d=.25 ;k@-.28 doge squeeze d=.22 ;z@-.5 x=.08 z=-.05 ry=-.6 fists surprise d=.3'],
 [17,[[-.32,'w']],'z@-9 rest surprise ;t@-9 rest surprise ;s@-9 rest surprise ;k@-9 rest surprise ;k@-.1 banzai happy ;t@-.05 banzai happy ;s@.0 banzai happy ;z@-9 rest normal nolook=1'],
 [18,'=',''],[19,'=',''],
 [20,[[-.35,'c:z:.85']],'z@-.35 hip shut ;z hip grin ;k@-.3 rest smile ;s@-.3 hold smile ;t@-.3 rest smile'],
 [21,[[-.16,'c:t:.92'],[1.35,'m:t:.80']],'t@-.16 fists spark ;t@1.3 chest spark ry=-.5'],
 [22,[[-.42,'c:z:.88'],['e.12','w']],'z@-.42 rest flat nolook=1 ;z@.3 rest side ;t@e.1 hip smile ry=.1 nolook=1 ;z@e.12 rest flat ry=-.95 nolook=1 ;k@e.12 rest normal ry=-.9 nolook=1 ;s@e.12 hold normal ry=1.1 nolook=1 ;t@e.62 hide=1']];
