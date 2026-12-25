# python3 tts.py <話>...  lines.txt → audio/*.wav ＋ tl.json（場面ごとの時刻）
import json,subprocess,urllib.request,urllib.parse,time,os,wave,sys
SP=dict(z=3,m=2,n=3,s=8,k=12,w=30); U='http://127.0.0.1:50021'; HEN={'sho1':{'m':14}}
p=subprocess.Popen(['./run','--host','127.0.0.1'],cwd='/opt/vv/opt/voicevox_engine',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    for _ in range(90):
        try: urllib.request.urlopen(U+'/version',timeout=1); break
        except Exception: time.sleep(1)
    for ep in sys.argv[1:]:
        os.makedirs(ep+'/audio',exist_ok=True); sp={**SP,**HEN.get(ep,{})}; sh=[]; L=[]; t=0; cur=None; i=0
        def close():
            global t,cur
            if cur: cur['end']=round(t+cur['tail'],3); cur['d']=round(cur['end']-cur['t'],3); sh.append(cur); t=cur['end']
        for l in open(ep+'/lines.txt',encoding='utf-8'):
            l=l.rstrip('\n')
            if not l or l.startswith('# '): continue
            if l[0]=='#':
                close(); id,a,b=l[1:].split('|'); cur=dict(id=id,t=round(t,3),tail=float(b),T=[],E=[]); t+=float(a); continue
            who,text,read,spd,*gap=l.split('|')
            q=json.load(urllib.request.urlopen(urllib.request.Request(f"{U}/audio_query?speaker={sp[who]}&text={urllib.parse.quote(read)}",method='POST')))
            q.update(speedScale=float(spd),intonationScale=1.35 if who=='z' else 1.15,prePhonemeLength=.02,postPhonemeLength=.06,outputSamplingRate=48000,outputStereo=False,pauseLengthScale=.8)
            open(f'{ep}/audio/{i:02d}.wav','wb').write(urllib.request.urlopen(urllib.request.Request(f"{U}/synthesis?speaker={sp[who]}",json.dumps(q).encode(),{'Content-Type':'application/json'})).read())
            w=wave.open(f'{ep}/audio/{i:02d}.wav'); d=w.getnframes()/w.getframerate(); t+=float(gap[0]) if gap else 0
            L.append(dict(who=who,text=text,dur=round(d,3),t=round(t,3),sh=cur['id'])); cur['T'].append(round(t,3)); t+=d; cur['E'].append(round(t,3)); print(ep,i,who,round(L[-1]['t'],2),round(d,2),q['kana']); i+=1
        close(); json.dump(dict(dur=round(t,3),shots=sh,lines=L),open(ep+'/tl.json','w'),ensure_ascii=False,indent=0); print(ep,round(t,1),[(s['id'],s['t'],s['d']) for s in sh])
finally: p.terminate()
