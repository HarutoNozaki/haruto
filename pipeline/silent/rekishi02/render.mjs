// 歴史の教科書 中学 第2話 古代文明 Part1（四大文明） 1920x1080（ずんだもん×春日部つむぎ）
import fs from 'node:fs';
import * as FX from '../../short/flashy.mjs';
import { createCanvas, text, G, INK, TAU, clamp, lerp, prog, ease, easeOut, easeBack, shape, E, L, curve, arc, sparkle, exclaim } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { board, savanna, monkey, fire, handAxe, rock, chip, worldMap, arrowPath, cave, iceLand, seaSection, naumann, deer, tent, soil, timeline, stamp2, polishedAxe, pot, wheat, sheep, eraBadge, term } from './art.mjs';
G.clean = true;
const W = 1920, H = 1080, FPS = 30, GR = 900;
const cv = createCanvas(W, H);
function cam(cx, cy, z, fn, shake = 0) { const c = G.ctx; c.save(); c.translate(W / 2 + Math.sin(G.t * 53) * shake, H / 2 + Math.cos(G.t * 47) * shake); c.scale(z, z); c.translate(-cx, -cy); G.camz = z; fn(); c.restore(); G.camz = 1; }
const pop = (s, x, y, u, a, b = 1e9, o = {}) => { const al = Math.min(prog(u, a, a + 0.3), 1 - prog(u, b - 0.3, b)); if (al <= 0) return; const c = G.ctx; c.save(); c.translate(x, y); const sc = lerp(0.6, 1, easeBack(prog(u, a, a + 0.35))); c.scale(sc, sc); c.rotate(o.rot ?? 0);
  if (o.box) { const sz = o.size ?? 64, w = sz * [...s].length * 0.98 + 60; c.globalAlpha = al; shape([[-w / 2, -sz * 0.8], [w / 2, -sz * 0.8], [w / 2, sz * 0.8], [-w / 2, sz * 0.8]], o.box, { w: 1 }); c.globalAlpha = 1; }
  text(c, s, 0, 0, { size: o.size ?? 64, color: o.color ?? '#ffffff', ow: o.ow ?? 12, outline: o.outline, alpha: al }); c.restore(); };
const stamp = (s, x, y, u, a, o = {}) => { const k = prog(u, a, a + 0.25); if (k <= 0) return; const c = G.ctx; c.save(); c.translate(x, y); c.rotate(-0.18); const sc = lerp(2.2, 1, easeOut(k)); c.scale(sc, sc); c.globalAlpha = k;
  const sz = o.size ?? 110, w = sz * [...s].length * 1.0 + 70; c.lineWidth = 10; c.strokeStyle = o.col ?? '#e2483d'; c.strokeRect(-w / 2, -sz * 0.75, w, sz * 1.5); text(c, s, 0, 0, { size: sz, color: o.col ?? '#e2483d', ow: 0 }); c.restore(); };
const shakeAt = (u, list) => list.some(a => u > a && u < a + 0.35) ? 7 : 0;
const NARR = JSON.parse(fs.readFileSync(new URL('./audio/narr.json', import.meta.url)));
const off = (sc, k) => NARR.filter(n => n.scene === sc)[k]?.off ?? 99;
const pull = (u, x0, i) => POSE.walk(u * 5 + i, 0.8);
const card = (x, y, w, h, k, col = '#fffaf0') => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(easeBack(k), easeBack(k)); shape([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], col, { w: 1 }); c.restore(); };
// ---------- scenes ----------
const spear = (h, len = 200) => { const [x, y] = h.front; L([x - 20, y + 60], [x + 20, y - len], { w: 1.2, color: '#6b4424' }); shape([[x + 20, y - len], [x + 34, y - len - 50], [x + 8, y - len - 46]], '#9a958a', { w: 0.8 }); };
const MARCH = [['monkey'], ['enjin', 0.28], ['genjin', 0.12], ['shinjin', 0.03], ['man', 0]];


// ---------- 第2話の絵 ----------
const RIV = [[1050, 470, '#d9a84e', 'エジプト（ナイル川）', -300, 80], [1135, 430, '#6aa0d0', 'メソポタミア', 40, -110], [1270, 470, '#8ad06a', 'インダス', 120, 90], [1440, 410, '#f08a8a', '中国（黄河・長江）', 120, -110]];
const pyramid = (x, y, s) => { shape([[x - 260 * s, y], [x, y - 230 * s], [x + 260 * s, y]], '#d9a84e', { w: 1.1 }); shape([[x, y - 230 * s], [x + 260 * s, y], [x + 70 * s, y]], '#b88a3a', { w: 0.6 }); };
const house = (x, y, s) => { shape([[x - 90 * s, y], [x - 90 * s, y - 90 * s], [x + 90 * s, y - 90 * s], [x + 90 * s, y]], '#c99a64', { w: 1 }); shape([[x - 120 * s, y - 85 * s], [x, y - 170 * s], [x + 120 * s, y - 85 * s]], '#a0682e', { w: 1 }); };
const desert = (t, col = '#ecd39a') => { const c = G.ctx; const g = c.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#8fd0f0'); g.addColorStop(1, '#f6e8c8'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2000); E(1650, 200, 70, 70, '#fff2a0', { stroke: null }); c.fillStyle = col; c.fillRect(-800, 700, W + 1600, 1200); };
const riverBand = (t, flood = 0, y = 820, col = '#4a9ad0') => { const c = G.ctx; c.save(); c.fillStyle = col; c.beginPath(); c.moveTo(-800, y - 40 - flood * 30); for (let x = -800; x <= W + 800; x += 40) c.lineTo(x, y - 40 - flood * 30 + Math.sin(x * 0.01 + t) * 10); for (let x = W + 800; x >= -800; x -= 40) c.lineTo(x, y + 40 + flood * 30 + Math.sin(x * 0.012 + t) * 10); c.fill(); c.restore(); };
const city = (x, y, s) => { for (let k = 0; k < 5; k++) { const bx = x + (k - 2) * 90 * s, h = (80 + (k % 3) * 50) * s; shape([[bx - 40 * s, y], [bx - 40 * s, y - h], [bx + 40 * s, y - h], [bx + 40 * s, y]], ['#c98a54', '#b87a44', '#d8a070'][k % 3], { w: 0.8 }); } };
const glyphs = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-110, -110], [110, -110], [110, 110], [-110, 110]], '#f2dca8', { w: 1 }); E(-50, -50, 28, 16, '#ffffff', { w: 0.8 }); E(-50, -50, 9, 9, '#2a2220', { stroke: null }); L([-80, -40], [-20, -40], { w: 0.8 });
  shape([[20, -80], [60, -60], [80, -30], [40, -40], [20, -20]], '#3a7a5a', { w: 0.8 }); curve([[-80, 40], [-60, 20], [-40, 60], [-20, 30]], { w: 1.4, color: '#1f5a8a' }); E(50, 50, 30, 30, null, { w: 1.2, color: '#b8322c', stroke: '#b8322c', fill: null }); L([50, 20], [50, 80], { w: 1.2, color: '#b8322c' }); c.restore(); };
