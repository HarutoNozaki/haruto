// 歴史の教科書 高校版 第4話 弥生時代 Part2（争いと小国の分立） 1920x1080（ずんだもん×春日部つむぎ）
import fs from 'node:fs';
import { eraBar } from '../erabar.mjs';
import * as FX from '../../short/flashy.mjs';
import { createCanvas, text, G, INK, TAU, clamp, lerp, prog, ease, easeOut, easeBack, shape, E, L, curve, arc, sparkle, exclaim } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { board, savanna, monkey, fire, handAxe, rock, chip, worldMap, arrowPath, cave, iceLand, seaSection, naumann, deer, tent, soil, timeline, stamp2, polishedAxe, pot, wheat, sheep, eraBadge, term } from '../rekishi01/art.mjs';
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

// ---------- 縄文用の絵 ----------
const forest = (t) => { const c = G.ctx; const g = c.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#9fd6ef'); g.addColorStop(1, '#e6f3d8'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2000); E(1700, 160, 60, 60, '#fff2a0', { stroke: null }); shape([[-800, 760], [W + 800, 760], [W + 800, H + 800], [-800, H + 800]], '#8fbf6a', { w: 0 }); for (let q = 0; q < 9; q++) E(q * 260 - 100, 770, 200, 70, '#6f9f4a', { stroke: null }); };
const tree = (x, y, s, col) => { shape([[x - 18 * s, y], [x - 14 * s, y - 160 * s], [x + 14 * s, y - 160 * s], [x + 18 * s, y]], '#7a4a2a', { w: 1 }); E(x, y - 230 * s, 110 * s, 100 * s, col, { w: 1 }); E(x - 60 * s, y - 180 * s, 70 * s, 60 * s, col, { w: 1 }); E(x + 60 * s, y - 180 * s, 70 * s, 60 * s, col, { w: 1 }); };
const nut = (x, y) => { E(x, y, 16, 20, '#a0602a', { w: 0.8 }); shape([[x - 17, y - 8], [x + 17, y - 8], [x + 12, y - 22], [x - 12, y - 22]], '#6a4a2a', { w: 0.6 }); };
const sea = (t) => { const c = G.ctx; c.fillStyle = '#5aa8d8'; c.fillRect(-800, -800, W + 1600, 2000); c.save(); c.globalAlpha = 0.3; c.strokeStyle = '#ffffff'; c.lineWidth = 4; for (let q = 0; q < 14; q++) { c.beginPath(); const y = 80 * q + 40; for (let x = 0; x <= W; x += 30) c.lineTo(x, y + Math.sin(x * 0.02 + t * 2 + q) * 8); c.stroke(); } c.restore(); };
const japan = (cx, cy, s, k, small) => { const P = (pts) => pts.map(([x, y]) => [cx + x * s, cy + y * s]); const col = '#9fd07a';
  if (k < 1) { const c = G.ctx; c.save(); c.globalAlpha = 1 - k; shape(P([[-900, -500], [-200, -500], [-200, -380], [-560, -60], [-700, 300], [-900, 300]]), col, { w: 1 }); shape(P([[200, -500], [260, -560], [420, -560], [380, -420]]), col, { w: 1 }); c.restore(); }
  shape(P([[260, -420], [360, -470], [440, -420], [400, -330], [300, -330]]), col, { w: 1 }); shape(P([[260, -280], [330, -300], [300, -120], [180, 80], [-40, 160], [-160, 200], [-200, 150], [-40, 80], [120, -40], [220, -180]]), col, { w: 1 });
  shape(P([[-240, 210], [-160, 220], [-180, 320], [-280, 340], [-300, 260]]), col, { w: 1 }); shape(P([[-120, 230], [0, 220], [-20, 260], [-120, 260]]), col, { w: 1 }); };
const bow = (x, y, s) => { const c = G.ctx; c.save(); c.lineWidth = 8 * s; c.strokeStyle = '#7a4a2a'; c.beginPath(); c.arc(x - 60 * s, y, 120 * s, -1.1, 1.1); c.stroke(); c.lineWidth = 2; c.strokeStyle = '#eeeeee'; c.beginPath(); c.moveTo(x - 60 * s + Math.cos(-1.1) * 120 * s, y + Math.sin(-1.1) * 120 * s); c.lineTo(x - 60 * s + Math.cos(1.1) * 120 * s, y + Math.sin(1.1) * 120 * s); c.stroke(); c.restore(); };
const boar = (x, y, s, t) => { E(x, y - 60 * s, 110 * s, 60 * s, '#6a4a32', { w: 1 }); E(x - 110 * s, y - 60 * s, 40 * s, 32 * s, '#6a4a32', { w: 1 }); E(x - 120 * s, y - 70 * s, 5 * s, 5 * s, '#111', { stroke: null }); for (const dx of [-60, 60]) L([x + dx * s, y - 20 * s], [x + dx * s + Math.sin(t * 10) * 10, y], { w: 1.2 }); };
const boat = (x, y, s, t) => { shape([[x - 200 * s, y], [x + 200 * s, y], [x + 160 * s, y + 50 * s], [x - 160 * s, y + 50 * s]], '#8a5a32', { w: 1 }); person(x, y + 10, 'jomon', { s: 0.9 * s, f: 1, face: { eyes: 'happy', mouth: 'smile' }, pose: { armF: [1.0 + Math.sin(t * 3) * 0.3, 0.4] } }); };
const hook = (x, y, s) => { const c = G.ctx; c.save(); c.lineWidth = 12 * s; c.strokeStyle = '#efe3c4'; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y - 80 * s); c.lineTo(x, y + 30 * s); c.arc(x - 30 * s, y + 30 * s, 30 * s, 0, Math.PI); c.lineTo(x - 60 * s, y + 5 * s); c.stroke(); c.restore(); };
const harpoon = (x, y, s) => { shape([[x - 8 * s, y + 90 * s], [x + 8 * s, y + 90 * s], [x + 8 * s, y - 60 * s], [x - 8 * s, y - 60 * s]], '#efe3c4', { w: 1 }); shape([[x - 20 * s, y - 60 * s], [x, y - 110 * s], [x + 20 * s, y - 60 * s]], '#efe3c4', { w: 1 }); };
const shells = (x, y, s, k) => { const n = Math.floor(40 * k); for (let q = 0; q < n; q++) { const a = q * 2.39, r = Math.sqrt(q) * 26 * s; const sx = x + Math.cos(a) * r * 1.6, sy = y - Math.abs(Math.sin(a)) * r * 0.5 - (40 - q) * 1.2 * s; E(sx, sy, 22 * s, 16 * s, ['#f3e6d0', '#e8d4b4', '#d9c3a0'][q % 3], { w: 0.7 }); } };
const pit = (x, y, s) => { shape([[x - 200 * s, y], [x, y - 230 * s], [x + 200 * s, y]], '#b8955a', { w: 1 }); shape([[x - 40 * s, y], [x, y - 80 * s], [x + 40 * s, y]], '#4a3020', { w: 0.8 }); for (let q = 1; q < 5; q++) L([x - 200 * s + q * 40 * s, y - q * 46 * s * 0.0], [x, y - 230 * s], { w: 0.4, color: '#8a6a3a' }); };
const tower = (x, y, s) => { for (const dx of [-90, -30, 30, 90]) shape([[x + (dx - 10) * s, y], [x + (dx + 10) * s, y], [x + (dx + 10) * s, y - 420 * s], [x + (dx - 10) * s, y - 420 * s]], '#8a5a32', { w: 1 }); for (const yy of [140, 280, 400]) shape([[x - 110 * s, y - yy * s], [x + 110 * s, y - yy * s], [x + 110 * s, y - (yy + 16) * s], [x - 110 * s, y - (yy + 16) * s]], '#a0703a', { w: 0.8 }); };
const dogu = (x, y, s) => { E(x, y - 120 * s, 60 * s, 50 * s, '#c99a6a', { w: 1 }); for (const d of [-1, 1]) E(x + d * 25 * s, y - 120 * s, 20 * s, 8 * s, '#8a6040', { w: 0.6 }); shape([[x - 50 * s, y - 75 * s], [x + 50 * s, y - 75 * s], [x + 70 * s, y + 80 * s], [x - 70 * s, y + 80 * s]], '#c99a6a', { w: 1 }); for (const d of [-1, 1]) shape([[x + d * 50 * s, y - 70 * s], [x + d * 120 * s, y - 20 * s], [x + d * 110 * s, y + 5 * s], [x + d * 50 * s, y - 30 * s]], '#c99a6a', { w: 1 }); for (let q = 0; q < 3; q++) L([x - 40 * s, y - 30 * s + q * 30 * s], [x + 40 * s, y - 30 * s + q * 30 * s], { w: 0.5, color: '#8a6040' }); };
const sekibo = (x, y, s) => { shape([[x - 30 * s, y + 140 * s], [x + 30 * s, y + 140 * s], [x + 30 * s, y - 110 * s], [x - 30 * s, y - 110 * s]], '#9a9a92', { w: 1 }); E(x, y - 120 * s, 40 * s, 34 * s, '#9a9a92', { w: 1 }); };
// ---------- チョーク ----------
// ---------- 高校 第3話（弥生）の絵 ----------
const R = (x, y, w, h, col, o = { w: 1 }) => shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], col, o);
const fieldBg = (t, dry = false) => { const c = G.ctx; const g = c.createLinearGradient(0, 0, 0, 600); g.addColorStop(0, '#8fcdee'); g.addColorStop(1, '#e6f2dc'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2600);
  shape([[-200, 560], [400, 470], [900, 540], [1400, 460], [2100, 540], [2100, 640], [-200, 640]], '#8ab86a', { w: 1 }); R(-200, 620, W + 400, 700, dry ? '#a8c070' : '#7ab0c8', { w: 1 });
  for (let r = 0; r < 4; r++) L([-200, 700 + r * 110], [W + 200, 700 + r * 110], { w: 1.2, color: '#6a8a4a' }); for (let q = 0; q < 8; q++) L([q * 280, 620], [q * 280 - 120, 1080], { w: 1.2, color: '#6a8a4a' }); };
