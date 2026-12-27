// 演技とカット（書き方は morinaga/acts.js の頭と drama.js）。舞台は元日のおばあちゃんの家だけ
export const PL={
 k1:['kot',{o:[.52,2.25,-.38],z:[-.52,2.36,.55],j:[.95,-.62,-.1],b:[-.95,-.62,.1]}],
 k2:['kot',{u:[.48,2.2,-.45],z:[-.40,2.35,.55],b:[-1.85,.95,1.0],j:[.95,-.62,-.1]}],
 k3:['kot',{m:[-.66,-.55,.15],o:[.62,-.55,-.2],z:[-1.72,.55,1.2]}],
 k4:['kot',{u:[.42,2.2,-.3],m:[-.72,2.2,.45],j:[.95,-.62,-.1],b:[-.95,-.62,.1]}],
 k5:['kot',{j:[.42,-.62,-.08],z:[-.55,-.52,.5]}],
 k6:['kot',{b:[-1.0,-.42,.4],z:[0,-.42,0],j:[1.03,-.44,-.35],o:[-1.24,-1.42,.1],u:[1.26,-1.42,-.1],m:[0,-1.45,0]}]};
export const WHOIS={_:{o:'oba',z:'zunH',j:'jii',b:'baa',u:'oji',m:'kaa'}};
export const WIDE={kot:[[0,1.75,7.2],[0,1.42,0],31,[0,1.7,6.6]],k6:[[0,1.75,7.4],[0,1.30,-.3],33,[0,1.6,6.6]],k5:[[.2,1.5,7.6],[.1,2.02,-.5],31,[.2,1.5,7.6]]};
export const ENV={kot:[[-1.35,1.35,0,.54,0,1.45]]};
export const ACT=[
 [0,'c:o:.92','o@-9 show happy ;z@-9 rest smile ;j@-9 kneel fold flat nolook=1 ;b@-9 kneel front smile'],
 [1,[[-.15,'d:z,o:.98'],[.95,'c:z:.95']],'z shock surprise ! ;z@.9 pointU grin ;o@.25 hold trouble'],
 [2,'c:o:.95','o no trouble/open ;o@.6 chest smile'],
 [3,[[-.12,'m:z:.95']],'z fist smile ry=.12 nolook=1 ;z@1.1 pointU spark'],
 [4,'c:z:.9','z hip flat ry=.05 ;z@.8 hip shut'],
 [5,[[-.25,'d:z,u']],'z@-9 rest spark ;b@-9 kneel front smile ;j@-9 kneel fold flat nolook=1 ;u@-9 give smile hR=-.28,.80,.56 +poch ;u@.8 happy'],
 [6,[[-.72,'c:u:.95'],[-.1,'m:z:.95']],'z hip angry ;z@.7 pointU angry ;u@-.1 chest surprise -'],
 [7,'m:b:.95','b kneel show smile ;z@-.1 hold grin +poch/B'],
 [8,[[-.05,'m:z:1.0']],'z hold grin ry=.2 ;z@.35 wave happy'],
 [9,[[-.3,'c:m:.98']],'m@-9 kneel hold smile +sara/L ;m@-.1 eat happy ;o@-9 kneel front smile ;z@-9 kneel front flat'],
 [10,[[-.55,'c:m:.98'],[-.12,'c:o:.98']],'m@-.5 hold flat ;o show happy'],
 [11,[[-.65,'c:o:.98'],[-.1,'d:m,o:.86']],'o@-.6 front smile gzx=-1 ;m hold happy ;o@.2 chest happy'],
 [12,[[-.55,'m:u:1.0']],'u@-9 fists grin ;m@-9 rest flat ;j@-9 kneel fold flat nolook=1 ;b@-9 kneel front smile ;u@.5 fist happy'],
 [13,[[-1.2,'c:u:.96'],[-.1,'c:m:.96'],['e.12','c:u:.92']],'u@-1.1 fists grin gzx=0 ;m give smile ;m@1.1 give shut ;u@e.1 shock squeeze'],
 [14,[[-1.0,'m:j:1.05'],[-.1,'d:z,j:1.0']],'j@-9 kneel fold flat nolook=1 ;z@-9 kneel front trouble ;z kneel hold trouble'],
 [15,[[-.45,'c:j:.92'],['e.2','x:.2,1.5,7.2,.15,1.35,-.5,31,.0'],['e1.4','x:.2,1.35,6.9,.15,1.92,-.5,33,.06']],'j fold flat ;z@e.6 front surprise hx=-.1 ;z@e1.9 front shock hx=-.35 ;z@e3.4 front trouble hx=-.5'],
 [16,[[-.6,'='],[.9,'c:z:.95']],'z@.7 front surprise hx=-.15 ;z@1.1 hold trouble'],
 [17,'c:j:1.0','j fold angry ;j@.4 fold shut'],
 [18,'c:z:.95','z hold smile tear=1 hx=0'],
 [19,[[-.55,'c:j:1.0'],['e.15','x:.2,1.35,7.0,.15,1.72,-.5,32,.05']],'j fold flat hx=.05 ;z@e.35 banzai happy tear=0 ;j@e.5 fold shut ry=.35'],
 [20,[[-.35,'m:b:.98']],'b@-9 kneel front smile ;z@-9 kneel front smile ;j@-9 kneel fold shut nolook=1 ;o@-9 rest smile bg=1 ;u@-9 rest smile bg=1 ;m@-9 rest smile bg=1 ;b show smile'],
 [21,'m:z:1.0','z kneel hold smile'],
 [22,[[-.12,'c:b:.95']],'b chest smile ;b@1.3 pointL smile'],
 [23,[[-1.62,'c:z:1.02'],[-.75,'m:z:1.2']],'z@-1.6 kneel front surprise nolook=1 ;z@-1.1 front surprise hx=-.4 ;z@-.4 shock shock hx=0 ! ;z no trouble hx=0 ;z@.6 no squeeze'],
 [24,[[-1.42,'d:z,j:1.02'],[-.12,'w:k6'],['e.45','c:j:1.02']],'j@-1.35 give shut hR=-.24,.86,.50 ry=-.75 +poch ;z@-.85 hold spark ry=.45 ;j@-.62 fold shut - ;z@-.62 hold grin +poch/B ;b point angry ;o point shock ;u point shock ;m hip angry ;j point flat ry=-.2 ;z shock shock ry=0 ;j@e.4 fold flat ry=-.1 ;j@e1.0 fold smile']];
