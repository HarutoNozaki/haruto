# 拍の表（120BPM・90拍＝45.0秒）。歌・テロップ・動きは全部ここから。(拍, 長さ拍, 言葉, 音, 口, テロップ, 色)
BPM=120; BEATS=90; B=60/BPM
W=[]
def w(b,d,t,n,m,cap=None,col=None,who='lead'): W.append(dict(b=b,d=d,w=t,n=n,m=m,cap=cap,col=col,who=who))
YE,BL,PK,GR,OR,PU,WH='#FFD93B','#54C7FF','#FF7FB2','#8BE04E','#FFA13D','#C79BFF','#FFFFFF'
w(0,.9,"Let's",'G4','e',"LET'S",YE,'all'); w(1,1.6,'dance!','C5','A','DANCE!',YE,'all')
for o,n in((4,('G4','A4','C5')),(8,('F4','A4','C5'))): w(o,1,'Stretch',n[0],'e','STRETCH',BL); w(o+1,.95,'up',n[1],'a','UP',BL); w(o+2,1.7,'high!',n[2],'A','UP HIGH!',BL)
for o,n in((12,('C5','C5','A4')),(16,('B4','B4','D5'))):
    for i in range(3): w(o+i,.8 if i<2 else 1.3,'Jump!',n[i],'a','JUMP!',GR)
for o,n in((20,('G4','G4','E4')),(24,('A4','A4','C5'))):
    for i in range(3): w(o+i,.8 if i<2 else 1.3,'Clap!',n[i],'A','CLAP!',PK)
def spin(o): w(o,.95,'Spin','B4','e','SPIN',PU); w(o+1,1.8,'around!','D5','o','AROUND!',PU)
def chorus(o):
    for i,n in enumerate(('G4','C5','G4','C5')): w(o+i,.95 if i%2==0 else .85,('Wake','up!')[i%2],n,('e','a')[i%2],('WAKE','WAKE UP!')[i%2],OR,'all')
    for i,n in enumerate(('C5','B4','A4')): w(o+4+i,.85 if i<2 else 1.4,'shake!',n,'e','SHAKE!',YE,'all')
    for i,n in enumerate(('A4','C5','A4','C5')): w(o+8+i,.95 if i%2==0 else .85,('Wake','up!')[i%2],n,('e','a')[i%2],('WAKE','WAKE UP!')[i%2],OR,'all')
    w(o+12,.95,'Ready?','D5','e','READY?',WH,'all'); w(o+13,.8,'And','B4','a','AND...',WH,'all'); w(o+14,1.5,'Freeze!','G4','e','FREEZE!',BL,'shout')
spin(28); chorus(32)
for o,n in((52,('A4','A4','C5','B4','A4')),(56,('A4','A4','C5','A4','F4'))):
    w(o,.85,'Stomp!',n[0],'o','STOMP!',OR); w(o+1,.85,'Stomp!',n[1],'o','STOMP!',OR); w(o+2,.5,'Stomp',n[2],'o','STOMP',OR); w(o+2.5,.45,'your',n[3],'o','YOUR',OR); w(o+3,.9,'feet!',n[4],'e','FEET!',OR)
spin(60)
for i,n in enumerate(('C5','C5','G4')): w(64+i,.8 if i<2 else 1.3,'Jump!',n,'a','JUMP!',GR)
chorus(68)
w(86,.95,'Good','G4','o','GOOD',YE,'all'); w(87,1.9,'morning!','C5','o','MORNING!',YE,'all')
FRZ=[(46,52),(82,86)]
CH=['C','C','F','Am','G','C','F','G','C','Am','F','G','G','Am','F','G','C','C','Am','F','G','C','C']   # 1小節（4拍）ごと
