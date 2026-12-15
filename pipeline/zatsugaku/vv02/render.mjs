// ラップ（カラオケ式の歌詞・韻の強調なし）。node render.mjs <song> [frames a0 a1 | still t...]
import fs from 'node:fs';
import { createCanvas, text } from '../../moshimo/flat.mjs';
import { loadImage } from '@napi-rs/canvas';
const W = 1080, H = 1920, FPS = 30, HERE = new URL('.', import.meta.url).pathname, SONG = process.argv[2];
const S = JSON.parse(fs.readFileSync(HERE + SONG + '_score.json'));
const I = {}; for (const n of ['d_before', 'd_gaman', 'd_gym', 'd_cup', 'd_karaage', 'd_salad', 'd_taiju', 'd_snack', 'k_saifu', 'd_crowd']) I[n] = await loadImage(HERE + `../../sukatto/img/${n}.png`);
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), pr = (t, a, b) => cl((t - a) / (b - a));
const eb = t => { t = cl(t); const c1 = 2.4, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const c = createCanvas(W, H), x = c.getContext('2d');
function img(im, cx, cy, h, rot = 0, a = 1) { const w = im.width * h / im.height; x.save(); x.globalAlpha = a; x.translate(cx, cy); x.rotate(rot); x.drawImage(im, -w / 2, -h / 2, w, h); x.restore(); }
const T = (s, X, Y, size, col, ol = '#000', o = {}) => text(x, s, X, Y, { size, color: col, outline: ol, ow: size * 0.16, ...o });
function bg(t, pk) {
  x.fillStyle = '#141018'; x.fillRect(-60, -60, W + 120, H + 120);
  x.save(); x.translate(W / 2, 1330); x.rotate(t * 3.5); for (let i = 0; i < 18; i++) { x.beginPath(); x.arc(0, 0, 430 - i * 15, 0, 7); x.strokeStyle = i % 2 ? '#1f1a24' : '#2a2430'; x.lineWidth = 8; x.stroke(); } x.fillStyle = '#c1121f'; x.beginPath(); x.arc(0, 0, 150, 0, 7); x.fill(); x.fillStyle = '#fff'; x.fillRect(-4, -110, 8, 50); x.restore();
  for (let i = 0; i < 3; i++) { x.strokeStyle = `rgba(255,214,10,${0.18 * pk})`; x.lineWidth = 10; x.beginPath(); x.arc(W / 2, 1330, 470 + i * 60 + pk * 40, 0, 7); x.stroke(); }
  x.globalAlpha = 0.25; for (let r = 0; r < 6; r++) for (let q = -1; q < 9; q++) { x.strokeStyle = '#5a4a66'; x.lineWidth = 3; x.strokeRect(q * 140 + (r % 2) * 70, 120 + r * 70, 140, 70); } x.globalAlpha = 1;
}
function rows(s) { const w = s.split(' '); if (s.length <= 11) return [s.replace(/ /g, ' ')]; let best = 1, bd = 1e9; for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(' '), d = Math.abs(a.length - (s.length - a.length)); if (d < bd) { bd = d; best = i; } } return [w.slice(0, best).join(' '), w.slice(best).join(' ')]; }
function karaoke(L, t) { // 左から黄色に色づく（行全体で一定の速さ）
  const R = rows(L.s), size0 = 104; const k = eb(pr(t, L.t, L.t + 0.18)); const tot = R.reduce((a, r) => a + r.length, 0);
  let done = 0; const p = pr(t, L.t + 0.05, Math.min(L.e, L.ct) - 0.15) * tot;
  R.forEach((r, i) => { x.font = `700 ${size0}px ZenMaru`; let w = x.measureText(r).width, sz = w > W - 90 ? size0 * (W - 90) / w : size0; x.font = `700 ${sz}px ZenMaru`; w = x.measureText(r).width;
    const y = 560 + (R.length === 1 ? 70 : i * 150), left = W / 2 - w / 2, fr = cl((p - done) / r.length); done += r.length;
    x.save(); x.globalAlpha = k; x.translate(0, (1 - k) * 40);
    T(r, left, y, sz, '#fff', '#000', { align: 'left' });
    if (fr > 0) { x.save(); x.beginPath(); x.rect(left - 20, y - sz, (w + 20) * fr + 20, sz * 2); x.clip(); T(r, left, y, sz, '#ffd60a', '#000', { align: 'left' }); x.restore(); }
    x.restore(); });
}
function call(L, t) { // 合いの手: みんなの声をふきだしでポンと出す
  if (t < L.ct) return; const u = eb(pr(t, L.ct, L.ct + 0.18)); const y = 880; x.save(); x.translate(W / 2 + 160, y); x.rotate(0.06); x.scale(u, u);
  x.font = '700 92px ZenMaru'; const w = x.measureText(L.call).width + 90; x.fillStyle = '#ff5d8f'; x.strokeStyle = '#000'; x.lineWidth = 8;
  x.beginPath(); x.roundRect(-w / 2, -75, w, 150, 75); x.fill(); x.stroke(); x.beginPath(); x.moveTo(-w / 2 + 60, 60); x.lineTo(-w / 2 + 20, 120); x.lineTo(-w / 2 + 120, 70); x.fill();
  text(x, L.call, 0, 0, { size: 92, color: '#fff', outline: '#000', ow: 12 }); x.restore(); }
