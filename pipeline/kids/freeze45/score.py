# 「Boom Boom Freeze」 拍の表（120BPM・90拍＝45.0秒）。歌・テロップ・動きは全部ここから
# 作り: 同じサビ（2行・C4〜A4 の6度だけ）→ 3,2,1 → FREEZE! を 4回。動きの言葉だけ毎回かわる
BPM=120; BEATS=90; B=60/BPM
W=[]
def w(b,d,t,n,m,cap=None,col=None,who='lead',s=None): W.append(dict(b=b,d=d,w=t,n=n,m=m,cap=cap,col=col,who=who,s=s or t))
YE,BL,PK,GR,OR,PU,WH='#FFD93B','#54C7FF','#FF7FB2','#8BE04E','#FFA13D','#C79BFF','#FFFFFF'
ACT={'wiggle':(('wig','/wˈɪ/','i'),('gle','/ɡəl/','o'),'WIGGLE!',PK),'jump':(('jum','/ʤˈʌm/','a'),('ping','ping','e'),'JUMP!',GR),'stomp':(('stom','/stˈɑm/','A'),('ping','ping','e'),'STOMP!',PU)}
def hook(o):
    for i,n in enumerate(('G4','E4','G4','E4')):
        a=i%2==0; w(o+i*.5,.5,('Tum','bo')[i%2],n,('a','o')[i%2],'TUMBO!' if a else None,YE,'lead',('tum','/bˈoʊ/')[i%2])
    for i in range(3): w(o+2+i*.5,.47 if i<2 else .8,'boom',('A4','A4','A4')[i],'o','BOOM!',OR,'all')
def act(o,k):
    A=ACT[k]
    for i,n in enumerate(('G4','E4','G4','E4')): q=A[i%2]; w(o+i*.5,.5,q[0],n,q[2],A[2] if i%2==0 else None,A[3],'lead',q[1])
    w(o+2,.5,'round','D4','A',None,None,'all'); w(o+2.5,.45,'the','D4','a',None,None,'all','/ðə/'); w(o+3,.9,'room!','C4','o',None,None,'all','room')
def count(o):
    for i,(t,n,m) in enumerate((('Three!','C4','e'),('Two!','D4','o'),('One!','E4','a'))): w(o+i,.75,t,n,m,str(3-i),WH,'all')
    w(o+3,1.6,'Freeze!','G4','e','FREEZE!',BL,'shout')
w(0,.9,"Let's",'G4','e',"LET'S",YE,'all'); w(1,1.7,'dance!','A4','A','DANCE!',YE,'all')
for o,k in((4,'wiggle'),(20,'jump'),(36,'stomp')): hook(o); act(o+4,k); count(o+8)
# 寝ちゃった → 小さい声で → 大きい声で
for o,ns,who,c in((52,('C4','C4','E4','C4'),'soft','WAKE UP...'),(56,('E4','G4','A4','G4'),'all','WAKE UP!')):
    w(o,.9,'Wake',ns[0],'e',c,BL if who=='soft' else OR,who); w(o+1,.5,'up,','%s'%ns[1],'a',None,None,who,'up'); w(o+2,.5,'Tum',ns[2],'a','TUMBO!' if who=='all' else None,OR,who,'tum'); w(o+2.5,1.0,'bo!',ns[3],'o',None,None,who,'/bˈoʊ/')
hook(60); act(64,'wiggle'); hook(68); act(72,'jump'); hook(76); act(80,'stomp'); count(84)
W.sort(key=lambda x:x['b'])
FRZ=[(15,20),(31,36),(47,50),(87,90)]; SLEEP=(50,58)
assert [z[0] for z in FRZ]==[x['b'] for x in W if x['w']=='Freeze!']   # 「Freeze!」と音が止まる拍は必ず同じ
UP=lambda b:2 if b>=60 else 0      # 最後のくり返しだけ全音上げて盛り上げる
# 1拍ごとのコード
def _ch(b):
    for o in(4,20,36,60,68,76):
        if o<=b<o+8: return 'CCFFCCGC'[b-o]
    for o in(12,28,44,84):
        if o<=b<o+3: return ('F','G','Am')[b-o]
    for a,z,c in((0,2,'C'),(2,4,'G'),(50,52,'F'),(52,54,'C'),(54,56,'G'),(56,58,'C'),(58,60,'G')):
        if a<=b<z: return c
    return 'C'
CH=[_ch(b) for b in range(BEATS)]
