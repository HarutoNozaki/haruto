# python3 tts.py <話>  … lines.txt → audio/NN.wav と tl.json（時刻・口の形）
import json,subprocess,urllib.request,urllib.parse,time,os,wave,sys,numpy as np
D=sys.argv[1]; U='http://127.0.0.1:50021'
L=[l.rstrip('\n').split('|') for l in open(D+'/lines.txt',encoding='utf-8') if l.strip() and l[0]!='#']
SP={'s':(13,1.1,-.0),'j':(12,1.35,0),'n':(3,1.2,0),'e':(11,1.35,.02),'c':(78,1.3,0),'k':(46,1.3,.03)}
p=subprocess.Popen(['./run','--host','127.0.0.1'],cwd='/opt/vv/opt/voicevox_engine',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
req=lambda u,b=None:urllib.request.urlopen(urllib.request.Request(U+u,b,{'Content-Type':'application/json'},method='POST'))
try:
    for _ in range(90):
        try: urllib.request.urlopen(U+'/version',timeout=1); break
        except Exception: time.sleep(1)
    names={st['id']:(s['name'],st['name']) for s in json.load(urllib.request.urlopen(U+'/speakers')) for st in s['styles']}
    print([(k,v) for k,v in names.items() if v[0] in('もち子さん','九州そら','WhiteCUL','ナースロボ＿タイプＴ','後鬼','冥鳴ひまり','四国めたん')])
    os.makedirs(D+'/audio',exist_ok=True); t=0; out=[]; sc={}
    for i,(who,text,read,sp,gap,scene) in enumerate(L):
        v,into,pit=SP[who]; q=json.load(req(f'/audio_query?speaker={v}&text='+urllib.parse.quote(read or text)))
        q.update(speedScale=float(sp or 1.2),intonationScale=into,pitchScale=pit,volumeScale=1.0,prePhonemeLength=.02,postPhonemeLength=.06,outputSamplingRate=48000,outputStereo=False)
        a=req(f'/synthesis?speaker={v}',json.dumps(q).encode()).read(); f=f'{D}/audio/{i:02d}.wav'; open(f,'wb').write(a); w=wave.open(f); d=w.getnframes()/w.getframerate()
        k=.02/q['speedScale']; mo=[]
        for ap in q['accent_phrases']:
            for m in ap['moras']+([ap['pause_mora']] if ap.get('pause_mora') else []):
                l=((m['consonant_length'] or 0)+m['vowel_length'])/q['speedScale']; mo.append([round(k,3),round(k+l,3),{'N':'n','cl':'n','pau':''}.get(m['vowel'],m['vowel'].lower())]); k+=l
        t+=float(gap)
        if scene not in sc: sc[scene]=round(t-float(gap),3)
        out.append(dict(i=i,who=who,text=text,scene=scene,t=round(t,3),d=round(d,3),mo=mo)); print(i,who,names[v],round(t,2),round(d,2),q['kana']); t+=d
    json.dump(dict(dur=round(t+2.2,2),lines=out,sc=sc),open(D+'/tl.json','w'),ensure_ascii=False)
    print('dur',t+2.2,sc)
finally: p.terminate()
