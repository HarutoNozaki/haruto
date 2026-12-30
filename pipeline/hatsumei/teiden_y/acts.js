// 停電の本編の予告（縦）。z=ずんだもん t=めたん s=執事
const N={t:[-.46,.62,.25],s:[.62,.25,-.3]},SO={z:[2.02,.30,.35]};
export const PL={tobi:['naka',N],asa:['apart',{z:[0,-.22,0]}],kau:['shell',{t:[.08,1.30,0],z:[-.84,1.45,.35],s:[1.10,1.14,-.35]}],ken:['naka',{z:[-1.0,.74,.4],t:[-.0,.60,.05],s:[.95,.40,-.4]}],shi:['naka',N],soto:['soto',SO],shi2:['naka',N],soto2:['soto',SO],aka:['naka',N],soto3:['soto',{z:[0,.55,0]}],aka2:['naka',N]};
export const WHOIS={_:{z:'zunH',t:'metO',s:'shitsu'}};
export const WIDE={naka:[[0,1.6,7.7],[0,1.28,0],33,[0,1.55,7.2]],soto:[[0,1.6,7.4],[0,1.28,0],33,[0,1.55,7.0]],apart:[[0,1.5,5.8],[0,1.05,0],33,[0,1.46,5.4]],shell:[[0,1.9,8.2],[0,1.25,0],33,[0,1.8,7.7]],gen:[[2.35,1.35,5.2],[2.52,.92,-.2],33,[2.4,1.3,4.7]],fz:[[2.4,1.9,5.6],[3.85,1.2,-2.1],36,[2.7,1.8,4.9]]};
export const ENV={shell:[[-4.4,4.4,0,.95,.32,.72]],apart:[[-.62,.62,0,.445,.1,1.34]],soto:[[2.5,3.5,0,1.0,-.88,-.22]]};
export const ACT=[
 [0,[[-.1,'c:t:1.05'],[1.05,'w']],'t@-9 fists squeeze tear=1 nolook=1 ;t@.7 banzai squeeze ;s@-9 hold flat'],
 [1,'c:s:.92','s hold shut rx=.05 ;t fists trouble'],
 [2,[[-.6,'c:z:1.0']],'z@-9 rest normal ;z@-.12 pointU angry ;z@.9 fists shock'],
 [3,[[-.2,'c:t:.95']],'z@-9 rest smile ;s@-9 hold normal ;t@-9 giveL grin +kane/L ;t@.4 giveL shut'],
 [4,[[-.06,'c:z:.95']],'z@-.06 give spark +satsu/R'],
 [5,[[-.28,'c:s:.92']],'s@-.28 think flat ;z hold flat'],
 [6,[[-.18,'c:t:.95'],[.42,'w:fz']],'t@-.18 pointL grin - ;z@.2 rest normal -'],
 [7,[[-.18,'c:z:.90']],'z@-.18 rest flat'],
 [8,[[-.22,'c:s:.92']],'s@-.2 bow shut rx=.12'],
 [9,[[-.5,'w'],[.9,'m:s:.95']],'z@-9 rest normal ;t@-9 hip grin ;s@-9 pointU normal ;s@.9 chest shut'],
 [10,'c:z:.95','z think normal ?'],
 [11,'c:s:.92','s hold shut'],
 [12,'c:t:.92','t hip shut ;t@.35 hip grin'],
 [13,[[-.2,'c:s:.82']],'s@-.2 hold flat ;t@.4 rest surprise'],
 [14,[[-.45,'c:t:.88']],'t@-.45 rest flat nolook=1 ;t@.0 think trouble nolook=0'],
 [15,'c:s:.88','s hold shut rx=.08 ;t rest trouble'],
 [16,[[-2.32,'c:t:.80'],[-1.35,'w'],[-.12,'c:t:.95']],'t@-9 rest shock nolook=1 face=shock ;s@-9 hold flat ;t@-.6 shock squeeze ;s@-.55 hold surprise ;t@-.1 fists squeeze tear=1 nolook=0'],
 [17,'c:s:.92','s hold flat'],
 [18,[[-.24,'w:gen']],'z@-9 rest spark ;z giveL spark'],
 [19,'c:t:.95','t@-9 fists squeeze tear=0 ;t@-.1 banzai spark ;s@-9 hold smile'],
 [20,[[-.42,'c:z:.85'],[.75,'w:gen']],'z@-9 rest flat nolook=1 ;z@.4 rest flat'],
 [21,[[-.2,'c:t:1.0']],'t@-9 sob squeeze tear=1 ;t@-.1 fists squeeze ;s@-9 hold flat'],
 [22,[[-.22,'c:s:.95']],'s@-.24 hold flat +tanmatsu/B ;s@.7 hold shut'],
 [23,[[-.5,'c:z:.95']],'z@-9 hold flat +fukuro/B nolook=1 ;z@.5 hold grin'],
 [24,[[-.3,'c:s:.85']],'s@-9 hold flat ;t@-9 sob squeeze tear=1 ;s think flat'],
 [25,[[-.14,'c:t:.95'],[1.0,'w']],'t fists squeeze ;t@.6 banzai squeeze ;s hold flat'],
 [26,'=','']];
