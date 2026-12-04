#!/usr/bin/env python3
"""セリフなし（効果音＋BGMだけ）のアニメ動画を組み立てる。

使い方:
  python3 make_silent_video.py 作業フォルダ "タイトル" "English Title" --music-split 4,8

作業フォルダに必要なもの:
  sfx/s01.mp4 ... : 効果音つきの各場面アニメ（5秒）
  music/m1.wav, m2.wav, m3.wav : 前半・中盤・後半のBGM
--music-split: BGMを切り替える場面番号（0始まり）。例 4,8 → 場面1-4がm1、5-8がm2、残りがm3
"""
import argparse, glob, os, subprocess
from PIL import Image, ImageDraw, ImageFont

FONT = "/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf"
D, X, END = 5.0, 0.5, 2.5  # 1場面の長さ、場面転換のフェード、最後の余韻


def card(path, big, small):
    im = Image.new("RGBA", (1920, 1080), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for txt, size, y, col in [(big, 140, 60, (255, 230, 90)), (small, 72, 225, (255, 255, 255))]:
        f = ImageFont.truetype(FONT, size); w = d.textlength(txt, font=f)
        d.text(((1920 - w) / 2, y), txt, font=f, fill=col, stroke_width=12, stroke_fill=(40, 25, 10))
    im.save(path)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("dir"); ap.add_argument("title"); ap.add_argument("title_en")
    ap.add_argument("--music-split", default="4,8")
    a = ap.parse_args()
    os.chdir(a.dir)
    clips = sorted(glob.glob("sfx/s*.mp4")); N = len(clips)
    card("title.png", a.title, a.title_en); card("end.png", "おしまい", "The End")
    s1, s2 = [int(x) for x in a.music_split.split(",")]
    total = N * D - (N - 1) * X + END
    t1, t2 = s1 * (D - X), s2 * (D - X)

    ins = []
    for c in clips: ins += ["-i", c]
    ins += ["-i", "music/m1.wav", "-i", "music/m2.wav", "-i", "music/m3.wav",
            "-loop", "1", "-i", "title.png", "-loop", "1", "-i", "end.png"]
    fc = ""
    for i in range(N):
        last = i == N - 1
        fc += (f"[{i}:v]scale=1920:1080,fps=30,format=yuv420p,trim=0:{D},setpts=PTS-STARTPTS"
               + (f",tpad=stop_mode=clone:stop_duration={END}" if last else "") + f"[v{i}];")
        fc += (f"[{i}:a]atrim=0:{D},asetpts=PTS-STARTPTS,aresample=48000"
               + (f",apad=pad_dur={END}" if last else "") + f"[a{i}];")
    pv, pa = "v0", "a0"
    for i in range(1, N):
        fc += f"[{pv}][v{i}]xfade=transition=fade:duration={X}:offset={i*(D-X)}[x{i}];"
        fc += f"[{pa}][a{i}]acrossfade=d={X}[y{i}];"
        pv, pa = f"x{i}", f"y{i}"
    fc += f"[{N}:a]aresample=48000,atrim=0:{t1+1},afade=t=out:st={t1}:d=1[m1];"
    fc += (f"[{N+1}:a]aresample=48000,atrim=0:{t2-t1+1},afade=t=in:d=1,afade=t=out:st={t2-t1}:d=1,"
           f"adelay={int(t1*1000)}|{int(t1*1000)}[m2];")
    fc += (f"[{N+2}:a]aresample=48000,atrim=0:{total-t2},afade=t=in:d=1,afade=t=out:st={total-t2-2}:d=2,"
           f"adelay={int(t2*1000)}|{int(t2*1000)}[m3];")
    fc += "[m1][m2][m3]amix=inputs=3:normalize=0,volume=0.35[mus];"
    fc += f"[{pa}][mus]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[aout];"
    fc += f"[{N+3}:v]trim=0:5,format=rgba,fade=t=in:st=0.3:d=0.7:alpha=1,fade=t=out:st=3.2:d=0.8:alpha=1[ti];"
    fc += f"[{N+4}:v]format=rgba,trim=0:{total},fade=t=in:st={total-END-0.5}:d=0.8:alpha=1[en];"
    fc += f"[{pv}][ti]overlay=0:0:enable='between(t,0,4)'[o1];"
    fc += f"[o1][en]overlay=0:0:enable='gte(t,{total-END-0.5})'[vout]"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error"] + ins +
                   ["-filter_complex", fc, "-map", "[vout]", "-map", "[aout]", "-t", f"{total}",
                    "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
                    "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", "video.mp4"],
                   check=True)
    print(f"完成: {a.dir}/video.mp4 ({total:.1f}秒)")


if __name__ == "__main__":
    main()
