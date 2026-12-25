import json,subprocess,urllib.request as R,urllib.parse as P,time,wave
U='http://127.0.0.1:50021'
SP=dict(ずんだ=(3,1.25),受付=(16,1.22),隊員=(52,1.2),語り=(13,1.22),会社員=(11,1.25),年金=(42,1.2),健保=(16,1.25),兄=(12,1.25),弟=(32,1.25),兄弟=(12,1.25),雇用=(61,1.2),社長=(53,1.22),介護=(14,1.15))
p=subprocess.Popen(['./run','--host','127.0.0.1'],cwd='/opt/vv/opt/voicevox_engine',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
    for _ in range(90):
        try: R.urlopen(U+'/version',timeout=1);break
        except Exception: time.sleep(1)
    names={s['id']:x['name']+'/'+s['name'] for x in json.load(R.urlopen(U+'/speakers')) for s in x['styles']}
    print({k:names.get(v[0]) for k,v in SP.items()})
    t=0;out=[]
    for i,l in enumerate(open('script.tsv',encoding='utf-8')):
        who,text,*r=l.rstrip('\n').split('\t');read=(r[0] if r and r[0] else text);sid,sp=SP[who]
        q=json.load(R.urlopen(R.Request(f"{U}/audio_query?speaker={sid}&text={P.quote(read)}",method='POST')))
        q.update(speedScale=sp,intonationScale=1.25,prePhonemeLength=.02,postPhonemeLength=.06,outputSamplingRate=48000,outputStereo=False,pauseLengthScale=.7)
        f=f'voice/{i:02d}.wav';open(f,'wb').write(R.urlopen(R.Request(f"{U}/synthesis?speaker={sid}",json.dumps(q).encode(),{'Content-Type':'application/json'})).read())
        w=wave.open(f);d=w.getnframes()/w.getframerate();out.append(dict(who=who,text=text,t=round(t,2),d=round(d,2)))
        print(f'{t:5.1f} {d:4.1f} {who} {text} | {q["kana"]}');t+=d+.23
    json.dump(out,open('timing.json','w'),ensure_ascii=False,indent=0);print('合計',round(t,1))
finally:p.terminate()
