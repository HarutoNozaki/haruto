# 韻を踏むラップ: 行末の母音をそろえる（まんぱい/しっぱい、おきっぱなし/しかない、いりません/まけません、ダッシュ/ラッシュ、びっくり/ぎっしり）
import json, sys, urllib.request
NOI=' Clear Japanese diction, every word easy to hear, strong emphasis on the rhyming words at the end of each line. Vocals start immediately at second 0, no instrumental intro, no long instrumental break, short song.'
LYR="""[Verse]
買い物かごは もう 満杯
レジで 気づいた 痛恨の 失敗
エコバッグ 玄関に 置きっぱなし
手には 財布と 鍵しか ない

[Chorus]
袋は いりますか？ いりません！
三円 なんかで 負けません！
両手に 抱えて 駐車場 ダッシュ
ころがる 玉ねぎ みかんの ラッシュ

[Outro]
車の トランク 開けたら びっくり
エコバッグ 十枚 ぎっしり
"""
SONGS={'eco':(None,LYR),
'eco_bb':('Japanese hip hop, 90s boom bap with a head-nodding groove, punchy kick and snare, jazzy piano loop, 92 bpm, male rapper with clear rhythmic flow, rhymes landing on the beat, catchy and fun.'+NOI, LYR),
'eco_trap':('Japanese trap, bouncy 808 bass, crisp hi-hat rolls, 140 bpm half-time feel, male rapper with clear, confident, rhythmic flow, rhymes landing on the beat, catchy and fun.'+NOI, LYR),
}
k=sys.argv[1]; v=sys.argv[2]; style,lyr=SONGS[k]
req=urllib.request.Request('https://fal.run/fal-ai/minimax-music/v2',data=json.dumps({'prompt':style,'lyrics_prompt':lyr}).encode(),headers={'Content-Type':'application/json','Authorization':'Key proxy-injected'})
r=json.loads(urllib.request.urlopen(req,timeout=600).read()); u=r['audio']['url']; open(f'{k}{v}.mp3','wb').write(urllib.request.urlopen(u,timeout=120).read()); print(k,v,u)