const tablet = (x, y, s, k = 1) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-170, -130], [170, -130], [170, 130], [-170, 130]], '#c8a27a', { w: 1.2 }); const n = Math.floor(k * 28);
  for (let i = 0; i < n; i++) { const cx = -130 + (i % 7) * 44, cy = -90 + Math.floor(i / 7) * 60; shape([[cx, cy], [cx + 22, cy + 8], [cx, cy + 16]], '#6a4a2e', { w: 0.4 }); L([cx + 18, cy + 8], [cx + 34, cy + 8], { w: 0.6, color: '#6a4a2e' }); } c.restore(); };
const moon = (x, y, t) => { const c = G.ctx; for (let i = 0; i < 5; i++) { const px = x - 240 + i * 120; E(px, y, 46, 46, '#4a4a5a', { w: 0.6 }); c.save(); c.beginPath(); c.arc(px, y, 46, 0, TAU); c.clip(); E(px + (i - 2) * 30 - (i < 2 ? 46 : 0) + (i > 2 ? 46 : 0), y, 46 * (1 - Math.abs(i - 2) * 0.35), 46, '#fff2a0', { stroke: null }); c.restore(); } };
const clock = (x, y, u) => { E(x, y, 170, 170, '#fffaf0', { w: 1.4 }); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; L([x + Math.sin(a) * 140, y - Math.cos(a) * 140], [x + Math.sin(a) * 160, y - Math.cos(a) * 160], { w: 1.2 }); } const a = u * 1.2; L([x, y], [x + Math.sin(a) * 130, y - Math.cos(a) * 130], { w: 1.4, color: '#e2483d' }); L([x, y], [x + Math.sin(a / 12) * 90, y - Math.cos(a / 12) * 90], { w: 2 }); text(G.ctx, '60', x, y + 70, { size: 48, color: '#2a2220', ow: 0 }); };
const grid = (t, k) => { const c = G.ctx; c.fillStyle = '#e8c89a'; c.fillRect(-800, -800, W + 1600, 2000); for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { if ((i + j * 6) / 24 > k) continue; const x = 200 + i * 260, y = 260 + j * 200; shape([[x, y], [x + 200, y], [x + 200, y + 140], [x, y + 140]], ['#c98a54', '#b87a44', '#d8a070'][(i + j) % 3], { w: 0.8 }); }
  c.fillStyle = '#6a6a72'; for (let j = 0; j < 4; j++) c.fillRect(160, 420 + j * 200 - 10, 1600 * k, 14); };
