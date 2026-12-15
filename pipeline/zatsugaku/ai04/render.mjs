// 前奏なしAIソング（ラップ／音頭）縦動画。node render.mjs <song> [frames a0 a1 | still t...]
import fs from 'node:fs';
import { createCanvas, text } from '../../moshimo/flat.mjs';
import { loadImage } from '@napi-rs/canvas';
const W = 1080, H = 1920, FPS = 30, HERE = new URL('.', import.meta.url).pathname, SONG = process.argv[2];
const S = JSON.parse(fs.readFileSync(HERE + SONG + '_score.json'));
const I = {}; for (const n of ['k_saifu', 'k_gyouretsu', 'k_card', 'reji_man', 'f_nidone', 'f_clock', 'f_nebou', 'f_kuma', 'f_bon', 'futon_phone']) I[n] = await loadImage(HERE + `../../sukatto/img/${n}.png`);
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), pr = (t, a, b) => cl((t - a) / (b - a));
const eb = t => { t = cl(t); const c1 = 2.4, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const c = createCanvas(W, H), x = c.getContext('2d');
function img(im, cx, cy, h, rot = 0, a = 1, flip = false) { const w = im.width * h / im.height; x.save(); x.globalAlpha = a; x.translate(cx, cy); x.rotate(rot); if (flip) x.scale(-1, 1); x.drawImage(im, -w / 2, -h / 2, w, h); x.restore(); }
const T = (s, X, Y, size, col, ol, o = {}) => text(x, s, X, Y, { size, color: col, outline: ol, ow: size * 0.14, ...o });
const TH = {
  kozeni: { hook: ['小銭をぴったり出したい歌', '（本気のラップ）'], hc: '#0077b6', ol: '#000', end: ['あなたは', '小銭派？ カード派？'] },
  futon: { hook: ['ふとんから出られない音頭', '（冬の盆踊り）'], hc: '#c1121f', ol: '#5a1a00', end: ['今朝 スヌーズ', '何回 押した？'] },
}[SONG];
const CH = { kozeni: ['ぴったり！', 'ぴったり！', '出したい！'], futon: ['出られない！', '出られない！', 'ふとんから 出られない！'] }[SONG];
function bg(t, pk) {
  if (SONG === 'kozeni') { x.fillStyle = '#111'; x.fillRect(-60, -60, W + 120, H + 120);
    for (let r = 0; r < 12; r++) for (let q = 0; q < 7; q++) { x.fillStyle = (r + q) % 2 ? '#1c1c1c' : '#232323'; x.fillRect(q * 160, r * 170, 158, 168); }
    x.strokeStyle = `rgba(255,214,10,${0.25 + 0.6 * pk})`; x.lineWidth = 16; x.strokeRect(24, 24, W - 48, H - 48);
    const eq = 18; for (let i = 0; i < eq; i++) { const hh = (60 + 160 * Math.abs(Math.sin(t * 7 + i * 1.3))) * (0.5 + pk); x.fillStyle = i % 2 ? '#ffd60a' : '#00b4d8'; x.fillRect(40 + i * 56, H - 60 - hh, 40, hh); }
    if (pk > 0.5) { x.fillStyle = `rgba(255,214,10,${0.08 * pk})`; x.fillRect(0, 0, W, H); } }
  if (SONG === 'futon') { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1d51'); g.addColorStop(1, '#3a1c71'); x.fillStyle = g; x.fillRect(-60, -60, W + 120, H + 120);
    x.strokeStyle = '#7a3b00'; x.lineWidth = 4; x.beginPath(); x.moveTo(-20, 150); x.quadraticCurveTo(W / 2, 260, W + 20, 150); x.stroke();
    for (let i = 0; i < 9; i++) { const lx = 60 + i * 120, ly = 150 + 110 * Math.sin(Math.PI * (lx / W)) * 0.9 + Math.sin(t * 2 + i) * 6; x.fillStyle = `rgba(255,${120 + 60 * pk},40,1)`; x.beginPath(); x.ellipse(lx, ly + 40, 36, 48, 0, 0, 7); x.fill(); x.fillStyle = '#222'; x.fillRect(lx - 20, ly - 10, 40, 10); x.fillRect(lx - 20, ly + 84, 40, 10); x.fillStyle = 'rgba(255,200,80,0.25)'; x.beginPath(); x.arc(lx, ly + 40, 80, 0, 7); x.fill(); }
    for (let i = 0; i < 50; i++) { const sx = (i * 197 + Math.sin(t + i) * 30) % W, sy = ((i * 331) + t * (50 + (i % 5) * 20)) % (H + 40) - 20; x.globalAlpha = 0.7; x.beginPath(); x.arc(sx, sy, 3 + (i % 3) * 2, 0, 7); x.fillStyle = '#fff'; x.fill(); } x.globalAlpha = 1; }
}
// ---------- drawn props (original) ----------
function phone(cx, cy, h, pct, dim = 0, t = 0) { const w = h * 0.5; x.save(); x.translate(cx, cy); x.fillStyle = '#222'; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, w * 0.14); x.fill(); x.fillStyle = `rgb(${30 - 30 * dim},${40 - 40 * dim},${60 - 60 * dim})`; x.beginPath(); x.roundRect(-w / 2 + 18, -h / 2 + 50, w - 36, h - 100, 18); x.fill();
  if (pct !== null) { const bw = w * 0.6, bh = bw * 0.42; x.strokeStyle = '#fff'; x.lineWidth = 10; x.strokeRect(-bw / 2, -bh / 2 - 40, bw, bh); x.fillStyle = '#fff'; x.fillRect(bw / 2, -bh / 2 - 40 + bh * 0.3, 16, bh * 0.4);
    if (pct > 0 && Math.sin(t * 12) > -0.3) { x.fillStyle = '#ff2020'; x.fillRect(-bw / 2 + 10, -bh / 2 - 30, Math.max(14, (bw - 20) * pct / 100), bh - 20); }
    T(pct + '%', 0, bh / 2 + 60, h * 0.13, pct > 0 ? '#ff3030' : '#888', '#000'); } x.restore(); }