const rice = (x, y, s, t, ripe = true) => { const c = G.ctx; for (let q = -2; q <= 2; q++) { const sw = Math.sin(t * 2 + x * 0.01 + q) * 4; L([x + q * 6 * s, y], [x + q * 14 * s + sw, y - 110 * s], { w: 0.7, color: '#4a8a3a' }); if (ripe) E(x + q * 14 * s + sw + 4, y - 112 * s, 8 * s, 18 * s, '#e8c040', { w: 0.5 }); } };
const kame = (x, y, s) => shape([[x - 50 * s, y - 160 * s], [x + 50 * s, y - 160 * s], [x + 90 * s, y - 80 * s], [x + 60 * s, y], [x - 60 * s, y], [x - 90 * s, y - 80 * s]], '#c8784a', { w: 1 });
const tsubo = (x, y, s) => { E(x, y - 70 * s, 90 * s, 70 * s, '#c8784a', { w: 1 }); R(x - 26 * s, y - 190 * s, 52 * s, 60 * s, '#c8784a'); shape([[x - 44 * s, y - 196 * s], [x + 44 * s, y - 196 * s], [x + 30 * s, y - 180 * s], [x - 30 * s, y - 180 * s]], '#c8784a', { w: 1 }); };
const takatsuki = (x, y, s) => { shape([[x - 90 * s, y - 150 * s], [x + 90 * s, y - 150 * s], [x + 40 * s, y - 100 * s], [x - 40 * s, y - 100 * s]], '#c8784a', { w: 1 }); R(x - 14 * s, y - 100 * s, 28 * s, 70 * s, '#c8784a'); shape([[x - 14 * s, y - 30 * s], [x + 14 * s, y - 30 * s], [x + 60 * s, y], [x - 60 * s, y]], '#c8784a', { w: 1 }); };
const ishibo = (x, y, s) => { shape([[x - 120 * s, y], [x - 90 * s, y - 50 * s], [x + 90 * s, y - 50 * s], [x + 120 * s, y]], '#9a9a8a', { w: 1 }); E(x - 30 * s, y - 28 * s, 8 * s, 8 * s, '#555', { stroke: null }); E(x + 30 * s, y - 28 * s, 8 * s, 8 * s, '#555', { stroke: null }); };
const kuwa = (x, y, s, iron = false) => { L([x, y], [x + 40 * s, y - 220 * s], { w: 1.6, color: '#8a5a2a' }); shape([[x - 60 * s, y - 10 * s], [x + 30 * s, y - 20 * s], [x + 30 * s, y + 40 * s], [x - 50 * s, y + 50 * s]], '#b8844a', { w: 1 }); if (iron) R(x - 60 * s, y + 40 * s, 90 * s, 14 * s, '#7a8590', { w: 0.8 }); };
const granary = (x, y, s) => { const c = G.ctx; for (const dx of [-110, -40, 40, 110]) R(x + dx * s - 8 * s, y - 160 * s, 16 * s, 160 * s, '#8a6a3a', { w: 0.6 }); for (const dx of [-110, 110]) E(x + dx * s, y - 140 * s, 26 * s, 8 * s, '#6a4a2a', { w: 0.6 });
  R(x - 150 * s, y - 300 * s, 300 * s, 140 * s, '#c9a06a'); shape([[x - 200 * s, y - 290 * s], [x, y - 470 * s], [x + 200 * s, y - 290 * s]], '#d9c070', { w: 1 }); L([x + 160 * s, y], [x + 60 * s, y - 160 * s], { w: 1.4, color: '#8a6a3a' }); };
