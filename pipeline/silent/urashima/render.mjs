// 無料版「絵だけでわかる」浦島太郎（セリフなし・反応の声だけ）1920x1080 / コード描画のオリジナル絵
import fs from 'node:fs';
import { createCanvas, INK, lerp, ease, easeOut, easeBack, prog, clamp, poly, line, circ, ell, rrect, tube, text, person } from '../../moshimo/flat.mjs';
const W = 1920, H = 1080, FPS = 30, X = 0.5;
const cv = createCanvas(W, H), cv2 = createCanvas(W, H), cvB = createCanvas(W, H);
let ctx = cv.getContext('2d');
const R = 66, TAU = Math.PI * 2;
// ---------- characters ----------
const POSE = { stand: { armF: [0.12, 0.05], armB: [-0.12, -0.05], legF: [0.06, 0], legB: [-0.06, 0] },
  sit: { armF: [0.7, 1.3], armB: [0.5, 1.2], legF: [1.5, 0.05], legB: [1.4, 0.0] } };
const walk = (p, amp = 1) => { const s = Math.sin(p) * amp; return { legF: [0.42 * s, 0.25 * s], legB: [-0.42 * s, -0.25 * s], armF: [-0.35 * s, -0.15 * s], armB: [0.35 * s, 0.15 * s] }; };
const kimono = obi => (c, q) => { const [a, b, cc, d] = q, t = 0.24; poly(c, [d, cc, [lerp(cc[0], b[0], t), lerp(cc[1], b[1], t)], [lerp(d[0], a[0], t), lerp(d[1], a[1], t)]], obi, { stroke: null }); };
function topknot(c, fr, r) { const k = r / R;
  poly(c, [fr(-R * 1.0, R * 0.25), fr(-R * 1.06, -R * 0.45), fr(-R * 0.62, -R * 0.95), fr(R * 0.1, -R * 1.06), fr(R * 0.7, -R * 0.82), fr(R * 0.96, -R * 0.4), fr(R * 0.62, -R * 0.52), fr(R * 0.25, -R * 0.42), fr(-R * 0.25, -R * 0.38), fr(-R * 0.5, -R * 0.05), fr(-R * 0.72, R * 0.32)], '#1f1d1c');
  const p = fr(-R * 0.15, -R * 1.22); ell(c, p[0], p[1], 26 * k, 15 * k, '#1f1d1c', 0, { stroke: INK }); }
function hairOld(c, fr, r) { const k = r / R;
  poly(c, [fr(-R * 1.0, R * 0.3), fr(-R * 1.05, -R * 0.3), fr(-R * 0.8, -R * 0.55), fr(-R * 0.6, -R * 0.2), fr(-R * 0.75, R * 0.35)], '#f4f4f4');
  const p = fr(-R * 0.15, -R * 1.12); ell(c, p[0], p[1], 18 * k, 10 * k, '#f4f4f4', 0, { stroke: INK }); }
function bowl(c, fr) { poly(c, [fr(-R * 1.0, R * 0.1), fr(-R * 0.95, -R * 0.5), fr(-R * 0.5, -R * 0.95), fr(R * 0.2, -R * 1.03), fr(R * 0.8, -R * 0.62), fr(R * 0.97, -R * 0.2), fr(R * 0.5, -R * 0.32), fr(-R * 0.4, -R * 0.25), fr(-R * 0.62, R * 0.22)], '#3a2a20'); }
function hime(c, fr, r) { const k = r / R;
  poly(c, [fr(-R * 1.02, R * 0.6), fr(-R * 1.06, -R * 0.45), fr(-R * 0.6, -R * 0.98), fr(R * 0.15, -R * 1.06), fr(R * 0.75, -R * 0.8), fr(R * 0.98, -R * 0.3), fr(R * 0.7, -R * 0.42), fr(R * 0.4, -R * 0.3), fr(R * 0.15, -R * 0.42), fr(-R * 0.2, -R * 0.3), fr(-R * 0.45, R * 0.1), fr(-R * 0.62, R * 0.62)], '#1f1d1c');
  for (let j = -1; j <= 1; j++) { const b = fr(-R * 0.2 + j * 20, -R * 1.02), tp = fr(-R * 0.2 + j * 20, -R * 1.42 + Math.abs(j) * 12); poly(c, [[b[0] - 12 * k, b[1]], tp, [b[0] + 12 * k, b[1]]], '#ffd23f', { w: 3 }); }
  const g = fr(-R * 0.55, -R * 0.75); circ(c, g[0], g[1], 9 * k, '#ff6b8b', { w: 3 }); }
function faceExtra(info, fc = {}, s) {
  const fr = info.fr, m = fr(R * 0.3, R * 0.4);
  if (fc.mouth === 'smile') { ctx.beginPath(); ctx.arc(m[0], m[1] - 8 * s, 13 * s, 0.15 * Math.PI, 0.85 * Math.PI); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
  if (fc.mouth === 'laugh') { ctx.beginPath(); ctx.arc(m[0], m[1] - 4 * s, 15 * s, 0, Math.PI); ctx.closePath(); ctx.fillStyle = '#5a2b2b'; ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); }
  if (fc.mouth === 'sad') { ctx.beginPath(); ctx.arc(m[0], m[1] + 8 * s, 12 * s, 1.15 * Math.PI, 1.85 * Math.PI); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
  if (fc.happyEyes) for (const e of [fr(R * 0.08, 0), fr(R * 0.48, 0)]) { ctx.beginPath(); ctx.arc(e[0], e[1] + 4 * s, 9 * s, 1.15 * Math.PI, 1.85 * Math.PI); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); }
  if (fc.blush) for (const e of [fr(R * 0.0, R * 0.3), fr(R * 0.62, R * 0.3)]) ell(ctx, e[0], e[1], 13 * s, 7 * s, 'rgba(255,120,140,0.55)');
  if (fc.tear) { const e = fr(R * 0.48, R * 0.2); ell(ctx, e[0], e[1] + 6, 6 * s, 9 * s, '#8fd0ff', 0, { stroke: INK, w: 2 }); }
}
function beard(info, s) { const fr = info.fr; poly(ctx, [fr(-R * 0.35, R * 0.3), fr(R * 0.15, R * 0.3), fr(R * 0.55, R * 0.25), fr(R * 0.85, R * 0.3), fr(R * 0.7, R * 0.9), fr(R * 0.3, R * 1.55), fr(-R * 0.05, R * 0.95)], '#f6f6f6', { w: 3.5 });
  poly(ctx, [fr(R * 0.02, R * 0.32), fr(R * 0.3, R * 0.22), fr(R * 0.6, R * 0.32)], '#f6f6f6', { w: 3.5, close: false });
  for (const e of [fr(R * 0.08, -R * 0.2), fr(R * 0.48, -R * 0.2)]) ell(ctx, e[0], e[1], 13 * s, 6 * s, '#f6f6f6', 0, { stroke: INK, w: 2.5 }); }