const seal = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-130, -130], [130, -130], [130, 130], [-130, 130]], '#e8dcc0', { w: 1.2 }); text(c, 'Ψ ◇ ‖ ∪', 0, -70, { size: 44, color: '#6a4a2e', ow: 0 }); E(0, 40, 70, 40, null, { w: 1, color: '#6a4a2e', stroke: '#6a4a2e', fill: null }); L([-60, 80], [60, 80], { w: 0.8, color: '#6a4a2e' }); c.restore(); };
const bronze = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-110, -60], [110, -60], [90, 60], [-90, 60]], '#5a8a6a', { w: 1.2 }); for (const dx of [-70, 0, 70]) shape([[dx - 10, 60], [dx + 10, 60], [dx + 6, 120], [dx - 6, 120]], '#4a7a5a', { w: 0.8 }); for (const dx of [-80, 80]) shape([[dx - 14, -60], [dx + 14, -60], [dx + 14, -100], [dx - 14, -100]], '#4a7a5a', { w: 0.8 }); L([-90, -10], [90, -10], { w: 0.8, color: '#2a4a3a' }); c.restore(); };
const bone = (x, y, s, k) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-200, -60], [200, -60], [220, 0], [200, 60], [-200, 60], [-220, 0]], '#f2e8d2', { w: 1.2 }); const n = Math.floor(k * 6); const ch = ['日', '月', '雨', '王', '人', '牛']; for (let i = 0; i < n; i++) text(c, ch[i], -150 + i * 60, 0, { size: 44, color: '#6a4a2e', ow: 0 }); c.restore(); };
const kanjiEvo = (v) => { const c = G.ctx; board(G.t); [['甲骨文字', '☉', '#f2e8d2'], ['いまの漢字', '日', '#fffaf0']].forEach(([l, ch, col], i) => { const k = prog(v, 0.3 + i * 1.2, 0.7 + i * 1.2); if (k <= 0) return; const x = 600 + i * 720; card(x, 480, 420, 420, k, col); if (k >= 1) { if (i === 0) { c.save(); c.strokeStyle = '#2a2220'; c.lineWidth = 16; c.beginPath(); c.arc(x, 470, 105, 0, 7); c.stroke(); c.fillStyle = '#2a2220'; c.beginPath(); c.arc(x, 470, 22, 0, 7); c.fill(); c.restore(); } else text(c, ch, x, 470, { size: 220, color: '#2a2220', ow: 0 }); text(c, l, x, 760, { size: 56, color: '#ffffff', ow: 0 }); } }); if (v > 1.2) { c.save(); c.fillStyle = '#f6d24a'; c.beginPath(); c.moveTo(925, 430); c.lineTo(1005, 480); c.lineTo(925, 530); c.fill(); c.restore(); } };
// ---------- チョーク ----------
const CHALK = new Map();
function chalkImg(s, size, col) { const key = s + size + col; if (CHALK.has(key)) return CHALK.get(key);
  const pad = size * 0.3, cv2 = createCanvas(1, 1); let x = cv2.getContext('2d'); x.font = `${size}px Dela`; const ws = [...s].map(ch => x.measureText(ch).width), tw = ws.reduce((a, b) => a + b, 0);
  const oc = createCanvas(Math.ceil(tw + pad * 2), Math.ceil(size * 1.6)); x = oc.getContext('2d'); x.font = `${size}px Dela`; x.textBaseline = 'middle'; x.fillStyle = col;
  let cx = pad; for (let k = 0; k < 3; k++) { x.globalAlpha = k ? 0.35 : 1; x.fillText(s, pad + (k ? (k - 1.5) * 2 : 0), oc.height / 2 + (k ? (1.5 - k) * 2 : 0)); }
  x.globalAlpha = 1; x.globalCompositeOperation = 'destination-out'; let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < oc.width * oc.height / 55; k++) { x.globalAlpha = 0.3 + rnd() * 0.7; x.fillRect(rnd() * oc.width, rnd() * oc.height, 1 + rnd() * 2.5, 1 + rnd() * 1.5); }
  for (let k = 0; k < oc.height / 5; k++) { x.globalAlpha = 0.25; const yy = rnd() * oc.height; x.fillRect(0, yy, oc.width, 1); }
  const v = { oc, ws, pad, tw }; CHALK.set(key, v); return v; }
function chalkWrite(c, s, cx, cy, size, col, k) { if (k <= 0) return null; const { oc, ws, pad, tw } = chalkImg(s, size, col), n = ws.length, x0 = cx - tw / 2 - pad, y0 = cy - oc.height / 2;
  const f = k * n, ci = Math.min(n - 1, Math.floor(f)), pk = k >= 1 ? 1 : f - ci; let xl = pad; for (let q = 0; q < ci; q++) xl += ws[q]; const xr = xl + ws[ci] * pk;
  c.save(); c.translate(0, 0); c.rotate(-0.015); c.beginPath(); c.rect(x0, y0, xl, oc.height); c.rect(x0 + xl, y0, xr - xl, oc.height); c.clip(); c.globalAlpha = 0.96; c.drawImage(oc, x0, y0); c.restore();
  return k >= 1 ? null : [x0 + xr, cy - size * 0.35 + size * 0.7 * (0.5 + 0.5 * Math.sin(pk * Math.PI * 4))]; }
function chalkHand(c, x, y, u, col = '#f4f1ea') { c.save(); c.translate(x, y); c.rotate(-0.6 + Math.sin(u * 30) * 0.05);
  c.fillStyle = 'rgba(0,0,0,0.28)'; c.beginPath(); c.roundRect(4, 10, 30, 150, 10); c.fill();
  c.fillStyle = col; c.strokeStyle = '#2a2220'; c.lineWidth = 3; c.beginPath(); c.roundRect(-15, 0, 30, 150, 10); c.fill(); c.stroke();
  c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(-12, 8, 6, 136); c.restore(); }
function chalkDust(c, u, a, b, tip) { if (u < a) return; c.save(); for (let k = 0; k < 40; k++) { const t0 = a + (k / 40) * (b - a); if (u < t0) break; const age = u - t0; if (age > 0.9) continue;
  const n = ((k * 9301 + 49297) % 233280) / 233280, x = 420 + n * 1080 + Math.sin(k) * 30 * age, y = 330 + (k % 3) * 120 + age * 220; c.globalAlpha = (1 - age / 0.9) * 0.6; c.fillStyle = '#ffffff'; c.fillRect(x, y, 4, 4); } c.restore(); }
