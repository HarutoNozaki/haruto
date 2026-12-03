// アイキャッチ 1200x630 を作る（ぼかし無し・読みやすい版）
// node eyecatch.mjs <reelフレーム.png> <出力.jpg> '<json: {label, sub, color1, color2, items:[{rank,name}]}>'
import fs from 'node:fs';
import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas';

const F = (p) => new URL(p, import.meta.url).pathname;
GlobalFonts.registerFromPath(F('../../fonts/ZenMaruGothic-Bold.ttf'), 'Maru');
GlobalFonts.registerFromPath(F('../reel_kanso/fonts/DelaGothicOne-Regular.ttf'), 'Dela');

const [, , framePath, out, json] = process.argv;
const o = JSON.parse(json);
const W = 1200, H = 630;
const c = createCanvas(W, H), x = c.getContext('2d');

// 背景: 斜めグラデ＋うっすら水玉
const g = x.createLinearGradient(0, 0, W, H);
g.addColorStop(0, o.color1 || '#3b2f4a'); g.addColorStop(1, o.color2 || '#e07a5f');
x.fillStyle = g; x.fillRect(0, 0, W, H);
x.fillStyle = 'rgba(255,255,255,.07)';
for (let yy = 0; yy < H; yy += 30) for (let xx = (yy / 30 % 2) * 15; xx < W; xx += 30) { x.beginPath(); x.arc(xx, yy, 3, 0, 7); x.fill(); }

// 左: リールの1コマ（スマホ風の角丸フレーム）
const img = await loadImage(framePath);
const ph = 570, pw = Math.round(ph * img.width / img.height), px = 60, py = 30;
x.save(); x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 30; x.shadowOffsetY = 10;
x.fillStyle = '#111'; x.beginPath(); x.roundRect(px - 8, py - 8, pw + 16, ph + 16, 30); x.fill(); x.restore();
x.save(); x.beginPath(); x.roundRect(px, py, pw, ph, 24); x.clip(); x.drawImage(img, px, py, pw, ph); x.restore();
// 再生マーク
x.fillStyle = 'rgba(255,255,255,.9)'; x.beginPath(); x.arc(px + pw / 2, py + ph - 70, 34, 0, 7); x.fill();
x.fillStyle = o.color1 || '#3b2f4a'; x.beginPath(); x.moveTo(px + pw / 2 - 11, py + ph - 88); x.lineTo(px + pw / 2 + 17, py + ph - 70); x.lineTo(px + pw / 2 - 11, py + ph - 52); x.fill();

// 右: テキスト
const L = px + pw + 60, R = W - 50, TW = R - L;
const fit = (t, font, max, size) => { let s = size; do { x.font = `${s}px ${font}`; s -= 2; } while (x.measureText(t).width > max && s > 20); return s + 2; };
x.textBaseline = 'alphabetic';
// ラベル（白い帯）
x.font = '30px Maru'; const tag = o.tag || 'リールで紹介';
const tw = x.measureText(tag).width + 40;
x.fillStyle = '#fff'; x.beginPath(); x.roundRect(L, 70, tw, 52, 26); x.fill();
x.fillStyle = o.color1 || '#3b2f4a'; x.fillText(tag, L + 20, 107);
// 大見出し
let s = fit(o.label, 'Dela', TW, 92);
x.font = `${s}px Dela`; x.lineWidth = 12; x.strokeStyle = 'rgba(0,0,0,.35)'; x.lineJoin = 'round';
x.strokeText(o.label, L, 230); x.fillStyle = '#fff'; x.fillText(o.label, L, 230);
s = fit(o.sub, 'Dela', TW, 64);
x.font = `${s}px Dela`; x.strokeText(o.sub, L, 315); x.fillStyle = '#ffe27a'; x.fillText(o.sub, L, 315);
// 商品チップ（1位→3位）
const MED = { 1: '#d4a017', 2: '#5b8db8', 3: '#c0702f' };
let y = 360;
for (const it of [...o.items].sort((a, b) => a.rank - b.rank)) {
  const t = `${it.rank}位 ${it.name}`;
  const fs2 = fit(t, 'Maru', TW - 40, 34);
  x.font = `${fs2}px Maru`;
  const w = Math.min(TW, x.measureText(t).width + 40);
  x.fillStyle = MED[it.rank] || '#888'; x.beginPath(); x.roundRect(L, y, w, 62, 31); x.fill(); x.lineWidth = 4; x.strokeStyle = '#fff'; x.stroke();
  x.fillStyle = '#fff'; x.fillText(t, L + 20, y + 42);
  y += 78;
}
fs.writeFileSync(out, await c.encode('jpeg', 90));
