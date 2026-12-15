# 韻ふみラップ 40〜50秒版「大掃除」: まんたん/ばんたん、まんが/なんかんだ、とまらない/おわらない、ちゃった/ちゃった、まっくら/さっぱり、だけ/だけ
import json, sys, urllib.request
NOI=' Clear Japanese diction, every word easy to hear, strong emphasis on the rhyming words at the end of each line. Vocals start immediately at second 0, no instrumental intro, no long instrumental break.'
LYR="""[Verse]
今日は 大掃除 気合い 満タン
ゴミ袋 マスク 準備 万端
押し入れ 開けたら 出てきた 漫画
一巻 だけって 言ったのに 何巻だ？
ページを めくる 手が 止まらない
部屋の 掃除は なにも 終わらない

[Chorus]
大掃除！ 大掃除！ 目指せ ピッカピカ
気づけば 部屋は ぐっちゃぐちゃ

[Verse]
次は 昔の アルバム 開いちゃった
昔の 髪型 笑っちゃった
窓の 外は もう 真っ暗
片付け 進んだ？ さっぱり

[Chorus]
大掃除！ 大掃除！ 目指せ ピッカピカ
気づけば 部屋は ぐっちゃぐちゃ

[Outro]
結局 捨てたの ひとつ だけ
大掃除 する 気持ち だけ
"""
SONGS={'souji':('Japanese hip hop, 90s boom bap with a head-nodding groove, punchy kick and snare, jazzy piano loop, 88 bpm, male rapper with slow, very clear and punchy enunciation, each syllable on the beat, relaxed flow, rhymes landing on the beat, catchy and fun.'+NOI, LYR)}
k=sys.argv[1]; v=sys.argv[2]; style,lyr=SONGS[k]
req=urllib.request.Request('https://fal.run/fal-ai/minimax-music/v2',data=json.dumps({'prompt':style,'lyrics_prompt':lyr}).encode(),headers={'Content-Type':'application/json','Authorization':'Key proxy-injected'})
r=json.loads(urllib.request.urlopen(req,timeout=600).read()); u=r['audio']['url']; open(f'{k}{v}.mp3','wb').write(urllib.request.urlopen(u,timeout=120).read()); print(k,v,u)
