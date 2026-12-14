import json, sys, urllib.request
L="""[Verse]
からあげ レモン かける？ かけない？
カチ カチ チク タク 待てない 待てない
ポテトに ケチャップ ちょい足し 天才
ぜんぶ たべたら ごちそうさま！

[Chorus]
パッパ パラッパ はらぺこ ビート
もぐ もぐ ノリ ノリ とまらない
パッパ パラッパ はらぺこ ビート
おかわり いっちょう ハイ！ハイ！ハイ！
"""
def run(model, body, out):
    req=urllib.request.Request('https://fal.run/'+model,data=json.dumps(body).encode(),headers={'Content-Type':'application/json','Authorization':'Key proxy-injected'})
    try: r=json.loads(urllib.request.urlopen(req,timeout=600).read())
    except urllib.error.HTTPError as e: print(model,e.code,e.read()[:400]); return
    u=(r.get('audio') or {}).get('url') or r.get('audio_url'); print(out,u)
    if u: open(out,'wb').write(urllib.request.urlopen(u,timeout=120).read())
which=sys.argv[1]
if which=='m1': run('fal-ai/minimax-music/v2',{'prompt':'Japanese city pop funk, groovy slap bass, tight drums, 112 bpm, cute energetic female vocal, very catchy hook, rhythmic','lyrics_prompt':L},'m1_citypop.mp3')
if which=='m2': run('fal-ai/minimax-music/v2',{'prompt':'Japanese hyperpop EDM, 150 bpm, bouncy synth, punchy kick, playful female vocal with tight rhythmic phrasing, catchy chant','lyrics_prompt':L},'m2_hyperpop.mp3')
if which=='a1': run('fal-ai/ace-step',{'tags':'j-pop, funk, groovy bass, female vocal, 118 bpm, catchy, rhythmic','lyrics':L,'duration':50},'a1_funk.wav')
if which=='a2': run('fal-ai/ace-step',{'tags':'japanese rap, boom bap, 95 bpm, rhythmic flow, playful male vocal, punchy drums','lyrics':L,'duration':50},'a2_rap.wav')
