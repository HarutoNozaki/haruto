// 韻ふみラップ「大掃除」（ai05 の型）: 歌詞が主役のモーション文字。韻の部分は同じ色でバン！と出し、前の行（韻の相方）を上に残す
import fs from 'node:fs';
import { createCanvas, text } from '../../moshimo/flat.mjs';
import { loadImage } from '@napi-rs/canvas';
const W = 1080, H = 1920, FPS = 30, HERE = new URL('.', import.meta.url).pathname;
const S = JSON.parse(fs.readFileSync(HERE + 'souji_score.json'));
const I = {}; for (const n of ['o_dougu', 'o_dansyari', 'o_read', 'o_album', 'o_kitanai', 'o_yoru', 'o_manga']) I[n] = await loadImage(HERE + `../../sukatto/img/${n}.png`);
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), pr = (t, a, b) => cl((t - a) / (b - a));
const eb = t => { t = cl(t); const c1 = 2.4, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const c = createCanvas(W, H), x = c.getContext('2d');
const COL = ['#ffd60a', '#4cc9f0', '#ff5d8f', '#80ed99', '#ff9f1c'];
function img(im, cx, cy, h, rot = 0, a = 1) { const w = im.width * h / im.height; x.save(); x.globalAlpha = a; x.translate(cx, cy); x.rotate(rot); x.drawImage(im, -w / 2, -h / 2, w, h); x.restore(); }
const T = (s, X, Y, size, col, ol = '#000', o = {}) => text(x, s, X, Y, { size, color: col, outline: ol, ow: size * 0.16, ...o });
function bg(t, pk) {
  x.fillStyle = '#141018'; x.fillRect(-60, -60, W + 120, H + 120);
  // record
  x.save(); x.translate(W / 2, 1330); x.rotate(t * 3.5); for (let i = 0; i < 18; i++) { x.beginPath(); x.arc(0, 0, 430 - i * 15, 0, 7); x.strokeStyle = i % 2 ? '#1f1a24' : '#2a2430'; x.lineWidth = 8; x.stroke(); } x.fillStyle = '#c1121f'; x.beginPath(); x.arc(0, 0, 150, 0, 7); x.fill(); x.fillStyle = '#fff'; x.fillRect(-4, -110, 8, 50); x.restore();
  // speaker pulse rings
  for (let i = 0; i < 3; i++) { x.strokeStyle = `rgba(255,214,10,${0.18 * pk})`; x.lineWidth = 10; x.beginPath(); x.arc(W / 2, 1330, 470 + i * 60 + pk * 40, 0, 7); x.stroke(); }
  // graffiti bricks top
  x.globalAlpha = 0.25; for (let r = 0; r < 6; r++) for (let q = -1; q < 9; q++) { x.strokeStyle = '#5a4a66'; x.lineWidth = 3; x.strokeRect(q * 140 + (r % 2) * 70, 120 + r * 70, 140, 70); } x.globalAlpha = 1;
}
function fit(str, size, maxw) { x.font = `700 ${size}px ZenMaru`; const w = x.measureText(str).width; return w > maxw ? size * maxw / w : size; }
function lineTxt(L, t, y, big, dim) { // 1段目=前半、2段目=韻（大きく・色付き・時刻でポップ）
  const al = dim ? 0.5 : 1, sa = fit(L.a.trim(), big * 0.55, W - 100), sr = fit(L.r.trim(), big, W - 120);
  T(L.a.trim(), W / 2, y, sa, '#fff', '#000', { alpha: al });
  const on = t >= L.rt, k = dim ? 1 : eb(pr(t, L.rt, L.rt + 0.22)), sc = on ? (dim ? 1 : 1 + 0.4 * (1 - k)) : 0.85;
  x.save(); x.translate(W / 2, y + big * 0.95); x.scale(sc, sc); x.rotate(on && !dim ? -0.04 : 0);
  T(L.r.trim(), 0, 0, sr, on ? COL[L.c] : '#fff', '#000', { alpha: on ? al : 0.25 }); x.restore();
  if (on && !dim) { const u = pr(t, L.rt, L.rt + 0.5); x.strokeStyle = COL[L.c]; x.globalAlpha = 1 - u; x.lineWidth = 10; x.beginPath(); x.ellipse(W / 2, y + big * 0.95, 380 + u * 120, big * 0.7 + u * 50, 0, 0, 7); x.stroke(); x.globalAlpha = 1; }
}
function pic(L, t, pk) { const k = eb(pr(t, L.t, L.t + 0.3)), cy = 1330, b = 1 + 0.06 * pk;
  switch (L.img) {
    case 'dougu': img(I.o_dougu, W / 2, cy, 520 * k * b); T('気合い', W / 2 + 290, cy - 230, 90, '#ffd60a'); break;
    case 'dougu2': img(I.o_dougu, W / 2, cy, 520 * b, Math.sin(t * 6) * 0.05); T('準備OK', W / 2 + 280, cy - 230, 90, '#ffd60a'); break;
    case 'manga': img(I.o_manga, W / 2, cy, 480 * k * b, Math.sin(t * 4) * 0.08); break;
    case 'read': { img(I.o_read, W / 2, cy, 560 * b); const n = L.r === '何巻だ？' ? 1 + Math.floor(cl((t - L.t) / 2.4) * 11) : 12; T(n + '巻目', W / 2 + 300, cy - 240, 90, '#4cc9f0'); break; }
    case 'kitanai': img(I.o_kitanai, W / 2, cy, 560 * k * b); break;
    case 'call': { for (let i = 0; i < 4; i++) { const u = pr(t, L.t + i * 0.9, L.t + i * 0.9 + 0.25); if (u <= 0) continue; T('大掃除！', 250 + (i % 2) * 580, 1180 + Math.floor(i / 2) * 260, 100 * eb(u), COL[3], '#000', { rot: (i % 2 ? 0.1 : -0.1) }); } break; }
    case 'pika': { img(I.o_dansyari, W / 2, cy, 520 * k * b); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28 + t * 2; T('✦', W / 2 + Math.cos(a) * 330, cy + Math.sin(a) * 280, 60, '#ffd60a', null, { ow: 0 }); } break; }
    case 'album': img(I.o_album, W / 2, cy, 560 * k * b); break;
    case 'yoru': img(I.o_yoru, W / 2, cy, 520 * k * b); T('PM 8:00', W / 2, cy + 330, 80, '#4cc9f0'); break;
    case 'one': { img(I.o_kitanai, W / 2, cy, 520, 0, 0.35); x.fillStyle = '#555'; x.beginPath(); x.roundRect(W / 2 - 110, cy - 60, 220, 260, 20); x.fill(); T('ゴミ箱', W / 2, cy + 230, 60, '#fff'); T('1', W / 2, cy + 60, 160 * eb(pr(t, L.rt, L.rt + 0.3)), '#80ed99'); break; }
    case 'heart': { const kk = eb(pr(t, L.rt, L.rt + 0.3)); x.save(); x.translate(W / 2, cy); x.scale(kk, kk); x.fillStyle = '#ff5d8f'; x.beginPath(); x.moveTo(0, 120); x.bezierCurveTo(-260, -40, -120, -220, 0, -90); x.bezierCurveTo(120, -220, 260, -40, 0, 120); x.fill(); T('やる気', 0, -30, 70, '#fff'); x.restore(); if (t > L.rt) { x.save(); x.translate(W / 2, cy); x.rotate(-0.3); x.fillStyle = '#ffd60a'; x.fillRect(-300, -20, 600, 40); x.restore(); T('ポイッ', W / 2 + 280, cy - 220, 90, '#ffd60a'); } break; }
  } }
