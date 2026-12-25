# 音の検査: 歌・伴奏と拍のズレ、音量の急変、ループのつなぎ目
import json,numpy as np;from scipy.io import wavfile;from scipy.ndimage import uniform_filter1d;from scipy.signal import butter,sosfiltfilt
tl=json.load(open('tl.json'));sr,v=wavfile.read('vox.wav');v=np.abs(v.astype(float)/32768).mean(1);sr,s=wavfile.read('song.wav');s=s.astype(float)/32768
e=lambda x,w:uniform_filter1d(x,w);v=wavfile.read('vox.wav')[1].astype(float).mean(1)/32768;lo=sosfiltfilt(butter(3,[150,900],'band',fs=sr,output='sos'),v);h=sr//100;en=np.sqrt(np.maximum(0,e(lo**2,int(.03*sr))))[::h];fx=np.maximum(0,en[4:]-en[:-4]);D=[]
# 母音（150〜900Hz）が立ち上がる瞬間を、拍の前後0.24秒でさがす
for w in tl['words']:
    b=int(round(w['b']*50));a=max(0,b-24);q=fx[a:b+24];pk=[i for i in range(1,len(q)-1) if q[i]>=q[i-1] and q[i]>q[i+1] and q[i]>.3*q.max()] or [int(np.argmax(q))];D.append(min(((a+i+2-b)/100 for i in pk),key=abs));m=(a+int(np.argmax(q))+2-b)/100
    if abs(m)>.2:print('  ',w['b'],w['w'],'いちばん強い立ち上がり %.2f（となりの語？） / 拍にいちばん近い立ち上がり %.2f 強さ比 %.2f'%(m,D[-1],q[int(D[-1]*100)+b-a-2]/q.max()))
D=np.array(D);print('歌の立ち上がりと拍のズレ 秒: 最小%.3f 最大%.3f 平均%.3f / 0.2秒超 %d'%(D.min(),D.max(),D.mean(),(np.abs(D)>.2).sum()),[tl['words'][i]['w'] for i in np.where(np.abs(D)>.2)[0]])
r=np.sqrt(e((s**2).mean(1),int(.4*sr)));db=20*np.log10(r[::sr//10]+1e-9);print('0.4秒ごとの音量 最大%.1f 中央%.1f dB'%(db.max(),np.median(db)),'最大ピーク%.2f'%np.abs(s).max(),'長さ',len(s)/sr)
j=np.abs(np.diff(np.r_[s[-200:,0],s[:200,0]]));print('つなぎ目の段差 %.4f（曲中の99.9%%点 %.4f）'%(j[199],np.quantile(np.abs(np.diff(s[:,0])),.999)))
