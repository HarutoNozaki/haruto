import json
L=json.load(open('audio/lines.json')); t=.05; gap=[.1,.1,.12,.12,.12,.1,.2,.1,.35,.15,.1,1.75,.25,.35,.2,.3,.45,1.5]; lines=[]
for i,(l,g) in enumerate(zip(L,gap)): lines.append(dict(l,t=round(t,3))); t+=l['dur']+g
T=[l['t'] for l in lines]; E=[l['t']+l['dur'] for l in lines]; B=json.load(open('../tl.json')); S={s['id']:s for s in B['shots']}; at=lambda k,i:S[k]['l'][i]
boom=T[11]+1.42; k0=T[14]+2.45; kend=E[16]+.15
# (開始, 本編の時刻, 速さ, 画角, 横, 縦)
C=[(0,.12,.95,1.45,0,.0),(T[1]-.05,at('kotatsu',1)+.1,.5,1.35,0,0),(T[2]-.05,at('kotatsu',2)+.05,.25,1.5,0,0),(T[3]-.05,at('kabe',0)+.1,.33,1.5,-.05,0),(T[4]-.05,.35,.3,1.2,0,0),(T[5]-.05,at('kabe',1),.95,1.5,0,0),(T[6]-.05,at('kabe',2),.6,1.45,0,0),
(T[7]-.05,at('cable',0),.43,1.5,0,0),(T[8]-.05,at('cable',1)+.2,.7,1.45,0,0),(T[9]-.05,at('cable',2)+.3,1,1.45,0,0),(T[10]-.05,at('cable',3),.5,1.5,0,0),(T[11]-.05,S['fall']['t']+.02,.82,1.45,0,0),(boom+1.55,S['ume']['t']+.1,.5,1.35,0,0),(T[14]-.05,at('asa',0)+.3,.6,1.35,0,0),(k0,at('kao',1)-.72,.62/(T[15]+.2-k0),1,0,0),(T[15]+.2,at('kao',1)-.1,.1/(kend-T[15]-.2),1,0,0),(kend,at('kao',1)-.0,0,1,0,0)]
dur=round(t,3); clips=[dict(t=round(max(0,c[0]),3),s0=c[1],k=c[2],fv=c[3],px=c[4],py=c[5]) for c in C]
for i,c in enumerate(clips): c['d']=round((clips[i+1]['t'] if i+1<len(clips) else dur)-c['t'],3)
json.dump(dict(dur=dur,lines=lines,clips=clips,boom=round(boom,3),k0=k0,kend=kend,T=T,E=[round(e,3) for e in E]),open('tl.json','w'),ensure_ascii=False,indent=0); print(dur,[(c['t'],c['d'],round(c['s0']+c['d']*c['k'],2)) for c in clips])
