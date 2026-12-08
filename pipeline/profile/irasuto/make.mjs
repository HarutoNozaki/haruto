// いらすと小劇場 アイコン(800)・バナー(2560x1440)  node make.mjs
import fs from 'node:fs';
import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas';
const F = new URL('../../fonts/', import.meta.url).pathname;
GlobalFonts.registerFromPath(F + 'DelaGothicOne-Regular.ttf', 'Dela'); GlobalFonts.registerFromPath(F + 'ZenMaruGothic-Bold.ttf', 'ZenMaru');
const img = n => loadImage(new URL(`../../sukatto/img/${n}.png`, import.meta.url).pathname);
function curtain(c, W, H, top) {
  const g = c.createRadialGradient(W / 2, H * 0.55, 10, W / 2, H * 0.55, W * 0.7); g.addColorStop(0, '#fff6d8'); g.addColorStop(1, '#ffd36b'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const side = (x0, dir) => { const n = 5, w = W * 0.13; for (let i = 0; i < n; i++) { const x = x0 + dir * i * w / n; const gg = c.createLinearGradient(x, 0, x + dir * w / n, 0); gg.addColorStop(0, '#a50d1c'); gg.addColorStop(0.5, '#e0283a'); gg.addColorStop(1, '#a50d1c'); c.fillStyle = gg; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + dir * w / n, 0); c.quadraticCurveTo(x + dir * w / n * 1.2, H * 0.6, x + dir * w / n * 0.6, H); c.lineTo(x - dir * w / n * 0.2, H); c.closePath(); c.fill(); } };
  side(0, 1); side(W, -1);
  c.fillStyle = '#c8102e'; c.fillRect(0, 0, W, top); for (let x = 0; x < W; x += top * 0.9) { c.beginPath(); c.arc(x + top * 0.45, top, top * 0.45, 0, Math.PI); c.fill(); }
  c.fillStyle = '#ffd23f'; c.fillRect(0, top * 0.82, W, top * 0.12);
}
function T(c, s, x, y, sz, fill, st = '#111', sw = 0.22, font = 'Dela') { c.font = `${sz}px ${font}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round'; c.lineWidth = sz * sw; c.strokeStyle = st; c.strokeText(s, x, y); c.fillStyle = fill; c.fillText(s, x, y); }
const fit = (c, im, cx, by, h) => { const k = h / im.height; c.drawImage(im, cx - im.width * k / 2, by - im.height * k, im.width * k, im.height * k); };
// アイコン（文字だけ・オリジナル）
{ const W = 800, c0 = createCanvas(W, W), c = c0.getContext('2d'); curtain(c, W, W, 110);
  T(c, 'いらすと', W / 2, 330, 150, '#fff', '#c8102e', 0.24); T(c, '小劇場', W / 2, 520, 190, '#ffe14d', '#111', 0.22);
  fs.writeFileSync('icon.png', c0.toBuffer('image/png')); }
// バナー（安全範囲 1546x423 中央）
{ const W = 2560, H = 1440, c0 = createCanvas(W, H), c = c0.getContext('2d'); curtain(c, W, H, 160);
  const cy = H / 2; // 安全範囲 y 508〜931
  fit(c, await img('jii_laugh'), 620, 925, 300); fit(c, await img('me_guts'), 790, 930, 340); fit(c, await img('boss_gekido'), 1800, 930, 330); fit(c, await img('sakura'), 1960, 930, 320);
  T(c, 'いらすと小劇場', W / 2, 650, 122, '#fff', '#c8102e', 0.22);
  c.fillStyle = 'rgba(0,0,0,0.75)'; c.beginPath(); c.roundRect(W / 2 - 440, 740, 880, 72, 36); c.fill(); T(c, 'ちょっと笑える話・スカッとする話を毎日！', W / 2, 777, 40, '#ffe14d', '#111', 0, 'ZenMaru');
  c.font = '22px ZenMaru'; c.textAlign = 'center'; c.fillStyle = '#7a0010'; c.fillText('イラスト：いらすとや', W / 2, 900);
  fs.writeFileSync('banner.png', c0.toBuffer('image/png')); }
