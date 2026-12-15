import json, sys, urllib.request
SONGS={
'kutsushita':('Japanese enka power ballad, extremely dramatic and overly serious, emotional male vocal with heavy vibrato, sweeping orchestral strings, taiko drums, shakuhachi, slow 72 bpm, comedic contrast',
"""[Intro]
あれは… 月曜の 朝だった

[Verse]
洗濯機から 出てきたのは
右の靴下 ただひとつ
左は どこへ 消えたのか
ドラムの奥か 異世界か

[Chorus]
くつしたー！ かたほうー！ どこ いったー！
おまえが いないと 歩けない
くつしたー！ かたほうー！ どこ いったー！
今日も ちがう色で 出勤だ
"""),
'kaigi':('Japanese eurobeat para para, 156 bpm, hyper energetic, tight rhythmic chanting, male and female vocals, sharp synth stabs, catchy and silly',
"""[Verse]
月曜 朝イチ 会議です
議題は 次の 会議の日程
決まらないので 会議です
会議の ための 会議です

[Chorus]
かいぎ かいぎ かいぎ かいぎ
会議の ための 会議！
かいぎ かいぎ かいぎ かいぎ
定時は とっくに 過ぎてます

[Outro]
最後の議題は… 会議を 減らそう！
"""),
}
k=sys.argv[1]; style,lyr=SONGS[k]
req=urllib.request.Request('https://fal.run/fal-ai/minimax-music/v2',data=json.dumps({'prompt':style,'lyrics_prompt':lyr}).encode(),headers={'Content-Type':'application/json','Authorization':'Key proxy-injected'})
r=json.loads(urllib.request.urlopen(req,timeout=600).read()); u=r['audio']['url']; open(k+'.mp3','wb').write(urllib.request.urlopen(u,timeout=120).read()); print(k,u)
