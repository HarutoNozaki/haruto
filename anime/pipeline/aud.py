import json, subprocess
jobs = {
 "music.mp3":("fal-ai/elevenlabs/music",{"prompt":"Instrumental cinematic anime film opening score, 30 seconds. 0-11s: delicate solo piano melody with soft celesta sparkles and warm string pad, quiet, nostalgic, night-time, gentle. 11-22s: strings and soft choir swell, building with rising harp arpeggios and gentle timpani rolls, growing sense of wonder. At 22s: a big emotional orchestral hit with cymbal swell and full strings, then 23-30s: triumphant yet bittersweet main theme statement on full orchestra and piano, ending with a sustained shimmering chord. No vocals.","music_length_ms":30000,"force_instrumental":True}),
 "chime.mp3":("fal-ai/elevenlabs/sound-effects/v2",{"text":"Japanese glass wind chime (furin) tinkling softly in a gentle night breeze, quiet, close","duration_seconds":4}),
 "wind.mp3":("fal-ai/elevenlabs/sound-effects/v2",{"text":"Soft night wind on a hilltop by the sea, distant gentle waves, crickets, calm ambience","duration_seconds":12}),
 "sparkle.mp3":("fal-ai/elevenlabs/sound-effects/v2",{"text":"Magical crystalline shimmer rising and swelling into a bright radiant light burst whoosh, fantasy anime sparkle","duration_seconds":4}),
 "vo1.mp3":("fal-ai/elevenlabs/tts/multilingual-v2",{"text":"この街では、星が降る。","voice":"Aria","stability":0.45,"similarity_boost":0.75,"style":0.3}),
 "vo2.mp3":("fal-ai/elevenlabs/tts/multilingual-v2",{"text":"……あの夜、わたしは、星をつかまえた。","voice":"Aria","stability":0.45,"similarity_boost":0.75,"style":0.3}),
}
procs=[(k,subprocess.Popen(["python3","fal.py",m,json.dumps(p),"aud/"+k],stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)) for k,(m,p) in jobs.items()]
for k,p in procs: print(k,p.communicate()[0].strip()[:400],flush=True)