function taro(x, y, o = {}) { const s = o.s ?? 0.75, fc = o.face || {};
  if (o.seat) rrect(ctx, x - 75 * s, y + 8 * s, 150 * s, 110 * s, 14 * s, o.seat);
  const p = { ...POSE.stand, ...(o.pose || {}) };
  const info = person(ctx, { x, y, facing: o.f ?? 1, scale: s, lean: o.lean ?? 0, tilt: o.tilt ?? 0, ...p, top: '#3f72b8', bottom: '#2c4f86', collar: '#ffffff', pattern: kimono('#e0b84a'),
    hair: o.old ? hairOld : topknot, face: fc, prop: o.prop, propFront: o.propFront });
  faceExtra(info, fc, s); if (o.old) beard(info, s); return info; }
function kid(x, y, o = {}) { const s = o.s ?? 0.5, fc = o.face || {};
  const info = person(ctx, { x, y, facing: o.f ?? 1, scale: s, tilt: o.tilt ?? 0, lean: o.lean ?? 0, ...POSE.stand, ...(o.pose || {}), top: o.c, bottom: '#6b5640', collar: '#fff', pattern: kimono('#8a5a3c'), hair: bowl, face: fc, propFront: o.propFront });
  faceExtra(info, fc, s); return info; }
function otohime(x, y, o = {}) { const s = o.s ?? 0.75, f = o.f ?? 1, fc = o.face || {};
  const P = (a, b) => [x + a * f * s, y + b * s];
  poly(ctx, [P(-62, -300), P(30, -318), P(-10, -70), P(-90, -60)], '#1f1d1c');
  const info = person(ctx, { x, y, facing: f, scale: s, tilt: o.tilt ?? 0, ...POSE.stand, ...(o.pose || {}), top: '#f39ac0', bottom: '#f39ac0', collar: '#ffffff', pattern: kimono('#d6384f'), hair: hime, face: fc,
    prop: (c) => { poly(c, [P(-56, 0), P(56, 0), P(92, 215), P(-92, 215)], '#f39ac0'); poly(c, [P(-86, 190), P(86, 190), P(92, 215), P(-92, 215)], '#d6384f', { w: 3 });
      for (let j = 0; j < 5; j++) { const q = P(-50 + j * 25, 60 + (j % 2) * 60); circ(c, q[0], q[1], 7 * s, '#ffe0ec', { w: 2 }); } },
    propFront: o.propFront });
  faceExtra(info, fc, s); return info; }
function turtle(x, y, s, f, o = {}) { // x,y = shell bottom center
  const P = (a, b) => [x + a * f * s, y + b * s], fl = o.flap ?? 0, hd = o.head ?? 1;
  ell(ctx, ...P(-100, 6), 40 * s, 15 * s, '#8cc56b', f * (-0.3 + fl * 0.35), { stroke: INK });
  ell(ctx, ...P(-60, 10), 30 * s, 14 * s, '#8cc56b', 0, { stroke: INK });
  if (hd > 0.05) { const hx = 112 + 62 * hd, hy = -40 + (o.bow ?? 0) * 40 - (o.lift ?? 0) * 25;
    tube(ctx, [P(95, -25), P(hx - 20, hy + 6)], 34 * s, '#8cc56b'); const h = P(hx, hy); circ(ctx, h[0], h[1], 34 * s, '#8cc56b');
    const e = [h[0] + 10 * f * s, h[1] - 8 * s];
    if (o.eyes === 'closed' || o.bow > 0.5) line(ctx, [e[0] - 7 * s, e[1]], [e[0] + 7 * s, e[1]], { w: 4 }); else { circ(ctx, e[0], e[1], 8 * s, '#fff', { w: 3 }); circ(ctx, e[0] + 2 * f * s, e[1] + 1, 4 * s, INK, { stroke: null }); }
    if (o.smile) { ctx.beginPath(); ctx.arc(h[0] + 14 * f * s, h[1] + 8 * s, 10 * s, 0.1 * Math.PI, 0.9 * Math.PI); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); }
    if (o.tear) ell(ctx, e[0], e[1] + 18 * s, 6 * s, 10 * s, '#8fd0ff', 0, { stroke: INK, w: 2 }); }
  ctx.beginPath(); ctx.moveTo(...P(-125, 0)); ctx.bezierCurveTo(...P(-118, -150), ...P(118, -150), ...P(125, 0)); ctx.closePath(); ctx.fillStyle = '#4f9a5e'; ctx.fill(); ctx.save(); ctx.clip();
  for (const [a, b] of [[-60, -40], [0, -70], [60, -40], [-30, -15], [30, -15], [-90, -10], [90, -10]]) { const q = P(a, b); ctx.beginPath(); for (let k = 0; k < 6; k++) { const an = k * TAU / 6; const px = q[0] + Math.cos(an) * 26 * s, py = q[1] + Math.sin(an) * 20 * s; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); ctx.fillStyle = '#6cb874'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = '#2f6b3a'; ctx.stroke(); }
  ctx.restore(); ctx.beginPath(); ctx.moveTo(...P(-125, 0)); ctx.bezierCurveTo(...P(-118, -150), ...P(118, -150), ...P(125, 0)); ctx.closePath(); ctx.lineWidth = 4.5; ctx.strokeStyle = INK; ctx.stroke();
  rrect(ctx, ...P(-130, -8).map((v, i) => i ? v : Math.min(v, x + 130 * f * s)), 260 * s, 18 * s, 9 * s, '#e8d27a', { w: 3.5 });
  ell(ctx, ...P(70, 14), 44 * s, 15 * s, '#8cc56b', f * (0.25 - fl * 0.4), { stroke: INK });
}
function fish(x, y, s, f, col, rot = 0, flat = false) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(f * s, s);
  if (flat) { poly(ctx, [[-70, 0], [-10, -45], [60, -10], [60, 10], [-10, 45]], col); poly(ctx, [[-70, 0], [-100, -25], [-100, 25]], col); circ(ctx, 30, -14, 8, '#fff', { w: 3 }); circ(ctx, 42, -2, 8, '#fff', { w: 3 }); circ(ctx, 32, -14, 3.5, INK, { stroke: null }); circ(ctx, 44, -2, 3.5, INK, { stroke: null }); }
  else { poly(ctx, [[-60, 0], [-95, -30], [-95, 30]], col); ell(ctx, 0, 0, 65, 38, col, 0, { stroke: INK }); poly(ctx, [[-10, -36], [10, -60], [30, -32]], col, { w: 3.5 }); circ(ctx, 34, -8, 9, '#fff', { w: 3 }); circ(ctx, 37, -8, 4, INK, { stroke: null }); line(ctx, [15, -25], [15, 25], { w: 3 }); }
  ctx.restore(); }
