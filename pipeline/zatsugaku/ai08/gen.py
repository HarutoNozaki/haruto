# ラップ「ダイエットは明日から」合いの手版: サビから始める・かけ合い（カッコ内＝みんなの合いの手）・45秒前後
import json, sys, urllib.request
NOI=' Clear Japanese diction, every word easy to hear. Vocals start immediately at second 0 with the chorus, no instrumental intro, no long instrumental break, total length about 45 seconds.'
LYR="""[Chorus]
明日から（明日から！）
明日から（明日から！）
本気 出すのは（せーの！）明日から！
今日の 分は 食べときな（食べときな！）
明日の 自分に 任せときな（任せときな！）

[Verse]
今夜は 食べるよ 明日は なしだから（ハイ！）
ジムに 毎月 お金を 払った（払った！）
行ったの 最初の 一回 だった（だった！）
乗らない 体重計（見ない！）
はかるの また 来週へ（来週へ！）

[Chorus]
明日から（明日から！）
明日から（明日から！）
本気 出すのは（せーの！）明日から！
今日の 分は 食べときな（食べときな！）
明日の 自分に 任せときな（任せときな！）

[Outro]
一年後 体重計に 乗ったら（どうだ！）
やせてたのは 財布 だった（ペラッ！）
"""
SONGS={'diet':('Japanese hip hop party anthem, bouncy boom bap groove with hand claps, 95 bpm, male lead rapper with clear rhythmic flow, call-and-response with a group of friends shouting the backing vocals in parentheses, catchy chant hook, fun and feel-good.'+NOI, LYR)}
k=sys.argv[1]; v=sys.argv[2]; style,lyr=SONGS[k]
req=urllib.request.Request('https://fal.run/fal-ai/minimax-music/v2',data=json.dumps({'prompt':style,'lyrics_prompt':lyr}).encode(),headers={'Content-Type':'application/json','Authorization':'Key proxy-injected'})
r=json.loads(urllib.request.urlopen(req,timeout=600).read()); u=r['audio']['url']; open(f'{k}{v}.mp3','wb').write(urllib.request.urlopen(u,timeout=120).read()); print(k,v,u)