const dotaku = (x, y, s) => { shape([[x - 60 * s, y - 220 * s], [x + 60 * s, y - 220 * s], [x + 100 * s, y], [x - 100 * s, y]], '#5a9a8a', { w: 1 }); E(x, y - 230 * s, 50 * s, 30 * s, null, { w: 1.4, color: '#4a7a6a' }); for (let q = 1; q < 4; q++) L([x - (60 + q * 10) * s, y - (220 - q * 55) * s], [x + (60 + q * 10) * s, y - (220 - q * 55) * s], { w: 0.6, color: '#2a5a4a' }); };
const doken = (x, y, s, wide = false) => { const w = wide ? 40 : 24; shape([[x, y - 300 * s], [x + w * s, y - 220 * s], [x + w * s, y], [x - w * s, y], [x - w * s, y - 220 * s]], '#5a9a8a', { w: 1 }); R(x - 14 * s, y, 28 * s, 60 * s, '#6a5a3a'); };
const dohoko = (x, y, s) => { shape([[x, y - 300 * s], [x + 40 * s, y - 180 * s], [x + 30 * s, y], [x - 30 * s, y], [x - 40 * s, y - 180 * s]], '#5a9a8a', { w: 1 }); R(x - 22 * s, y, 44 * s, 50 * s, '#5a9a8a'); };
const iron = (x, y, s) => { shape([[x - 100 * s, y], [x + 60 * s, y], [x + 100 * s, y - 30 * s], [x - 100 * s, y - 30 * s]], '#7a8590', { w: 1 }); R(x - 160 * s, y - 24 * s, 60 * s, 20 * s, '#8a5a2a'); };
const mark = (x, y, label, col, u, a, dx = 0, dy = -70) => { const k = prog(u, a, a + 0.3); if (k <= 0) return; E(x, y, 16 * k, 16 * k, col, { w: 1 }); pop(label, x + dx, y + dy, u, a, 99, { size: 44, color: '#ffffff', ow: 0, box: col }); };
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
const ANIM = [['mam', 0], ['deer', 1], ['nau', 2], ['deer2', 3]];
const SKULL = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-70, 10], [-80, -60], [-50, -110], [0, -125], [50, -110], [80, -60], [70, 10], [40, 30], [40, 60], [-40, 60], [-40, 30]], '#f4efe2', { w: 1.2, smooth: true });
  E(-30, -30, 22, 26, '#4a3a2a', { w: 0.8 }); E(30, -30, 22, 26, '#4a3a2a', { w: 0.8 }); shape([[0, -5], [-9, 15], [9, 15]], '#4a3a2a', { w: 0.6 }); for (let k = -2; k <= 2; k++) L([k * 12, 40], [k * 12, 58], { w: 0.6 }); c.restore(); };
const knife = (x, y, s, rot = 0) => { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); shape([[-20, 110], [10, 110], [30, 0], [22, -90], [0, -120], [-18, -40]], '#8d8a80', { w: 1.2 }); L([0, -120], [-14, 100], { w: 0.6, color: '#5a574f' }); for (const yy of [-60, -10, 40]) L([-12, yy], [12, yy + 14], { w: 0.5, color: '#6a675f' }); c.restore(); };
const point = (x, y, s, rot = 0) => { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); shape([[0, -140], [40, -40], [30, 60], [0, 120], [-30, 60], [-40, -40]], '#9a8f7a', { w: 1.2 }); for (let k = -3; k <= 3; k++) L([0, k * 30], [k % 2 ? 26 : -26, k * 30 - 12], { w: 0.5, color: '#6a6050' }); c.restore(); };
const micro = (x, y, s, rot = 0) => { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); shape([[-260, -18], [200, -24], [230, 0], [200, 24], [-260, 18]], '#e8dcc2', { w: 1.2 }); L([-150, -16], [-150, 16], { w: 0.5 });
  for (let k = 0; k < 6; k++) { const xx = -110 + k * 52; shape([[xx, -22], [xx + 44, -22], [xx + 40, -58], [xx + 4, -60]], '#7a8a9a', { w: 0.9 }); } c.restore(); };
const MAP = { tairiku: [[-50, -50], [1500, -50], [1480, 90], [1380, 160], [1240, 230], [1050, 300], [860, 360], [760, 420], [720, 480], [680, 600], [640, 700], [580, 730], [520, 680], [480, 560], [380, 520], [-50, 560]],
  sakhalin: [[1515, -50], [1580, -50], [1600, 120], [1580, 230], [1545, 270], [1515, 200], [1505, 100]], hokkaido: [[1480, 300], [1580, 290], [1690, 330], [1660, 410], [1570, 440], [1500, 425], [1465, 360]],
  honshu: [[1470, 500], [1530, 510], [1510, 620], [1440, 710], [1300, 790], [1100, 830], [960, 845], [905, 810], [1000, 770], [1200, 730], [1360, 650], [1430, 570]],
  shikoku: [[1050, 870], [1150, 860], [1180, 900], [1080, 920]], kyushu: [[860, 850], [920, 860], [945, 950], [905, 1010], [845, 970], [830, 890]] };
