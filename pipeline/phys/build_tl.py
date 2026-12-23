import json
L=json.load(open('audio/lines.json')); d=[l['dur'] for l in L]
t=0.05; S=[]; pos=[None]*len(L)
def shot(id,cam,dur,m,**k): 
    global t; S.append(dict(id=id,cam=cam,t=round(t,3),d=round(dur,3),map=m,**k)); t+=dur
t=0; pos[0]=.1; a=d[0]+.25; shot('A','wide',a,[[0,-.75],[a,a-.75]]); s0=a-.75
pos[1]=t+.05; b=d[1]+.25; shot('B','low',b,[[0,s0],[b,s0+b]])
pos[2]=t+.1; bo=d[2]*.80; c=d[2]+.95; shot('C','spring',c,[[0,-.28],[bo,0.0],[bo+.35,.2],[c,.2+(c-bo-.35)]],xray=1,boing=bo)
pos[3]=t+.35; e=.35+d[3]+.15+d[4]+.3; pos[4]=pos[3]+d[3]+.15; shot('D','takeru',e,[[0,1.0],[e,1.0+e]])
pos[5]=t+.1; f=d[5]+.35; shot('E','fruit',f,[[0,4.4],[f,8.6]])
pos[6]=t+.1; g=.1+d[6]+.35+d[7]+.25; pos[7]=pos[6]+d[6]+.35; shot('F','down',g,[[0,9.92-g],[g,9.92]])
shot('G','crash',5.4,[[0,9.92],[1.3,11.2],[4.0,12.2],[5.4,13.6]])
h=4.3; pos[8]=t+3.35; shot('H','awning',h,[[0,10.35],[.6,10.8],[1.8,11.7],[h,14.1]])
pos[9]=t+.25; pos[10]=pos[9]+d[9]+.35; i=.25+d[9]+.35+d[10]+1.1; shot('I','after',i,[[0,14.2],[i,16.8]])
lines=[dict(**l,t=round(p,3)) for l,p in zip(L,pos)]; lines[2].update(text='車のバネは、重さでいつもちぢんでる／だから重力が消えると…ビヨーン！',cut=.50); lines[9].update(text='車は約8メートルの高さから、時速 約45キロで落ちてきたのだ')
json.dump(dict(dur=round(t,3),shots=S,lines=lines,stat=[1.0,1.0+d[9]-.4]),open('tl.json','w'),ensure_ascii=False,indent=0); print(round(t,2),[ (s['id'],s['t']) for s in S])
