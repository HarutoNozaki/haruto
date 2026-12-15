// 前奏なしAIソング3本（オペラ／メタル／アイドル）縦動画。node render.mjs <song> [frames a0 a1 | still t...]
import fs from 'node:fs';
import { createCanvas, text } from '../../moshimo/flat.mjs';
import { loadImage } from '@napi-rs/canvas';
const W = 1080, H = 1920, FPS = 30, HERE = new URL('.', import.meta.url).pathname, SONG = process.argv[2];
const S = JSON.parse(fs.readFileSync(HERE + SONG + '_score.json'));
const I = {}; for (const n of ['r_fridge', 'r_purin', 'j_phone', 'j_panic', 'g_gomi', 'g_karasu', 'g_calendar']) I[n] = await loadImage(HERE + `../../sukatto/img/${n}.png`);
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), pr = (t, a, b) => cl((t - a) / (b - a));
const eb = t => { t = cl(t); const c1 = 2.4, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const c = createCanvas(W, H), x = c.getContext('2d');
function img(im, cx, cy, h, rot = 0, a = 1, flip = false) { const w = im.width * h / im.height; x.save(); x.globalAlpha = a; x.translate(cx, cy); x.rotate(rot); if (flip) x.scale(-1, 1); x.drawImage(im, -w / 2, -h / 2, w, h); x.restore(); }
const T = (s, X, Y, size, col, ol, o = {}) => text(x, s, X, Y, { size, color: col, outline: ol, ow: size * 0.14, ...o });
const TH = {
  reizouko: { hook: ['冷蔵庫の前で 忘れた歌', '（本気のオペラ）'], hc: '#7b2cbf', ol: '#2b0a3d', end: ['冷蔵庫の前で', '何しに来たか 忘れたことある？'] },
  juuden: { hook: ['充電1%の歌', '（本気のメタル）'], hc: '#d00000', ol: '#000', end: ['あなたの充電', 'いま何%？'] },
  gomi: { hook: ['ゴミの日をまちがえた歌', '（全力アイドル）'], hc: '#ff4d8d', ol: '#7a0036', end: ['ゴミの日', 'まちがえたことある？'] },
}[SONG];
const CH = { reizouko: ['わすれたー！', 'なにかをー！', 'わすれたー！'], juuden: ['いちパー！', 'いちパー！', 'まだ消えるな！'], gomi: ['まちがえた！', 'まちがえた！'] }[SONG];
// ---------- backgrounds ----------
function bg(t, pk) {
  if (SONG === 'reizouko') { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a0626'); g.addColorStop(0.55, '#3d0f52'); g.addColorStop(1, '#12031b'); x.fillStyle = g; x.fillRect(-60, -60, W + 120, H + 120);
    for (let i = 0; i < 7; i++) { const a = -0.5 + i * 0.17 + Math.sin(t * 0.8 + i) * 0.05; x.save(); x.translate(W / 2, -100); x.rotate(a); const gg = x.createLinearGradient(0, 0, 0, 1700); gg.addColorStop(0, 'rgba(255,215,120,0.28)'); gg.addColorStop(1, 'rgba(255,215,120,0)'); x.fillStyle = gg; x.beginPath(); x.moveTo(-20, 0); x.lineTo(20, 0); x.lineTo(170, 1700); x.lineTo(-170, 1700); x.fill(); x.restore(); }
    x.strokeStyle = '#d4af37'; x.lineWidth = 14; x.strokeRect(30, 150, W - 60, H - 300); x.lineWidth = 4; x.strokeRect(54, 174, W - 108, H - 348);
    for (let i = 0; i < 40; i++) { const sx = (i * 263) % W, sy = (i * 137 + t * 40 * (1 + i % 3)) % H; x.globalAlpha = 0.5 + 0.5 * Math.sin(t * 4 + i); T('✦', sx, sy, 26, '#ffe8a3', null, { ow: 0 }); } x.globalAlpha = 1; }
  if (SONG === 'juuden') { x.fillStyle = '#070707'; x.fillRect(-60, -60, W + 120, H + 120);
    for (let i = 0; i < 26; i++) { const fx = i * 44, fh = 260 + 140 * Math.sin(t * 9 + i * 1.7) + 200 * pk; const g = x.createLinearGradient(0, H, 0, H - fh); g.addColorStop(0, '#ff2a00'); g.addColorStop(0.6, '#ff9500'); g.addColorStop(1, 'rgba(255,220,0,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(fx - 40, H); x.quadraticCurveTo(fx, H - fh * 1.1, fx + 40, H); x.fill(); }
    if (pk > 0.6) { x.strokeStyle = '#cfe8ff'; x.lineWidth = 6; x.beginPath(); let lx = (t * 997) % W, ly = 0; x.moveTo(lx, ly); while (ly < 900) { lx += (Math.sin(ly * 13 + t * 50) * 90); ly += 90; x.lineTo(lx, ly); } x.stroke(); }
    x.fillStyle = `rgba(255,0,0,${0.12 * pk})`; x.fillRect(0, 0, W, H); }
  if (SONG === 'gomi') { const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ffd6e8'); g.addColorStop(1, '#c9e4ff'); x.fillStyle = g; x.fillRect(-60, -60, W + 120, H + 120);
    for (let i = 0; i < 12; i++) { x.save(); x.translate(W / 2, H / 2); x.rotate(t * 0.3 + i * Math.PI / 6); x.fillStyle = i % 2 ? 'rgba(255,255,255,0.35)' : 'rgba(255,170,210,0.25)'; x.beginPath(); x.moveTo(0, 0); x.lineTo(-120, -1400); x.lineTo(120, -1400); x.fill(); x.restore(); }
    for (let i = 0; i < 30; i++) { const sx = (i * 211) % W, sy = H - ((i * 173 + t * 120) % (H + 100)); T(i % 3 ? '♥' : '★', sx, sy, 34 + (i % 3) * 10, ['#ff4d8d', '#ffb703', '#8ecae6'][i % 3], null, { ow: 0, alpha: 0.7 }); } }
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
function scene(L, t, pk) { const k = eb(pr(t, L.t, L.t + 0.35)), C = 820, b = 1 + 0.05 * pk;
  switch (SONG + ':' + L.scene) {
    case 'reizouko:fridge': img(I.r_fridge, W / 2, C, 620 * k * b); break;
    case 'reizouko:think': { img(I.r_fridge, W / 2, C, 560, 0, 0.5); const q = 1 + 0.2 * pk; x.save(); x.translate(W / 2, C - 80); x.scale(q, q); T('？', 0, 0, 300, '#fff', '#2b0a3d'); x.restore(); break; }
    case 'reizouko:door': { const o = Math.abs(Math.sin((t - L.t) * 5)); img(I.r_fridge, W / 2, C, 620 * b, 0, 1); x.fillStyle = `rgba(230,240,255,${0.9 * (1 - o)})`; x.fillRect(W / 2 - 40, C - 280, 300, 540); T(o > 0.5 ? 'パカッ' : 'バタン', W / 2 + 300, C - 360, 90, '#ffe14d', '#000', { alpha: 1 }); break; }
    case 'reizouko:cold': { img(I.r_fridge, W / 2, C, 640 * b); for (let i = 0; i < 14; i++) { const u = (t * 0.7 + i / 14) % 1; T('❄', 200 + (i * 97) % 700, C + 300 - u * 700, 50, '#cfeaff', null, { ow: 0, alpha: 1 - u }); } break; }
    case 'reizouko:purin': { const s2 = L.slams[0]; img(I.r_purin, W / 2, C + 40, 640 * k * b); if (t > s2) { const kk = eb(pr(t, s2, s2 + 0.25)); x.save(); x.translate(W / 2, 430); x.scale(kk, kk); x.rotate(-0.06); T('プリン食べる', 0, 0, 130, '#ffe14d', '#2b0a3d'); x.restore(); } break; }
    case 'juuden:one': case 'juuden:one2': { const d = L.scene === 'one2'; const p = d && t > L.t + 1.2 ? 0 : 1; phone(W / 2, C, 860 * (d ? 1 : k) * b, p, d ? pr(t, L.t + 1, L.t + 1.6) : 0, t); if (d && p === 0) T('プツン…', W / 2, C + 560, 110, '#fff', '#000'); break; }
    case 'juuden:home': house(W / 2 - 150, C - 60, 1.5 * k); plug(W / 2 + 260, C + 120, 1.1 * k, 0.3); x.strokeStyle = '#ff3030'; x.lineWidth = 18; x.beginPath(); x.arc(W / 2 + 260, C + 120, 190, 0, 7); x.stroke(); break;
    case 'juuden:dark': phone(W / 2, C, 860, 1, 0.8, t); T('機内モード', W / 2 + 170, C - 520, 70, '#fff', '#000'); T('暗く…', W / 2 - 230, C - 520, 90, '#9ad', '#000'); break;
    case 'juuden:pray': img(I.j_panic, W / 2, C, 760 * b); sweat(W / 2 + 200, C - 360, t); break;
    case 'juuden:fire': { phone(W / 2, C, 760 * b, 1, 0, t); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28 + t * 3; flame(W / 2 + Math.cos(a) * 380, C + Math.sin(a) * 440, 110 + 30 * Math.sin(t * 9 + i)); } break; }
    case 'juuden:office': { const s2 = L.slams[0]; building(W / 2 + 220, C + 80, 1.1); img(I.j_phone, W / 2 - 200, C - 20, 420 * k); if (t > s2) { const kk = eb(pr(t, s2, s2 + 0.25)); x.save(); x.translate(W / 2, 430); x.scale(kk, kk); x.rotate(0.05); T('会社に 忘れてた', 0, 0, 120, '#ffe14d', '#000'); x.restore(); } break; }
    case 'gomi:bag': img(I.g_gomi, W / 2, C, 720 * k * b); T('AM 6:30', W / 2, 360, 80, '#ff4d8d', '#fff', { alpha: pr(t, 0.6, 1) }); break;
    case 'gomi:dash': { const u = pr(t, L.t, L.e); img(I.g_gomi, -200 + u * 1500, C, 700, -0.1); for (let i = 0; i < 6; i++) { x.strokeStyle = 'rgba(255,77,141,0.6)'; x.lineWidth = 10; x.beginPath(); x.moveTo(-500 + u * 1500 - i * 30, C - 200 + i * 80); x.lineTo(-800 + u * 1500 - i * 30, C - 200 + i * 80); x.stroke(); } T('ダッシュ!', W / 2, 400, 110, '#ff4d8d', '#fff'); break; }
    case 'gomi:empty': { x.fillStyle = '#9aa'; x.fillRect(180, C + 120, 720, 30); T('ゴミ置き場', W / 2, C + 210, 70, '#555', '#fff'); T('……', W / 2, C - 120, 160, '#888', '#fff'); T('しーん', W / 2, C - 340, 100, '#7a8', '#fff', { alpha: pr(t, L.t + 0.8, L.t + 1.2) }); break; }
    case 'gomi:cal': { const s2 = L.slams[0]; img(I.g_calendar, W / 2, C, 720 * b); if (t > s2) { const kk = eb(pr(t, s2, s2 + 0.25)); x.save(); x.translate(W / 2, 420); x.scale(kk, kk); x.rotate(-0.06); T('日曜日', 0, 0, 170, '#e00040', '#fff'); x.restore(); } break; }
    case 'gomi:nogomi': img(I.g_calendar, W / 2, C, 680 * b); T('✕', W / 2 - 280, C - 300, 220, '#e00040', '#fff'); break;
    case 'gomi:back': { const u = pr(t, L.t, L.e); img(I.g_gomi, W + 200 - u * 1400, C, 700, 0.05, 1, true); T('トボトボ…', W / 2, 400, 100, '#668', '#fff'); break; }
    case 'gomi:crow': img(I.g_karasu, W / 2, C, 640 * b); T('じーっ', W / 2 + 250, 450, 100, '#222', '#fff', { alpha: pr(t, L.t + 0.6, L.t + 1) }); break;
  } }
function chorus(L, t, pk) { const n = L.slams.length; L.slams.forEach((s, i) => { if (t < s) return; const kk = eb(pr(t, s, s + 0.2)); const y = n === 3 ? 520 + i * 330 : 640 + i * 420; x.save(); x.translate(W / 2 + (i % 2 ? 40 : -40), y); x.scale(kk * (1 + 0.06 * pk), kk * (1 + 0.06 * pk)); x.rotate(i % 2 ? 0.05 : -0.05); T(CH[i], 0, 0, CH[i].length > 5 ? 118 : 160, i === n - 1 ? '#ffe14d' : '#fff', TH.ol); x.restore(); });
  const s0 = L.slams.filter(s => s <= t).pop(); const u = pr(t, s0, s0 + 0.8); if (u > 0 && u < 1) for (let i = 0; i < 16; i++) { const a = i / 16 * 6.28; T(SONG === 'juuden' ? '⚡' : SONG === 'gomi' ? '♥' : '✦', W / 2 + Math.cos(a) * 650 * u, 900 + Math.sin(a) * 650 * u, 60, SONG === 'gomi' ? '#ff4d8d' : '#ffe14d', null, { ow: 0, alpha: 1 - u }); }
  if (SONG === 'reizouko') img(I.r_fridge, W / 2, 1420, 300 + 20 * pk, Math.sin(t * 6) * 0.08);
  if (SONG === 'juuden') phone(W / 2, 1450, 330 + 20 * pk, 1, 0, t);
  if (SONG === 'gomi') img(I.g_calendar, W / 2, 1450, 330 + 20 * pk, Math.sin(t * 6) * 0.08); }
function frame(t) {
  const L = [...S.lines].reverse().find(l => t >= l.t) || S.lines[0];
  const on = S.onsets.filter(o => o <= t).pop() ?? -9; const pk = Math.max(0, 1 - (t - on) / 0.18);
  let shake = SONG === 'juuden' ? pk * 0.35 : 0; for (const s of (L.slams || [])) if (t >= s) shake = Math.max(shake, Math.max(0, 1 - (t - s) / 0.35));
  x.save(); x.translate(Math.sin(t * 93) * shake * 24, Math.cos(t * 71) * shake * 24);
  bg(t, pk);
  const endT = S.duration - 2.2, inEnd = t >= endT;
  if (!inEnd) { if (L.scene === 'chorus') chorus(L, t, pk); else scene(L, t, pk); }
  if (!inEnd && L.text && L.scene !== 'chorus' && t >= L.t) { x.font = '700 76px ZenMaru'; const tw = x.measureText(L.text).width; const sz = tw > W - 120 ? 76 * (W - 120) / tw : 76;
    x.save(); x.globalAlpha = 0.6; x.fillStyle = '#000'; x.beginPath(); x.roundRect(40, 1500, W - 80, 150, 20); x.fill(); x.restore(); T(L.text, W / 2, 1576, sz, '#fff', '#000', { alpha: pr(t, L.t, L.t + 0.12) }); }
  if (inEnd) { const kk = eb(pr(t, endT, endT + 0.4)); x.save(); x.translate(W / 2, 820); x.scale(kk, kk); T(TH.end[0], 0, -90, 86, '#fff', TH.ol); x.font = '700 86px ZenMaru'; const tw = x.measureText(TH.end[1]).width; T(TH.end[1], 0, 40, Math.min(86, 86 * (W - 100) / tw), '#ffe14d', TH.ol); x.restore();
    if (SONG === 'reizouko') img(I.r_purin, W / 2, 1250, 380); if (SONG === 'juuden') phone(W / 2, 1270, 440, 0, 0.6, t); if (SONG === 'gomi') img(I.g_karasu, W / 2, 1250, 380); }
  x.restore();
  if (t < 2.6) { const a = 1 - pr(t, 2.3, 2.6); x.globalAlpha = a; x.fillStyle = '#ffe14d'; x.beginPath(); x.roundRect(60, 200, W - 120, 220, 30); x.fill(); x.lineWidth = 8; x.strokeStyle = '#000'; x.stroke(); x.font = '700 78px ZenMaru'; const tw = x.measureText(TH.hook[0]).width; T(TH.hook[0], W / 2, 270, Math.min(78, 78 * (W - 180) / tw), '#111', null, { ow: 0 }); T(TH.hook[1], W / 2, 365, 66, TH.hc, null, { ow: 0 }); x.globalAlpha = 1; }
  for (const s of S.lines.filter(l => l.slams).flatMap(l => l.slams)) { const kk = pr(t, s, s + 0.1); if (kk > 0 && kk < 1) { x.fillStyle = `rgba(255,255,255,${0.55 * (1 - kk)})`; x.fillRect(0, 0, W, H); } }
}
const mode = process.argv[3] || 'frames';
if (mode === 'still') { for (const ts of process.argv.slice(4)) { frame(+ts); fs.writeFileSync(HERE + `still_${SONG}_${ts}.png`, c.toBuffer('image/png')); } }
else { const N = Math.ceil(S.duration * FPS), a0 = +(process.argv[4] || 0), a1 = Math.min(N, +(process.argv[5] || N)); for (let i = a0; i < a1; i++) { frame(i / FPS); fs.writeSync(1, x.getImageData(0, 0, W, H).data); } }
