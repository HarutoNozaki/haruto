# 歌詞の行と時刻・場面（whisper の単語時刻から手で合わせた）＋ビートのアタック検出
import json, numpy as np, soundfile as sf
S={
'reizouko':{'lines':[
 (0.0,3.6,'冷蔵庫の 前に 立つ','fridge'),(3.68,6.6,'なにを 取りに 来たのだろう','think'),
 (6.66,9.6,'開けて 閉めて また 開けて','door'),(9.66,13.9,'冷気だけが 顔に しみる','cold'),
 (13.98,18.2,'','chorus',[13.98,15.7,17.18]),(18.24,21.2,'思い出せない この気持ち','think'),
 (21.26,25.5,'','chorus',[21.26,22.96,24.56]),(25.56,31,'とりあえず プリン 食べる','purin',[27.26])]},
'juuden':{'lines':[
 (0.0,2.8,'残りの 充電 1パーセント','one'),(2.8,5.5,'充電器は 家の中','home'),
 (5.58,9.1,'画面を 暗く 機内モード','dark'),(9.18,11.6,'祈るしか ない 帰り道','pray'),
 (11.66,16.7,'','chorus',[11.66,12.92,13.32]),(16.76,20.8,'赤い 電池が 燃えている','fire'),
 (20.9,25.9,'','chorus',[20.9,22.6,23.3]),(25.9,31.7,'充電器 会社に 忘れてた','office',[27.7]),(31.7,36,'','one2')]},
'gomi':{'lines':[
 (0.0,3.45,'朝から ゴミ袋 持って','bag'),(3.5,5.85,'集積所まで ダッシュした','dash'),
 (5.88,9.1,'だれも 出してない 静かな朝','empty'),(9.18,12.2,'カレンダー 見たら 日曜日','cal',[10.4]),
 (12.26,14.4,'','chorus',[12.26,13.7]),(14.42,16.9,'今日は ゴミの日 じゃなかった！','nogomi'),
 (16.96,19.1,'持って 帰る この 袋','back'),(19.12,23,'カラス だけが 見てた','crow')]},
}
for k,v in S.items():
    a,sr=sf.read(k+'_cut.wav'); m=a.mean(1); hop=sr//100
    e=np.array([np.sqrt((m[i:i+hop]**2).mean()) for i in range(0,len(m)-hop,hop)])
    d=np.maximum(0,np.diff(np.log(e+1e-4))); thr=np.percentile(d,93); ons=[]
    for i in range(1,len(d)-1):
        if d[i]>thr and d[i]>=d[i-1] and d[i]>=d[i+1] and (not ons or i/100-ons[-1]>0.18): ons.append(round(i/100,2))
    L=[dict(t=l[0],e=l[1],text=l[2],scene=l[3],**({'slams':l[4]} if len(l)>4 else {})) for l in v['lines']]
    json.dump({'duration':round(len(m)/sr,2),'lines':L,'onsets':ons},open(k+'_score.json','w'),ensure_ascii=False)
    print(k,round(len(m)/sr,2),len(ons))