function house(cx, cy, s) { x.save(); x.translate(cx, cy); x.scale(s, s); x.fillStyle = '#f4e3c3'; x.fillRect(-160, -60, 320, 220); x.fillStyle = '#b5332e'; x.beginPath(); x.moveTo(-200, -60); x.lineTo(0, -220); x.lineTo(200, -60); x.fill(); x.fillStyle = '#7fb8ff'; x.fillRect(-110, 0, 90, 80); x.fillStyle = '#6b4226'; x.fillRect(40, 30, 80, 130); x.restore(); }
function plug(cx, cy, s, rot = 0) { x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(s, s); x.strokeStyle = '#eee'; x.lineWidth = 14; x.beginPath(); x.moveTo(0, 60); x.bezierCurveTo(0, 200, 160, 160, 200, 300); x.stroke(); x.fillStyle = '#eee'; x.beginPath(); x.roundRect(-40, -60, 80, 120, 14); x.fill(); x.fillStyle = '#aaa'; x.fillRect(-25, -100, 14, 44); x.fillRect(11, -100, 14, 44); x.restore(); }
function building(cx, cy, s) { x.save(); x.translate(cx, cy); x.scale(s, s); x.fillStyle = '#556070'; x.fillRect(-170, -360, 340, 520); x.fillStyle = '#ffe680'; for (let r = 0; r < 6; r++) for (let q = 0; q < 4; q++) x.fillRect(-140 + q * 75, -330 + r * 80, 50, 50); T('会社', 0, 230, 80, '#fff', '#000'); x.restore(); }
function flame(cx, cy, s) { const g = x.createRadialGradient(cx, cy + s * 0.3, 2, cx, cy, s); g.addColorStop(0, '#fff3a0'); g.addColorStop(0.5, '#ff8c00'); g.addColorStop(1, 'rgba(255,40,0,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(cx - s * 0.6, cy + s * 0.5); x.quadraticCurveTo(cx - s * 0.5, cy - s * 0.4, cx, cy - s * 1.3); x.quadraticCurveTo(cx + s * 0.5, cy - s * 0.4, cx + s * 0.6, cy + s * 0.5); x.fill(); }
function sweat(cx, cy, t) { for (let i = 0; i < 3; i++) { const u = (t * 2 + i / 3) % 1; x.globalAlpha = 1 - u; x.fillStyle = '#5ab0ff'; x.beginPath(); x.ellipse(cx + i * 50, cy + u * 80, 14, 22, 0, 0, 7); x.fill(); } x.globalAlpha = 1; }
// ---------- scenes ----------
function coin(cx, cy, r, v) { const gold = v === '5'; x.fillStyle = v === '10' ? '#c46b2f' : gold ? '#d9b33a' : '#d8d8d8'; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); x.lineWidth = r * 0.08; x.strokeStyle = '#333'; x.stroke(); if (gold) { x.fillStyle = '#111'; x.beginPath(); x.arc(cx, cy, r * 0.22, 0, 7); x.fill(); } T(v, cx, cy + (gold ? r * 0.55 : 0), r * (gold ? 0.4 : 0.7), '#222', null, { ow: 0 }); }
function scene(L, t, pk) { const k = eb(pr(t, L.t, L.t + 0.35)), C = 820, b = 1 + 0.05 * pk;
  switch (SONG + ':' + L.scene) {
    case 'kozeni:reji': img(I.reji_man, W / 2, C, 680 * k * b); break;
    case 'kozeni:saifu': img(I.k_saifu, W / 2, C, 560 * k * b, Math.sin(t * 8) * 0.06); T('ぴったり', W / 2, 420, 110, '#ffd60a', '#000', { alpha: pr(t, L.t + 0.3, L.t + 0.5) }); break;
    case 'kozeni:coins': { const v = ['10', '5', '1', '1']; L.slams.forEach((s0, i) => { if (t < s0) return; const kk = eb(pr(t, s0, s0 + 0.2)); coin(250 + (i % 2) * 580, 620 + Math.floor(i / 2) * 420, 170 * kk, v[i]); }); break; }
    case 'kozeni:line': { const u = pr(t, L.t, L.e); for (let i = 0; i < 4; i++) img(I.k_gyouretsu, W / 2 - u * i * 300, C - 120 + i * 60, 380, 0, i ? 0.6 : 1); T('ざわ…', 220, 470, 90, '#fff', '#000', { alpha: pr(t, L.t + 1, L.t + 1.3) }); T('ざわ…', 860, 1250, 90, '#fff', '#000', { alpha: pr(t, L.t + 1.6, L.t + 1.9) }); break; }
    case 'kozeni:where': { img(I.k_saifu, W / 2, C + 60, 520, Math.sin(t * 20) * 0.12); const q = 1 + 0.2 * pk; x.save(); x.translate(W / 2, 420); x.scale(q, q); T('あと1円！？', 0, 0, 130, '#ff4d4d', '#000'); x.restore(); break; }
    case 'kozeni:card': { const s2 = L.slams[0]; img(I.reji_man, W / 2, C + 60, 560, 0, t > s2 ? 0.5 : 1); if (t > s2) { const kk = eb(pr(t, s2, s2 + 0.25)); img(I.k_card, W / 2, C, 520 * kk, -0.1); x.save(); x.translate(W / 2, 400); x.scale(kk, kk); T('カードで', 0, 0, 150, '#ffd60a', '#000'); x.restore(); } break; }
    case 'futon:clock': img(I.f_clock, W / 2 + Math.sin(t * 70) * 14, C, 620 * k * b, Math.sin(t * 50) * 0.08); T('ジリリリ！', W / 2, 1300, 120, '#ffd60a', '#000'); break;
    case 'futon:kuma': img(I.futon_phone, W / 2 - 180, C + 220, 440); img(I.f_kuma, W / 2 + 220, C - 120, 480 * k); T('外は北極', W / 2, 390, 110, '#bde0fe', '#0b1d51'); break;
    case 'futon:nidone': img(I.f_nidone, W / 2, C, 560 * k * b); T('あと5分', W / 2, 420, 120, '#fff', '#000'); break;
    case 'futon:snooze': { const s2 = L.slams[0]; img(I.f_nidone, W / 2, C, 560 * b); if (t > s2) { const kk = eb(pr(t, s2, s2 + 0.25)); x.save(); x.translate(W / 2, 420); x.scale(kk, kk); T('スヌーズ×12', 0, 0, 120, '#ffd60a', '#000'); x.restore(); } break; }
    case 'futon:bon': img(I.f_bon, W / 2 + Math.sin(t * 6) * 30, C, 820 * b); break;
    case 'futon:hiru': { const s2 = L.slams[0]; img(I.f_nebou, W / 2, C + 40, 640 * k * b); if (t > s2) { const kk = eb(pr(t, s2, s2 + 0.25)); x.save(); x.translate(W / 2, 400); x.scale(kk, kk); T('12:00', 0, 0, 180, '#ff4d4d', '#fff'); x.restore(); } break; }
  } }
function chorus(L, t, pk) { const n = L.slams.length; L.slams.forEach((s, i) => { if (t < s) return; const kk = eb(pr(t, s, s + 0.2)); const y = n === 3 ? 520 + i * 330 : 640 + i * 420; x.save(); x.translate(W / 2 + (i % 2 ? 40 : -40), y); x.scale(kk * (1 + 0.06 * pk), kk * (1 + 0.06 * pk)); x.rotate(i % 2 ? 0.05 : -0.05); T(CH[i], 0, 0, CH[i].length > 5 ? 118 : 160, i === n - 1 ? '#ffe14d' : '#fff', TH.ol); x.restore(); });
  const s0 = L.slams.filter(s => s <= t).pop(); const u = pr(t, s0, s0 + 0.8); if (u > 0 && u < 1) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28; T(SONG === 'kozeni' ? '¥' : '✦', W / 2 + Math.cos(a) * 650 * u, 900 + Math.sin(a) * 650 * u, 60, '#ffe14d', null, { ow: 0, alpha: 1 - u }); }
  if (SONG === 'kozeni') img(I.k_saifu, W / 2, 1450, 280 + 20 * pk, Math.sin(t * 6) * 0.1);
  if (SONG === 'futon') img(I.futon_phone, W / 2, 1450, 330 + 20 * pk, Math.sin(t * 4) * 0.05); }
