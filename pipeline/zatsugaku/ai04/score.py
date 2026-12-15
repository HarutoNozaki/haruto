import json, numpy as np, soundfile as sf
S={
'kozeni':{'end':21.2,'lines':[
 (0.2,3.0,'レジの前 財布を 開く','reji'),(3.1,5.5,'ぴったり 出したい この 小銭','saifu'),
 (5.57,8.0,'十円 五円 一円 一円','coins',[5.57,6.15,6.51,6.93]),(8.05,11.3,'うしろの 列が 伸びていく','line'),
 (11.35,13.6,'','chorus',[11.35,12.25,12.99]),(13.69,16.9,'あと 一円 どこ いった！','where'),
 (16.99,19.4,'','chorus',[16.99,17.93,18.63]),(19.45,22.8,'……やっぱり カードで','card',[20.23])]},
'futon':{'end':29.6,'lines':[
 (0.0,3.6,'朝だ 朝だよ 目覚ましが 鳴る','clock'),(3.68,7.9,'ふとんの 外は 北極だ','kuma'),
 (8.04,10.3,'あと 五分だけ あと 五分だけ','nidone'),(10.34,13.3,'スヌーズ 押して ハイ もう一回','snooze',[11.7]),
 (13.32,18.4,'','chorus',[13.32,14.96,16.3]),(18.42,20.8,'ソレ ヨイヨイ ぬくぬく ヨイヨイ','bon'),
 (20.8,26.4,'','chorus',[20.8,23.22,24.92]),(26.42,31.9,'気づけば もう お昼です','hiru',[28.3])]},
}
for k,v in S.items():
    a,sr=sf.read(k+'_cut.wav'); m=a.mean(1); hop=sr//100
    e=np.array([np.sqrt((m[i:i+hop]**2).mean()) for i in range(0,len(m)-hop,hop)])
    d=np.maximum(0,np.diff(np.log(e+1e-4))); thr=np.percentile(d,93); ons=[]
    for i in range(1,len(d)-1):
        if d[i]>thr and d[i]>=d[i-1] and d[i]>=d[i+1] and (not ons or i/100-ons[-1]>0.18): ons.append(round(i/100,2))
    L=[dict(t=l[0],e=l[1],text=l[2],scene=l[3],**({'slams':l[4]} if len(l)>4 else {})) for l in v['lines']]
    json.dump({'duration':round(len(m)/sr,2),'end':v['end'],'lines':L,'onsets':ons},open(k+'_score.json','w'),ensure_ascii=False)
    print(k,round(len(m)/sr,2))
