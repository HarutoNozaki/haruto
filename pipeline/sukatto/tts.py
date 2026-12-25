import json,urllib.request,urllib.parse,wave,os
H='http://127.0.0.1:50021'; FIX={'3億':'さんおく','月80時間':'つきはちじゅうじかん','暖房':'だんぼう','戸じまり':'とじまり','64番':'ろくじゅうよんばん','64個':'ろくじゅうよんこ','2、3人':'に、さんにん','一人席':'ひとりせき','満席':'まんせき','3年分':'さんねんぶん','4回目':'よんかいめ','豆から':'まめから','お米目当て':'おこめめあて','金型':'かながた','施主':'せしゅ','御社':'おんしゃ','1社':'いっしゃ','下請け':'したうけ','1割':'いちわり','解任':'かいにん','単価':'たんか','元請け':'もとうけ','3キロ':'さんキロ','お義母さん':'おかあさん','姑':'しゅうとめ','輪番':'りんばん','監事':'かんじ','他':'ほか','お義父さん':'おとうさん','置き配':'おきはい','前髪':'まえがみ','大掃除':'おおそうじ','市場':'いちば','お義母さん':'おかあさん','替え玉':'かえだま','品出し':'しなだし','刷れない':'すれない','張り紙':'はりがみ','総務':'そうむ','わしのおごり':'わしのおごり','3割':'さんわり','黒田':'くろだ','日曜':'にちよう','35%':'さんじゅうごパーセント','手当':'てあて','1年':'いちねん','本人':'ほんにん','有給':'ゆうきゅう','2年':'にねん','5日':'いつか','20日':'はつか','原則':'げんそく','を出せ':'をだせ','3品':'さんぴん'}
L=[l.rstrip('\n').split('|') for l in open('lines.txt',encoding='utf-8') if l.strip()]
out=[]
for i,(img,spk,txt,tel,*fx) in enumerate(L):
  t=txt
  for a,b in FIX.items(): t=t.replace(a,b)
  t=t.replace('ｗ','').replace('ｗ','')  # 12/15 ｗ が「ダブリュー」と読まれていたのを止める
  q=json.loads(urllib.request.urlopen(urllib.request.Request(H+'/audio_query?speaker=%s&text=%s'%(spk,urllib.parse.quote(t)),method='POST')).read())
  q['speedScale']=float(os.environ.get('SPEED','1.18')); q['pauseLengthScale']=float(os.environ.get('PAUSE','1')); q['prePhonemeLength']=0.05; q['postPhonemeLength']=0.08
  if spk in('13','12'): q['intonationScale']=1.3
  w=urllib.request.urlopen(urllib.request.Request(H+'/synthesis?speaker=%s'%spk,data=json.dumps(q).encode(),headers={'Content-Type':'application/json'})).read()
  p='audio/l%02d.wav'%i; open(p,'wb').write(w)
  with wave.open(p) as f: d=f.getnframes()/f.getframerate()
  _h=[x for x in (fx[0] if fx else '').split(';') if x.startswith('hold=')]
  if _h:  # hold=秒: セリフのあとに無音の間を足す（オチの前のため）
    with wave.open(p) as f: prm=f.getparams(); fr=f.readframes(f.getnframes())
    fr+=b'\x00'*int(float(_h[0][5:])*prm.framerate)*prm.sampwidth*prm.nchannels
    with wave.open(p,'wb') as f: f.setparams(prm); f.writeframes(fr)
    d=len(fr)/(prm.sampwidth*prm.nchannels)/prm.framerate
  out.append(dict(img=img,spk=spk,text=txt,tel=tel.replace('\\n','\n'),dur=d,fxs=fx[0] if fx else ''))
json.dump(out,open('audio/lines.json','w'),ensure_ascii=False,indent=1)
print(sum(o['dur'] for o in out))
