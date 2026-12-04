#!/usr/bin/env python3
"""台本(.md) + 画像フォルダ → VOICEVOX音声 + 字幕つき動画(MP4) を作る。

使い方:
  python3 make_video.py 台本.md 画像フォルダ 出力フォルダ [--title "動画タイトル"]

前提:
  - VOICEVOX エンジンが http://localhost:50021 で動いていること
  - ffmpeg がインストールされていること
  - 台本の書式: 「ずんだもん：セリフ」「四国めたん：セリフ」、背景切り替えは「（画像：ID 説明）」
    画像フォルダに ID.jpg を置く
"""
import argparse, json, os, re, subprocess, urllib.parse, urllib.request, wave
from PIL import Image, ImageDraw, ImageFont

ENGINE = "http://localhost:50021"
W, H, FPS = 1920, 1080, 30
GAP = 0.25  # セリフ間の無音(秒)
SPEAKERS = {
    "ずんだもん": {"id": 3, "color": (88, 178, 70), "speed": 1.15},
    "四国めたん": {"id": 2, "color": (220, 90, 150), "speed": 1.15},
}
FONT = "/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf"
# 読み上げだけ変えたい単語（字幕はそのまま）
READING = {"★": ""}

opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))


def parse(md):
    items, img = [], None
    for line in open(md, encoding="utf-8"):
        line = line.strip()
        m = re.match(r"（画像：(\w+)", line)
        if m:
            img = m.group(1)
            continue
        for name in SPEAKERS:
            if line.startswith(name + "："):
                text = line.split("：", 1)[1].replace("★", "").strip()
                items.append({"speaker": name, "text": text, "image": img})
    return items


def synth(text, sp, path):
    t = text
    for k, v in READING.items():
        t = t.replace(k, v)
    q = opener.open(urllib.request.Request(
        f"{ENGINE}/audio_query?speaker={sp['id']}&text={urllib.parse.quote(t)}", method="POST")).read()
    q = json.loads(q)
    q["speedScale"] = sp["speed"]
    q["postPhonemeLength"] = GAP
    wav = opener.open(urllib.request.Request(
        f"{ENGINE}/synthesis?speaker={sp['id']}", data=json.dumps(q).encode(),
        headers={"Content-Type": "application/json"})).read()
    open(path, "wb").write(wav)
    with wave.open(path) as w:
        return w.getnframes() / w.getframerate()


def wrap(text, n=24):
    lines, cur = [], ""
    for ch in text:
        if len(cur) >= n and ch not in "、。！？」…ー":
            lines.append(cur)
            cur = ""
        cur += ch
    if cur:
        lines.append(cur)
    if len(lines) > 1 and len(lines[-1]) <= 3:  # 最後の行に1〜3文字だけ残らないように
        half = (len(text) + 1) // 2
        lines = [text[:half], text[half:]] if len(lines) == 2 else lines[:-2] + [lines[-2] + lines[-1]]
    return lines


def subtitle_png(item, path, title=None):
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    f = ImageFont.truetype(FONT, 60)
    fn = ImageFont.truetype(FONT, 40)
    lines = wrap(item["text"])
    box_h = 70 * len(lines) + 70
    y0 = H - box_h - 40
    d.rounded_rectangle([80, y0, W - 80, H - 40], 24, fill=(0, 0, 0, 170))
    sp = SPEAKERS[item["speaker"]]
    tw = d.textlength(item["speaker"], font=fn)
    d.rounded_rectangle([110, y0 - 30, 110 + tw + 40, y0 + 30], 14, fill=sp["color"] + (255,))
    d.text((130, y0 - 22), item["speaker"], font=fn, fill="white")
    for i, l in enumerate(lines):
        lw = d.textlength(l, font=f)
        d.text(((W - lw) / 2, y0 + 50 + i * 70), l, font=f, fill="white",
               stroke_width=4, stroke_fill=(0, 0, 0))
    if title:
        ft = ImageFont.truetype(FONT, 84)
        tl = wrap(title, 18)
        for i, l in enumerate(tl):
            lw = d.textlength(l, font=ft)
            d.text(((W - lw) / 2, 90 + i * 110), l, font=ft, fill=(255, 230, 120),
                   stroke_width=8, stroke_fill=(30, 20, 10))
    img.save(path)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("script"); ap.add_argument("images"); ap.add_argument("out")
    ap.add_argument("--title", default=None)
    a = ap.parse_args()
    os.makedirs(f"{a.out}/work", exist_ok=True)
    items = parse(a.script)

    # 1) 音声
    for i, it in enumerate(items):
        p = f"{a.out}/work/{i:03d}.wav"
        it["wav"] = p
        it["dur"] = synth(it["text"], SPEAKERS[it["speaker"]], p)
    print(f"音声: {len(items)}本, 合計 {sum(i['dur'] for i in items)/60:.1f}分", flush=True)

    # 2) 場面ごとのゆっくりズーム用に、場面内の経過時間を計算
    scene_t, scene_total = {}, {}
    for idx, it in enumerate(items):
        key = (it["image"], next(j for j in range(idx, -1, -1)
                                 if j == 0 or items[j - 1]["image"] != it["image"]))
        it["scene"] = key
        it["t0"] = scene_total.get(key, 0.0)
        scene_total[key] = it["t0"] + it["dur"]

    # 3) セリフごとのクリップ
    clips = []
    for i, it in enumerate(items):
        sub = f"{a.out}/work/{i:03d}.png"
        subtitle_png(it, sub, a.title if i < 2 else None)
        total = scene_total[it["scene"]]
        zexpr = f"1+0.06*({it['t0']:.3f}+on/{FPS})/{total:.3f}"
        clip = f"{a.out}/work/{i:03d}.mp4"
        frames = int(round(it["dur"] * FPS)) + 1
        subprocess.run([
            "ffmpeg", "-y", "-loglevel", "error",
            "-loop", "1", "-i", f"{a.images}/{it['image']}.jpg",
            "-i", sub, "-i", it["wav"],
            "-filter_complex",
            f"[0]scale=3840:2160,zoompan=z='{zexpr}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={W}x{H}:fps={FPS}[bg];"
            f"[bg][1]overlay=0:0,format=yuv420p[v]",
            "-map", "[v]", "-map", "2:a", "-t", f"{it['dur']:.3f}",
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
            "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "2", clip], check=True)
        clips.append(clip)
        print(f"clip {i+1}/{len(items)}", flush=True)

    # 4) 連結
    lst = f"{a.out}/work/list.txt"
    open(lst, "w").write("".join(f"file '{os.path.abspath(c)}'\n" for c in clips))
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0",
                    "-i", lst, "-c", "copy", "-movflags", "+faststart", f"{a.out}/video.mp4"], check=True)

    # 5) YouTube用の字幕ファイル(SRT)
    def ts(s):
        return f"{int(s//3600):02d}:{int(s%3600//60):02d}:{int(s%60):02d},{int(s*1000%1000):03d}"
    t, srt = 0.0, []
    for i, it in enumerate(items):
        srt.append(f"{i+1}\n{ts(t)} --> {ts(t+it['dur']-GAP)}\n{it['text']}\n")
        t += it["dur"]
    open(f"{a.out}/subtitles.srt", "w", encoding="utf-8").write("\n".join(srt))
    print(f"完成: {a.out}/video.mp4 ({t/60:.1f}分)")


if __name__ == "__main__":
    main()
