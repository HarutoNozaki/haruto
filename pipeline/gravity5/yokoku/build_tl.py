# セリフの長さから、映像の切り替え・文字の時刻を作る → tl.json
import json
L=json.load(open('audio/lines.json')); t=.05; gap=[.12,.1,1.35,.2,.15,.1,.15,.35,.15,.1,1.25,.35,.15,.12,.5,1.9,1.7]; lines=[]
for l,g in zip(L,gap): lines.append(dict(l,t=round(t,3))); t+=l['dur']+g
T=[l['t'] for l in lines]; E=[l['t']+l['dur'] for l in lines]
# (開始, 元の映像, 元の時刻, 速さ, 画角, 横, 縦)
C=[(0,'a',4.3,1,.95,.05,.07),(1.15,'a',15.2,1,1.0,0,0),(T[1]-.05,'a',1.6,1,.8,-.03,.03),(T[2]-.05,'a',16.6,.8,1.0,0,0),(E[2]+.02,'a',29.72,1,.85,.03,-.02),(T[4]-.05,'b',19.1,.6,.9,0,0),(T[5]-.05,'b',5.0,1,1.0,0,-.13),(T[6]-.05,'b',19.12,.5,.8,0,0),(T[7]-.05,'b',24.3,1,.9,0,0),
 (T[8]-.1,'b',29.2,1.6,1.1,0,0),(T[10]-.05,'b',42.0,1,.75,0,0),(E[10]+.1,'b',45.35,1,.9,0,0),(T[12]-.1,'b',104.6,1,1,0,0),(T[13]-.1,'b',166.88,.12,1.15,0,0),(T[14]-.1,'b',167.48,.1,[1.5,1.6],0,0),(T[15]-.1,'b',166.88,.05,[.75,.62],0,.0)]
clips=[dict(t=round(max(0,c[0]),3),src=c[1],s0=c[2],k=c[3],fv=c[4],px=c[5],py=c[6]) for c in C]; dur=round(t,3)
for i,c in enumerate(clips): c['d']=round((clips[i+1]['t'] if i+1<len(clips) else dur)-c['t'],3)
json.dump(dict(dur=dur,lines=lines,clips=clips,boom=[round(E[2]+.02,3),round(E[10]+.1,3)],T=T,E=[round(e,3) for e in E]),open('tl.json','w'),ensure_ascii=False,indent=0); print(dur)