function frame(t) {
  const idx = S.lines.findLastIndex(l => t >= l.t); const L = S.lines[Math.max(0, idx)], P = idx > 0 ? S.lines[idx - 1] : null;
  const on = S.onsets.filter(o => o <= t).pop() ?? -9; const pk = Math.max(0, 1 - (t - on) / 0.16);
  const rs = Math.max(0, 1 - (t - L.rt) / 0.3) * (t >= L.rt ? 1 : 0);
  x.save(); x.translate(Math.sin(t * 93) * rs * 18, Math.cos(t * 71) * rs * 18 + pk * 6);
  bg(t, pk);
  if (t < S.end) {
    const pair = P && P.c === L.c; // 韻の相方を上に残す
    if (pair) lineTxt(P, t, 330, 110, true);
    const k = eb(pr(t, L.t, L.t + 0.2)); x.save(); x.translate(0, (1 - k) * 60); x.globalAlpha = k; lineTxt(L, t, pair ? 650 : 560, 160, false); x.restore();
    if (pair && L.a && t >= L.rt) { const u = eb(pr(t, L.rt, L.rt + 0.3)); x.strokeStyle = COL[L.c]; x.lineWidth = 8; x.beginPath(); x.moveTo(70, 435); x.lineTo(40, 435); x.lineTo(40, 800); x.lineTo(70, 800); x.stroke(); x.save(); x.translate(W - 80, 545); x.scale(u, u); x.rotate(0.15); x.fillStyle = COL[L.c]; x.beginPath(); x.arc(0, 0, 62, 0, 7); x.fill(); T('韻', 0, 0, 76, '#000', null, { ow: 0 }); x.restore(); }
    pic(L, t, pk);
  } else { const kk = eb(pr(t, S.end, S.end + 0.4)); x.save(); x.translate(W / 2, 720); x.scale(kk, kk); T(S.endtxt[0], 0, -70, 84, '#fff'); T(S.endtxt[1], 0, 50, 104, '#ffd60a'); x.restore(); img(I.o_kitanai, W / 2, 1330, 520); }
  x.restore();
  if (t < 2.4) { const a = 1 - pr(t, 2.1, 2.4); x.globalAlpha = a; x.fillStyle = '#ffd60a'; x.beginPath(); x.roundRect(60, 200, W - 120, 220, 30); x.fill(); x.lineWidth = 8; x.strokeStyle = '#000'; x.stroke(); T(S.hook[0], W / 2, 270, 78, '#111', null, { ow: 0 }); T(S.hook[1], W / 2, 365, 66, '#c1121f', null, { ow: 0 }); x.globalAlpha = 1; }
}
const mode = process.argv[3] || 'frames';
if (mode === 'still') { for (const ts of process.argv.slice(4)) { frame(+ts); fs.writeFileSync(HERE + `still_${ts}.png`, c.toBuffer('image/png')); } }
else { const N = Math.ceil(S.duration * FPS), a0 = +(process.argv[4] || 0), a1 = Math.min(N, +(process.argv[5] || N)); for (let i = a0; i < a1; i++) { frame(i / FPS); fs.writeSync(1, x.getImageData(0, 0, W, H).data); } }