function islands(lowK) { const c = G.ctx; c.fillStyle = '#7fc4e6'; c.fillRect(-800, -800, W + 1600, 2000);
  for (const pass of [0, 1]) for (const p of Object.values(MAP)) { c.beginPath(); p.forEach(([x, y], k) => k ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath();
    if (pass === 0) { if (lowK > 0) { c.lineJoin = 'round'; c.lineWidth = 52 * lowK; c.strokeStyle = '#d9c48a'; c.stroke(); } } else { c.fillStyle = '#a6c96a'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#4a5a3a'; c.stroke(); } } }
// ---------- 高校 第4話の絵 ----------
const palisade = (x0, x1, y, s = 1) => { for (let x = x0; x <= x1; x += 26 * s) { shape([[x - 9 * s, y], [x - 9 * s, y - 110 * s], [x, y - 128 * s], [x + 9 * s, y - 110 * s], [x + 9 * s, y]], '#b8864a', { w: 0.8 }); } L([x0, y - 40 * s], [x1, y - 40 * s], { w: 1.2, color: '#6b4424' }); };
const ytower = (x, y, s) => { for (const dx of [-50, 50]) L([x + dx * s, y], [x + dx * 0.6 * s, y - 300 * s], { w: 1.6, color: '#6b4424' }); R(x - 60 * s, y - 330 * s, 120 * s, 40 * s, '#c9a06a'); shape([[x - 80 * s, y - 330 * s], [x, y - 400 * s], [x + 80 * s, y - 330 * s]], '#d9b86a', { w: 1 }); };
const hut = (x, y, s) => { shape([[x - 110 * s, y], [x, y - 150 * s], [x + 110 * s, y]], '#c9a06a', { w: 1 }); R(x - 20 * s, y - 50 * s, 40 * s, 50 * s, '#6b4424'); };
const moatVillage = (x, y, s, t) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); E(0, -60, 520, 150, '#5a9ad0', { w: 1 }); E(0, -60, 440, 115, '#cbb27a', { w: 1 }); palisade(-380, 380, -20, 0.8); [-260, -100, 60, 220].forEach((hx, k) => hut(hx, -60 - (k % 2) * 30, 0.6)); ytower(330, -40, 0.6); c.restore(); };
const hilltop = (t) => { const c = G.ctx; const g = c.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#8fc8ec'); g.addColorStop(1, '#dff1fb'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2600);
  shape([[-200, 1100], [300, 900], [700, 420], [1000, 360], [1300, 520], [1700, 900], [2200, 1100]], '#7fae5a', { w: 1 }); c.fillStyle = '#5a9ad0'; c.fillRect(-800, 980, W + 1600, 400); [820, 960, 1110].forEach((hx, k) => hut(hx, 420 + (k === 1 ? -40 : 0), 0.55)); ytower(1220, 480, 0.45); };
const kamekan = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-0.15); E(-90, 0, 150, 100, '#c8784a', { w: 1.2 }); E(90, 0, 150, 100, '#c8784a', { w: 1.2 }); L([0, -100], [0, 100], { w: 1.6, color: '#2a2220' }); c.restore(); };
const shiseki = (x, y, s) => { for (const dx of [-120, 0, 120]) R(x + dx * s - 25 * s, y - 80 * s, 50 * s, 80 * s, '#9a948a'); shape([[x - 220 * s, y - 80 * s], [x - 180 * s, y - 170 * s], [x + 200 * s, y - 180 * s], [x + 230 * s, y - 90 * s]], '#b8b2a6', { w: 1.2 }); };
const hokei = (x, y, s) => { shape([[x - 260 * s, y], [x - 160 * s, y - 120 * s], [x + 160 * s, y - 120 * s], [x + 260 * s, y]], '#5a9ad0', { w: 1 }); shape([[x - 200 * s, y - 10 * s], [x - 130 * s, y - 100 * s], [x + 130 * s, y - 100 * s], [x + 200 * s, y - 10 * s]], '#a6c96a', { w: 1 }); };
const funkyu = (x, y, s, yosumi = false) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); if (yosumi) { shape([[-360, 0], [-260, -60], [-200, -200], [200, -200], [260, -60], [360, 0], [200, -20], [-200, -20]], '#8ab86a', { w: 1.2 }); } else { shape([[-380, 0], [-240, -200], [240, -200], [380, 0]], '#8ab86a', { w: 1.2 }); E(-420, -40, 80, 40, '#8ab86a', { w: 1 }); E(420, -40, 80, 40, '#8ab86a', { w: 1 }); } c.restore(); };
const scroll = (x, y, s, title) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); R(-260, -170, 520, 340, '#f2e8d2'); for (let k = 0; k < 8; k++) L([200 - k * 56, -130], [200 - k * 56, 130], { w: 0.6, color: '#8a7a6a' }); R(-290, -190, 30, 380, '#8a5a32'); R(260, -190, 30, 380, '#8a5a32'); c.restore(); text(c, title, x, y + 230 * s, { size: 56 * s, color: '#f6d24a', ow: 0 }); };
const kinin = (x, y, s, lab = '漢委奴国王') => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); R(-110, -60, 220, 160, '#e0b84a', { w: 1.4 }); shape([[-80, -60], [-60, -150], [60, -150], [80, -60]], '#e8c55a', { w: 1.2 }); E(0, -150, 40, 30, '#e8c55a', { w: 1 }); c.restore(); text(c, lab, x, y + 170 * s, { size: 46 * s, color: '#ffffff', ow: 0 }); };
const arrowhead = (x, y, s, rot) => { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); shape([[0, -60], [24, 10], [0, 0], [-24, 10]], '#7a7a8a', { w: 1 }); c.restore(); };

// ---------- 高校 第6話（古墳）の絵 ----------
const moat = '#5aa8d8', grass = '#7fbf5a', dgrass = '#5f9a44';
const kofunTop = (x, y, s, k = 1, col = grass) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = k;
  c.fillStyle = moat; c.beginPath(); c.arc(0, -40, 230, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-170, 60); c.lineTo(170, 60); c.lineTo(260, 330); c.lineTo(-260, 330); c.closePath(); c.fill();
  c.fillStyle = col; c.strokeStyle = INK; c.lineWidth = 5; c.beginPath(); c.arc(0, -40, 170, Math.PI * 0.78, Math.PI * 2.22); c.lineTo(200, 280); c.lineTo(-200, 280); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle = dgrass; c.lineWidth = 4; c.beginPath(); c.arc(0, -40, 110, 0, TAU); c.stroke(); c.beginPath(); c.moveTo(-120, 200); c.lineTo(120, 200); c.stroke(); c.restore(); };
const kofunSide = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s);
  shape([[-520, 0], [-380, -120], [-160, -150], [-40, -260], [260, -260], [420, -120], [560, 0]], grass, { w: 1 });
  for (const [a, b, yy] of [[-430, 500, -80], [-260, 380, -170]]) L([a, yy], [b, yy], { w: 0.8, color: dgrass });
  for (let q = 0; q < 14; q++) haniwaCyl(-470 + q * 72, -6 - (q > 2 && q < 12 ? 0 : 0), 0.35); c.restore(); };
const haniwaCyl = (x, y, s) => { R(x - 30 * s, y - 120 * s, 60 * s, 120 * s, '#d98a4a', { w: 0.7 }); for (const yy of [-40, -80]) L([x - 30 * s, y + yy * s], [x + 30 * s, y + yy * s], { w: 0.5, color: '#9a5a2a' }); };
const haniwaMan = (x, y, s) => { R(x - 60 * s, y - 220 * s, 120 * s, 220 * s, '#d98a4a', { w: 1 }); E(x, y - 290 * s, 70 * s, 80 * s, '#d98a4a', { w: 1 });
  for (const d of [-1, 1]) E(x + d * 26 * s, y - 300 * s, 12 * s, 16 * s, '#3a2010', { stroke: null }); E(x, y - 255 * s, 16 * s, 10 * s, '#3a2010', { stroke: null });
  for (const d of [-1, 1]) shape([[x + d * 60 * s, y - 200 * s], [x + d * 120 * s, y - 140 * s], [x + d * 100 * s, y - 120 * s], [x + d * 60 * s, y - 160 * s]], '#d98a4a', { w: 0.8 }); };
const haniwaHouse = (x, y, s) => { R(x - 110 * s, y - 130 * s, 220 * s, 130 * s, '#d98a4a', { w: 1 }); shape([[x - 150 * s, y - 130 * s], [x, y - 260 * s], [x + 150 * s, y - 130 * s]], '#c07a3a', { w: 1 }); R(x - 25 * s, y - 80 * s, 50 * s, 80 * s, '#5a3010', { w: 0.6 }); };
const haniwaHorse = (x, y, s) => { E(x, y - 150 * s, 150 * s, 60 * s, '#d98a4a', { w: 1 }); shape([[x + 110 * s, y - 180 * s], [x + 190 * s, y - 300 * s], [x + 230 * s, y - 270 * s], [x + 160 * s, y - 150 * s]], '#d98a4a', { w: 1 });
  for (const dx of [-100, -50, 50, 100]) R(x + dx * s - 14 * s, y - 110 * s, 28 * s, 110 * s, '#d98a4a', { w: 0.7 }); };
