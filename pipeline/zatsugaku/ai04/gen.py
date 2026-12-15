import json, sys, urllib.request
NOI=' Clear Japanese diction, every word easy to hear. Vocals start immediately at second 0, no instrumental intro, no long instrumental break, short song.'
SONGS={
'kozeni':('Japanese hip hop, laid-back boom bap beat, 85 bpm, male rapper with slow, very clear and punchy enunciation, each syllable on the beat, punchy, comedic.'+NOI,
"""[Verse]
レジの前 財布を 開く
ぴったり 出したい この 小銭
十円 五円 一円 一円
うしろの 列が 伸びていく

[Chorus]
ぴったり！ ぴったり！ 出したい！
あと 一円 どこ いった！
ぴったり！ ぴったり！ 出したい！
……やっぱり カードで
"""),
'futon':('Japanese ondo festival song, bon odori, taiko drums, shamisen, hand claps, cheerful male and female chorus shouting kakegoe, 120 bpm, fun.'+NOI,
"""[Verse]
朝だ 朝だよ 目覚ましが 鳴る
ふとんの 外は 北極だ
あと 五分だけ あと 五分だけ
スヌーズ 押して ハイ もう一回

[Chorus]
出られない！ 出られない！ ふとんから 出られない！
ソレ ヨイヨイ ぬくぬく ヨイヨイ
出られない！ 出られない！ ふとんから 出られない！
気づけば もう お昼です
"""),
}
k=sys.argv[1]; v=sys.argv[2]; style,lyr=SONGS[k]
req=urllib.request.Request('https://fal.run/fal-ai/minimax-music/v2',data=json.dumps({'prompt':style,'lyrics_prompt':lyr}).encode(),headers={'Content-Type':'application/json','Authorization':'Key proxy-injected'})
r=json.loads(urllib.request.urlopen(req,timeout=600).read()); u=r['audio']['url']; open(f'{k}{v}.mp3','wb').write(urllib.request.urlopen(u,timeout=120).read()); print(k,v,u)