function frame(t) {
  const L = [...S.lines].reverse().find(l => t >= l.t) || S.lines[0];
  const on = S.onsets.filter(o => o <= t).pop() ?? -9; const pk = Math.max(0, 1 - (t - on) / 0.18);
  let shake = SONG === 'kozeni' ? pk * 0.15 : 0; for (const s of (L.slams || [])) if (t >= s) shake = Math.max(shake, Math.max(0, 1 - (t - s) / 0.35));
  x.save(); x.translate(Math.sin(t * 93) * shake * 24, Math.cos(t * 71) * shake * 24);
  bg(t, pk);
  const endT = S.end, inEnd = t >= endT;
  if (!inEnd) { if (L.scene === 'chorus') chorus(L, t, pk); else scene(L, t, pk); }
  if (!inEnd && L.text && L.scene !== 'chorus' && t >= L.t) { x.font = '700 76px ZenMaru'; const tw = x.measureText(L.text).width; const sz = tw > W - 120 ? 76 * (W - 120) / tw : 76;
    x.save(); x.globalAlpha = 0.6; x.fillStyle = '#000'; x.beginPath(); x.roundRect(40, 1500, W - 80, 150, 20); x.fill(); x.restore(); T(L.text, W / 2, 1576, sz, '#fff', '#000', { alpha: pr(t, L.t, L.t + 0.12) }); }
  if (inEnd) { const kk = eb(pr(t, endT, endT + 0.4)); x.save(); x.translate(W / 2, 820); x.scale(kk, kk); T(TH.end[0], 0, -90, 86, '#fff', TH.ol); x.font = '700 86px ZenMaru'; const tw = x.measureText(TH.end[1]).width; T(TH.end[1], 0, 40, Math.min(86, 86 * (W - 100) / tw), '#ffe14d', TH.ol); x.restore();
    if (SONG === 'kozeni') { coin(W / 2 - 200, 1250, 130, '1'); img(I.k_card, W / 2 + 180, 1250, 300); } if (SONG === 'futon') img(I.f_nebou, W / 2, 1270, 420); }
  x.restore();
  if (t < 2.6) { const a = 1 - pr(t, 2.3, 2.6); x.globalAlpha = a; x.fillStyle = '#ffe14d'; x.beginPath(); x.roundRect(60, 200, W - 120, 220, 30); x.fill(); x.lineWidth = 8; x.strokeStyle = '#000'; x.stroke(); x.font = '700 78px ZenMaru'; const tw = x.measureText(TH.hook[0]).width; T(TH.hook[0], W / 2, 270, Math.min(78, 78 * (W - 180) / tw), '#111', null, { ow: 0 }); T(TH.hook[1], W / 2, 365, 66, TH.hc, null, { ow: 0 }); x.globalAlpha = 1; }
  for (const s of S.lines.filter(l => l.slams).flatMap(l => l.slams)) { const kk = pr(t, s, s + 0.1); if (kk > 0 && kk < 1) { x.fillStyle = `rgba(255,255,255,${0.55 * (1 - kk)})`; x.fillRect(0, 0, W, H); } }
}
const mode = process.argv[3] || 'frames';
if (mode === 'still') { for (const ts of process.argv.slice(4)) { frame(+ts); fs.writeFileSync(HERE + `still_${SONG}_${ts}.png`, c.toBuffer('image/png')); } }
else { const N = Math.ceil(S.duration * FPS), a0 = +(process.argv[4] || 0), a1 = Math.min(N, +(process.argv[5] || N)); for (let i = a0; i < a1; i++) { frame(i / FPS); fs.writeSync(1, x.getImageData(0, 0, W, H).data); } }
