# python3 tts.py <話>  … lines.txt → audio/NN.wav と tl.json（時刻・口の形）
import re,json,subprocess,urllib.request,urllib.parse,time,os,wave,sys,numpy as np
D=sys.argv[1]; U='http://127.0.0.1:50021'
L=[l.rstrip('\n').split('|') for l in open(D+'/lines.txt',encoding='utf-8') if l.strip() and l[0]!='#']
SP={'s':(13,1.1,-.0),'j':(12,1.35,0),'n':(3,1.2,0),'e':(11,1.35,.02),'c':(78,1.3,0),'k':(46,1.3,.03)}
if os.path.exists(D+'/voice.json'): SP=json.load(open(D+'/voice.json'))  # 話ごとの声
p=subprocess.Popen(['./run','--host','127.0.0.1'],cwd='/opt/vv/opt/voicevox_engine',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
req=lambda u,b=None:urllib.request.urlopen(urllib.request.Request(U+u,b,{'Content-Type':'application/json'},method='POST'))
def breath(v,txt,ap):
    # 息つぎを自然に: 「、」では止まらず一息で読む。文の切れ目（。！？…）だけ短く止まる。ほんとに間がほしい所は「…」と書く
    runs=re.findall('[、。！？!?…]+',txt.strip('、。！？!?… /「」')); ps=[i for i,x in enumerate(ap) if x.get('pause_mora') and i<len(ap)-1]
    if len(runs)!=len(ps): print('!! 切れ目の数が合わない',txt,len(runs),len(ps))
    keep={}
    for i,r in zip(ps,runs):
        if set(r)<={'、'}: ap[i]['pause_mora']=None
        else: keep[i]=.42 if '…' in r else .24
    ap=json.load(req(f'/mora_data?speaker={v}',json.dumps(ap).encode()))
    for i,x in keep.items(): ap[i]['pause_mora']['vowel_length']=x
    return ap
try:
    for _ in range(90):
        try: urllib.request.urlopen(U+'/version',timeout=1); break
        except Exception: time.sleep(1)
    names={st['id']:(s['name'],st['name']) for s in json.load(urllib.request.urlopen(U+'/speakers')) for st in s['styles']}
    print([(k,v) for k,v in names.items() if v[0] in('もち子さん','九州そら','WhiteCUL','ナースロボ＿タイプＴ','後鬼','冥鳴ひまり','四国めたん')])
    os.makedirs(D+'/audio',exist_ok=True); t=0; out=[]; sc={}
    # 行を足したり消したりして番号がずれても、同じせりふは前の声を使い回す
    pool={}
    for g in os.listdir(D+'/audio'):
        if re.fullmatch(r'\d+\.json',g) and os.path.exists(f'{D}/audio/{g[:-5]}.wav'):
            c=json.load(open(f'{D}/audio/{g}')); pool[c['key']]=(c,open(f'{D}/audio/{g[:-5]}.wav','rb').read())
    for i,(who,text,read,sp,gap,scene,*st) in enumerate(L):
        v,into,pit=SP[who]
        if st and not st[0].endswith('.wav'): v=int(st[0])  # その行だけ声の種類を変える（泣き声など）
        f=f'{D}/audio/{i:02d}.wav'; key=json.dumps([v,into,pit,read or text,sp],ensure_ascii=False); cf=f'{D}/audio/{i:02d}.json'
        if st and st[0].endswith('.wav'):   # 歌など、できている音をそのまま使う行
            a=open(f'{D}/{st[0]}','rb').read(); open(f,'wb').write(a); w=wave.open(f); d=w.getnframes()/w.getframerate(); json.dump(dict(key=st[0],d=round(d,3),mo=[]),open(cf,'w'))
            t+=float(gap); sc.setdefault(scene,round(t-float(gap),3)); out.append(dict(i=i,who=who,text=text,scene=scene,t=round(t,3),d=round(d,3),mo=[])); t+=d; continue
        if key in pool: json.dump(pool[key][0],open(cf,'w')); open(f,'wb').write(pool[key][1])
        if os.path.exists(cf) and json.load(open(cf))['key']==key:   # 前と同じせりふは作り直さない（間だけ直すときは数秒で終わる）
            c=json.load(open(cf)); t+=float(gap); sc.setdefault(scene,round(t-float(gap),3)); out.append(dict(i=i,who=who,text=text,scene=scene,t=round(t,3),d=c['d'],mo=c['mo'])); t+=c['d']; continue
        kana=(read or '')[:1]=='='   # 「=」で始まる読みはカタカナ＋アクセント（'）で書いたもの
        q=json.load(req(f'/audio_query?speaker={v}&text='+urllib.parse.quote('あ' if kana else read or text)))
        if kana: q['accent_phrases']=json.load(req(f'/accent_phrases?speaker={v}&is_kana=true&text='+urllib.parse.quote(read[1:]),b''))
        else: q['accent_phrases']=breath(v,read or text,q['accent_phrases'])
        q.update(speedScale=float(sp or 1.2)*.95,intonationScale=into,pitchScale=pit,volumeScale=1.0,prePhonemeLength=.02,postPhonemeLength=.06,outputSamplingRate=48000,outputStereo=False)
        a=req(f'/synthesis?speaker={v}',json.dumps(q).encode()).read(); open(f,'wb').write(a); w=wave.open(f); d=w.getnframes()/w.getframerate()
        k=.02/q['speedScale']; mo=[]
        for ap in q['accent_phrases']:
            for m in ap['moras']+([ap['pause_mora']] if ap.get('pause_mora') else []):
                l=((m['consonant_length'] or 0)+m['vowel_length'])/q['speedScale']; mo.append([round(k,3),round(k+l,3),{'N':'n','cl':'n','pau':''}.get(m['vowel'],m['vowel'].lower())]); k+=l
        json.dump(dict(key=key,d=round(d,3),mo=mo),open(cf,'w'))
        t+=float(gap)
        if scene not in sc: sc[scene]=round(t-float(gap),3)
        out.append(dict(i=i,who=who,text=text,scene=scene,t=round(t,3),d=round(d,3),mo=mo)); print(i,who,names[v],round(t,2),round(d,2),q['kana'] if not kana else read); t+=d
    json.dump(dict(dur=round(t+2.2,2),lines=out,sc=sc),open(D+'/tl.json','w'),ensure_ascii=False)
    print('dur',t+2.2,sc)
finally: p.terminate()
