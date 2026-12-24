import json
L=json.load(open('audio/lines.json')); t=.05; gap=[.12,.1,.12,.12,.2,.05,.2,.15,.2,.95,.15,.3,.6,.3,.3,1.0]; lines=[]
for i,(l,g) in enumerate(zip(L,gap)): lines.append(dict(l,t=round(t,3))); t+=l['dur']+g
T=[l['t'] for l in lines]; E=[l['t']+l['dur'] for l in lines]
# (開始, 本編の時刻, 速さ, 画角, 横, 縦)
C=[(0,72.35,.18,1.45,0,.05),(T[1]-.05,68.2,.62,1.75,0,.03),(T[2]-.05,73.6,.4,1.35,0,.03),(T[3]-.05,80.95,.08,1.8,0,.02),(T[4]-.05,81.6,.5,1.6,0,.02),(T[5]-.25,88.1,1.0,1.9,.02,.03),(T[6]+.75,96.5,.9,1.5,0,.0),(T[7]-.05,99.65,1,1.5,.13,0),(T[8]+.5,102.75,1.25,1.5,0,0),(E[9]-.1,110.35,1,1.5,0,0),(T[10]-.1,112.4,.4,1.35,.17,0),(T[12]-.05,3.2,.03,.62,0,0),(T[13]-.3,112.7,.3,1.1,.17,.02),(T[15]-.1,113.0,.3,1.6,.17,0)]
dur=round(t,3); clips=[dict(t=round(max(0,c[0]),3),s0=c[1],k=c[2],fv=c[3],px=c[4],py=c[5]) for c in C]
for i,c in enumerate(clips): c['d']=round((clips[i+1]['t'] if i+1<len(clips) else dur)-c['t'],3)
json.dump(dict(dur=dur,lines=lines,clips=clips,boom=round(E[9]-.1+.28,3),T=T,E=[round(e,3) for e in E]),open('tl.json','w'),ensure_ascii=False,indent=0); print(dur,[(c['t'],c['d'],round(c['s0']+c['d']*c['k'],2)) for c in clips])