function box(x, y, s, open = 0) { const P = (a, b) => [x + a * s, y + b * s];
  rrect(ctx, ...P(-55, -40), 110 * s, 70 * s, 6 * s, '#1f1d1c'); line(ctx, P(0, -40), P(0, 30), { color: '#e03b3b', w: 7 * s }); line(ctx, P(-55, -5), P(55, -5), { color: '#e03b3b', w: 7 * s });
  for (const [a, b] of [[-38, -25], [38, 15], [-35, 18], [35, -25]]) circ(ctx, ...P(a, b), 4 * s, '#ffd23f', { stroke: null });
  ctx.save(); ctx.translate(...P(-58, -40)); ctx.rotate(-open * 1.1); rrect(ctx, 0, -18 * s, 116 * s, 22 * s, 6 * s, '#2a2726'); line(ctx, [58 * s, -18 * s], [58 * s, 4 * s], { color: '#e03b3b', w: 7 * s }); ctx.restore(); }
function smoke(cx, cy, k, a = 1, t = 0) { if (k <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < 26; i++) { const an = i * 2.39, d = (60 + (i % 7) * 60) * k, r = (70 + (i % 5) * 40) * (0.4 + k);
    circ(ctx, cx + Math.cos(an) * d * 1.4, cy - 140 * k + Math.sin(an) * d * 0.8 - (i % 3) * 30 * k + Math.sin(t * 2 + i) * 8, r, i % 2 ? '#f2f2f6' : '#ffffff', { stroke: '#c8c8d4', w: 4 }); }
  ctx.restore(); }
function gull(x, y, t, s = 1) { const w = Math.sin(t * 9) * 18 * s; ctx.beginPath(); ctx.moveTo(x - 40 * s, y - w); ctx.quadraticCurveTo(x - 18 * s, y - 22 * s, x, y); ctx.quadraticCurveTo(x + 18 * s, y - 22 * s, x + 40 * s, y - w); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); }
// ---------- backgrounds ----------
const SKY = { dawn: ['#ffb88a', '#ffe3b5'], day: ['#7cc8f2', '#d4efff'], morning: ['#9bd6f7', '#fff1cf'], dusk: ['#e56b5a', '#ffbe76'] };
function pine(x, y, sz) { tube(ctx, [[x, y], [x + 10 * sz, y - 120 * sz], [x - 8 * sz, y - 230 * sz]], 26 * sz, '#8a5a3c');
  for (const [a, b, w] of [[-60, -110, 120], [50, -165, 110], [-30, -230, 100], [10, -290, 80]]) ell(ctx, x + a * sz, y + b * sz, w * sz, 34 * sz, '#3f8a4f', 0, { stroke: INK }); }
function hut(x, y) { rrect(ctx, x - 110, y - 130, 220, 130, 4, '#b08458'); rrect(ctx, x - 30, y - 90, 60, 90, 4, '#6b4a2e'); poly(ctx, [[x - 160, y - 120], [x, y - 250], [x + 160, y - 120]], '#d9b56a'); for (let k = -3; k <= 3; k++) line(ctx, [x + k * 35, y - 135], [x + k * 18, y - 215], { w: 3, color: '#a88445' }); }
function house(x, y, w, h, roof, wall) { rrect(ctx, x - w / 2, y - h, w, h, 4, wall); for (let k = 0; k < 3; k++) rrect(ctx, x - w / 2 + 25 + k * (w - 70) / 2, y - h + 30, 40, 50, 3, '#ffe9a8', { w: 3 });
  poly(ctx, [[x - w / 2 - 40, y - h + 5], [x - w / 2 + 20, y - h - 90], [x + w / 2 - 20, y - h - 90], [x + w / 2 + 40, y - h + 5]], roof); }