const mirror = (x, y, s) => { E(x, y, 90 * s, 90 * s, '#c9a55a', { w: 1.2 }); E(x, y, 60 * s, 60 * s, null, { w: 0.6, color: '#8a6a2a' }); E(x, y, 16 * s, 16 * s, '#8a6a2a', { w: 0.6 }); for (let q = 0; q < 12; q++) { const a = q / 12 * TAU; E(x + Math.cos(a) * 75 * s, y + Math.sin(a) * 75 * s, 5 * s, 5 * s, '#8a6a2a', { stroke: null }); } };
const magatama = (x, y, s, col = '#3fae7a') => { E(x, y, 34 * s, 34 * s, col, { w: 0.8 }); shape([[x + 10 * s, y + 20 * s], [x + 40 * s, y + 70 * s], [x - 10 * s, y + 40 * s]], col, { w: 0.8 }); E(x - 8 * s, y - 6 * s, 8 * s, 8 * s, '#ffffff', { stroke: null }); };
const sword = (x, y, s, rot = -0.5) => { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); R(-12 * s, -200 * s, 24 * s, 200 * s, '#8a8a92', { w: 0.8 }); R(-40 * s, 0, 80 * s, 16 * s, '#6a4a2a', { w: 0.8 }); R(-10 * s, 16 * s, 20 * s, 60 * s, '#6a4a2a', { w: 0.8 }); c.restore(); };
const saddle = (x, y, s) => { shape([[x - 100 * s, y], [x - 70 * s, y - 70 * s], [x + 70 * s, y - 70 * s], [x + 100 * s, y]], '#7a4a2a', { w: 1 }); E(x, y + 40 * s, 30 * s, 30 * s, null, { w: 0.9, color: '#8a8a92' }); };
const chamber = (x, y, s, k) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s);
  R(-600, -420, 1200, 840, '#b8955a', { w: 0.8 }); R(-600, -420, 1200, 120, grass, { w: 0.8 });
  for (let q = 0; q < 9; q++) { R(-330 + q * 74, -170, 66, 44, '#9a9a92', { w: 0.6 }); R(-330 + q * 74, 150, 66, 44, '#9a9a92', { w: 0.6 }); }
  for (let q = 0; q < 6; q++) { R(-380, -170 + q * 60, 50, 54, '#9a9a92', { w: 0.6 }); R(330, -170 + q * 60, 50, 54, '#9a9a92', { w: 0.6 }); }
  R(-230, -60, 460, 120, '#8a5a32', { w: 1 }); if (k > 0) { c.globalAlpha = k; mirror(-150, -110, 0.45); magatama(0, -120, 0.8); sword(170, -80, 0.6, 1.57); } c.restore(); };
const chief = (x, y, s, f, i, face = { eyes: 'happy', mouth: 'smile' }) => person(x, y, ['lord', 'vil1', 'farmer'][i % 3], { s, f, seed: i, face });


// ---------- 第7話の絵 ----------
const EA = (cx, cy, s, show = 99, u = 0, L1 = 0) => { const c = G.ctx; c.save(); c.translate(cx, cy); c.scale(s, s); c.translate(-960, -560);
  c.fillStyle = '#9fd0ea'; c.fillRect(0, 0, 1920, 1120);
  shape([[0, 0], [1100, 0], [1100, 260], [900, 300], [780, 420], [700, 700], [600, 1120], [0, 1120]], '#e8d9a8', { w: 1 });
  shape([[900, 300], [1100, 260], [1180, 330], [1150, 520], [1080, 720], [960, 760], [880, 640], [860, 420]], '#d9e8b0', { w: 1 });
  shape([[1500, 560], [1700, 420], [1840, 300], [1900, 360], [1760, 560], [1580, 700], [1420, 760], [1380, 700]], '#9fd07a', { w: 1 });
  shape([[1300, 760], [1400, 740], [1420, 820], [1320, 840]], '#9fd07a', { w: 1 });
  const lab = (s2, x, y, col, a) => { const k = show >= 99 ? 1 : prog(u, a, a + 0.3); if (k <= 0) return; c.save(); c.globalAlpha = k; const w = s2.length * 52 + 40; shape([[x - w / 2, y - 40], [x + w / 2, y - 40], [x + w / 2, y + 40], [x - w / 2, y + 40]], col, { w: 1 }); text(c, s2, x, y, { size: 48, color: '#ffffff', ow: 0 }); c.restore(); };
  lab('北朝', 400, 200, '#7a2a6a', 1.0); lab('南朝', 400, 700, '#7a2a6a', 1.6); lab('高句麗', 960, 340, '#1f3a8a', L1 + 1.4); lab('百済', 920, 600, '#3f7a4a', L1 + 3.6); lab('新羅', 1090, 560, '#c06a2a', L1 + 4.4); lab('加耶', 1010, 720, '#a8322c', L1 + 6.4); lab('倭', 1600, 560, '#a8322c', 0.6);
  c.restore(); };