function pic(L, t, pk) { const k = eb(pr(t, L.t, L.t + 0.3)), cy = 1330, b = 1 + 0.06 * pk;
  switch (L.img) {
    case 'before': img(I.d_before, W / 2, cy, 560 * k * b); break;
    case 'snack': img(I.d_snack, W / 2, cy, 540 * k * b); break;
    case 'gym': img(I.d_gym, W / 2, cy, 480 * k * b); T('¥', W / 2 + 300, cy - 220, 110, '#ffd60a'); break;
    case 'gym1': img(I.d_gym, W / 2, cy, 480 * b, 0, 0.6); T('1回', W / 2, cy, 170 * eb(pr(t, L.t + 1.3, L.t + 1.6)), '#ff5d8f'); break;
    case 'crowd': img(I.d_crowd, W / 2, cy, 520 * b); break;
    case 'asu': { const n = ['明日', '明日', '明日']; for (let i = 0; i < 3; i++) { const u = eb(pr(t, L.t + i * 1.1, L.t + i * 1.1 + 0.25)); if (u <= 0) continue; T('明日から', W / 2, 1150 + i * 200, 110 * u, i === 2 ? '#ffd60a' : '#fff', '#000', { rot: i % 2 ? 0.05 : -0.05 }); } break; }
    case 'gaman': img(I.d_gaman, W / 2, cy, 540 * k * b); break;
    case 'taiju': img(I.d_taiju, W / 2, cy, 560 * k * b, 0, 1); T('見ない', W / 2 + 280, cy - 260, 90, '#4cc9f0'); break;
    case 'cup': img(I.d_cup, W / 2, cy, 460 * k * b); T('AM 1:00', W / 2, cy + 300, 80, '#4cc9f0'); break;
    case 'karaage': img(I.d_salad, W / 2 - 220, cy, 300, 0, 0.5); img(I.d_karaage, W / 2 + 160, cy, 420 * k * b); break;
    case 'taiju2': img(I.d_taiju, W / 2, cy, 560 * k * b); T('1年後', W / 2 - 280, cy - 260, 90, '#fff'); break;
    case 'saifu': { const u = eb(pr(t, S.punch, S.punch + 0.3)); img(I.k_saifu, W / 2, cy, 460 * (t > S.punch ? 0.5 + 0.5 * (1 - u * 0.4) : 1), t > S.punch ? Math.sin(t * 30) * 0.05 : 0); if (t > S.punch) T('ペラッ', W / 2 + 270, cy - 240, 100 * u, '#ffd60a'); break; }
  } }
function frame(t) {
  const L = [...S.lines].reverse().find(l => t >= l.t) || S.lines[0];
  const on = S.onsets.filter(o => o <= t).pop() ?? -9; const pk = Math.max(0, 1 - (t - on) / 0.16);
  const ps = t >= S.punch ? Math.max(0, 1 - (t - S.punch) / 0.35) : 0;
  x.save(); x.translate(Math.sin(t * 93) * ps * 22, Math.cos(t * 71) * ps * 22 + pk * 5);
  bg(t, pk);
  if (t < S.end) { karaoke(L, t); pic(L, t, pk); call(L, t); }
  else { const kk = eb(pr(t, S.end, S.end + 0.4)); x.save(); x.translate(W / 2, 680); x.scale(kk, kk); T(S.endtxt[0], 0, -70, 84, '#fff'); T(S.endtxt[1], 0, 50, 110, '#ffd60a'); x.restore(); img(I.d_before, W / 2, 1330, 520); }
  x.restore();
  if (t < 2.4) { const a = 1 - pr(t, 2.1, 2.4); x.globalAlpha = a; x.fillStyle = '#ffd60a'; x.beginPath(); x.roundRect(60, 200, W - 120, 220, 30); x.fill(); x.lineWidth = 8; x.strokeStyle = '#000'; x.stroke(); T(S.hook[0], W / 2, 270, 78, '#111', null, { ow: 0 }); T(S.hook[1], W / 2, 365, 66, '#c1121f', null, { ow: 0 }); x.globalAlpha = 1; }
  if (t > S.punch && t < S.punch + 0.1) { x.fillStyle = 'rgba(255,255,255,0.5)'; x.fillRect(0, 0, W, H); }
}
const mode = process.argv[3] || 'frames';
if (mode === 'still') { for (const ts of process.argv.slice(4)) { frame(+ts); fs.writeFileSync(HERE + `still_${ts}.png`, c.toBuffer('image/png')); } }
else { const N = Math.ceil(S.duration * FPS), a0 = +(process.argv[4] || 0), a1 = Math.min(N, +(process.argv[5] || N)); for (let i = a0; i < a1; i++) { frame(i / FPS); fs.writeSync(1, x.getImageData(0, 0, W, H).data); } }