function beach(t, o = {}) {
  const sk = SKY[o.tod || 'day']; let g = ctx.createLinearGradient(0, 0, 0, 520); g.addColorStop(0, sk[0]); g.addColorStop(1, sk[1]); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 540);
  if (o.sun) { const [sx, sy] = o.sun; circ(ctx, sx, sy, 70, o.tod === 'dusk' ? '#ff8a3d' : '#fff3a8', { stroke: null }); }
  for (const [cx, cy, sp] of [[300, 120, 8], [1100, 80, 5], [1650, 170, 7]]) { const xx = (cx + t * sp) % (W + 300) - 150; ell(ctx, xx, cy, 110, 34, 'rgba(255,255,255,0.85)'); ell(ctx, xx + 60, cy - 22, 70, 30, 'rgba(255,255,255,0.85)'); }
  g = ctx.createLinearGradient(0, 500, 0, 720); g.addColorStop(0, o.tod === 'dusk' ? '#3b6fa8' : '#2f8fd8'); g.addColorStop(1, '#5fc3e8'); ctx.fillStyle = g; ctx.fillRect(0, 500, W, 230);
  if (o.tod === 'dusk' && o.sun) { ctx.fillStyle = 'rgba(255,170,90,0.45)'; ctx.fillRect(o.sun[0] - 60, 505, 120, 200); }
  for (let r = 0; r < 4; r++) for (let k = 0; k < 9; k++) { const xx = ((k * 260 + r * 130 + t * (20 + r * 10)) % (W + 200)) - 100, yy = 540 + r * 45; ctx.beginPath(); ctx.arc(xx, yy, 22, 1.1 * Math.PI, 1.9 * Math.PI); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.stroke(); }
  ctx.fillStyle = '#f2d9a0'; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 715 + Math.sin(x / 90 + t * 1.6) * 10); ctx.lineTo(W, H); ctx.closePath(); ctx.fill();
  ctx.beginPath(); for (let x = 0; x <= W; x += 40) { const yy = 712 + Math.sin(x / 90 + t * 1.6) * 10; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.lineWidth = 12; ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.stroke();
  for (const [x, y] of [[420, 960], [1400, 1010], [980, 1040], [1750, 900]]) ell(ctx, x, y, 14, 8, '#e8c48a');
  if (o.village === 'new') { house(1420, 760, 260, 150, '#4a5d7a', '#efe6d6'); house(1720, 780, 240, 170, '#7a3d3d', '#f3ead8'); rrect(ctx, 1240, 745, 680, 30, 4, '#9a9a9a'); }
  else if (o.hut !== false) hut(1580, 760);
  pine(240, 790, o.pine ?? 0.7);
  if (o.tod === 'dusk') { ctx.fillStyle = 'rgba(255,120,60,0.12)'; ctx.fillRect(0, 0, W, H); }
}
const WEEDS = Array.from({ length: 14 }, (_, k) => [k * 160 + 40, 140 + (k * 53) % 120, k % 3]);
const BUB = Array.from({ length: 40 }, (_, k) => [(k * 211) % W, (k * 137) % H, 6 + (k % 4) * 4, 40 + (k % 5) * 20]);
function sea(t, scroll = 0) {
  let g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2a9ee0'); g.addColorStop(1, '#0b3c78'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.13; for (let k = 0; k < 6; k++) { const x = k * 360 + Math.sin(t * 0.5 + k) * 40; poly(ctx, [[x, 0], [x + 120, 0], [x + 320, H], [x + 160, H]], '#ffffff', { stroke: null }); } ctx.restore();
  ctx.fillStyle = '#e8d49a'; ctx.beginPath(); ctx.moveTo(0, H); for (let x = 0; x <= W; x += 60) ctx.lineTo(x, 960 + Math.sin(x / 200) * 25); ctx.lineTo(W, H); ctx.fill();
  for (const [x0, h, c] of WEEDS) { const x = ((x0 - scroll) % (W + 200) + W + 200) % (W + 200) - 100; ctx.beginPath(); ctx.moveTo(x, 990); for (let k = 1; k <= 8; k++) ctx.lineTo(x + Math.sin(t * 2 + k * 0.7 + x0) * 14, 990 - k * h / 8 * 1.6); ctx.lineWidth = 20; ctx.lineCap = 'round'; ctx.strokeStyle = ['#3f9a5e', '#2f7a4e', '#e86a7a'][c]; ctx.stroke(); }
  for (const [x0, y0, r, sp] of BUB) { const y = ((y0 - t * sp) % H + H) % H, x = x0 + Math.sin(t * 2 + y0) * 10; circ(ctx, x, y, r, 'rgba(255,255,255,0.25)', { stroke: 'rgba(255,255,255,0.7)', w: 3 }); }
}
function palace(cx, by, sc, t) { ctx.save(); ctx.translate(cx, by); ctx.scale(sc, sc);
  const g = ctx.createRadialGradient(0, -250, 50, 0, -250, 600); g.addColorStop(0, `rgba(255,240,170,${0.55 + 0.15 * Math.sin(t * 3)})`); g.addColorStop(1, 'rgba(255,240,170,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -250, 600, 0, TAU); ctx.fill();
  rrect(ctx, -520, -60, 1040, 60, 6, '#f0e2c0');
  for (const s of [-1, 1]) { rrect(ctx, s * 330 - 110, -260, 220, 200, 6, '#fff6ea'); for (const k of [-1, 0, 1]) rrect(ctx, s * 330 + k * 70 - 10, -260, 20, 200, 3, '#e03b3b', { w: 3 }); poly(ctx, [[s * 330 - 160, -250], [s * 330 - 90, -330], [s * 330 + 90, -330], [s * 330 + 160, -250]], '#1f9e8f'); }
  rrect(ctx, -170, -360, 340, 300, 6, '#fff6ea'); for (const k of [-2, -1, 0, 1, 2]) rrect(ctx, k * 70 - 11, -360, 22, 300, 3, '#e03b3b', { w: 3 });
  poly(ctx, [[-230, -350], [-140, -450], [140, -450], [230, -350]], '#e03b3b'); rrect(ctx, -110, -540, 220, 100, 6, '#fff6ea'); poly(ctx, [[-170, -530], [-80, -620], [80, -620], [170, -530]], '#1f9e8f');
  circ(ctx, 0, -650, 22, '#ffd23f'); rrect(ctx, -55, -170, 110, 110, 50, '#7a3d2b'); ctx.restore(); }
const SEASON = [['#ffd9e6', '#ff8fb5'], ['#bfe8b0', '#3f9a5e'], ['#ffe0b0', '#e8643a'], ['#dfe8f5', '#ffffff']];
function interior(t, o = {}) {
  ctx.fillStyle = '#f6e3b0'; ctx.fillRect(0, 0, W, H); ctx.fillStyle = '#e9cf8f'; ctx.fillRect(0, 0, W, 90);
  const wx = o.wx ?? 960, wy = o.wy ?? 330, wr = o.wr ?? 190;
  ctx.save(); ctx.beginPath(); ctx.arc(wx, wy, wr, 0, TAU); ctx.clip();
  if (o.season !== undefined) { const k = o.season, i = Math.floor(k) % 4, j = (i + 1) % 4, a = clamp((k % 1 - 0.8) / 0.2);
    for (const [ii, al] of [[i, 1], [j, a]]) { ctx.globalAlpha = al; ctx.fillStyle = SEASON[ii][0]; ctx.fillRect(wx - wr, wy - wr, wr * 2, wr * 2); ctx.fillStyle = ii === 3 ? '#ffffff' : '#9fd27a'; ctx.fillRect(wx - wr, wy + wr * 0.45, wr * 2, wr);
      tube(ctx, [[wx, wy + wr * 0.6], [wx + 6, wy + wr * 0.1], [wx - 4, wy - wr * 0.15]], 30, '#8a5a3c');
      const cc = [SEASON[ii][1] === '#ffffff' ? '#f4f7fb' : SEASON[ii][1]][0]; for (const [dx, dy, rr] of [[-70, -60, 80], [60, -70, 85], [0, -130, 85], [-10, -40, 70]]) circ(ctx, wx + dx, wy + dy, rr, cc, { stroke: ii === 3 ? '#b8c8de' : INK, w: 4 });
      for (let p = 0; p < 16; p++) { const px = wx - wr + ((p * 97 + t * 25) % (wr * 2)), py = wy - wr + ((p * 61 + t * (ii === 3 ? 110 : 60)) % (wr * 2)); circ(ctx, px, py, ii === 3 ? 7 : 9, ii === 3 ? '#ffffff' : SEASON[ii][1], { stroke: ii === 3 ? '#b8c8de' : INK, w: 2 }); } }
    ctx.globalAlpha = 1; }
  else { ctx.fillStyle = '#2a9ee0'; ctx.fillRect(wx - wr, wy - wr, wr * 2, wr * 2); fish(wx - wr + ((t * 80) % (wr * 2 + 200)) - 100, wy - 30, 0.5, 1, '#ffd23f'); fish(wx + wr - ((t * 60 + 120) % (wr * 2 + 200)) + 100, wy + 70, 0.4, -1, '#ff8fb5'); }
  ctx.restore(); circ(ctx, wx, wy, wr, null, { w: 18, stroke: '#b5382f' }); circ(ctx, wx, wy, wr + 12, null, { w: 5 });
  for (const x of [140, 560, 1360, 1780]) rrect(ctx, x - 28, 90, 56, 760, 4, '#d6382f');
  for (const x of [350, 1570]) { line(ctx, [x, 90], [x, 170], { w: 4 }); ell(ctx, x, 230 + Math.sin(t * 2 + x) * 4, 48, 62, '#ff7a3d', 0, { stroke: INK }); ell(ctx, x, 230, 22, 40, 'rgba(255,240,170,0.6)'); }
  ctx.fillStyle = '#d9c27a'; ctx.fillRect(0, 850, W, 230); for (let x = 0; x < W; x += 320) line(ctx, [x, 850], [x - 120, H], { w: 3, color: '#b8a05e' }); line(ctx, [0, 850], [W, 850], { w: 5 });
  if (o.dim) { ctx.fillStyle = `rgba(30,20,60,${o.dim})`; ctx.fillRect(0, 0, W, H); }
}
function table(x, y) { rrect(ctx, x - 170, y - 70, 340, 26, 6, '#b5382f'); rrect(ctx, x - 150, y - 46, 20, 46, 3, '#8a2a22'); rrect(ctx, x + 130, y - 46, 20, 46, 3, '#8a2a22');
  for (const [a, c] of [[-110, '#fff'], [-30, '#ffd23f'], [60, '#ff8fb5'], [125, '#fff']]) { ell(ctx, x + a, y - 76, 30, 10, '#ffffff', 0, { stroke: INK }); circ(ctx, x + a, y - 86, 12, c, { w: 3 }); } }
function title(t0, t1, u, a, b, size = 150) { const al = Math.min(prog(u, t0, t0 + 0.6), 1 - prog(u, t1 - 0.6, t1)); if (al <= 0) return; const sc = lerp(0.85, 1, easeOut(prog(u, t0, t0 + 0.6)));
  ctx.save(); ctx.translate(W / 2, 200); ctx.scale(sc, sc); text(ctx, a, 0, 0, { size, color: '#ffd23f', ow: 26, alpha: al }); text(ctx, b, 0, size * 0.78, { size: size * 0.4, color: '#ffffff', ow: 14, alpha: al }); ctx.restore(); }
// ---------- scenes ----------
const nod = (u, a, b, n = 2) => u > a && u < b ? Math.sin((u - a) / (b - a) * Math.PI * n) * 0.18 : 0;
const shake = (u, a, b) => u > a && u < b ? Math.sin((u - a) * 22) * 0.16 : 0;
const SC = [
  [5, (u, t) => { beach(t, { tod: 'dawn', sun: [960, lerp(600, 430, easeOut(prog(u, 0, 4)))] }); gull(lerp(300, 1500, u / 5), 260, t); gull(lerp(200, 1400, u / 5), 320, t + 0.3, 0.7); title(0.4, 4.6, u, '浦島太郎', 'Urashima Taro'); }],
  [4.5, (u, t) => { beach(t, { sun: [1700, 120] }); const k = ease(prog(u, 0, 3.0)), x = lerp(-150, 420, k), mv = u < 3.0;
    taro(x, 735 - (mv ? Math.abs(Math.sin(u * 7)) * 8 : 0), { pose: mv ? walk(u * 7) : {}, face: { mouth: u > 3.4 ? 'o' : 'smile', eyes: u > 3.4 ? 'shock' : undefined, happyEyes: u <= 3.4 }, tilt: u > 3.4 ? -0.08 : 0,
      prop: (c, h) => { line(c, h.back, [h.back[0] - 170, h.back[1] - 300], { w: 8, color: '#8a5a3c' }); ctx.beginPath(); ctx.moveTo(h.back[0] - 170, h.back[1] - 300); ctx.quadraticCurveTo(h.back[0] - 240, h.back[1] - 150, h.back[0] - 210, h.back[1] - 20); ctx.lineWidth = 2; ctx.strokeStyle = '#555'; ctx.stroke(); } }); }],
  [4.5, (u, t) => { beach(t, { sun: [1700, 120] }); const sh = Math.sin(u * 30) * 3;
    turtle(1240 + sh, 920, 0.8, -1, { head: 0, tear: false });
    const poke = k => Math.sin(u * 9 + k) * 0.25;
    [[1010, 1, '#ffcc4d'], [1470, -1, '#7ed38a'], [1330, -1, '#ff9a5a']].forEach(([x, f, c], i) => kid(x, 790 + (i === 2 ? -40 : 0), { f, c, face: { mouth: 'smirk', eyes: 'sly' },
      pose: { armF: [1.2 + poke(i), 1.5 + poke(i)] }, propFront: (cc, h) => line(cc, h.front, [h.front[0] + f * 110, h.front[1] + 40 + poke(i) * 60], { w: 7, color: '#8a5a3c' }) }));
    if (u > 2.4) { const p = [1250, 790]; ell(ctx, p[0] + 60, p[1], 8, 12, '#8fd0ff', 0, { stroke: INK, w: 2 }); }
    taro(420, 735, { face: { eyes: u > 1.4 ? 'shock' : undefined, mouth: u > 1.4 ? 'open' : 'line', sweat: u > 1.6, brows: u > 1.4 ? -1 : 0 }, prop: () => {} }); }],
  [5, (u, t) => { beach(t, { sun: [1700, 120] }); const k = ease(prog(u, 0, 1.1)), x = lerp(420, 790, k), mv = u < 1.1;
    const give = prog(u, 1.4, 2.0), run = ease(prog(u, 2.9, 4.8));
    turtle(1240, 920, 0.8, -1, { head: prog(u, 3.6, 4.4), eyes: 'open' });
    [[1010, 1, '#ffcc4d'], [1470, -1, '#7ed38a'], [1330, -1, '#ff9a5a']].forEach(([x0, f, c], i) => { const happy = u > 2.1; const rx = x0 + run * (900 + i * 100);
      kid(rx, 790 + (i === 2 ? -40 : 0) - (run > 0 ? Math.abs(Math.sin(u * 10 + i)) * 10 : 0), { f: run > 0 ? 1 : f, c, face: happy ? { mouth: 'laugh', happyEyes: true } : { mouth: 'o', eyes: 'shock' },
        pose: run > 0 ? walk(u * 10 + i) : { armF: happy ? [2.6, 2.9] : [0.2, 0.1] }, propFront: i === 0 && u > 2.0 ? (cc, h) => fish(h.front[0], h.front[1] - 20, 0.45, 1, '#9ab3c9') : undefined }); });
    taro(x, 735 - (mv ? Math.abs(Math.sin(u * 7)) * 8 : 0), { pose: mv ? walk(u * 7) : { armF: u < 1.4 ? [1.4 + Math.sin(u * 14) * 0.1, 1.9] : [lerp(1.3, 1.5, give), 1.5] }, face: { mouth: u > 2.1 ? 'smile' : 'line', brows: u < 1.4 ? 1 : 0 },
      propFront: u > 1.4 && u < 2.0 ? (c, h) => fish(h.front[0] + 20, h.front[1] - 10, 0.45, 1, '#9ab3c9') : undefined }); }],
  [4.5, (u, t) => { beach(t, { sun: [1700, 120] }); const k = ease(prog(u, 0, 2.2));
    const tx = lerp(1150, 1420, k), ty = lerp(930, 715, k), ts = lerp(0.8, 0.5, k);
    if (u < 2.4) turtle(tx, ty, ts, 1, { head: 1, smile: true, flap: Math.sin(u * 8) });
    else { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 712); ctx.clip(); turtle(1440, 715 + 10, 0.5, -1, { head: 1, smile: true, lift: 1, flap: Math.sin(u * 10) * 1.5 }); ctx.restore(); }
    taro(790, 735, { face: { mouth: 'smile', happyEyes: u > 2.4 }, pose: u > 2.4 ? { armF: [2.7, 2.9 + Math.sin(u * 9) * 0.4] } : {} }); }],
  [4.5, (u, t) => { beach(t, { tod: 'morning', sun: [400, 140] }); const k = easeOut(prog(u, 0.2, 1.6)), ty = lerp(700, 930, k);
    ctx.save(); if (k < 0.6) { ctx.beginPath(); ctx.rect(0, 0, W, lerp(712, 1080, k / 0.6)); ctx.clip(); }
    turtle(1250, ty, 0.95, -1, { head: 1, smile: u < 1.8 || u > 2.8, bow: u > 1.8 && u < 2.8 ? Math.sin((u - 1.8) / 1 * Math.PI) : 0, flap: u > 3.0 ? Math.sin(u * 8) : 0 }); ctx.restore();
    const sur = u > 1.7; taro(790, 735 - (u > 3.3 && u < 3.9 ? Math.sin((u - 3.3) / 0.6 * Math.PI) * 50 : 0), { face: { eyes: sur && u < 3.2 ? 'shock' : undefined, mouth: sur ? (u < 3.2 ? 'wide' : 'laugh') : 'line', happyEyes: u > 3.2 }, pose: sur && u < 3.2 ? { armF: [2.2, 2.6], armB: [-2.2, -2.6] } : {} }); }],
  [5, (u, t) => { sea(t, u * 260); const by = Math.sin(u * 2.4) * 18;
    for (let i = 0; i < 7; i++) fish(W + 200 - ((u * 420 + i * 70) % (W + 500)), 250 + (i % 3) * 60 + Math.sin(u * 3 + i) * 10, 0.4, -1, ['#ffd23f', '#ff8fb5', '#ff9a5a'][i % 3]);
    turtle(820, 700 + by, 1.6, 1, { head: 1, smile: true, flap: Math.sin(u * 5) });
    taro(780, 560 + by, { pose: { ...POSE.sit, armF: [1.6, 2.4], armB: [-0.4, 0.4] }, face: { mouth: u > 0.8 ? 'wide' : 'o', eyes: u > 0.8 && u < 2.5 ? 'shock' : undefined, happyEyes: u > 2.5 }, f: u > 1.8 && u < 3.2 ? -1 : 1 }); }],
  [4.5, (u, t) => { sea(t, 1300 + u * 120); palace(1150, 1000, lerp(0.45, 0.95, easeOut(prog(u, 0, 4.3))), t);
    const by = Math.sin(u * 2.4) * 12; turtle(330, 900 + by, 1.0, 1, { head: 1, smile: true, flap: Math.sin(u * 5) });
    taro(310, 810 + by, { s: 0.6, pose: { ...POSE.sit, armF: [2.4, 2.8], armB: [-0.5, 0.4] }, face: { mouth: 'wide', eyes: u > 1.2 ? 'shock' : undefined } }); }],
  [5.5, (u, t) => { interior(t); table(720, 930);
    taro(420, 830, { seat: '#7a3d8f', pose: { ...POSE.sit, armF: u > 2.3 ? [2.4 + Math.sin(u * 10) * 0.2, 2.8] : [0.8, 1.3] }, face: { mouth: u > 2.3 ? 'laugh' : 'smile', happyEyes: u > 2.3 } });
    const op = easeOut(prog(u, 0.2, 1.0)); otohime(1460, 780, { f: -1, face: { mouth: 'smile', happyEyes: u > 0.7, blush: true }, pose: { armF: [lerp(0.15, 1.9, op), lerp(0.1, 2.3, op)], armB: [lerp(-0.15, 1.0, op), lerp(-0.1, 1.4, op)] } });
    const d = prog(u, 0.9, 1.4); if (d > 0) { for (const [x0, c, fl, ph] of [[900, '#e8505b', false, 0], [1130, '#b08a5a', true, 1.5]]) { ctx.save(); ctx.globalAlpha = d; fish(x0 + Math.sin(u * 3 + ph) * 40, 640 - Math.abs(Math.sin(u * 5 + ph)) * 80, 0.9, ph ? -1 : 1, c, Math.sin(u * 5 + ph) * 0.35, fl); ctx.restore(); }
      for (let k = 0; k < 6; k++) { const a = u * 2 + k; circ(ctx, 1010 + Math.cos(a) * 260, 600 + Math.sin(a) * 120, 7, '#ffd23f', { stroke: null }); } } }],
  [3.5, (u, t) => { interior(t, { season: u / 3.5 * 4 * 0.99, wy: 380, wr: 280 });
    taro(560, 900, { seat: '#7a3d8f', s: 0.6, pose: { ...POSE.sit, armF: [2.4 + Math.sin(u * 12) * 0.25, 2.8] }, face: { mouth: 'laugh', happyEyes: true } });
    otohime(1380, 860, { s: 0.6, f: -1, face: { mouth: 'smile', happyEyes: true, blush: true } });
  }],
  [4.5, (u, t) => { interior(t, { dim: 0.28 }); const lean = 0.25;
    taro(700, 830, { seat: '#7a3d8f', pose: { ...POSE.sit, armF: [0.9, 1.5], armB: [0.7, 1.4] }, lean, tilt: 0.12, face: { eyes: 'closed', mouth: u > 1.4 && u < 2.4 ? 'o' : 'sad', brows: -1 } });
    const b = easeBack(prog(u, 0.5, 1.1)); if (b > 0) { ctx.save(); ctx.translate(1080, 330); ctx.scale(b, b);
      circ(ctx, -230, 230, 16, '#fff', { w: 4 }); circ(ctx, -180, 180, 26, '#fff', { w: 4 }); ell(ctx, 120, 0, 330, 200, '#fff', 0, { stroke: INK });
      ctx.save(); ctx.beginPath(); ctx.ellipse(120, 0, 300, 175, 0, 0, TAU); ctx.clip(); ctx.translate(-200, -280); ctx.scale(0.33, 0.52); beach(t, { tod: 'dusk', sun: [960, 380] }); ctx.restore(); ctx.restore(); }
    if (u > 2.6) otohime(lerp(1900, 1600, easeOut(prog(u, 2.6, 3.4))), 780, { f: -1, face: { brows: 1, mouth: 'o', sweat: true } }); }],
  [5, (u, t) => { interior(t, { dim: 0.12 }); const tr = ease(prog(u, 0.6, 1.8)), bx = lerp(1060, 860, tr), by = lerp(660, 690, tr);
    otohime(1220, 780, { f: -1, tilt: shake(u, 2.2, 3.7), face: { mouth: u > 2.2 && u < 3.7 ? 'line' : 'smile', brows: u > 2.2 && u < 3.7 ? 1 : 0, blush: true },
      pose: u < 1.9 ? { armF: [1.2, 1.5], armB: [1.1, 1.45] } : u < 3.7 ? { armF: [2.4, 3.0 + Math.sin(u * 16) * 0.35] } : {} });
    taro(700, 735, { tilt: nod(u, 3.9, 4.7, 2), pose: u > 1.6 ? { armF: [1.25, 1.55], armB: [1.15, 1.5] } : {}, face: { mouth: u > 3.9 ? 'smile' : 'o', eyes: u < 1.6 ? 'shock' : undefined } });
    box(bx, by, 1.0, 0); }],
  [5, (u, t) => { beach(t, { village: 'new', pine: 1.6, sun: [1700, 120] }); const k = ease(prog(u, 0, 1.3));
    if (k < 1) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 712); ctx.clip(); ctx.globalAlpha = 1 - k; turtle(lerp(1100, 1250, k), 720 + k * 40, 0.5, 1, { head: 1, flap: Math.sin(u * 8) }); ctx.restore(); }
    const look = u < 2.1 ? 1 : u < 3.2 ? -1 : 1; taro(860, 735, { f: look, tilt: u > 3.2 ? -0.1 : 0, pose: { armF: [1.2, 1.5], armB: [1.1, 1.45] }, face: { eyes: u > 1.3 ? 'shock' : undefined, mouth: u > 1.3 ? 'o' : 'line', sweat: u > 3.2, brows: u > 3.2 ? -1 : 0 } });
    box(860 + 120 * look * 0.2 + 70 * look, 690, 0.8, 0); }],
  [4.5, (u, t) => { beach(t, { tod: 'dusk', village: 'new', pine: 1.6, sun: [1300, 470] }); ell(ctx, 940, 900, 150, 50, '#8d8d8d', 0, { stroke: INK }); rrect(ctx, 800, 860, 280, 50, 25, '#9e9e9e');
    const op = easeBack(prog(u, 1.2, 1.6)); taro(940, 830, { pose: { ...POSE.sit, armF: [1.3, 1.6], armB: [1.2, 1.55] }, face: { eyes: u > 1.6 ? 'shock' : undefined, mouth: u > 1.6 ? 'wide' : 'line', sweat: u > 1.8 } });
    box(1060, 800, 0.8, op); smoke(1070, 760, easeOut(prog(u, 1.6, 3.4)) * 1.6, 1, t); if (u > 1.6 && u < 2.0) { ctx.fillStyle = `rgba(255,255,255,${(1 - (u - 1.6) / 0.4) * 0.6})`; ctx.fillRect(0, 0, W, H); } }],
  [8.5, (u, t) => { beach(t, { tod: 'dusk', village: 'new', pine: 1.6, sun: [1300, lerp(470, 520, u / 8.5)] }); ell(ctx, 940, 900, 150, 50, '#8d8d8d', 0, { stroke: INK }); rrect(ctx, 800, 860, 280, 50, 25, '#9e9e9e');
    const look = u > 2.0 && u < 3.8, sad = u > 3.9;
    taro(940, 830, { old: true, lean: 0.25, tilt: sad ? 0.15 : 0, pose: { ...POSE.sit, ...(look ? { armF: [1.6, 2.2], armB: [1.5, 2.1] } : { armF: [0.9, 1.5], armB: [0.8, 1.4] }) }, face: { eyes: look ? 'shock' : sad ? 'closed' : undefined, mouth: look ? 'wide' : sad ? 'o' : 'line', sweat: look, brows: sad ? -1 : 0 } });
    box(1140, 900, 0.6, 1); gull(lerp(1900, -100, prog(u, 3.5, 8)), 250, t, 0.9);
    smoke(1070, 760, 1.6 + u * 0.3, 1 - prog(u, 0, 2.0), t);
    const e = prog(u, 5.2, 6.0); if (e > 0) { ctx.fillStyle = `rgba(20,10,30,${e * 0.55})`; ctx.fillRect(0, 0, W, H); title(5.4, 99, u, 'おしまい', 'The End', 140); } }],
];
const ST = []; { let s = 0; for (const [d] of SC) { ST.push(s); s += d; } ST.push(s); }
export const DUR = ST.at(-1);
function draw(i, u, t, c) { ctx = c.getContext('2d'); ctx.save(); SC[i][1](u, t); ctx.restore(); }
function frame(t) { let i = 0; while (i + 1 < SC.length && t >= ST[i + 1]) i++;
  draw(i, t - ST[i], t, cv); ctx = cv.getContext('2d');
  // crossfade into next scene during last X sec
  if (i + 1 < SC.length && t > ST[i + 1] - X) { draw(i + 1, 0, t, cv2); ctx = cv.getContext('2d'); ctx.globalAlpha = (t - (ST[i + 1] - X)) / X; ctx.drawImage(cv2, 0, 0); ctx.globalAlpha = 1; }
  if (t < 0.4) { ctx.fillStyle = `rgba(0,0,0,${1 - t / 0.4})`; ctx.fillRect(0, 0, W, H); }
}
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/t-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(DUR * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
else if (a[2] === 'dur') console.log(DUR);
