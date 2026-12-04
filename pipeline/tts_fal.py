# fal (MiniMax speech-02-hd) でナレーションを作り、VOICEVOX版と同じ l{i}.wav / q{i}.json を書き出す
# 各話フォルダで実行: python3 ../../tts_fal.py Japanese_GentleButler （そのあと bash build.sh）。キーはプロキシが付与。
# usage: python3 tts_fal.py [voice_id] [行番号...]
import json, sys, subprocess, urllib.request, concurrent.futures as cf
VOICE = sys.argv[1] if len(sys.argv) > 1 else 'Japanese_GentleButler'
ONLY = set(map(int, sys.argv[2:]))
lines = [l.strip() for l in open('audio/lines.txt', encoding='utf-8') if l.strip()]
def one(i, t):
    body = {"text": t, "language_boost": "Japanese", "output_format": "url",
            "voice_setting": {"voice_id": VOICE, "speed": 1.05}}
    req = urllib.request.Request('https://fal.run/fal-ai/minimax/speech-02-hd', data=json.dumps(body).encode(),
                                 headers={'Content-Type': 'application/json', 'Authorization': 'Key proxy-injected'})
    url = json.loads(urllib.request.urlopen(req, timeout=180).read())['audio']['url']
    mp3 = f'audio/f{i}.mp3'; open(mp3, 'wb').write(urllib.request.urlopen(url, timeout=120).read())
    # 前後の無音を詰めて 0.05秒ずつ足す / 24kHz mono
    af = 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,adelay=50,apad=pad_dur=0.05'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp3, '-af', af, '-ar', '24000', '-ac', '1', '-sample_fmt', 's16', f'audio/l{i}.wav'], check=True)
    json.dump({'prePhonemeLength': 0.05, 'postPhonemeLength': 0.05, 'accent_phrases': []}, open(f'audio/q{i}.json', 'w'))
    return i
with cf.ThreadPoolExecutor(6) as ex:
    for i in ex.map(lambda a: one(*a), [(i, t) for i, t in enumerate(lines, 1) if not ONLY or i in ONLY]): print(i, end=' ', flush=True)
print('done', VOICE, sum(len(t) for t in lines), 'chars')