const stele = (x, y, s) => { shape([[x - 90 * s, y], [x - 80 * s, y - 560 * s], [x + 80 * s, y - 580 * s], [x + 95 * s, y]], '#8a8478', { w: 1.2 }); for (let q = 0; q < 6; q++) L([x - 55 * s + q * 22 * s, y - 520 * s], [x - 55 * s + q * 22 * s, y - 60 * s], { w: 0.5, color: '#5a5448' }); };
const sueki = (x, y, s) => { E(x, y - 60 * s, 80 * s, 70 * s, '#7a7d88', { w: 1 }); R(x - 26 * s, y - 170 * s, 52 * s, 50 * s, '#7a7d88'); R(x - 40 * s, y - 180 * s, 80 * s, 14 * s, '#6a6d78'); };
const loom = (x, y, s) => { R(x - 90 * s, y - 160 * s, 14 * s, 200 * s, '#8a5a32'); R(x + 76 * s, y - 160 * s, 14 * s, 200 * s, '#8a5a32'); R(x - 90 * s, y - 170 * s, 180 * s, 14 * s, '#8a5a32'); for (let q = 0; q < 8; q++) L([x - 70 * s + q * 20 * s, y - 156 * s], [x - 70 * s + q * 20 * s, y + 20 * s], { w: 0.5, color: '#e8e0c8' }); R(x - 76 * s, y - 40 * s, 152 * s, 50 * s, '#e8d0a0'); };
const SC = [
  [(u, t) => { // 0 つかみ：黒板にチョーク → 氷河時代の日本へ → 問い
    const c = G.ctx, L1 = off(0, 3), TA = 8.1;
    const band = (s, x, y, col, a, from, size = 58) => { const k = easeOut(prog(u, a, a + 0.3)); if (k <= 0) return; const w = size * [...s].length + 80, xx = lerp(from, x, k); c.save(); c.translate(xx, y); c.rotate(-0.03); shape([[-w / 2 - 20, -size * 0.85], [w / 2, -size * 0.85], [w / 2 + 20, size * 0.85], [-w / 2, size * 0.85]], col, { w: 1.2 }); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
    const card = (s, x, y, col, a, size = 66) => { const k = prog(u, a, a + 0.18); if (k <= 0) return; const w = size * [...s].length * 0.98 + 90, sc = lerp(1.5, 1, easeOut(k)); c.save(); c.translate(x, y); c.rotate(-0.025); c.scale(sc, sc); c.globalAlpha = Math.min(1, k * 3);
      c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(-w / 2 + 10, -size * 0.85 + 12, w, size * 1.7); shape([[-w / 2, -size * 0.85], [w / 2, -size * 0.85], [w / 2, size * 0.85], [-w / 2, size * 0.85]], col, { w: 1.2 });
      E(-w / 2 + 34, -size * 0.85 + 4, 16, 16, '#e2302a', { w: 0.8 }); E(w / 2 - 34, -size * 0.85 + 4, 16, 16, '#e2302a', { w: 0.8 }); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
    if (u < TA) { board(t); let tip = null;
      const r1 = chalkWrite(c, 'アニメでわかる', W / 2, 300, 112, '#ffe14d', prog(u, 0.2, 1.0)); if (r1) tip = [...r1, '#ffe14d'];
      const r2 = chalkWrite(c, '歴史の教科書', W / 2, 500, 236, '#ffffff', prog(u, 1.1, 2.7)); if (r2) tip = [...r2, '#f4f1ea'];
      const ku = prog(u, 2.7, 2.95); if (ku > 0) { c.save(); c.globalAlpha = 0.85; c.lineCap = 'round'; c.strokeStyle = '#ffe14d'; c.lineWidth = 12; for (const [dy, dx] of [[0, 0], [26, 40]]) { c.beginPath(); c.moveTo(W / 2 - 720 + dx, 650 + dy); c.lineTo(lerp(W / 2 - 720 + dx, W / 2 + 720 - dx, ku), 650 + dy - 8 * ku); c.stroke(); } c.restore(); if (ku < 1) tip = [lerp(W / 2 - 720, W / 2 + 720, ku), 650, '#ffe14d']; }
      card('高校教科書版！', 610, 840, '#1f3a8a', 3.0); card('古墳時代', 1300, 840, '#6a4a2a', 6.0);
      const r3 = chalkWrite(c, '第7話', 330, 170, 104, '#ff8fb0', prog(u, 4.9, 5.5)); if (r3) tip = [...r3, '#ff8fb0']; if (u > 5.5) { c.save(); c.globalAlpha = 0.85 * prog(u, 5.5, 5.7); c.strokeStyle = '#ff8fb0'; c.lineWidth = 8; c.beginPath(); c.ellipse(330, 170, 175, 78, -0.04, 0, TAU); c.stroke(); c.restore(); }
      chalkDust(c, u, 0.2, 5.5, tip); if (tip) chalkHand(c, tip[0], tip[1], u, tip[2]);
      const fl = prog(u, TA - 0.25, TA); if (fl > 0) { c.fillStyle = `rgba(255,255,255,${fl})`; c.fillRect(0, 0, W, H); } return; }
    const v = u - TA, z = lerp(1.25, 1.0, easeOut(prog(v, 0, 1.2))); const sh = v > 1.2 && v < 1.5 ? 12 : 0;
    cam(960, 560, z, () => { fieldBg(t); kofunSide(1350, 900, 0.9); for (let q = 0; q < 9; q++) rice(150 + q * 150, 860 + (q % 2) * 90, 1.3, t); const x = -200 + v * 120;
      [0, 1, 2].forEach(i => person(x + 600 - i * 190, 990, ['farmer', 'vil1', 'vil2'][i], { s: 1.0, f: 1, seed: i, pose: POSE.walk(u * 5 + i, 0.6), face: { eyes: 'happy', brows: 'up', mouth: 'smile' } })); }, sh);
    if (v < 0.4) { c.save(); c.fillStyle = `rgba(255,255,255,${1 - v / 0.4})`; c.fillRect(0, 0, W, H); c.restore(); }
    const kq = prog(v, 1.2, 1.42); if (kq > 0) { c.save(); c.globalAlpha = 0.85; FX.speedLines(c, W / 2, 330, W, H, { n: 80, col: 'rgba(255,255,255,0.35)', r0: 0.32 }); c.restore();
      c.save(); c.translate(W / 2, 330); const s = lerp(2.6, 1, easeOut(kq)) * (1 + 0.025 * Math.sin(u * 7)); c.scale(s, s); c.globalAlpha = Math.min(1, kq * 2); FX.big(c, '鉄剣にきざまれた大王の名は？', 0, 0, 120, FX.WHITE, { rot: -0.03, font: 'Dela' }); c.restore(); }
    band('高校教科書版！', 290, 90, '#1f3a8a', 0.3, -400, 44); band('第7話／全100話', 700, 90, '#c2185b', 0.38, -500, 44); band('古墳時代', 1130, 90, '#6a4a2a', 0.45, -600, 44); if (v > 0.5) eraBar(c, 1.15, 1180, 150, 660, 40, Math.min(1, (v - 0.5) * 3));
  }],

  [(u, t) => { // 1 今回の流れ
    board(t, '第7話の流れ'); const c = G.ctx;
    [[260, '東アジア', 0.3, () => { EA(260, 700, 0.16, 99); }], [650, '好太王碑', 1.3, () => stele(650, 800, 0.5)], [1040, '倭の五王', 2.3, () => scroll(1040, 700, 0.45, '宋書')], [1430, 'ワカタケル', 3.3, () => sword(1430, 720, 0.9)], [1760, '渡来人', 4.3, () => sueki(1760, 780, 0.8)]].forEach(([x, l, a, fn]) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 580, 340, 500, k, '#fffaf0');
      if (k < 1) return; c.save(); fn(); c.restore(); text(c, l, x, 390, { size: 48, color: '#2a2220', ow: 0 }); }); }],
  [(u, t) => { // 2 4世紀の東アジア
    const c = G.ctx, L1 = off(2, 1), L2 = off(2, 2), L3 = off(2, 3); board(t);
    const sh = u < L1 ? 0 : u < L2 ? 1 : 2; EA(960, 560, 1, sh >= 1 ? 99 : 1, u, L1);
    pop('4世紀', 220, 170, u, 0.3, 99, { size: 64, color: '#ffffff', ow: 0, box: '#2f5a46' });
    if (u < L1) pop('北と南に分かれて争う', 600, 860, u, 1.6, 99, { size: 54, color: '#ffffff', ow: 0, box: '#7a2a6a' });
    if (u > L2) { arrowPath([[1540, 640], [1300, 690], [1150, 700]], prog(u, L2 + 0.6, L2 + 2.0), '#e2483d'); iron && iron(1200, 860, 0.8); pop('鉄を求めて', 1500, 900, u, L2 + 1.0, 99, { size: 64, color: '#2a2220', ow: 0, box: '#f6d24a' }); } }],
  [(u, t) => { // 3 好太王碑
    const c = G.ctx, L1 = off(3, 1), L2 = off(3, 2);
    if (u < L1 || u > L2) { cam(960, 540, 1.0, () => { fieldBg(t);
      [0, 1, 2].forEach(i => { const h = person(300 + i * 170, 990, 'vil1', { s: 1.0, f: 1, seed: i, pose: POSE.walk(u * 5 + i, 0.6), face: { eyes: 'angry', brows: 'angry', mouth: 'o' } }); if (h && h.front) spear(h); });
      [0, 1, 2].forEach(i => { const h = person(1620 - i * 170, 990, 'lord', { s: 1.0, f: -1, seed: i + 3, pose: POSE.walk(u * 5 + i, 0.6), face: { eyes: 'angry', brows: 'angry', mouth: 'o' } }); if (h && h.front) spear(h); }); }, shakeAt(u, [2.0, 4.0]));
      pop('倭', 420, 560, u, 1.0, 99, { size: 80, color: '#ffffff', ow: 0, box: '#a8322c' }); pop('高句麗', 1500, 560, u, 1.4, 99, { size: 70, color: '#ffffff', ow: 0, box: '#1f3a8a' });
      term(c, '好太王碑', 'こうたいおうひ', 960, 200, prog(u, 2.6, 3.0), 100); return; }
    board(t); stele(700, 1000, 1.6); pop('今の中国 東北部', 1350, 420, u, L1 + 1.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#2f5a46' }); pop('高さ 約6メートル', 1350, 600, u, L1 + 2.0, 99, { size: 56, color: '#2a2220', ow: 0, box: '#f6d24a' }); }],
  [(u, t) => { // 4 倭の五王
    const c = G.ctx, L1 = off(4, 1), L2 = off(4, 2), L3 = off(4, 3); board(t);
    if (u < L1) { ['讃', '珍', '済', '興', '武'].forEach((s, i) => { const k = easeBack(prog(u, 2.0 + i * 0.7, 2.4 + i * 0.7)); if (k <= 0) return; c.save(); c.translate(360 + i * 300, 640); c.scale(k, k); person(0, 200, 'lord', { s: 0.9, seed: i, face: { eyes: 'happy', mouth: 'smile' } }); text(c, s, 0, -280, { size: 110, color: '#f6d24a', ow: 10 }); c.restore(); });
      term(c, '倭の五王', 'わのごおう', 960, 160, prog(u, 6.0, 6.4), 100); return; }
    scroll(560, 600, 1.1, '宋書倭国伝'); term(c, '宋書倭国伝', 'そうじょわこくでん', 1350, 220, prog(u, L1 + 0.6, L1 + 1.0), 90);
    if (u > L2) { pop('中国の皇帝の 権威を借りる', 1350, 480, u, L2 + 0.5, 99, { size: 56, color: '#ffffff', ow: 0, box: '#7a2a6a' }); pop('朝鮮半島南部で 有利に', 1350, 640, u, L2 + 3.0, 99, { size: 56, color: '#2a2220', ow: 0, box: '#f6d24a' }); }
    if (u > L3) stamp('5人も！', 1350, 860, u, L3, { size: 90 }); }],
  [(u, t) => { // 5 武・478年・ワカタケル
    const c = G.ctx, L1 = off(5, 1); board(t); person(560, 1000, 'lord', { s: 1.6, f: 1, seed: 4, face: { eyes: 'happy', mouth: 'smile' } }); text(c, '武', 560, 360, { size: 140, color: '#f6d24a', ow: 12 });
    pop('478年', 1350, 220, u, 0.6, 99, { size: 110, color: '#f6d24a', ow: 14 }); pop('宋の皇帝に 手紙', 1350, 420, u, 2.0, 99, { size: 60, color: '#ffffff', ow: 0, box: '#7a2a6a' });
    if (u > L1) { term(c, 'ワカタケル大王', 'わかたけるだいおう', 1350, 640, prog(u, L1 + 0.4, L1 + 0.8), 90); pop('のちの 雄略天皇', 1350, 860, u, L1 + 2.6, 99, { size: 60, color: '#2a2220', ow: 0, box: '#f6d24a' }); } }],
  [(u, t) => { // 6 稲荷山古墳の鉄剣・江田船山
    const c = G.ctx, L1 = off(6, 1), L2 = off(6, 2), L3 = off(6, 3);
    if (u < L2) { board(t); c.save(); c.translate(960, 600); c.rotate(-Math.PI / 2); sword(0, 0, 2.6, 0); c.restore();
      const k = prog(u, 2.4, 5.0); const s = 'ワカタケル大王'; for (let q = 0; q < s.length; q++) if (k * s.length > q) text(c, s[q], 560 + q * 130, 600, { size: 90, color: '#f6d24a', ow: 8 });
      pop('稲荷山古墳（埼玉県）', 960, 200, u, 0.8, 99, { size: 64, color: '#ffffff', ow: 0, box: '#a8322c' }); term(c, '鉄剣', 'てっけん', 1600, 360, prog(u, 1.4, 1.8), 90);
      if (u > L1) pop('江田船山古墳（熊本県）の鉄刀にも', 960, 860, u, L1 + 0.4, 99, { size: 56, color: '#2a2220', ow: 0, box: '#f6d24a' }); return; }
    sea(t); japan(1000, 560, 1.0, 1); mark(1260, 470, '稲荷山古墳（埼玉）', '#a8322c', u, L2 + 0.4, 180, -70); mark(760, 820, '江田船山古墳（熊本）', '#1f3a8a', u, L2 + 1.2, -200, 70);
    arrowPath([[1060, 600], [1250, 480]], prog(u, L2 + 2.0, L2 + 3.0)); arrowPath([[1060, 600], [780, 810]], prog(u, L2 + 2.0, L2 + 3.0));
    pop('5世紀後半 関東から九州まで', 960, 170, u, L2 + 0.3, 99, { size: 62, color: '#ffffff', ow: 0, box: '#2f5a46' }); if (u > L3) stamp('同じ大王！', 1500, 900, u, L3, { size: 80 }); }],
  [(u, t) => { // 7 渡来人
    const c = G.ctx, L1 = off(7, 1), L2 = off(7, 2); fieldBg(t);
    const x = lerp(-300, 700, easeOut(prog(u, 0.4, 3.0))); [0, 1, 2].forEach(i => person(x - i * 180, 1000, 'lord', { s: 1.1, f: 1, seed: i + 6, pose: POSE.walk(u * 4 + i, 0.5), face: { eyes: 'happy', mouth: 'smile' } }));
    term(c, '渡来人', 'とらいじん', 1350, 200, prog(u, 2.0, 2.4), 110);
    if (u > L1) { [['鉄器', () => iron(1150, 560, 0.8)], ['須恵器', () => sueki(1400, 600, 0.9)], ['機織り', () => loom(1650, 600, 0.8)]].forEach(([l, fn], i) => { const k = prog(u, L1 + 0.6 + i * 1.4, L1 + 1.0 + i * 1.4); if (k <= 0) return; c.save(); c.globalAlpha = k; card(1150 + i * 250, 560, 230, 300, 1, '#fffaf0'); fn(); text(c, l, 1150 + i * 250, 750, { size: 44, color: '#2a2220', ow: 0 }); c.restore(); }); }
    if (u > L2) { pop('漢字で 記録・外交文書', 1400, 900, u, L2 + 0.4, 99, { size: 60, color: '#ffffff', ow: 0, box: '#a8322c' }); } }],
  [(u, t) => { // 8 まとめ
    board(t, 'まとめ　ヤマト政権と東アジア'); const c = G.ctx;
    [['朝鮮半島と鉄', '加耶・百済とつながる／好太王碑に高句麗との戦い', '#a8322c'], ['倭の五王', '讃・珍・済・興・武が南朝に使い（宋書倭国伝）', '#c06a2a'], ['ワカタケル大王', '稲荷山古墳の鉄剣・江田船山古墳の鉄刀', '#1f3a8a'], ['渡来人', '鉄器・須恵器・機織り・土木・漢字', '#3f7a4a']].forEach(([h, b, col], i) => { const k = prog(u, 0.6 + i * 4.0, 1.0 + i * 4.0); if (k <= 0) return; const x = i % 2 ? 1400 : 520, y = 400 + Math.floor(i / 2) * 300;
      c.save(); c.globalAlpha = k; shape([[x - 430, y - 120], [x + 430, y - 120], [x + 430, y + 120], [x - 430, y + 120]], '#fffaf0', { w: 1 }); c.fillStyle = col; c.fillRect(x - 426, y - 116, 18, 232); text(c, h, x, y - 50, { size: 54, color: '#2a2220', ow: 0 }); text(c, b, x, y + 40, { size: 32, color: col, ow: 0 }); c.restore(); }); }],
  [(u, t) => { // 9 登録・いいね＋更新時間＋次回
    const L0 = off(9, 1), L1 = off(9, 2); board(t); const c = G.ctx;
    if (u > L0 && u < L1) { const k = prog(u, L0, L0 + 0.3) * (1 - prog(u, L1 - 0.3, L1)); c.save(); c.globalAlpha = k; c.fillStyle = 'rgba(20,40,30,0.92)'; c.fillRect(160, 560, W - 320, 400); c.restore();
      pop('中学・高校の歴史の教科書にそって', 960, 630, u, L0 + 0.2, L1, { size: 62, color: '#ffffff', ow: 0 }); pop('毎日アニメで解説中！', 960, 730, u, L0 + 1.4, L1, { size: 72, color: '#ffe14d', ow: 0 });
      [['歴史が好きな人に', 520, '#2f8a4a'], ['学び直しに', 960, '#1f3a8a'], ['テスト勉強にも！', 1400, '#c2185b']].forEach(([s, x, col], i) => pop(s, x, 870, u, L0 + 4.4 + i * 0.9, L1, { size: 50, color: '#ffffff', ow: 0, box: col })); }
    pop('見てくれてありがとう！', 960, 200, u, 0.2, 99, { size: 90, color: '#f6d24a', ow: 0 });
    { const k = prog(u, 1.2, 1.6); if (k > 0) { c.save(); c.translate(700, 420); c.scale(easeBack(k), easeBack(k)); shape([[-230, -70], [230, -70], [230, 70], [-230, 70]], '#e2302a', { w: 1.2 }); text(c, 'チャンネル登録', 0, 0, { size: 58, color: '#ffffff', ow: 0 }); c.restore(); } }
    { const k = prog(u, 2.6, 3.0); if (k > 0) { c.save(); c.translate(1260, 420); c.scale(easeBack(k), easeBack(k)); shape([[-170, -70], [170, -70], [170, 70], [-170, 70]], '#ffffff', { w: 1.2 }); text(c, 'いいね！', 0, 0, { size: 58, color: '#2a2220', ow: 0 }); c.restore(); }
      const tap = prog(u, 3.4, 3.8); if (tap > 0 && tap < 1) { c.save(); c.globalAlpha = 1 - tap; E(1260, 420, 200 * tap + 40, 200 * tap + 40, null, { w: 1.4, color: '#f6d24a' }); c.restore(); } }
    if (u > L1) { pop('毎日更新 中学版12時・高校版17時', 960, 640, u, L1 + 0.2, 99, { size: 68, color: '#ffffff', ow: 0, box: '#2f5a46' }); pop('次回 第8話 古墳時代後期と氏姓制度', 960, 820, u, L1 + 2.4, 99, { size: 70, color: '#2a2220', ow: 0, box: '#f6d24a' }); }
    const e = prog(u, G.dur - 1.0, G.dur); if (e > 0) { c.fillStyle = `rgba(0,0,0,${e})`; c.fillRect(0, 0, W, H); } }],
];
const MIN = [14, 10, 24, 18, 24, 14, 24, 22, 22, 30];
const ERA = ['', '', '4世紀', '4世紀末〜5世紀はじめ', '5世紀', '5世紀（478年）', '5世紀後半', '5世紀ごろ', '', ''];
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
  for (const b of ST.slice(1, -1)) { const d = Math.abs(t - b); if (d < 0.3) { c.fillStyle = `rgba(0,0,0,${1 - d / 0.3})`; c.fillRect(0, 0, W, H); } }
  G.ctx = c; eraBadge(c, ERA[i]); if (!process.env.NOCAP) caption(t); if (t < 0.4) { c.fillStyle = `rgba(0,0,0,${1 - t / 0.4})`; c.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'dur') console.log(ST.map(x => x.toFixed(1)).join(' '));
else if (a[2] === 'frames') { const END = a[3] ? +a[3] : ST.at(-1); for (let k = 0; k < Math.round(END * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let off2 = 0; while (off2 < b.length) { try { off2 += fs.writeSync(1, b, off2, b.length - off2); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
if (a[2] === 'thumb') { const c = cv.getContext('2d'); G.ctx = c; G.t = 1; fieldBg(1); kofunSide(1350, 1000, 1.4); person(330, 1090, 'lord', { s: 1.7, f: 1, face: { eyes: 'wide', mouth: 'o', brows: 'up' } }); c.save(); c.translate(1000, 860); c.rotate(-0.25); sword(0, 0, 2.2, -Math.PI / 2); c.restore();
  { const v = c.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(0,0,0,0.6)'); v.addColorStop(0.5, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080); }
  FX.big(c, '鉄剣にきざまれた', 900, 300, FX.fit(c, '鉄剣にきざまれた', 220, 1600, 'Dela'), FX.WHITE, { rot: -0.03, font: 'Dela' });
  FX.big(c, '大王の名前は？', 1000, 510, FX.fit(c, '大王の名前は？', 230, 1700, 'Dela'), '#ffe14d', { rot: -0.03, font: 'Dela' });
  let BX = 40; const band = (s, y, col, size) => { c.font = `${size}px Zen Maru Gothic`; const w = c.measureText(s).width + 80, x = BX + w / 2; BX += w + 16; c.save(); c.translate(x, y); c.rotate(-0.03); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(-w / 2 + 10, -size * 0.85 + 12, w, size * 1.7); c.fillStyle = col; c.strokeStyle = '#111'; c.lineWidth = 6; c.fillRect(-w / 2, -size * 0.85, w, size * 1.7); c.strokeRect(-w / 2, -size * 0.85, w, size * 1.7); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
  band('高校教科書版！', 110, '#1f3a8a', 74); band('第7話／全100話', 110, '#c2185b', 74); band('古墳時代', 110, '#6a4a2a', 74); eraBar(c, 1.15, 160, 975, 1600, 80);
  const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png')); }
