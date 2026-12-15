// 「靴下片方どこいった」本気の演歌 縦動画
import fs from 'node:fs';
import { createCanvas, text } from '../../moshimo/flat.mjs';
import { loadImage } from '@napi-rs/canvas';
const W = 1080, H = 1920, FPS = 30, HERE = new URL('.', import.meta.url).pathname;
const S = JSON.parse(fs.readFileSync(HERE + 'score.json'));
const I = {}; for (const n of ['sentaku', 'walk', 'cry']) I[n] = await loadImage(HERE + `../../sukatto/img/k_${n}.png`);
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), pr = (t, a, b) => cl((t - a) / (b - a));
const eb = t => { t = cl(t); const c1 = 2.4, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const c = createCanvas(W, H), x = c.getContext('2d');
// one sock = right half of the pair image
function sock(cx, cy, h, rot = 0, flip = false, tint = null) { // vector sock (original drawing)
  const k = h / 400, col = tint || '#3aa0e8'; x.save(); x.translate(cx, cy); x.rotate(rot); x.scale(flip ? -k : k, k); x.translate(-20, -200);
  const p = () => { x.beginPath(); x.moveTo(-60, 0); x.lineTo(70, 0); x.lineTo(70, 250); x.quadraticCurveTo(70, 300, 120, 310); x.lineTo(170, 320); x.quadraticCurveTo(230, 335, 220, 380); x.quadraticCurveTo(210, 410, 150, 405); x.lineTo(-10, 395); x.quadraticCurveTo(-70, 390, -65, 330); x.closePath(); };
  p(); x.fillStyle = col; x.fill(); x.lineWidth = 9; x.strokeStyle = '#1b2a3a'; x.lineJoin = 'round'; x.stroke();
  x.save(); p(); x.clip(); x.fillStyle = '#ffffff'; x.fillRect(-80, 0, 170, 34); x.fillRect(-80, 58, 170, 18); x.fillStyle = 'rgba(255,255,255,0.35)'; x.beginPath(); x.arc(205, 380, 48, 0, 7); x.fill(); x.beginPath(); x.arc(-40, 370, 40, 0, 7); x.fill(); x.restore();
  p(); x.lineWidth = 9; x.strokeStyle = '#1b2a3a'; x.stroke(); x.restore(); }
function img(im, cx, cy, h, rot = 0, a = 1) { const w = im.width * h / im.height; x.save(); x.globalAlpha = a; x.translate(cx, cy); x.rotate(rot); x.drawImage(im, -w / 2, -h / 2, w, h); x.restore(); }
function stage(t, dark = 0) {
  const g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a0508'); g.addColorStop(0.6, '#5a0d14'); g.addColorStop(1, '#1a0204'); x.fillStyle = g; x.fillRect(-50, -50, W + 100, H + 100);
  // curtains
  for (const side of [-1, 1]) { x.save(); x.translate(side < 0 ? 0 : W, 0); x.scale(side, 1); for (let i = 0; i < 5; i++) { const gg = x.createLinearGradient(i * 36, 0, i * 36 + 36, 0); gg.addColorStop(0, '#7a0c18'); gg.addColorStop(0.5, '#c4162a'); gg.addColorStop(1, '#6a0a14'); x.fillStyle = gg; x.fillRect(i * 36 - 4, 0, 40, H); } x.restore(); }
  x.fillStyle = '#c4162a'; for (let i = 0; i < 14; i++) { x.beginPath(); x.ellipse(i * 82 + 20, 30, 60, 70, 0, 0, Math.PI); x.fill(); }
  // spotlight
  const sp = x.createRadialGradient(W / 2, 820, 40, W / 2, 820, 560); sp.addColorStop(0, 'rgba(255,240,200,0.55)'); sp.addColorStop(1, 'rgba(255,240,200,0)'); x.fillStyle = sp; x.fillRect(0, 0, W, H);
  // snow
  for (let i = 0; i < 60; i++) { const sx = (i * 197 + Math.sin(t + i) * 40) % W, sy = ((i * 331) + t * (60 + (i % 5) * 25)) % (H + 40) - 20; x.globalAlpha = 0.7; x.beginPath(); x.arc(sx, sy, 3 + (i % 4) * 2, 0, 7); x.fillStyle = '#fff'; x.fill(); } x.globalAlpha = 1;
  if (dark) { x.fillStyle = `rgba(0,0,0,${dark})`; x.fillRect(0, 0, W, H); }
}
function vtext(s, cx, top, size, col = '#fff', k = 1) { // vertical (縦書き) dramatic text
  let y = top; for (const ch of s) { if (ch === ' ') { y += size * 0.5; continue; } const rot = 'ー〜…'.includes(ch) ? Math.PI / 2 : 0; x.save(); x.translate(cx, y); x.rotate(rot); x.scale(k, k); text(x, ch, 0, 0, { size, color: col, outline: '#5a0000', ow: size * 0.16 }); x.restore(); y += size * 1.02; } }
function portal(cx, cy, r, t) { for (let i = 0; i < 9; i++) { x.save(); x.translate(cx, cy); x.rotate(t * (2 + i * 0.3) + i); x.beginPath(); for (let a = 0; a < 6.3; a += 0.1) { const rr = r * (1 - i / 10) * (1 + 0.08 * Math.sin(a * 5 + t * 6)); x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.closePath(); x.fillStyle = `hsla(${(i * 40 + t * 120) % 360},90%,60%,0.55)`; x.fill(); x.restore(); } }
function frame(t) {
  const L = [...S.lines].reverse().find(l => t >= l.t) || S.lines[0];
  const on = S.onsets.filter(o => o <= t).pop() ?? -9; const pk = Math.max(0, 1 - (t - on) / 0.2);
  let shake = 0; if (L.slams) for (const s of L.slams) shake = Math.max(shake, Math.max(0, 1 - (t - s) / 0.35) * (t >= s ? 1 : 0));
  x.save(); x.translate(Math.sin(t * 93) * shake * 26, Math.cos(t * 71) * shake * 26);
  stage(t, L.scene === 'intro' ? 0.45 * (1 - pr(t, 4.2, 5.9)) : 0);
  const k = eb(pr(t, L.t, L.t + 0.35));
  switch (L.scene) {
    case 'intro': { img(I.cry, W / 2, 860, 620 * eb(pr(t, 0, 0.5)), 0, pr(t, 0, 0.3)); text(x, '月曜日 AM7:00', W / 2, 1300, { size: 64, color: '#ffd166', outline: '#000', ow: 10, alpha: pr(t, 1.5, 2) }); break; }
    case 'wash': { const sh = Math.sin(t * 60) * 10 * pr(t, L.t, L.t + 0.5); img(I.sentaku, W / 2 + sh, 820, 700 * k, Math.sin(t * 40) * 0.02); break; }
    case 'one': { img(I.sentaku, W / 2, 900, 520, 0, 0.35); const kk = eb(pr(t, L.t, L.t + 0.5)); sock(W / 2, 760 - 120 * kk, 560 * kk, Math.sin(t * 3) * 0.1); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.28 + t; text(x, '✦', W / 2 + Math.cos(a) * 340, 700 + Math.sin(a) * 300, { size: 48, color: '#ffe14d', ow: 0, outline: null, alpha: 0.8 }); } break; }
    case 'where': { sock(W / 2 + 180, 820, 520, 0.08); x.save(); x.setLineDash([22, 18]); x.lineWidth = 10; x.strokeStyle = '#fff'; x.beginPath(); x.roundRect(W / 2 - 400, 560, 300, 520, 60); x.stroke(); x.restore(); const q = 1 + 0.15 * pk; x.save(); x.translate(W / 2 - 250, 820); x.scale(q, q); text(x, '？', 0, 0, { size: 260, color: '#fff', outline: '#5a0000', ow: 16 }); x.restore(); break; }
    case 'drum': { const z = 1 + pr(t, L.t, L.e) * 2.5; x.save(); x.translate(W / 2, 820); x.scale(z, z); x.rotate(t * 3); for (let i = 12; i > 0; i--) { x.beginPath(); x.arc(0, 0, i * 30, 0, 7); x.fillStyle = i % 2 ? '#b8c4cc' : '#7d8b95'; x.fill(); } for (let i = 0; i < 24; i++) { const a = i / 24 * 6.28; x.beginPath(); x.arc(Math.cos(a) * 250, Math.sin(a) * 250, 9, 0, 7); x.fillStyle = '#333'; x.fill(); } x.restore(); break; }
    case 'isekai': { portal(W / 2, 820, 460, t); const u = pr(t, L.t, L.e); sock(W / 2 + Math.cos(u * 12) * 200 * (1 - u), 820 + Math.sin(u * 12) * 200 * (1 - u), 400 * (1 - u * 0.9), u * 20, true); break; }
    case 'kanso': { img(I.cry, W / 2, 880, 640 + 20 * pk); for (let i = 0; i < 8; i++) { const u = ((t * 1.5 + i / 8) % 1); for (const sd of [-1, 1]) { x.beginPath(); x.arc(W / 2 + sd * (90 + u * 380), 720 - u * 120 + u * u * 700, 16, 0, 7); x.fillStyle = 'rgba(140,200,255,0.9)'; x.fill(); } } text(x, '〜 間奏 〜', W / 2, 1300, { size: 70, color: '#ffd166', outline: '#000', ow: 10 }); break; }
    case 'chorus': { const words = ['くつしたー！', 'かたほうー！', 'どこいったー！']; L.slams.forEach((s, i) => { if (t < s) return; const kk = eb(pr(t, s, s + 0.2)); vtext(words[i], [820, 540, 260][i], 420, 130, i === 2 ? '#ffe14d' : '#fff', kk); }); sock(W / 2, 1450, 260 + 30 * pk, Math.sin(t * 5) * 0.3); for (let i = 0; i < 16; i++) { const s0 = L.slams.filter(s => s <= t).pop(); const u = pr(t, s0, s0 + 1.0); if (u <= 0 || u >= 1) break; const a = i / 16 * 6.28; x.globalAlpha = 1 - u; text(x, '❀', W / 2 + Math.cos(a) * 600 * u, 900 + Math.sin(a) * 600 * u, { size: 60, color: '#ffb3c6', ow: 0, outline: null }); x.globalAlpha = 1; } break; }
    case 'cant': { img(I.cry, W / 2 - 120, 860, 560); sock(W / 2 + 260, 960 + Math.sin(t * 8) * 10, 300, -0.3); break; }
    case 'walk': { const wx = W / 2 + Math.sin(t * 4) * 20; img(I.walk, wx, 760, 760 * k); x.save(); x.translate(W / 2, 1220); sock(-150, 0, 300, -0.1, false, '#ff3b3b'); sock(150, 0, 300, 0.1, true, '#3bff6e'); x.restore(); text(x, '右と左で ちがう色', W / 2, 1420, { size: 58, color: '#ffe14d', outline: '#000', ow: 10, alpha: pr(t, L.t + 0.8, L.t + 1.2) }); break; }
    case 'end': { const kk = eb(pr(t, L.t, L.t + 0.4)); x.save(); x.translate(W / 2, 760); x.scale(kk, kk); text(x, 'あなたの靴下の', 0, -80, { size: 84, color: '#fff', outline: '#5a0000', ow: 14 }); text(x, '片方も どこいった？', 0, 40, { size: 84, color: '#ffe14d', outline: '#5a0000', ow: 14 }); x.restore(); sock(W / 2, 1150, 320, Math.sin(t * 2) * 0.2); break; }
  }
  // lyric telop (non-chorus)
  if (L.text && L.scene !== 'chorus' && t >= L.t) { const u = pr(t, L.t, L.e); x.font = '700 76px ZenMaru'; const tw = x.measureText(L.text).width; const sz = tw > W - 100 ? 76 * (W - 100) / tw : 76;
    rr(40, 1500, W - 80, 150, 20); text(x, L.text, W / 2, 1576, { size: sz, color: '#fff', outline: '#000', ow: 12, alpha: pr(t, L.t, L.t + 0.15) }); }
  x.restore();
  if (t < 3.2) { const a = 1 - pr(t, 2.9, 3.2); x.globalAlpha = a; x.fillStyle = '#ffe14d'; x.beginPath(); x.roundRect(60, 230, W - 120, 220, 30); x.fill(); x.lineWidth = 8; x.strokeStyle = '#000'; x.stroke(); text(x, '靴下が片方ない歌', W / 2, 300, { size: 78, color: '#111', outline: null, ow: 0 }); text(x, '（本気の演歌）', W / 2, 395, { size: 66, color: '#c1121f', outline: null, ow: 0 }); x.globalAlpha = 1; }
  for (const s of S.lines.filter(l => l.slams).flatMap(l => l.slams)) { const kk = pr(t, s, s + 0.1); if (kk > 0 && kk < 1) { x.fillStyle = `rgba(255,255,255,${0.6 * (1 - kk)})`; x.fillRect(0, 0, W, H); } }
}
function rr(X, Y, w, h, r) { x.save(); x.globalAlpha = 0.55; x.fillStyle = '#000'; x.beginPath(); x.roundRect(X, Y, w, h, r); x.fill(); x.restore(); }
const mode = process.argv[2] || 'frames';
if (mode === 'still') { for (const ts of process.argv.slice(3)) { frame(+ts); fs.writeFileSync(HERE + `still_${ts}.png`, c.toBuffer('image/png')); } }
else { const N = Math.ceil(S.duration * FPS), a0 = +(process.argv[3] || 0), a1 = Math.min(N, +(process.argv[4] || N)); for (let i = a0; i < a1; i++) { frame(i / FPS); fs.writeSync(1, x.getImageData(0, 0, W, H).data); } }
