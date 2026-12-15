// 韻ふみラップ「エコバッグ忘れた」: 歌詞が主役のモーション文字。韻の部分は同じ色でバン！と出し、前の行（韻の相方）を上に残す
import fs from 'node:fs';
import { createCanvas, text } from '../../moshimo/flat.mjs';
import { loadImage } from '@napi-rs/canvas';
const W = 1080, H = 1920, FPS = 30, HERE = new URL('.', import.meta.url).pathname;
const S = JSON.parse(fs.readFileSync(HERE + 'eco_score.json'));
const I = {}; for (const n of ['reji_man', 'k_saifu', 'e_full', 'e_temochi', 'e_onion', 'e_mikan', 'e_shock']) I[n] = await loadImage(HERE + `../../sukatto/img/${n}.png`);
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
    case 'kago': img(I.e_onion, W / 2 - 150, cy, 260 * k * b); img(I.e_mikan, W / 2 + 150, cy, 300 * k * b); break;
    case 'reji': case 'reji2': img(I.reji_man, W / 2, cy, 520 * k * b); if (L.img === 'reji2') T('3円', W / 2 + 300, cy - 200, 110, '#ff5d8f'); break;
    case 'eco': img(I.e_full, W / 2, cy, 460 * k * b, Math.sin(t * 5) * 0.08); T('家', W / 2 - 300, cy - 200, 100, '#4cc9f0'); break;
    case 'saifu': img(I.k_saifu, W / 2, cy, 400 * k * b); break;
    case 'run': img(I.e_temochi, W / 2 + Math.sin(t * 14) * 30, cy, 560 * k * b); break;
    case 'roll': for (let i = 0; i < 6; i++) { const u = ((t - L.t) * 0.8 + i / 6) % 1; img(i % 2 ? I.e_onion : I.e_mikan, 80 + u * 920, cy + 120 - Math.abs(Math.sin(u * 9)) * 160, 170, u * 12); } break;
    case 'shock': img(I.e_shock, W / 2, cy, 560 * k * b); break;
    case 'trunk': { x.fillStyle = '#3a6ea5'; x.beginPath(); x.roundRect(W / 2 - 420, cy - 120, 840, 380, 40); x.fill(); x.fillStyle = '#20232a'; x.fillRect(W / 2 - 360, cy - 80, 720, 280); for (let i = 0; i < 10; i++) { const kk = eb(pr(t, L.t + i * 0.12, L.t + i * 0.12 + 0.25)); img(I.e_full, W / 2 - 300 + (i % 5) * 150, cy + 20 + Math.floor(i / 5) * 110 - 60, 200 * kk); } T('×10', W / 2 + 330, cy - 200, 110, '#ffd60a'); break; }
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
    if (pair && t >= L.rt) { const u = eb(pr(t, L.rt, L.rt + 0.3)); x.strokeStyle = COL[L.c]; x.lineWidth = 8; x.beginPath(); x.moveTo(70, 435); x.lineTo(40, 435); x.lineTo(40, 800); x.lineTo(70, 800); x.stroke(); x.save(); x.translate(W - 80, 545); x.scale(u, u); x.rotate(0.15); x.fillStyle = COL[L.c]; x.beginPath(); x.arc(0, 0, 62, 0, 7); x.fill(); T('韻', 0, 0, 76, '#000', null, { ow: 0 }); x.restore(); }
    pic(L, t, pk);
  } else { const kk = eb(pr(t, S.end, S.end + 0.4)); x.save(); x.translate(W / 2, 720); x.scale(kk, kk); T('あなたの家の エコバッグ', 0, -70, 78, '#fff'); T('何枚ある？', 0, 50, 110, '#ffd60a'); x.restore(); for (let i = 0; i < 6; i++) img(I.e_full, 180 + i * 145, 1330, 220, Math.sin(t * 3 + i) * 0.1); }
  x.restore();
  if (t < 2.4) { const a = 1 - pr(t, 2.1, 2.4); x.globalAlpha = a; x.fillStyle = '#ffd60a'; x.beginPath(); x.roundRect(60, 200, W - 120, 220, 30); x.fill(); x.lineWidth = 8; x.strokeStyle = '#000'; x.stroke(); T('エコバッグ忘れた歌', W / 2, 270, 78, '#111', null, { ow: 0 }); T('（韻ふみラップ）', W / 2, 365, 66, '#c1121f', null, { ow: 0 }); x.globalAlpha = 1; }
}
const mode = process.argv[3] || 'frames';
if (mode === 'still') { for (const ts of process.argv.slice(4)) { frame(+ts); fs.writeFileSync(HERE + `still_${ts}.png`, c.toBuffer('image/png')); } }
else { const N = Math.ceil(S.duration * FPS), a0 = +(process.argv[4] || 0), a1 = Math.min(N, +(process.argv[5] || N)); for (let i = a0; i < a1; i++) { frame(i / FPS); fs.writeSync(1, x.getImageData(0, 0, W, H).data); } }
