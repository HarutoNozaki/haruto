# 行・韻の場所と時刻（whisper の単語時刻 −6.2秒）。c = 韻のペアの色番号
import json, numpy as np, soundfile as sf
L=[ # t, 前半, 韻, 韻の時刻, 色, 絵
 (0.22,'買い物かごは もう ','満杯',1.70,0,'kago'),
 (2.28,'レジで 気づいた 痛恨の ','失敗',4.42,0,'reji'),
 (4.98,'エコバッグ 玄関に ','置きっぱなし',6.78,1,'eco'),
 (7.56,'手には 財布と 鍵',' しかない',8.94,1,'saifu'),
 (10.66,'袋は いりますか？ ','いりません！',12.54,2,'reji'),
 (13.28,'三円 なんかで ','負けません！',14.60,2,'reji2'),
 (15.42,'両手に 抱えて 駐車場 ','ダッシュ',17.82,3,'run'),
 (18.52,'ころがる 玉ねぎ みかんの ','ラッシュ',20.52,3,'roll'),
 (21.58,'車の トランク 開けたら ','びっくり',23.52,4,'shock'),
 (24.06,'エコバッグ 十枚 ','ぎっしり',25.66,4,'trunk'),
]
a,sr=sf.read('eco_cut.wav'); m=a.mean(1); hop=sr//100
e=np.array([np.sqrt((m[i:i+hop]**2).mean()) for i in range(0,len(m)-hop,hop)])
d=np.maximum(0,np.diff(np.log(e+1e-4))); thr=np.percentile(d,90); ons=[]
for i in range(1,len(d)-1):
    if d[i]>thr and d[i]>=d[i-1] and d[i]>=d[i+1] and (not ons or i/100-ons[-1]>0.15): ons.append(round(i/100,2))
json.dump({'duration':round(len(m)/sr,2),'end':27.0,'lines':[dict(t=l[0],a=l[1],r=l[2],rt=l[3],c=l[4],img=l[5]) for l in L],'onsets':ons},open('eco_score.json','w'),ensure_ascii=False)
print(round(len(m)/sr,2),len(ons))
