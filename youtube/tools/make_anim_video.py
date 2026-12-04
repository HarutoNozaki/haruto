#!/usr/bin/env python3
"""台本(.md) + 画像 → 場面ごとにAIでアニメーション化 → 音声・字幕つき動画(MP4)。

使い方:
  python3 make_anim_video.py 台本.md 画像フォルダ 出力フォルダ motions.json [--title "タイトル"]

motions.json: {"画像ID": "その場面でどう動くかの英語の説明", ...}
前提: VOICEVOX エンジン (localhost:50021)、ffmpeg、fal.run へのアクセス
"""
import argparse, base64, concurrent.futures as cf, json, os, subprocess, sys, urllib.request
sys.path.insert(0, os.path.dirname(__file__))
from make_video import parse, synth, subtitle_png, SPEAKERS, W, H, FPS, GAP

I2V = "fal-ai/kling-video/v2.1/standard/image-to-video"
STYLE = "simple smooth 2D cartoon animation, keep the exact same art style and colors, no text"


def animate(image, prompt, seconds, out):
    if os.path.exists(out):
        return out
    img = "data:image/jpeg;base64," + base64.b64encode(open(image, "rb").read()).decode()
    body = {"prompt": f"{prompt}, {STYLE}", "image_url": img, "duration": "10" if seconds > 5 else "5"}
    for attempt in range(3):
        try:
            r = urllib.request.urlopen(urllib.request.Request(
                f"https://fal.run/{I2V}", data=json.dumps(body).encode(),
                headers={"Content-Type": "application/json", "Authorization": "Key dummy"}), timeout=900)
            urllib.request.urlretrieve(json.load(r)["video"]["url"], out)
            return out
        except Exception as e:
            print(f"retry {image}: {e}", flush=True)
    raise RuntimeError(f"animation failed: {image}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script"); ap.add_argument("images"); ap.add_argument("out"); ap.add_argument("motions")
    ap.add_argument("--title", default=None)
    a = ap.parse_args()
    work = f"{a.out}/work"; os.makedirs(work, exist_ok=True)
    motions = json.load(open(a.motions, encoding="utf-8"))
    items = parse(a.script)

    # 1) 音声
    for i, it in enumerate(items):
        it["wav"] = f"{work}/{i:03d}.wav"
        it["dur"] = synth(it["text"], SPEAKERS[it["speaker"]], it["wav"])

    # 2) 連続する同じ画像を1場面にまとめる
    scenes = []
    for it in items:
        if scenes and scenes[-1]["image"] == it["image"]:
            scenes[-1]["items"].append(it)
        else:
            scenes.append({"image": it["image"], "items": [it]})
    for k, s in enumerate(scenes):
        s["dur"] = sum(i["dur"] for i in s["items"])
        s["anim"] = f"{work}/anim_{k:02d}_{s['image']}.mp4"

    # 3) アニメーション生成（並列）
    with cf.ThreadPoolExecutor(6) as ex:
        list(ex.map(lambda s: animate(f"{a.images}/{s['image']}.jpg",
                                      motions.get(s["image"], "subtle gentle movement"),
                                      s["dur"], s["anim"]), scenes))
    print("アニメーション生成完了", flush=True)

    # 4) 場面ごとに: アニメを音声の長さに合わせる（足りなければ逆再生でつなぐ）＋字幕
    clips = []
    idx = 0
    for k, s in enumerate(scenes):
        subs, wavs, t = [], [], 0.0
        for it in s["items"]:
            p = f"{work}/{idx:03d}.png"
            subtitle_png(it, p, a.title if idx < 2 else None)
            subs.append((p, t, t + it["dur"])); wavs.append(it["wav"])
            t += it["dur"]; idx += 1
        cmd = ["ffmpeg", "-y", "-loglevel", "error", "-i", s["anim"]]
        for p, _, _ in subs:
            cmd += ["-i", p]
        for w in wavs:
            cmd += ["-i", w]
        n = len(subs)
        fc = (f"[0:v]scale={W}:{H},fps={FPS},split[f][r0];[r0]reverse[r];[f][r]concat=n=2:v=1:a=0,"
              f"loop=loop=-1:size=32767,trim=duration={s['dur']:.3f},setpts=PTS-STARTPTS[bg0];")
        for j, (_, t0, t1) in enumerate(subs):
            fc += f"[bg{j}][{j+1}:v]overlay=0:0:enable='between(t,{t0:.3f},{t1:.3f})'[bg{j+1}];"
        fc += "".join(f"[{n+1+j}:a]" for j in range(len(wavs))) + f"concat=n={len(wavs)}:v=0:a=1[a]"
        clip = f"{work}/scene_{k:02d}.mp4"
        cmd += ["-filter_complex", fc, "-map", f"[bg{n}]", "-map", "[a]", "-t", f"{s['dur']:.3f}",
                "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p",
                "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", clip]
        subprocess.run(cmd, check=True)
        clips.append(clip)
        print(f"scene {k+1}/{len(scenes)}", flush=True)

    # 5) 連結＋音量調整
    lst = f"{work}/list.txt"
    open(lst, "w").write("".join(f"file '{os.path.abspath(c)}'\n" for c in clips))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst,
                    "-c:v", "copy", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-c:a", "aac", "-b:a", "192k",
                    "-ar", "48000", "-movflags", "+faststart", f"{a.out}/video.mp4"], check=True)
    print(f"完成: {a.out}/video.mp4 ({sum(s['dur'] for s in scenes):.1f}秒)")


if __name__ == "__main__":
    main()
