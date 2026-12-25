# 全コマの動きの検査: 飛び（1コマの移動が大きすぎる）・足のすべり・足が浮いたまま・拍とのズレ
import json,math,sys
E=sys.argv[1] if len(sys.argv)>1 else 'dance45'
P=json.load(open(E+'/out/probe.json'));tl=json.load(open(E+'/tl.json'));N=len(P);bad=[]
d=lambda a,b:math.dist(a[:3],b[:3]);mx={}
for i in range(N):
    a,b=P[i]['q'],P[(i+1)%N]['q'];t=round(i/30,2)
    for k,l in(('hL',.8),('hR',.8),('fL',.45),('fR',.45)):
        v=d(a[k],b[k]);mx[k]=max(mx.get(k,(0,0)),(round(v,3),t))
        if v>l:bad.append((t,k,'飛び',round(v,2)))
    v=abs(a['y']-b['y']);mx['y']=max(mx.get('y',(0,0)),(round(v,3),t))
    if v>.24:bad.append((t,'y','飛び',round(v,2)))
    v=abs((a['ry']-b['ry']+math.pi)%(2*math.pi)-math.pi);mx['ry']=max(mx.get('ry',(0,0)),(round(v,3),t))
    a['hw']=a['ry']+a['hy'];b['hw']=b['ry']+b['hy']
    if abs(a['ry']-b['ry'])>4:b['hw']=a['hw']
    for k in('hx','hw','hz','rz','sq'):
        v=abs(a[k]-b[k]);mx[k]=max(mx.get(k,(0,0)),(round(v,3),t))
        if v>(.5 if k=='hw' else .24):bad.append((t,k,'飛び',round(v,2)))
    for k in('fL','fR'):
        if a[k][1]<.004 and b[k][1]<.004 and math.hypot(a[k][0]-b[k][0],a[k][2]-b[k][2])>.012:bad.append((t,k,'すべり'))
        if a[k][1]<-.001:bad.append((t,k,'めりこみ'))
    if a['y']<=-.02 and not a.get('air') and a.get('hop',0)<.001 and min(a['fL'][1],a['fR'][1])>.02:bad.append((t,'両足','浮き'))
print('最大の動き/コマ',mx);print('NG',len(bad),bad[:30])
# 口: 歌っている間は開いている・歌っていない間は閉じているか
o=sum(1 for i in range(N) for w in tl['words'] if w['on']+.04<i/30<w['off']-.04 and not P[i]['mo']);print('歌っているのに口が閉じたコマ',o)
from collections import Counter;print(Counter((x[1],x[2]) for x in bad))
# 腕の長さ（肩→手の届く長さをこえていないか）は rig 側で固定
