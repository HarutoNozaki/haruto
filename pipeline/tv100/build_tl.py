import json
D=json.load(open('audio/lines.json')); S=[]; L=[]; t=0; i=0; cur=None
GAP={ # 行の前の間（秒）: 場面id → {行番号:間}
 'kotatsu':{1:.3,2:.45,3:.35},'kabe':{2:.35},'s1':{1:.3,3:.35,4:.25,5:.35},'cable':{2:.4,3:.3},'ume':{1:.35},'wa':{1:.35,2:1.1,3:2.6},'disk':{1:.3,2:1.0,3:.4},'spin':{1:.5,2:.5},'nip':{1:.3,2:.35},'dark':{1:.3},'s3':{1:.35},'mag':{1:.9,2:.35,3:2.3},'reveal':{1:.4,2:.45,3:.45,4:1.1,5:.3},'hist':{1:.3,3:.3,4:.3,5:.45,6:.4,7:.35},'line':{2:.3,3:1.0},'watch':{1:.6,2:.5,3:.6},'asa':{1:.35,3:.3,4:.35},'kao':{1:.9,2:.35,3:1.0,4:1.0},'maji':{1:.8,2:.3,3:.45,4:.5},'nande':{1:.4,2:.7,3:.35}}
def close():
    global t
    if cur: cur['end']=round(t+cur['tail'],3); cur['d']=round(cur['end']-cur['t'],3); S.append(cur); t=cur['end']
for l in open('lines.txt',encoding='utf-8'):
    l=l.rstrip('\n')
    if not l: continue
    if l[0]=='#':
        close(); id,a,b=l[1:].split('|'); cur=dict(id=id,t=round(t,3),tail=float(b),l=[]); t+=float(a); k=0; continue
    if k: t+=GAP.get(cur['id'],{}).get(k,.2)
    L.append(dict(**D[i],t=round(t,3),sh=cur['id'])); cur['l'].append(round(t,3)); cur.setdefault('e',[]).append(round(t+D[i]['dur'],3)); t+=D[i]['dur']; i+=1; k+=1
close(); json.dump(dict(dur=round(t,3),shots=S,lines=L),open('tl.json','w'),ensure_ascii=False,indent=0)
print(round(t,1),[(s['id'],s['t'],s['d']) for s in S])