const SC = [
  [(u, t) => { // 0 つかみ：黒板にチョークで書いていく → 進化の行進 → 問い
    const c = G.ctx, L1 = off(0, 3), TA = 8.1;
    const band = (s, x, y, col, a, from, size = 58) => { const k = easeOut(prog(u, a, a + 0.3)); if (k <= 0) return; const w = size * [...s].length + 80, xx = lerp(from, x, k); c.save(); c.translate(xx, y); c.rotate(-0.03); shape([[-w / 2 - 20, -size * 0.85], [w / 2, -size * 0.85], [w / 2 + 20, size * 0.85], [-w / 2, size * 0.85]], col, { w: 1.2 }); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
    const card = (s, x, y, col, a, size = 66) => { const k = prog(u, a, a + 0.18); if (k <= 0) return; const w = size * [...s].length * 0.98 + 90, sc = lerp(1.5, 1, easeOut(k)); c.save(); c.translate(x, y); c.rotate(-0.025); c.scale(sc, sc); c.globalAlpha = Math.min(1, k * 3);
      c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(-w / 2 + 10, -size * 0.85 + 12, w, size * 1.7); shape([[-w / 2, -size * 0.85], [w / 2, -size * 0.85], [w / 2, size * 0.85], [-w / 2, size * 0.85]], col, { w: 1.2 });
      E(-w / 2 + 34, -size * 0.85 + 4, 16, 16, '#e2302a', { w: 0.8 }); E(w / 2 - 34, -size * 0.85 + 4, 16, 16, '#e2302a', { w: 0.8 }); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
    if (u < TA) { // A: 黒板にチョークで書く
      board(t); let tip = null;
      const r1 = chalkWrite(c, 'アニメでわかる', W / 2, 300, 112, '#ffe14d', prog(u, 0.2, 1.0)); if (r1) tip = [...r1, '#ffe14d'];
      const r2 = chalkWrite(c, '歴史の教科書', W / 2, 500, 236, '#ffffff', prog(u, 1.1, 2.7)); if (r2) tip = [...r2, '#f4f1ea'];
      const ku = prog(u, 2.7, 2.95); if (ku > 0) { c.save(); c.globalAlpha = 0.85; c.lineCap = 'round'; c.strokeStyle = '#ffe14d'; c.lineWidth = 12; for (const [dy, dx] of [[0, 0], [26, 40]]) { c.beginPath(); c.moveTo(W / 2 - 720 + dx, 650 + dy); c.lineTo(lerp(W / 2 - 720 + dx, W / 2 + 720 - dx, ku), 650 + dy - 8 * ku); c.stroke(); } c.restore(); if (ku < 1) tip = [lerp(W / 2 - 720, W / 2 + 720, ku), 650, '#ffe14d']; }
      card('中学教科書版！', 610, 840, '#2f8a4a', 3.0); card('古代文明 Part1', 1300, 840, '#1f3a8a', 6.0);
      const r3 = chalkWrite(c, '第2話', 330, 170, 104, '#ff8fb0', prog(u, 4.9, 5.5)); if (r3) tip = [...r3, '#ff8fb0']; if (u > 5.5) { c.save(); c.globalAlpha = 0.85 * prog(u, 5.5, 5.7); c.strokeStyle = '#ff8fb0'; c.lineWidth = 8; c.beginPath(); c.ellipse(330, 170, 175, 78, -0.04, 0, TAU); c.stroke(); c.restore(); }
      chalkDust(c, u, 0.2, 5.5, tip); if (tip) chalkHand(c, tip[0], tip[1], u, tip[2]);
      const fl = prog(u, TA - 0.25, TA); if (fl > 0) { c.fillStyle = `rgba(255,255,255,${fl})`; c.fillRect(0, 0, W, H); } return; }
    // B: 進化の行進 → 問い
    const v = u - TA, z = lerp(1.25, 1.0, easeOut(prog(v, 0, 1.2))); const sh = v > 1.2 && v < 1.5 ? 12 : 0;
    cam(960, 560, z, () => { worldMap(t); RIV.forEach(([x, y, col], i) => { const k = prog(v, 0.2 + i * 0.2, 0.5 + i * 0.2); if (k > 0) { G.ctx.save(); G.ctx.globalAlpha = 0.5 * (0.6 + 0.4 * Math.sin(u * 5 + i)); E(x, y, 70 * k, 70 * k, col, { stroke: null }); G.ctx.restore(); E(x, y, 14 * k, 14 * k, '#e2483d', { w: 1 }); } }); }, sh);
    if (v < 0.4) { c.save(); c.fillStyle = `rgba(255,255,255,${1 - v / 0.4})`; c.fillRect(0, 0, W, H); c.restore(); }
    const kq = prog(v, 1.2, 1.42); if (kq > 0) { c.save(); c.globalAlpha = 0.85; FX.speedLines(c, W / 2, 330, W, H, { n: 80, col: 'rgba(255,255,255,0.35)', r0: 0.32 }); c.restore();
      c.save(); c.translate(W / 2, 330); const s = lerp(2.6, 1, easeOut(kq)) * (1 + 0.025 * Math.sin(u * 7)); c.scale(s, s); c.globalAlpha = Math.min(1, kq * 2); FX.big(c, '文明はどこで生まれた？', 0, 0, 140, FX.WHITE, { rot: -0.03, font: 'Dela' }); c.restore(); }
    band('中学教科書版！', 290, 90, '#2f8a4a', 0.3, -400, 44); band('第2話', 625, 90, '#c2185b', 0.38, -500, 44); band('古代文明 Part1', 1040, 90, '#1f3a8a', 0.45, -600, 44);
    if (u > L1) stamp('大きな川のそば！', 960, 760, u, L1 + 0.6, { size: 90 }); }],
  [(u, t) => { // 1 今回の流れ
    board(t, '第2話の流れ'); const c = G.ctx;
    [[300, '農耕', 0.3, () => { for (let k = 0; k < 5; k++) wheat(240 + k * 30, 700, 1.0, t); }], [760, '国と王', 1.2, () => person(760, 760, 'lord', { s: 0.9, face: { eyes: 'happy', mouth: 'smile' } })], [1220, '文字', 2.1, () => glyphs(1220, 600, 1.2)], [1650, '四大文明', 3.0, () => pyramid(1650, 700, 0.8)]].forEach(([x, l, a, fn], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 580, 380, 520, k, '#fffaf0');
      if (k < 1) return; fn(); text(c, l, x, 380, { size: 64, color: '#2a2220', ow: 0 }); if (i < 3) text(c, '▶', x + 225, 580, { size: 50, color: '#f6d24a', ow: 0 }); }); }],
  [(u, t) => { // 2 農耕→住みつく→貧富の差
    const L1 = off(2, 1), L2 = off(2, 2); const c = G.ctx;
    cam(960, 540, 1.0, () => { savanna(t, { sun: [300, 220] }); for (let k = 0; k < 16; k++) wheat(80 + k * 44, 1000, 1.3, t); house(1300, 960, 1.0); house(1600, 970, 0.8);
      if (u < L1) { person(700, 1000, 'shinjin', { s: 1.1, f: 1, face: { eyes: 'happy', mouth: 'smile' } }); sheep(1000, 990, 1.1, t); }
      else { person(650, 1000, 'lord', { s: 1.25, f: 1, face: { eyes: 'happy', mouth: 'smile' } }); for (let k = 0; k < 4; k++) E(820 + (k % 2) * 60, 990 - Math.floor(k / 2) * 50, 34, 26, '#e8c070', { w: 0.8 });
        person(1050, 1000, 'shinjin', { s: 1.0, f: -1, seed: 2, face: { eyes: 'sad', mouth: 'frown' } }); E(1150, 995, 30, 22, '#e8c070', { w: 0.8 }); } });
    pop('農耕・牧畜 → 食べ物をたくわえる', 960, 150, u, 0.8, L1, { size: 64, color: '#ffffff', ow: 0, box: '#a07a2a' }); pop('一か所に住みつく', 960, 300, u, 5.5, L1, { size: 60, color: '#ffffff', ow: 0, box: '#3a7a5a' });
    if (u > L1) term(c, '貧富の差', 'ひんぷのさ', 960, 220, prog(u, L1 + 2.6, L1 + 3.0)); if (u > L2) pop('平等じゃない…', 1450, 420, u, L2 + 0.2, 99, { size: 60, color: '#3f9a3a', ow: 12, outline: '#ffffff' }); }],
  [(u, t) => { // 3 王と国 → 金属器・文字 → 文明
    const L1 = off(3, 1); const c = G.ctx;
    if (u < L1) { cam(960, 540, 1.0, () => { savanna(t, { dusk: true, sun: [1600, 520] }); person(960, 900, 'lord', { s: 1.5, face: { eyes: 'happy', mouth: 'open' }, pose: { armF: [2.4, 2.8] } }); [[500, 0], [700, 1], [1220, 2], [1420, 3]].forEach(([x, i]) => person(x, 1000, 'man', { s: 0.9, f: x < 960 ? 1 : -1, seed: i, face: { eyes: 'normal', mouth: 'smile' } })); });
      pop('指導者 → 王', 960, 160, u, 1.0, 99, { size: 76, color: '#ffffff', ow: 0, box: '#b8322c' }); pop('国ができる', 960, 300, u, 4.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#3d5f8f' }); return; }
    board(t); [[480, '金属器', 'きんぞくき', () => { bronze(480, 560, 1.2); }, L1 + 0.6], [1440, '文字', 'もじ', () => glyphs(1440, 560, 1.6), L1 + 3.2]].forEach(([x, k1, y1, fn, a]) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 560, 560, 380, k, '#fffaf0'); if (k >= 1) fn(); text(c, k1, x, 820, { size: 64, color: '#ffffff', ow: 0, alpha: k }); });
    text(c, '青銅器・鉄器', 480, 900, { size: 44, color: '#dfe8e0', ow: 0, alpha: prog(u, L1 + 1.4, L1 + 1.8) });
    term(c, '文明', 'ぶんめい', 960, 200, prog(u, L1 + 6.4, L1 + 6.8), 110); }],
  [(u, t) => { // 4 大きな川のそば → 四大文明
    const L1 = off(4, 1), L2 = off(4, 2); const c = G.ctx;
    if (u > L1 && u < L2) { cam(960, 540, 1.0, () => { savanna(t, { sun: [300, 220] }); riverBand(t); for (let k = 0; k < 12; k++) wheat(100 + k * 48, 1010, 1.2, t); person(1300, 1000, 'shinjin', { s: 1.1, f: -1, face: { eyes: 'happy', mouth: 'smile' } }); });
      pop('水が使える → 農業ができる', 960, 160, u, L1 + 0.6, 99, { size: 66, color: '#ffffff', ow: 0, box: '#1f5a8a' }); return; }
    cam(960, 540, 1.0, () => { worldMap(t); RIV.forEach(([x, y, col, nm, dx, dy], i) => { const k = prog(u, (u < L2 ? 1.0 : L2 + 0.4) + i * (u < L2 ? 0.4 : 1.4), (u < L2 ? 1.3 : L2 + 0.7) + i * (u < L2 ? 0.4 : 1.4)); if (k <= 0) return; G.ctx.save(); G.ctx.globalAlpha = 0.45; E(x, y, 60, 60, col, { stroke: null }); G.ctx.restore(); E(x, y, 14, 14, '#e2483d', { w: 1 });
      if (u > L2) pop(nm, x + dx, y + dy, u, L2 + 0.4 + i * 1.4, 99, { size: 44, color: '#ffffff', ow: 0, box: col }); }); });
    if (u < L2) pop('大きな川のそば', 960, 140, u, 0.6, 99, { size: 80, color: '#ffffff', ow: 0, box: '#1f5a8a' }); else term(c, '四大文明', 'よんだいぶんめい', 960, 150, prog(u, L2 + 5.8, L2 + 6.2), 92); }],
  [(u, t) => { // 5 エジプト文明
    const L1 = off(5, 1), L2 = off(5, 2), L3 = off(5, 3), L4 = off(5, 4); const c = G.ctx;
    if (u < L3) { cam(960, 540, 1.0, () => { desert(t); riverBand(t, u > L2 ? 0.5 + 0.5 * Math.sin(u * 1.5) : 0); pyramid(1450, 900, 1.3); pyramid(1150, 920, 0.8); for (let k = 0; k < 10; k++) wheat(120 + k * 46, 1010, 1.1, t); });
      pop('紀元前3000年ごろ', 480, 160, u, 0.6, 99, { size: 72, color: '#ffffff', ow: 0, box: '#b8322c' }); term(c, 'エジプト文明', 'ナイル川', 1350, 200, prog(u, 2.0, 2.4), 84);
      if (u > L1 && u < L2) { card(960, 620, 1200, 220, prog(u, L1, L1 + 0.3), '#fffaf0'); text(c, '紀元前 ＝ 西暦1年より前', 960, 620, { size: 64, color: '#2a2220', ow: 0, alpha: prog(u, L1 + 0.3, L1 + 0.5) }); }
      if (u > L2) { pop('毎年あふれて 肥えた土を運ぶ', 960, 380, u, L2 + 1.5, 99, { size: 58, color: '#ffffff', ow: 0, box: '#1f5a8a' }); term(c, '太陽暦', 'たいようれき', 480, 600, prog(u, L2 + 6.0, L2 + 6.4), 84); } return; }
    if (u < L4 - 0.2 || u > L4 + 2.2) { cam(lerp(960, 1100, ease(prog(u, L3, L3 + 3))), 600, lerp(1, 1.3, ease(prog(u, L3, L3 + 3))), () => { desert(t); pyramid(1100, 950, 2.2); person(600, 1000, 'man', { s: 0.9, f: 1, face: { eyes: 'wide', mouth: 'o' } }); });
      term(c, 'ピラミッド', '王の墓とされる', 480, 200, prog(u, L3 + 1.2, L3 + 1.6), 84); }
    else { board(t); glyphs(960, 520, 2.6); }
    if (u > L3 + 4.0) term(c, '象形文字', 'しょうけいもじ', 960, 860, prog(u, L3 + 5.4, L3 + 5.8), 84); if (u > L4) pop('絵みたい！', 1500, 300, u, L4 + 0.2, 99, { size: 80, color: '#3f9a3a', ow: 14, outline: '#ffffff' }); }],
  [(u, t) => { // 6 メソポタミア文明
    const L1 = off(6, 1), L2 = off(6, 2), L3 = off(6, 3), L4 = off(6, 4); const c = G.ctx;
    if (u < L1) { cam(960, 540, 1.0, () => { desert(t, '#e8cf98'); riverBand(t, 0, 760, '#4a9ad0'); riverBand(t, 0, 980, '#3a8ac0'); city(1350, 900, 1.0); city(700, 900, 0.7); });
      term(c, 'メソポタミア文明', 'チグリス川・ユーフラテス川', 960, 200, prog(u, 1.2, 1.6), 80); return; }
    board(t);
    if (u < L2) { tablet(960, 500, 1.6, prog(u, L1 + 1.0, L1 + 4.0)); term(c, 'くさび形文字', 'くさびがたもじ（粘土板）', 960, 860, prog(u, L1 + 3.4, L1 + 3.8), 84); return; }
    if (u < L4) { moon(560, 480, t); term(c, '太陰暦', 'たいいんれき', 560, 820, prog(u, L2 + 2.0, L2 + 2.4), 80); clock(1360, 480, u); term(c, '60進法', 'ろくじっしんほう', 1360, 820, prog(u, L2 + 4.6, L2 + 5.0), 80);
      if (u > L3) pop('1時間＝60分 ・ 1分＝60秒', 960, 180, u, L3 + 0.3, 99, { size: 64, color: '#ffffff', ow: 0, box: '#b8322c' }); return; }
    tablet(960, 470, 1.3, 1); term(c, 'ハンムラビ法典', 'ハンムラビ王', 960, 830, prog(u, L4 + 1.2, L4 + 1.6), 90); }],
  [(u, t) => { // 7 インダス文明
    const L1 = off(7, 1), L2 = off(7, 2), L3 = off(7, 3); const c = G.ctx;
    if (u < L1) { cam(960, 540, 1.0, () => { savanna(t, { sun: [1600, 220] }); riverBand(t, 0, 900); city(960, 880, 1.2); });
      pop('紀元前2500年ごろ', 480, 160, u, 0.6, 99, { size: 72, color: '#ffffff', ow: 0, box: '#b8322c' }); term(c, 'インダス文明', 'インダス川', 1350, 200, prog(u, 2.0, 2.4), 84); return; }
    if (u < L3) { cam(960, 540, lerp(1.0, 1.15, prog(u, L1, L3)), () => { grid(t, prog(u, L1 + 0.5, L1 + 4.5)); person(1500, 1000, 'man', { s: 1.0, f: -1, face: { eyes: 'wide', mouth: 'o' } }); });
      term(c, 'モヘンジョ・ダロ', 'まっすぐな道路・下水道', 760, 160, prog(u, L1 + 1.0, L1 + 1.4), 80); if (u > L2) pop('4500年前に下水道！？', 960, 900, u, L2 + 0.2, 99, { size: 72, color: '#ffd23f', ow: 16, outline: '#2a1a10' }); return; }
    board(t); seal(960, 500, 1.6); term(c, 'インダス文字', 'まだ読み解かれていない', 960, 840, prog(u, L3 + 0.8, L3 + 1.2), 84); }],
  [(u, t) => { // 8 中国文明（殷・甲骨文字）
    const L1 = off(8, 1), L2 = off(8, 2), L3 = off(8, 3), L4 = off(8, 4); const c = G.ctx;
    if (u < L1) { cam(960, 540, 1.0, () => { savanna(t, { sun: [300, 220] }); riverBand(t, 0, 860, '#c8a050'); riverBand(t, 0, 1010, '#4a9ad0'); for (let k = 0; k < 10; k++) wheat(1100 + k * 60, 960, 1.0, t); });
      term(c, '中国文明', '黄河・長江', 960, 200, prog(u, 1.2, 1.6), 90); pop('黄河', 480, 760, u, 2.2, 99, { size: 56, color: '#ffffff', ow: 0, box: '#a07a2a' }); pop('長江', 480, 930, u, 3.2, 99, { size: 56, color: '#ffffff', ow: 0, box: '#1f5a8a' }); return; }
    board(t);
    if (u < L2) { pop('紀元前16世紀ごろ', 960, 200, u, L1 + 0.4, 99, { size: 72, color: '#ffffff', ow: 0, box: '#b8322c' }); term(c, '殷', 'いん', 600, 520, prog(u, L1 + 3.0, L1 + 3.4), 160); bronze(1300, 560, 1.6 * easeBack(prog(u, L1 + 5.0, L1 + 5.5))); text(c, '青銅器', 1300, 820, { size: 60, color: '#ffffff', ow: 0, alpha: prog(u, L1 + 5.4, L1 + 5.8) }); return; }
    if (u < L3) { bone(960, 500, 1.6, prog(u, L2 + 3.0, L2 + 6.5)); pop('うらないの結果を刻む', 960, 180, u, L2 + 0.6, 99, { size: 62, color: '#ffffff', ow: 0, box: '#5a3820' }); term(c, '甲骨文字', 'こうこつもじ', 960, 860, prog(u, L2 + 6.0, L2 + 6.4), 90); return; }
    kanjiEvo(u - L3); if (u > L4) pop('漢字のご先祖さま！', 960, 880, u, L4 + 0.3, 99, { size: 72, color: '#3f9a3a', ow: 14, outline: '#ffffff' }); }],
  [(u, t) => { // 9 まとめ
    board(t, 'まとめ　四大文明'); const c = G.ctx;
    [['エジプト文明', 'ナイル川', '象形文字・太陽暦・ピラミッド', '#d9a84e'], ['メソポタミア文明', 'チグリス川・ユーフラテス川', 'くさび形文字・太陰暦・60進法', '#6aa0d0'], ['インダス文明', 'インダス川', 'モヘンジョ・ダロ・インダス文字', '#8ad06a'], ['中国文明', '黄河・長江', '殷・甲骨文字・青銅器', '#f08a8a']].forEach(([a, b, d, col], i) => {
      const k = prog(u, 0.6 + i * 2.6, 1.0 + i * 2.6); if (k <= 0) return; const x = i % 2 ? 1400 : 520, y = i < 2 ? 380 : 740; c.save(); c.globalAlpha = k; shape([[x - 400, y - 140], [x + 400, y - 140], [x + 400, y + 140], [x - 400, y + 140]], '#fffaf0', { w: 1 }); c.fillStyle = col; c.fillRect(x - 396, y - 136, 18, 272);
      text(c, a, x, y - 80, { size: 54, color: '#2a2220', ow: 0 }); text(c, b, x, y, { size: 42, color: '#1f5a8a', ow: 0 }); text(c, d, x, y + 74, { size: 36, color: '#e2483d', ow: 0 }); c.restore(); }); }],
  [(u, t) => { // 10 登録・いいね＋更新時間＋次回
    const L0 = off(10, 1), L1 = off(10, 2); board(t); const c = G.ctx;
    if (u > L0 && u < L1) { const k = prog(u, L0, L0 + 0.3) * (1 - prog(u, L1 - 0.3, L1)); c.save(); c.globalAlpha = k; c.fillStyle = 'rgba(20,40,30,0.92)'; c.fillRect(160, 560, W - 320, 400); c.restore();
      pop('中学・高校の歴史の教科書にそって', 960, 630, u, L0 + 0.2, L1, { size: 62, color: '#ffffff', ow: 0 }); pop('毎日アニメで解説中！', 960, 730, u, L0 + 1.4, L1, { size: 72, color: '#ffe14d', ow: 0 });
      [['歴史が好きな人に', 520, '#2f8a4a'], ['学び直しに', 960, '#1f3a8a'], ['テスト勉強にも！', 1400, '#c2185b']].forEach(([s, x, col], i) => pop(s, x, 870, u, L0 + 4.4 + i * 0.9, L1, { size: 50, color: '#ffffff', ow: 0, box: col })); }
    pop('見てくれてありがとう！', 960, 200, u, 0.2, 99, { size: 90, color: '#f6d24a', ow: 0 });
    { const k = prog(u, 1.2, 1.6); if (k > 0) { c.save(); c.translate(700, 420); c.scale(easeBack(k), easeBack(k)); shape([[-230, -70], [230, -70], [230, 70], [-230, 70]], '#e2302a', { w: 1.2 }); text(c, 'チャンネル登録', 0, 0, { size: 58, color: '#ffffff', ow: 0 }); c.restore(); } }
    { const k = prog(u, 2.6, 3.0); if (k > 0) { c.save(); c.translate(1260, 420); c.scale(easeBack(k), easeBack(k)); shape([[-170, -70], [170, -70], [170, 70], [-170, 70]], '#ffffff', { w: 1.2 }); text(c, 'いいね！', 0, 0, { size: 58, color: '#2a2220', ow: 0 }); c.restore(); }
      const tap = prog(u, 3.4, 3.8); if (tap > 0 && tap < 1) { c.save(); c.globalAlpha = 1 - tap; E(1260, 420, 200 * tap + 40, 200 * tap + 40, null, { w: 1.4, color: '#f6d24a' }); c.restore(); } }
    if (u > L1) { pop('毎日更新 中学版12時・高校版17時', 960, 640, u, L1 + 0.2, 99, { size: 68, color: '#ffffff', ow: 0, box: '#2f5a46' }); pop('次回 古代文明 Part2（中国の統一・ギリシャ・ローマ）', 960, 820, u, L1 + 2.4, 99, { size: 56, color: '#2a2220', ow: 0, box: '#f6d24a' }); }
    const e = prog(u, G.dur - 1.0, G.dur); if (e > 0) { c.fillStyle = `rgba(0,0,0,${e})`; c.fillRect(0, 0, W, H); } }],
];
const MIN = [14, 8, 18, 16, 18, 32, 30, 24, 30, 14, 12];
const ERA = ['', '', '新石器時代〜', '文明のおこり', '文明のおこり', '紀元前3000年ごろ', '紀元前3500年ごろ〜', '紀元前2500年ごろ', '紀元前16世紀ごろ', '', ''];
const ND = SC.map((s, i) => Math.max(MIN[i], ...NARR.filter(n => n.scene === i).map(n => n.off + n.dur + 0.6)));
const ST = []; { let s = 0; for (const d of ND) { ST.push(s); s += d; } ST.push(s); }
fs.writeFileSync(new URL('./audio/timing.json', import.meta.url), JSON.stringify({ ND, ST }));
const SPK = { 3: ['ずんだもん', '#3f9a3a'], 8: ['つむぎ', '#d9952a'] };
function chunks(s, M = 27) { const sent = s.match(/[^。！？]+[。！？」]*|[^。！？]+$/g) || [s]; const out = []; let cur = '';
  const pushPieces = (x) => { if (x.length <= M) return [x]; const parts = x.match(/[^、…]+[、…]*/g) || [x]; const r = []; let c2 = ''; for (const p2 of parts) { if ((c2 + p2).length > M && c2) { r.push(c2); c2 = ''; } c2 += p2; } if (c2) r.push(c2); return r; };
  for (const x of sent.flatMap(pushPieces)) { if ((cur + x).length > M && cur) { out.push(cur); cur = ''; } cur += x; } if (cur) out.push(cur); return out; }
function caption(t) { const n = NARR.find(n => { if (n.scene === 0 && n.off < 5) return false; const s = ST[n.scene] + n.off; return t >= s - 0.05 && t <= s + n.dur + 0.25; }); if (!n) return; const c = cv.getContext('2d');
  const ch = chunks(n.text), tot = ch.reduce((a2, x) => a2 + x.length, 0); let acc = 0, s = ch[0]; const p = (t - ST[n.scene] - n.off) / n.dur * tot; for (const x of ch) { if (p >= acc) s = x; acc += x.length; }
  let rows = [s]; if (s.length > 30) { const m = s.length / 2; const cand = [...s].map((ch2, k) => '、。…？！'.includes(ch2) && k > 3 && k < s.length - 3 ? k + 1 : -1).filter(k => k > 0); const k = cand.length ? cand.reduce((a2, b2) => Math.abs(b2 - m) < Math.abs(a2 - m) ? b2 : a2) : Math.ceil(m); rows = Math.abs(k - m) < m * 0.6 ? [s.slice(0, k), s.slice(k)] : [s.slice(0, Math.ceil(m)), s.slice(Math.ceil(m))]; }
  const [nm, col] = SPK[n.spk] || ['', '#2a2220'];
  rows.forEach((r, k) => text(c, r, W / 2, H - 62 - (rows.length - 1 - k) * 66, { size: 54, color: '#ffffff', outline: col, ow: 10 }));
  const ty = H - 62 - (rows.length - 1) * 66 - 62, tw = nm.length * 34 + 40; G.ctx = c; c.save(); c.globalAlpha = 0.95; shape([[120, ty - 26], [120 + tw, ty - 26], [120 + tw, ty + 26], [120, ty + 26]], col, { w: 0.8 }); c.restore(); text(c, nm, 120 + tw / 2, ty, { size: 34, color: '#ffffff', ow: 0 }); }
function frame(t) { let i = 0; while (i + 1 < SC.length && t >= ST[i + 1]) i++;
  G.ctx = cv.getContext('2d'); G.t = t; G.dur = ND[i]; G.hairpin = 0; G.ctx.save(); SC[i][0](t - ST[i], t); G.ctx.restore(); const c = G.ctx;
  for (const b of [ST[1], ST[2], ST[4], ST[5], ST[6], ST[7], ST[8], ST[9], ST[10]]) { const d = Math.abs(t - b); if (d < 0.3) { c.fillStyle = `rgba(0,0,0,${1 - d / 0.3})`; c.fillRect(0, 0, W, H); } }
  G.ctx = c; eraBadge(c, ERA[i]); if (!process.env.NOCAP) caption(t); if (t < 0.4) { c.fillStyle = `rgba(0,0,0,${1 - t / 0.4})`; c.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'dur') console.log(ST.map(x => x.toFixed(1)).join(' '));
else if (a[2] === 'frames') { const END = a[3] ? +a[3] : ST.at(-1); for (let k = 0; k < Math.round(END * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let off2 = 0; while (off2 < b.length) { try { off2 += fs.writeSync(1, b, off2, b.length - off2); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
if (a[2] === 'thumb') { const c = cv.getContext('2d'); G.ctx = c; G.t = 1; desert(1); pyramid(1350, 760, 2.2); pyramid(1750, 760, 1.4); riverBand(1, 0, 880); person(330, 1080, 'man', { s: 1.75, f: 1, seed: 2, pose: POSE.walk(0.5, 0.2), face: { eyes: 'wide', mouth: 'o', brows: 'up' } });
  { const v = c.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(0,0,0,0.65)'); v.addColorStop(0.55, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080); }
  FX.big(c, '文明はどこで', 960, 320, FX.fit(c, '文明はどこで', 220, 1700, 'Dela'), FX.WHITE, { rot: -0.03, font: 'Dela' });
  FX.big(c, '生まれた？', 1060, 540, 230, '#ffe14d', { rot: -0.03, font: 'Dela' });
  let BX = 40; const band = (s, y, col, size) => { c.font = `${size}px Zen Maru Gothic`; const w = c.measureText(s).width + 80, x = BX + w / 2; BX += w + 16; c.save(); c.translate(x, y); c.rotate(-0.03); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(-w / 2 + 10, -size * 0.85 + 12, w, size * 1.7); c.fillStyle = col; c.strokeStyle = '#111'; c.lineWidth = 6; c.fillRect(-w / 2, -size * 0.85, w, size * 1.7); c.strokeRect(-w / 2, -size * 0.85, w, size * 1.7); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
  band('中学教科書版！', 110, '#2f8a4a', 74); band('第2話', 110, '#c2185b', 74); band('古代文明 Part1', 110, '#1f3a8a', 74);
  const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png')); }
