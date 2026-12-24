import json,subprocess,urllib.request,urllib.parse,time,os,wave
L=[l.rstrip('\n').split('|') for l in open('lines.txt',encoding='utf-8') if l.strip() and l[0]!='#']
SP={'z':3,'t':11}; U='http://127.0.0.1:50021'
p=subprocess.Popen(['./run','--host','127.0.0.1'],cwd='/opt/vv/opt/voicevox_engine',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    for _ in range(60):
        try: urllib.request.urlopen(U+'/version',timeout=1); break
        except Exception: time.sleep(1)
    os.makedirs('audio',exist_ok=True); out=[]
    for i,(who,text,read,sp) in enumerate(L):
        q=json.load(urllib.request.urlopen(urllib.request.Request(f"{U}/audio_query?speaker={SP[who]}&text={urllib.parse.quote(read or text)}",method='POST')))
        q.update(speedScale=float(sp or 1.18),intonationScale=1.25,prePhonemeLength=.02,postPhonemeLength=.08,outputSamplingRate=48000,outputStereo=False)
        a=urllib.request.urlopen(urllib.request.Request(f"{U}/synthesis?speaker={SP[who]}",json.dumps(q).encode(),{'Content-Type':'application/json'})).read()
        open(f'audio/{i:02d}.wav','wb').write(a); w=wave.open(f'audio/{i:02d}.wav'); d=w.getnframes()/w.getframerate()
        out.append(dict(who=who,text=text,dur=round(d,3))); print(i,round(d,2),q['kana'])
    json.dump(out,open('audio/lines.json','w'),ensure_ascii=False)
finally: p.terminate()
