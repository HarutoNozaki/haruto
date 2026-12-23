import json
D=json.load(open('audio/lines.json')); S=[]; L=[]; t=0; i=0; cur=None
GAP={ # 行の前の間（秒）: 場面id → {行番号:間}
 'fall':{1:1.3,3:.25,4:.25,5:.3},'wait':{2:.35,3:1.25,4:.7},'orbit':{1:2.3,2:.5},'throw2':{1:.9},'throw7':{1:1.1},'heavy':{1:.8,2:.5},'reveal':{1:.75},'cabin':{1:.6},'calm':{1:.6},'room':{},'home':{1:.45,2:.35},'pad':{1:.35},'ride':{2:.12,4:.12,6:.3}}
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
