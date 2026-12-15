import json, numpy as np, soundfile as sf
L=[ # t, 歌詞, 絵
 (0.1,'今年も 言った ダイエットは 明日から','before'),(4.48,'今夜は 食べるよ 明日は なしだから','snack'),
 (8.6,'ジムの 会費は 毎月 払った','gym'),(12.34,'行ったの 最初の 一回 だった','gym1'),
 (15.16,'明日から！ 明日から！ 本気 出すのは 明日から！','asu'),(20.2,'今日の 分は 食べときな','snack'),(22.6,'明日の 自分に 任せときな','gaman'),
 (25.84,'乗らない 体重計','taiju'),(28.54,'はかるの また 来週へ','taiju'),
 (31.16,'夜中の カップ麺 なんで こんなに おいしい','cup'),(33.98,'サラダの 次の日 唐揚げ 恋しい','karaage'),
 (36.7,'明日から！ 明日から！ 本気 出すのは 明日から！','asu'),(41.6,'今日の 分は 食べときな','snack'),(44.0,'明日の 自分に 任せときな','gaman'),
 (47.16,'一年後 体重計に 乗ったら','taiju2'),(50.34,'やせてたのは 財布 だった','saifu'),
]
a,sr=sf.read('diet_cut.wav'); m=a.mean(1); hop=sr//100
e=np.array([np.sqrt((m[i:i+hop]**2).mean()) for i in range(0,len(m)-hop,hop)])
d=np.maximum(0,np.diff(np.log(e+1e-4))); thr=np.percentile(d,90); ons=[]
for i in range(1,len(d)-1):
    if d[i]>thr and d[i]>=d[i-1] and d[i]>=d[i+1] and (not ons or i/100-ons[-1]>0.15): ons.append(round(i/100,2))
dur=round(len(m)/sr,2); end=52.5
lines=[dict(t=l[0],s=l[1],img=l[2],e=(L[i+1][0]-0.05 if i+1<len(L) else end)) for i,l in enumerate(L)]
json.dump({'duration':dur,'end':end,'punch':51.28,'hook':['ダイエットは明日から','（ラップ）'],'endtxt':['あなたのダイエット','いつから？'],'lines':lines,'onsets':ons},open('diet_score.json','w'),ensure_ascii=False)
print(dur)
