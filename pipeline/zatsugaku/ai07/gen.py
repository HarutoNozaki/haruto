# 韻ふみラップ「ダイエットは明日から」: 長い韻（母音4〜5個）
# あしたから/なしだから(a-i-a-a-a)、はらった/だった、たべときな/まかせときな(a-e-o-i-a)、たいじゅうけい/らいしゅうへ(a-i-u-u-e)、おいしい/こいしい(o-i-i-i)、のったら/だった
import json, sys, urllib.request
NOI=' Clear Japanese diction, every word easy to hear. Vocals start immediately at second 0, no instrumental intro, no long instrumental break.'
LYR="""[Verse]
今年も 言った ダイエットは 明日から
今夜は 食べるよ 明日は なしだから
ジムの 会費は 毎月 払った
行ったの 最初の 一回 だった

[Chorus]
明日から！ 明日から！ 本気 出すのは 明日から！
今日の 分は 食べときな
明日の 自分に 任せときな

[Verse]
乗らない 体重計
はかるの また 来週へ
夜中の カップ麺 なんで こんなに おいしい
サラダの 次の日 唐揚げ 恋しい

[Chorus]
明日から！ 明日から！ 本気 出すのは 明日から！
今日の 分は 食べときな
明日の 自分に 任せときな

[Outro]
一年後 体重計に 乗ったら
やせてたのは 財布 だった
"""
SONGS={'diet':('Japanese hip hop, 90s boom bap with a head-nodding groove, punchy kick and snare, jazzy piano loop, 92 bpm, male rapper with clear rhythmic flow, rhymes landing on the beat, catchy and fun.'+NOI, LYR)}
k=sys.argv[1]; v=sys.argv[2]; style,lyr=SONGS[k]
req=urllib.request.Request('https://fal.run/fal-ai/minimax-music/v2',data=json.dumps({'prompt':style,'lyrics_prompt':lyr}).encode(),headers={'Content-Type':'application/json','Authorization':'Key proxy-injected'})
r=json.loads(urllib.request.urlopen(req,timeout=600).read()); u=r['audio']['url']; open(f'{k}{v}.mp3','wb').write(urllib.request.urlopen(u,timeout=120).read()); print(k,v,u)
