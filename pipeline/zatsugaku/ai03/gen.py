import json, sys, urllib.request
NOI=' Vocals start immediately at second 0, no instrumental intro, no long instrumental break, short song.'
SONGS={
'reizouko':('Dramatic Italian-style opera aria sung in Japanese, powerful soprano female vocal, grand orchestra, timpani, overly serious and theatrical, comedic contrast.'+NOI,
"""[Verse]
冷蔵庫の 前に 立つ
なにを 取りに 来たのだろう
開けて 閉めて また 開けて
冷気だけが 顔に しみる

[Chorus]
わすれたー！ なにかをー！ わすれたー！
思い出せない この気持ち
わすれたー！ なにかをー！ わすれたー！
とりあえず プリン 食べる
"""),
'juuden':('Japanese heavy metal, aggressive distorted guitars, double bass drums, 170 bpm, intense male shout vocal, epic and overly serious, comedic.'+NOI,
"""[Verse]
残りの 充電 1パーセント
充電器は 家の中
画面を 暗く 機内モード
祈るしか ない 帰り道

[Chorus]
いちパー！ いちパー！ まだ消えるな！
赤い 電池が 燃えている
いちパー！ いちパー！ まだ消えるな！
充電器 会社に 忘れてた
"""),
'gomi':('Japanese idol pop, super bright and cute, 160 bpm, sparkling synths, energetic girl group vocals with call and response, catchy.'+NOI,
"""[Verse]
朝から ゴミ袋 持って
集積所まで ダッシュした
だれも 出してない 静かな朝
カレンダー 見たら 日曜日

[Chorus]
まちがえた！ まちがえた！
今日は ゴミの日 じゃなかった！
持って 帰る この 袋
カラス だけが 見てた
"""),
}
k=sys.argv[1]; style,lyr=SONGS[k]
req=urllib.request.Request('https://fal.run/fal-ai/minimax-music/v2',data=json.dumps({'prompt':style,'lyrics_prompt':lyr}).encode(),headers={'Content-Type':'application/json','Authorization':'Key proxy-injected'})
r=json.loads(urllib.request.urlopen(req,timeout=600).read()); u=r['audio']['url']; open(k+'.mp3','wb').write(urllib.request.urlopen(u,timeout=120).read()); print(k,u)
