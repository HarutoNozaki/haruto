import json
D=json.load(open('audio/lines.json')); S=[]; L=[]; t=0; i=0; cur=None
GAP={ # 行の前の間（秒）: 場面id → {行番号:間}
 'shop':{1:.25,2:.3},'ice':{1:.35},'blur':{2:.3,3:.35},'wave1':{1:.4,2:.35},'pupil':{1:.25,2:.3},'black':{1:.35,3:.5},'omoi':{2:.35,3:.15},'roll':{1:.5,2:.5,3:.4},'lens1':{1:.5},'lens2':{1:.45,3:.4,4:.35},'invert':{1:.3},'shake':{1:.3,2:.35},'reveal':{1:.35,2:.45,3:1.1,4:.3,5:.35,6:.45},'paper':{1:.5,2:.45},'maji':{1:.4,2:.7},'paper2':{1:.45},'end':{1:.45,2:.25},'dish':{1:.35,2:.3},'jup':{1:.45}}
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
