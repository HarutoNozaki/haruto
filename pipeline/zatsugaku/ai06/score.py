import json, numpy as np, soundfile as sf
L=[ # t, 前半, 韻, 韻の時刻, 色, 絵
 (0.0,'今日は 大掃除 気合い','満タン',2.1,0,'dougu'),
 (3.2,'ゴミ袋 マスク 準備','万端',4.56,0,'dougu2'),
 (5.92,'押し入れ 開けたら 出てきた','漫画',8.12,1,'manga'),
 (8.7,'一巻だけって 言ったのに','何巻だ？',10.34,1,'read'),
 (11.28,'ページを めくる 手が','止まらない',12.98,2,'read'),
 (14.08,'部屋の 掃除は なにも','終わらない',15.8,2,'kitanai'),
 (16.6,'','大掃除！',17.14,3,'call'),
 (21.88,'大掃除！ 目指せ','ピッカピカ',22.86,3,'pika'),
 (23.48,'気づけば 部屋は','ぐっちゃぐちゃ',24.78,3,'kitanai'),
 (26.1,'次は 昔の アルバム','開いちゃった',28.4,4,'album'),
 (29.34,'昔の 髪型','笑っちゃった',30.96,4,'album'),
 (31.88,'窓の 外は もう','真っ暗',33.74,0,'yoru'),
 (34.58,'片付け 進んだ？','さっぱり',35.86,0,'kitanai'),
 (37.18,'','大掃除！',37.66,3,'call'),
 (42.36,'大掃除！ 目指せ','ピッカピカ',43.36,3,'pika'),
 (43.98,'気づけば 部屋は','ぐっちゃぐちゃ',45.28,3,'kitanai'),
 (46.82,'結局 捨てたの ひとつ','だけ',49.22,1,'one'),
 (50.26,'大掃除 する','気持ち だけ',52.16,1,'heart'),
]
a,sr=sf.read('souji_cut.wav'); m=a.mean(1); hop=sr//100
e=np.array([np.sqrt((m[i:i+hop]**2).mean()) for i in range(0,len(m)-hop,hop)])
d=np.maximum(0,np.diff(np.log(e+1e-4))); thr=np.percentile(d,90); ons=[]
for i in range(1,len(d)-1):
    if d[i]>thr and d[i]>=d[i-1] and d[i]>=d[i+1] and (not ons or i/100-ons[-1]>0.15): ons.append(round(i/100,2))
json.dump({'duration':round(len(m)/sr,2),'end':53.5,'hook':['大掃除できない歌','（韻ふみラップ）'],'endtxt':['あなたの大掃除','どこまで進んだ？'],
  'lines':[dict(t=l[0],a=l[1],r=l[2],rt=l[3],c=l[4],img=l[5]) for l in L],'onsets':ons},open('souji_score.json','w'),ensure_ascii=False)
print(round(len(m)/sr,2))
