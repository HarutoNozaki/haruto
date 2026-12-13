// 歴史の教科書 中学版 第6話 弥生時代 1920x1080（ずんだもん×春日部つむぎ）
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
      card('中学教科書版！', 610, 840, '#2f8a4a', 3.0); card('弥生時代', 1300, 840, '#a8322c', 6.0);
      const r3 = chalkWrite(c, '第6話', 330, 170, 104, '#ff8fb0', prog(u, 4.9, 5.5)); if (r3) tip = [...r3, '#ff8fb0']; if (u > 5.5) { c.save(); c.globalAlpha = 0.85 * prog(u, 5.5, 5.7); c.strokeStyle = '#ff8fb0'; c.lineWidth = 8; c.beginPath(); c.ellipse(330, 170, 175, 78, -0.04, 0, TAU); c.stroke(); c.restore(); }
      chalkDust(c, u, 0.2, 5.5, tip); if (tip) chalkHand(c, tip[0], tip[1], u, tip[2]);
      const fl = prog(u, TA - 0.25, TA); if (fl > 0) { c.fillStyle = `rgba(255,255,255,${fl})`; c.fillRect(0, 0, W, H); } return; }
    const v = u - TA, z = lerp(1.25, 1.0, easeOut(prog(v, 0, 1.2))); const sh = v > 1.2 && v < 1.5 ? 12 : 0;
    cam(960, 560, z, () => { fieldBg(t); granary(1550, 900, 0.8); for (let q = 0; q < 9; q++) rice(150 + q * 150, 860 + (q % 2) * 90, 1.3, t); const x = -200 + v * 120;
      [0, 1, 2].forEach(i => person(x + 600 - i * 190, 990, ['farmer', 'vil1', 'vil2'][i], { s: 1.0, f: 1, seed: i, pose: POSE.walk(u * 5 + i, 0.6), face: { eyes: 'happy', brows: 'up', mouth: 'smile' } })); }, sh);
    if (v < 0.4) { c.save(); c.fillStyle = `rgba(255,255,255,${1 - v / 0.4})`; c.fillRect(0, 0, W, H); c.restore(); }
    const kq = prog(v, 1.2, 1.42); if (kq > 0) { c.save(); c.globalAlpha = 0.85; FX.speedLines(c, W / 2, 330, W, H, { n: 80, col: 'rgba(255,255,255,0.35)', r0: 0.32 }); c.restore();
      c.save(); c.translate(W / 2, 330); const s = lerp(2.6, 1, easeOut(kq)) * (1 + 0.025 * Math.sin(u * 7)); c.scale(s, s); c.globalAlpha = Math.min(1, kq * 2); FX.big(c, '米づくりで何が変わった？', 0, 0, 130, FX.WHITE, { rot: -0.03, font: 'Dela' }); c.restore(); }
    band('中学教科書版！', 290, 90, '#2f8a4a', 0.3, -400, 44); band('第6話／全80話', 700, 90, '#c2185b', 0.38, -500, 44); band('弥生時代', 1130, 90, '#a8322c', 0.45, -600, 44); if (v > 0.5) eraBar(c, 0.9, 1180, 150, 660, 40, Math.min(1, (v - 0.5) * 3));
  }],
  [(u, t) => { // 1 今回の流れ
    board(t, '第6話の流れ'); const c = G.ctx;
    [[260, '稲作の伝来', 0.3, () => japan(260, 640, 0.32, 1)], [650, '弥生土器', 1.3, () => tsubo(650, 720, 0.9)], [1040, '水田と道具', 2.3, () => { for (let q = 0; q < 3; q++) rice(980 + q * 60, 740, 1.2, t); }], [1430, '倉庫とむら', 3.3, () => granary(1430, 760, 0.6)], [1760, '金属器', 4.3, () => dotaku(1760, 740, 0.8)]].forEach(([x, l, a, fn], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 580, 340, 500, k, '#fffaf0');
      if (k < 1) return; fn(); text(c, l, x, 390, { size: 50, color: '#2a2220', ow: 0 }); }); }],
  [(u, t) => { // 2 成立：九州北部・菜畑・板付
    const c = G.ctx, L1 = off(2, 1), L2 = off(2, 2), L3 = off(2, 3);
    if (u < L1 || u > L3) { cam(960, 540, 1.0, () => { fieldBg(t); for (let q = 0; q < 10; q++) rice(200 + q * 170, 820 + (q % 2) * 90, 1.3, t, false); person(1250, 960, 'farmer', { s: 1.2, f: -1, pose: POSE.walk(u * 2, 0.2), face: { eyes: 'happy', mouth: 'smile' } }); });
      term(c, '稲作', 'いなさく', 960, 200, prog(u, 4.0, 4.4), 100); pop('縄文時代の終わりごろ', 960, 360, u, 1.0, 99, { size: 56, color: '#ffffff', ow: 0, box: '#a8322c' }); if (u > L3) pop('大陸から 新しい技術！', 960, 520, u, L3 + 0.3, 99, { size: 60, color: '#3f9a3a', ow: 12, outline: '#ffffff' }); return; }
    sea(t); japan(960, 560, 1.0, 1); mark(760, 790, '菜畑遺跡（佐賀県）', '#a8322c', u, L1 + 0.6, -260, 60); mark(790, 760, '板付遺跡（福岡県）', '#1f3a8a', u, L1 + 2.4, -200, -80);
    pop('九州北部', 520, 540, u, L1 + 0.2, 99, { size: 60, color: '#ffffff', ow: 0, box: '#3f7a4a' });
    if (u > L2) { c.save(); c.globalAlpha = 0.92 * prog(u, L2, L2 + 0.3); c.fillStyle = 'rgba(20,30,40,0.88)'; c.fillRect(960, 180, 860, 300); c.restore(); pop('伝えたのは', 1390, 260, u, L2 + 0.4, 99, { size: 54, color: '#ffffff', ow: 0 }); pop('大陸から来た人びと', 1390, 360, u, L2 + 1.6, 99, { size: 48, color: '#f6d24a', ow: 0 }); } }],
  [(u, t) => { // 3 弥生文化の範囲
    const c = G.ctx, L1 = off(3, 1), L2 = off(3, 2); sea(t); const k = prog(u, 0.8, 4.0);
    japan(960, 560, 1.0, 1); c.save(); c.globalAlpha = 0.45; c.fillStyle = '#e8c040'; c.beginPath(); c.ellipse(lerp(760, 960, k), lerp(780, 560, k), lerp(80, 330, k), lerp(60, 200, k), -0.6, 0, TAU); c.fill(); c.restore();
    term(c, '稲作の広がり', 'いなさくのひろがり', 400, 200, prog(u, 4.6, 5.0), 92); pop('稲作・金属器・弥生土器', 400, 360, u, 6.4, 99, { size: 44, color: '#ffffff', ow: 0, box: '#a8322c' });
    if (u > L1) { mark(1310, 140, '北海道', '#1f3a8a', u, L1 + 3.6, -40, 110); for (let q = 0; q < 5; q++) E(640 - q * 40, 900 + q * 30, 10, 8, '#9fd07a', { w: 0.6 }); mark(560, 960, '南西諸島', '#7a4a2a', u, L1 + 6.0, 380, 20); }
    if (u > L2) pop('ちがう文化も！', 1450, 820, u, L2 + 0.2, 99, { size: 60, color: '#3f9a3a', ow: 12, outline: '#ffffff' }); }],
  [(u, t) => { // 4 弥生土器
    const c = G.ctx, L1 = off(4, 1), L2 = off(4, 2), L3 = off(4, 3); board(t);
    if (u < L1) { term(c, '弥生土器', 'やよいどき', 960, 260, prog(u, 0.6, 1.0), 110); pop('1884年', 600, 520, u, 2.2, 99, { size: 72, color: '#ffffff', ow: 0, box: '#a8322c' }); pop('東京・本郷弥生町で発見', 1220, 520, u, 3.4, 99, { size: 60, color: '#2a2220', ow: 0, box: '#fffaf0' }); tsubo(960, 960, 1.1); return; }
    if (u < L2) { pop('高温で焼く', 520, 300, u, L1 + 0.4, 99, { size: 64, color: '#ffffff', ow: 0, box: '#c06a2a' }); pop('うすくて かたい', 960, 460, u, L1 + 2.4, 99, { size: 64, color: '#ffffff', ow: 0, box: '#1f3a8a' }); pop('赤っぽい褐色', 1400, 300, u, L1 + 4.4, 99, { size: 64, color: '#ffffff', ow: 0, box: '#a8322c' }); tsubo(960, 960, 1.0); return; }
    [['甕', 'かめ', '煮たき', 480, () => kame(480, 820, 1.2)], ['壺', 'つぼ', 'たくわえる', 960, () => tsubo(960, 820, 1.1)], ['高杯', 'たかつき', '盛る', 1440, () => takatsuki(1440, 820, 1.2)]].forEach(([a, y, d, x, fn], i) => { const k = prog(u, L2 + 0.4 + i * 2.0, L2 + 0.8 + i * 2.0); if (k <= 0) return; c.save(); c.globalAlpha = k; fn(); c.restore(); term(c, a, y, x, 300, k, 96); text(c, d, x, 900, { size: 52, color: '#f6d24a', ow: 0, alpha: k }); });
    if (u > L3) pop('使い道で 形がちがう！', 960, 160, u, L3 + 0.2, 99, { size: 62, color: '#3f9a3a', ow: 12, outline: '#ffffff' }); }],
  [(u, t) => { // 5 湿田・乾田・木製農具
    const c = G.ctx, L1 = off(5, 1); cam(960, 540, 1.0, () => { fieldBg(t, u > 4.5); for (let q = 0; q < 8; q++) rice(200 + q * 220, 840 + (q % 2) * 90, 1.3, t, false); person(1300, 980, 'farmer', { s: 1.2, f: -1, pose: { armF: [1.2 + Math.sin(u * 5) * 0.5, 1.5] }, face: { eyes: 'normal', mouth: 'smile', brows: 'determined' } }); if (u > L1) kuwa(1180, 940, 1.0); });
    pop('水田', 560, 180, u, 1.0, 99, { size: 72, color: '#ffffff', ow: 0, box: '#1f4a7a' }); pop('▶', 820, 180, u, 3.6, 99, { size: 60, color: '#f6d24a', ow: 0 }); pop('米をそだてる', 1180, 180, u, 4.6, 99, { size: 60, color: '#ffffff', ow: 0, box: '#8a6a3a' });
    if (u > L1) term(c, '木のくわ', 'きのくわ', 600, 380, prog(u, L1 + 1.4, L1 + 1.8), 90), pop('木のすき・くわ', 600, 520, u, L1 + 2.4, 99, { size: 56, color: '#ffffff', ow: 0, box: '#8a5a2a' }); }],
  [(u, t) => { // 6 石包丁・穂首刈り・鉄の刃先
    const c = G.ctx, L1 = off(6, 1); board(t);
    if (u < L1) { for (let q = 0; q < 5; q++) rice(520 + q * 80, 900, 2.0, t); ishibo(1300, 560, 2.2); const k = prog(u, 2.0, 3.0); if (k > 0) { L([560, 680], [560 + 300 * k, 680], { w: 2, color: '#f6d24a' }); }
      term(c, '石包丁', 'いしぼうちょう', 1300, 260, prog(u, 0.6, 1.0), 96); term(c, '穂をつみとる', 'ほをつみとる', 1300, 820, prog(u, 3.6, 4.0), 90); return; }
    kuwa(700, 760, 1.6); kuwa(1250, 760, 1.6, true); pop('木だけ', 700, 300, u, L1 + 0.3, 99, { size: 60, color: '#ffffff', ow: 0, box: '#8a5a2a' }); pop('鉄の刃先つき', 1250, 300, u, L1 + 1.6, 99, { size: 60, color: '#ffffff', ow: 0, box: '#4a5a6a' }); pop('後期', 960, 160, u, L1 + 0.2, 99, { size: 56, color: '#ffffff', ow: 0, box: '#a8322c' }); }],
  [(u, t) => { // 7 高床倉庫・竪穴住居・登呂遺跡
    const c = G.ctx, L1 = off(7, 1), L2 = off(7, 2), L3 = off(7, 3); cam(960, 540, 1.0, () => { fieldBg(t, true); granary(1350, 960, 1.1); pit(560, 960, 1.0); if (u > L1) pit(260, 1000, 0.7); for (let q = 0; q < 3; q++) person(800 + q * 120, 1000, ['farmer', 'vil1', 'vil2'][q], { s: 0.8, f: 1, seed: q, face: { eyes: 'happy', mouth: 'smile' } }); if (u < 2.5) for (let q = 0; q < 4; q++) E(1150 + q * 30 + (u * 60 % 60), 1000, 14, 9, '#777', { w: 0.5 }); });
    term(c, '高床倉庫', 'たかゆかそうこ', 1350, 200, prog(u, 2.4, 2.8), 92); pop('ねずみ・湿気を防ぐ', 1350, 360, u, 1.2, 99, { size: 52, color: '#ffffff', ow: 0, box: '#1f3a8a' });
    if (u > L1) term(c, 'たて穴住居', 'たてあなじゅうきょ', 520, 200, prog(u, L1 + 0.6, L1 + 1.0), 84);
    if (u > L2) { c.save(); c.globalAlpha = 0.92 * prog(u, L2, L2 + 0.3); c.fillStyle = 'rgba(20,30,40,0.85)'; c.fillRect(260, 420, 1400, 220); c.restore(); pop('登呂遺跡（静岡県）', 960, 480, u, L2 + 0.3, 99, { size: 64, color: '#f6d24a', ow: 0 }); pop('水田・高床倉庫の跡', 960, 580, u, L2 + 2.0, 99, { size: 52, color: '#ffffff', ow: 0 }); } }],
  [(u, t) => { // 8 金属器：鉄器＝実用・青銅器＝祭器
    const c = G.ctx, L1 = off(8, 1), L2 = off(8, 2); board(t);
    pop('大陸から ほぼ同じころに', 960, 170, u, 0.6, 99, { size: 60, color: '#ffffff', ow: 0, box: '#a8322c' });
    { const k = prog(u, 1.6, 2.0); if (k > 0) { c.save(); c.globalAlpha = k; iron(560, 620, 2.0); kuwa(560, 760, 0.8, true); c.restore(); term(c, '鉄器', 'てっき', 560, 360, k, 100); } }
    { const k = prog(u, 3.0, 3.4); if (k > 0) { c.save(); c.globalAlpha = k; dotaku(1360, 760, 1.1); c.restore(); term(c, '青銅器', 'せいどうき', 1360, 360, k, 100); } }
    if (u > L1) pop('武器・農具・工具', 560, 900, u, L1 + 1.0, 99, { size: 56, color: '#ffffff', ow: 0, box: '#4a5a6a' }); if (u > L2) pop('まつりの宝物', 1360, 900, u, L2 + 1.0, 99, { size: 56, color: '#ffffff', ow: 0, box: '#3f7a6a' }); }],
  [(u, t) => { // 9 青銅製祭器の分布・荒神谷
    const c = G.ctx, L1 = off(9, 1), L2 = off(9, 2), L3 = off(9, 3);
    if (u < L1) { board(t); [['銅鐸', 'どうたく', 400, () => dotaku(400, 820, 1.0)], ['銅剣', 'どうけん', 800, () => doken(800, 820, 1.4)], ['銅矛', 'どうほこ', 1200, () => dohoko(1200, 820, 1.4)], ['銅鐸は近畿', '', 1580, () => {}]].forEach(([a, y, x, fn], i) => { const k = prog(u, 0.6 + i * 1.0, 1.0 + i * 1.0); if (k <= 0) return; c.save(); c.globalAlpha = k; fn(); c.restore(); term(c, a, y, x, 260, k, 84); }); return; }
    sea(t); japan(960, 560, 1.0, 1); mark(920, 660, '銅鐸（近畿）', '#3f7a6a', u, L1 + 0.6, 220, -40); mark(850, 730, '銅剣（瀬戸内）', '#1f3a8a', u, L1 + 3.0, 60, 110); mark(770, 790, '銅矛（九州北部）', '#a8322c', u, L1 + 5.6, -250, 50);
    if (u > L2) { mark(840, 680, '荒神谷遺跡（島根県）', '#7a4a2a', u, L2 + 0.4, -60, -110); pop('銅剣 358本！', 1450, 260, u, L2 + 3.0, 99, { size: 80, color: '#ffffff', ow: 0, box: '#a8322c' }); }
    if (u > L3) for (let q = 0; q < 24; q++) doken(1290 + (q % 12) * 46, 520 + Math.floor(q / 12) * 140 + (u - L3 < 0.5 ? (1 - (u - L3) / 0.5) * -300 : 0), 0.35); }],
  [(u, t) => { // 10 たくわえの差 → 争い・吉野ヶ里
    const c = G.ctx, L1 = off(10, 1); cam(960, 540, 1.0, () => { fieldBg(t, true); granary(500, 960, 1.0); granary(820, 960, 0.9); granary(1500, 960, 0.6); person(1150, 1000, 'lord', { s: 1.1, f: -1, face: { eyes: 'happy', mouth: 'smile' } }); person(1700, 1000, 'farmer', { s: 1.0, f: -1, face: { eyes: 'sad', mouth: 'frown' } }); });
    pop('たくわえの差', 960, 180, u, 1.0, 99, { size: 72, color: '#ffffff', ow: 0, box: '#a8322c' });
    if (u > L1) { c.save(); c.globalAlpha = 0.9 * prog(u, L1, L1 + 0.3); c.fillStyle = 'rgba(20,20,30,0.8)'; c.fillRect(0, 0, W, H); c.restore(); pop('土地や水をめぐる争い', 960, 400, u, L1 + 0.4, 99, { size: 80, color: '#ffffff', ow: 0 }); pop('吉野ヶ里遺跡（佐賀県）', 960, 600, u, L1 + 5.2, 99, { size: 70, color: '#2a2220', ow: 0, box: '#f6d24a' }); pop('堀やさくで囲んだ 大きなむら', 960, 760, u, L1 + 7.0, 99, { size: 58, color: '#ffffff', ow: 0, box: '#a8322c' }); } }],
  [(u, t) => { // 11 まとめ
    board(t, 'まとめ　弥生文化'); const c = G.ctx;
    [['稲作', '大陸から九州北部へ（菜畑・板付遺跡）', '#a8322c'], ['弥生土器', 'うすくてかたい・赤っぽい色', '#c06a2a'], ['くらし', '石包丁・高床倉庫・登呂遺跡', '#1f3a8a'], ['金属器', '鉄器＝道具／青銅器＝まつり（銅鐸・銅剣・銅矛）', '#3f7a4a']].forEach(([h, b, col], i) => { const k = prog(u, 0.6 + i * 2.4, 1.0 + i * 2.4); if (k <= 0) return; const x = i % 2 ? 1400 : 520, y = 400 + Math.floor(i / 2) * 300;
      c.save(); c.globalAlpha = k; shape([[x - 430, y - 120], [x + 430, y - 120], [x + 430, y + 120], [x - 430, y + 120]], '#fffaf0', { w: 1 }); c.fillStyle = col; c.fillRect(x - 426, y - 116, 18, 232); text(c, h, x, y - 50, { size: 54, color: '#2a2220', ow: 0 }); text(c, b, x, y + 40, { size: 34, color: col, ow: 0 }); c.restore(); }); }],
  [(u, t) => { // 12 登録・いいね＋更新時間＋次回
    const L0 = off(12, 1), L1 = off(12, 2); board(t); const c = G.ctx;
    if (u > L0 && u < L1) { const k = prog(u, L0, L0 + 0.3) * (1 - prog(u, L1 - 0.3, L1)); c.save(); c.globalAlpha = k; c.fillStyle = 'rgba(20,40,30,0.92)'; c.fillRect(160, 560, W - 320, 400); c.restore();
      pop('中学・高校の歴史の教科書にそって', 960, 630, u, L0 + 0.2, L1, { size: 62, color: '#ffffff', ow: 0 }); pop('毎日アニメで解説中！', 960, 730, u, L0 + 1.4, L1, { size: 72, color: '#ffe14d', ow: 0 });
      [['歴史が好きな人に', 520, '#2f8a4a'], ['学び直しに', 960, '#1f3a8a'], ['テスト勉強にも！', 1400, '#c2185b']].forEach(([s, x, col], i) => pop(s, x, 870, u, L0 + 4.4 + i * 0.9, L1, { size: 50, color: '#ffffff', ow: 0, box: col })); }
    pop('見てくれてありがとう！', 960, 200, u, 0.2, 99, { size: 90, color: '#f6d24a', ow: 0 });
    { const k = prog(u, 1.2, 1.6); if (k > 0) { c.save(); c.translate(700, 420); c.scale(easeBack(k), easeBack(k)); shape([[-230, -70], [230, -70], [230, 70], [-230, 70]], '#e2302a', { w: 1.2 }); text(c, 'チャンネル登録', 0, 0, { size: 58, color: '#ffffff', ow: 0 }); c.restore(); } }
    { const k = prog(u, 2.6, 3.0); if (k > 0) { c.save(); c.translate(1260, 420); c.scale(easeBack(k), easeBack(k)); shape([[-170, -70], [170, -70], [170, 70], [-170, 70]], '#ffffff', { w: 1.2 }); text(c, 'いいね！', 0, 0, { size: 58, color: '#2a2220', ow: 0 }); c.restore(); }
      const tap = prog(u, 3.4, 3.8); if (tap > 0 && tap < 1) { c.save(); c.globalAlpha = 1 - tap; E(1260, 420, 200 * tap + 40, 200 * tap + 40, null, { w: 1.4, color: '#f6d24a' }); c.restore(); } }
    if (u > L1) { pop('毎日更新 中学版12時・高校版17時', 960, 640, u, L1 + 0.2, 99, { size: 68, color: '#ffffff', ow: 0, box: '#2f5a46' }); pop('次回 小さな国ぐにと 邪馬台国', 960, 820, u, L1 + 2.4, 99, { size: 70, color: '#2a2220', ow: 0, box: '#f6d24a' }); }
    const e = prog(u, G.dur - 1.0, G.dur); if (e > 0) { c.fillStyle = `rgba(0,0,0,${e})`; c.fillRect(0, 0, W, H); } }],
];
const MIN = [14, 9, 28, 26, 28, 20, 14, 24, 18, 28, 16, 14, 30];
const ERA = ['', '', '縄文時代の終わりごろ', '弥生時代', '弥生時代', '弥生時代', '弥生時代', '弥生時代', '弥生時代', '弥生時代', '弥生時代', '', ''];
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
if (a[2] === 'thumb') { const c = cv.getContext('2d'); G.ctx = c; G.t = 1; fieldBg(1); for (let q = 0; q < 10; q++) rice(120 + q * 190, 900 + (q % 2) * 80, 1.6, 1); granary(1550, 1000, 1.3); 
  person(330, 1090, 'farmer', { s: 1.7, f: 1, face: { eyes: 'wide', mouth: 'o', brows: 'up' } }); person(640, 1090, 'vil1', { s: 1.6, f: 1, seed: 2, face: { eyes: 'happy', mouth: 'smile' } });
  { const v = c.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(0,0,0,0.6)'); v.addColorStop(0.5, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080); }
  FX.big(c, '米づくりで', 820, 300, FX.fit(c, '米づくりで', 220, 1500, 'Dela'), FX.WHITE, { rot: -0.03, font: 'Dela' });
  FX.big(c, '何が変わった？', 1000, 510, FX.fit(c, '何が変わった？', 230, 1700, 'Dela'), '#ffe14d', { rot: -0.03, font: 'Dela' });
  let BX = 40; const band = (s, y, col, size) => { c.font = `${size}px Zen Maru Gothic`; const w = c.measureText(s).width + 80, x = BX + w / 2; BX += w + 16; c.save(); c.translate(x, y); c.rotate(-0.03); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(-w / 2 + 10, -size * 0.85 + 12, w, size * 1.7); c.fillStyle = col; c.strokeStyle = '#111'; c.lineWidth = 6; c.fillRect(-w / 2, -size * 0.85, w, size * 1.7); c.strokeRect(-w / 2, -size * 0.85, w, size * 1.7); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
  band('中学教科書版！', 110, '#2f8a4a', 74); band('第6話／全80話', 110, '#c2185b', 74); band('弥生時代', 110, '#a8322c', 74); eraBar(c, 0.9, 160, 975, 1600, 80);
  const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png')); }
