import json
L=json.load(open('audio/lines.json')); d=[l['dur'] for l in L]; at={}; t=.15
gap={0:.25,1:2.55,2:.45,3:.1,4:.55,5:.4,6:.12,7:.2,8:.55,9:.45,10:.5,11:.2,12:.25,13:.2,14:.3,15:1.5}
for i in range(len(L)): at[i]=t; t+=d[i]+gap[i]
S=[('A',0),('B',at[2]+d[2]-1.0),('C',at[5]-.25),('D',at[6]-.3),('E',at[9]-.3),('F',at[10]-.3),('G',at[11]-.35),('H',at[15]-.12)]
sh=[dict(id=a,t=round(b,3),end=round(S[i+1][1] if i+1<len(S) else t,3)) for i,(a,b) in enumerate(S)]
json.dump(dict(dur=round(t,2),smash=round(at[1]+d[1]-.38,3),at=[round(at[i],3) for i in at],lines=[dict(l,t=round(at[i],3)) for i,l in enumerate(L)],shots=sh),open('tl.json','w'),ensure_ascii=False,indent=0)
print('長さ',round(t,2)); [print(s['id'],s['t'],s['end']) for s in sh]
