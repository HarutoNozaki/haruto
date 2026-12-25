# 「Sleepy Pants」 拍の表（120BPM・90拍＝45.0秒）。オリジナル曲。歌・テロップ・動きは全部ここから
# 作り: サビ（山の形のメロディ ミ・ソ・ラ・ソ・ミ・レ・ド ＋ ナナナ）→ 1匹ずつ鳴き声 → 寝てる Dozo を起こす → 全音上がったサビ
BPM=120; BEATS=90; B=60/BPM
W=[]
def w(b,d,t,n,m,cap=None,col=None,who='lead',s=None): W.append(dict(b=b,d=d,w=t,n=n,m=m,cap=cap,col=col,who=who,s=s or t))
YE,BL,PK,GR,OR,PU,WH='#FFD93B','#54C7FF','#FF7FB2','#8BE04E','#FFA13D','#C79BFF','#FFFFFF'
def chorus(o):
    for i,(n,t,c) in enumerate((('E4','Shake','SHAKE'),('G4','shake','SHAKE'),('A4','shake','SHAKE'))): w(o+i,.9,t,n,'a',c,YE,'all','shake')
    w(o+3,.9,'your','G4','o',None,None,'all'); w(o+4,.95,'sleep','E4','e','SLEEPY PANTS!',PU,'all'); w(o+5,.5,'y','D4','e',None,None,'all','/pi/'); w(o+5.5,1.6,'pants!','C4','A',None,None,'all','pants')
    o+=8
    for i,(n,t,c) in enumerate((('E4','Shake','SHAKE'),('G4','shake','SHAKE'),('A4','shake','SHAKE'))): w(o+i,.9,t,n,'a',c,YE,'all','shake')
    w(o+3,.9,'your','G4','o',None,None,'all'); w(o+4,.95,'sleep','E4','e','SLEEPY PANTS!',PU,'all'); w(o+5,.5,'y','C4','e',None,None,'all','/pi/'); w(o+5.5,1.6,'pants!','D4','A',None,None,'all','pants')
    o+=8
    for k,ns in enumerate((('A4','A4','G4','E4','G4'),('A4','A4','G4','E4','D4'))):
        for i,(p,n) in enumerate(zip((0,.5,1,1.5,2),ns)): w(o+k*4+p,.47 if i<4 else 1.5,'na',n,'a','NA NA NA!' if i==0 else None,(PK,GR)[k],'all','/nɑ/')
    o+=8
    for i,(n,t,s,m) in enumerate((('C4','Shake','shake','a'),('C4','it','it','e'),('E4','up','up','a'),('E4','and','and','a'))): w(o+i*.5,.47,t,n,m,'SHAKE IT UP' if i==0 else None,OR,'all',s)
    w(o+2,1.8,'freeze!','G4','e','FREEZE!',BL,'shout','Freeze!')
w(0,.9,"Let's",'G4','e',"LET'S DANCE!",YE,'all'); w(1,.95,'dance!','A4','A',None,None,'all')
chorus(2)
for o,(a,bb,go,c,snd,m,col) in zip((34,38,42),((('Hop','/hˈɑp/'),('po','/poʊ/'),'goes','HOP HOP HOP!','hop','o',PK),(('Wad','/wˈɑd/'),('do','/doʊ/'),'goes','QUACK QUACK QUACK!','quack','A',YE),(('Rib','/ɹˈɪb/'),('bo','/boʊ/'),'goes','BOING BOING BOING!','boing','O',GR))):
    w(o,.47,a[0],'C4','a',None,None,'lead',a[1]); w(o+.5,.47,bb[0],'E4','o',None,None,'lead',bb[1]); w(o+1,.9,go,'G4','o',None,None,'lead')
    for i in range(3): w(o+2+i*.5,.45 if i<2 else .8,snd,('A4','G4','A4')[i],m,c if i==0 else None,col,'all')
w(46,.47,'Do','C4','o',None,None,'soft','/dˈoʊ/'); w(46.5,.47,'zo','E4','o',None,None,'soft','/zoʊ/'); w(47,.9,'goes','G4','o','Zzz...',WH,'soft')
for i,(d,t,n,m,s) in enumerate(((.9,'Wake','A4','a','wake'),(.9,'up,','G4','a','up'),(.9,'wake','A4','a','wake'),(.9,'up,','G4','a','up'),(.95,'sleep','E4','e','sleep'),(.5,'y','D4','e','/pi/'),(1.4,'head!','G4','e','head'))): w((50,51,52,53,54,55,55.5)[i],d,t,n,m,{0:'WAKE UP!',2:'WAKE UP!',4:'SLEEPY HEAD!'}.get(i),(OR,None,OR,None,PU,None,None)[i],'all',s)
chorus(58)
W.sort(key=lambda x:x['b'])
FRZ=[(28,34),(84,90)]; SLEEP=(48,50)
assert [z[0] for z in FRZ]==[x['b'] for x in W if x['w']=='freeze!']
UP=lambda b:2 if b>=57 else 0
def _ch(b):
    for o in(2,58):
        if o<=b<o+32: return ('C','C','F','F','C','G','C','C', 'C','C','F','F','C','F','G','G', 'F','F','C','C','F','F','G','G', 'C','Am','G','G','G','G','G','G')[b-o]
    if 34<=b<46: return 'CCFF'[(b-34)%4] if b<42 else 'CCGG'[(b-42)%4]
    return {46:'C',47:'C',48:'F',49:'F',50:'F',51:'C',52:'F',53:'C',54:'Am',55:'G',56:'G',57:'G'}.get(b,'C' if b==0 else 'G')
CH=[_ch(b) for b in range(BEATS)]
