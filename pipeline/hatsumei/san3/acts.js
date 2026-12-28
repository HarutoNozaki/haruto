// 「もしも、3秒先の未来が見えたら？」（縦）。z=ずんだもん t=めたん
const HOP=(w,t0,n,o='')=>Array.from({length:n},(_,i)=>`${w}@${(t0+i*.30).toFixed(2)} y=.15 d=.13 ;${w}@${(t0+.15+i*.30).toFixed(2)} y=.0 d=.13`).join(' ;');
const ASHI='fR=-.05,.30,.30 hR=-.10,.60,.46 hL=.12,.60,.46 gL=cup gR=cup hx=.18';
export const PL={a:['ie',{z:[.40,.30,-.25],t:[-.52,.15,.4]}],b:['ie',{z:[-.55,.35,.3],t:[.50,.30,-.3]}]};
export const WHOIS={_:{z:'zunH',t:'met'}};
export const WIDE={ie:[[0,1.45,6.2],[0,1.12,0],33,[0,1.42,5.8]]};
export const ENV={ie:[[.99,2.05,0,1.5,-1.34,-.56],[-1.56,-1.08,0,.74,-.96,-.48]]};
export const POSE={doge:{y:-.42,rx:1.12,hx:.10,hL:[.24,.52,.74],hR:[-.24,.52,.74],gL:'open',gR:'open',fL:[.13,0,-.30],fR:[-.13,0,-.30]},pray:{hL:[.055,.98,.50],hR:[-.055,.98,.50],gL:'open',gR:'open'}};
const Z0='fR=-.15,0,.02 y=0';
export const ACT=[
 [0,[[-.1,'c:z:1.18'],[.62,'w']],`z@-9 squeeze tear=1 ${ASHI} ;${HOP('z',-.05,4)} ;t@-9 rest surprise ;z@.95 squeeze`],
 [1,'c:t:.95','t think flat ? ;z@e.0 rest flat tear=0 '+Z0],
 [2,[[-1.73,'x:.30,1.4,6.6,.26,1.08,0,33,.05'],[-.80,'x:.45,.60,2.6,.98,.42,-.30,34,.05'],[-.32,'c:z:.90']],'z@-1.7 rest normal +hataki/L ry=.5 ;z@-1.6 x=.80 z=-.08 d=.75 soft ;t@-1.7 rest side ;z@-.78 fL=.24,.0,.10 ;z@-.3 rest flat ry=.1 nolook=1'],
 [3,[[-.14,'c:z:.95']],'z@-9 pray flat ry=.35 rx=.06 ;z@-.13 pray shut ;t@-9 rest normal'],
 [4,[[-.12,'c:t:.95'],[.36,'c:t:.80']],'t think surprise ;t@.36 hx=-.15 squeeze hR=-.10,1.0,.5 gR=open d=.1 ;t@.62 hx=.34 rx=.20 squeeze hR=-.05,1.12,.56 gR=open d=.13'],
 [5,[[-.38,'x:.1,1.45,5.4,-.05,.88,0,32,.08']],'t@-.35 rest surprise hx=0 rx=0 ;z@-.36 rest trouble rx=0 ry=.95 ;z@-.16 doge squeeze d=.16 hx=.05'],
 [6,'c:t:.95','t shock shock'],
 [7,[[-1.80,'x:-.35,1.5,7.3,-.48,1.0,0,33,.06'],[-.12,'c:t:.92']],'t@-1.7 rest trouble x=.64 ;z@-1.35 rest trouble y=0 rx=0 hx=0 fL=.15,0,.02 fR=-.15,0,.02 d=.3 ;z@-1.12 x=-.86 z=-.02 d=.24 ;z@-.70 shock shock ;t@-.72 shock shock ;t fists angry #'],
 [8,[[-.1,'c:z:.95']],'z@-.12 rest trouble x=-.55 z=.35 ry=.3 d=.01 ;z no trouble ;z@1.2 fists squeeze'],
 [9,[[-.45,'c:z:.88']],'z@-.45 rest normal ;z@-.25 chest surprise d=.24 ;z sob happy tear=1 hx=.08'],
 [10,'c:t:.95','t@-.12 think flat ?'],
 [11,[[-1.22,'d:z,t:1.0'],[-.28,'m:t:.95']],'t@-1.2 hip side ;t@-.8 rest shut ry=.5 nolook=1 ;t@-.32 giveL smile +cake/L ry=-.3 nolook=0 ;z sob happy tear=1'],
 [12,'c:t:.95','t giveL surprise'],
 [13,[[-.14,'c:z:.92']],'z@-.15 banzai spark tear=0 hx=0'],
 [14,[[-.60,'c:z:.80']],'z@-.42 rest flat nolook=1 d=.3 soft'],
 [15,'c:t:.95','t giveL side ;t@.5 giveL trouble'],
 [16,[[-1.17,'d:z,t:1.0'],[-.36,'c:t:.86']],'t@-.62 giveL shut hR=.16,1.02,.62 gR=cup ;t@-.36 eat happy hR=-.10,1.12,.56 giveL +cake/L ;z@-.95 up shock/a ;z@-.62 up squeeze x=-.38 ;t@.5 giveL smile hR=-.42,.62,.16 gR=open'],
 [17,[[-.28,'m:z:.92']],'z@-.32 hold flat +cake2/B d=.26 x=-.55 nolook=1 ;t@-.3 rest smile -'],
 [18,[[-.90,'x:.1,1.4,6.8,.12,1.08,0,33,.05'],[-.28,'c:z:.88']],'t@-.88 rest happy ry=.9 ;t@-.75 x=.80 z=.0 d=1.35 soft ;z@-.88 rest flat - nolook=1 ;z@-.25 pray side ;z pray flat rx=.08'],
 [19,[[-.10,'m:t:1.0'],['e.03','x:.45,.60,2.7,.98,.42,-.25,34,.05']],'t rest surprise ry=-.2 ;t@e.02 fL=.15,0,.16'],
 [20,[[-.10,'c:t:1.15'],[.98,'c:t:.90']],`t@-.1 squeeze tear=1 ry=-.15 ${ASHI} ;${HOP('t',-.05,3)} ;t@.95 fists angry tear=0 hx=0 ${Z0} # ;z rest flat rx=0`],
 [21,'c:z:.95','z fold shut ry=.15'],
 [22,[[-.62,'c:t:.95']],'t@-.62 rest flat x=.5 z=.3 ry=-.3 d=.01 ;t@-.2 hold smile soft'],
 [23,[[-.32,'c:z:.92']],'z@-.3 rest side nolook=1 ;z@1.0 chest smile nolook=0 ;z@1.6 hip grin'],
 [24,[[-.60,'x:.0,1.35,3.6,-.18,1.12,.35,32,.10']],'t@-.55 rest smile ry=-1.35 x=.42 z=.35 d=.2 ;t@-.3 x=.32 ry=-1.45 hx=.02 d=.6 soft ;z@-.5 hip grin ry=.7 ;z rest smile ry=.9 ;z@.5 rest trouble'],
 [25,[[-.34,'c:z:.72']],'z@-.3 rest shock ry=.2 face=shock hx=-.03']];
