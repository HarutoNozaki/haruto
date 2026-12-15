import json, numpy as np, soundfile as sf
L=[ # t, 歌詞, 合いの手, 合いの手の時刻, 絵
 (0.22,'明日から','明日から！',1.8,'crowd'),(3.22,'明日から','明日から！',4.36,'crowd'),
 (5.38,'本気 出すのは 明日から！','せーの！',6.56,'before'),
 (9.52,'今日の 分は 食べときな','食べときな！',11.4,'snack'),(12.26,'明日の 自分に 任せときな','任せときな！',14.28,'gaman'),
 (16.74,'今夜は 食べるよ 明日は なしだから','ハイ！',20.9,'snack'),
 (21.46,'ジムに 毎月 お金を 払った','払った！',23.74,'gym'),(24.54,'行ったの 最初の 一回 だった','だった！',26.14,'gym1'),
 (27.0,'乗らない 体重計','見ない！',28.18,'taiju'),(28.92,'はかるの また 来週へ','来週へ！',30.62,'taiju'),
 (32.92,'明日から','明日から！',34.72,'crowd'),(35.88,'明日から','明日から！',37.26,'crowd'),
 (38.2,'本気 出すのは 明日から！','せーの！',39.42,'before'),
 (42.38,'今日の 分は 食べときな','食べときな！',44.24,'cup'),(45.2,'明日の 自分に 任せときな','任せときな！',47.16,'karaage'),
 (49.52,'一年後 体重計に 乗ったら','どうだ！',51.8,'taiju2'),(52.5,'やせてたのは 財布 だった','ペラッ！',54.3,'saifu'),
]
a,sr=sf.read('diet_cut.wav'); m=a.mean(1); hop=sr//100
e=np.array([np.sqrt((m[i:i+hop]**2).mean()) for i in range(0,len(m)-hop,hop)])
d=np.maximum(0,np.diff(np.log(e+1e-4))); thr=np.percentile(d,90); ons=[]
for i in range(1,len(d)-1):
    if d[i]>thr and d[i]>=d[i-1] and d[i]>=d[i+1] and (not ons or i/100-ons[-1]>0.15): ons.append(round(i/100,2))
dur=round(len(m)/sr,2); end=55.2
lines=[dict(t=l[0],s=l[1],call=l[2],ct=l[3],img=l[4],e=(L[i+1][0]-0.05 if i+1<len(L) else end)) for i,l in enumerate(L)]
json.dump({'duration':dur,'end':end,'punch':53.52,'hook':['ダイエットは明日から','（みんなで歌うラップ）'],'endtxt':['あなたのダイエット','いつから？'],'lines':lines,'onsets':ons},open('diet_score.json','w'),ensure_ascii=False)
print(dur)
