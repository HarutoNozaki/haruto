// 歴史の教科書 高校版 第10話 飛鳥文化 1920x1080（ずんだもん×春日部つむぎ）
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
// ---------- 第9話（渡来人）の絵 ----------
const loom = (x, y, s) => { R(x - 90 * s, y - 160 * s, 14 * s, 200 * s, '#8a5a32'); R(x + 76 * s, y - 160 * s, 14 * s, 200 * s, '#8a5a32'); R(x - 90 * s, y - 170 * s, 180 * s, 14 * s, '#8a5a32'); for (let q = 0; q < 8; q++) L([x - 70 * s + q * 20 * s, y - 156 * s], [x - 70 * s + q * 20 * s, y + 20 * s], { w: 0.5, color: '#e8e0c8' }); R(x - 76 * s, y - 40 * s, 152 * s, 50 * s, '#e8d0a0'); };
const ship = (x, y, s, t, who = ['vil1', 'vil2', 'old']) => { const c = G.ctx; const by = y + Math.sin(t * 2.2) * 6 * s;
  L([x, by], [x, by - 330 * s], { w: 1.4, color: '#6b4424' }); shape([[x + 8 * s, by - 320 * s], [x + 190 * s, by - 280 * s], [x + 190 * s, by - 90 * s], [x + 8 * s, by - 70 * s]], '#f2e8d2', { w: 1 });
  who.forEach((p, k) => person(x - 170 * s + k * 120 * s, by + 30 * s, p, { s: 0.55 * s, f: 1, seed: k, face: { eyes: 'happy', mouth: 'smile' } }));
  shape([[x - 300 * s, by - 10 * s], [x + 300 * s, by - 10 * s], [x + 240 * s, by + 70 * s], [x - 240 * s, by + 70 * s]], '#8a5a32', { w: 1.2 }); L([x - 270 * s, by + 20 * s], [x + 270 * s, by + 20 * s], { w: 0.6, color: '#5a3a1a' }); };
const sueki = (x, y, s, col = '#8a8f96') => { shape([[x - 40 * s, y - 200 * s], [x + 40 * s, y - 200 * s], [x + 30 * s, y - 160 * s], [x + 100 * s, y - 110 * s], [x + 85 * s, y - 30 * s], [x + 40 * s, y], [x - 40 * s, y], [x - 85 * s, y - 30 * s], [x - 100 * s, y - 110 * s], [x - 30 * s, y - 160 * s]], col, { w: 1 });
  shape([[x - 50 * s, y - 210 * s], [x + 50 * s, y - 210 * s], [x + 42 * s, y - 196 * s], [x - 42 * s, y - 196 * s]], col, { w: 0.8 }); for (const yy of [-120, -95]) L([x - 92 * s, y + yy * s], [x + 92 * s, y + yy * s], { w: 0.5, color: 'rgba(0,0,0,0.35)' }); };
const kiln = (x, y, s, t) => { const c = G.ctx; shape([[x - 700 * s, y], [x + 600 * s, y - 420 * s], [x + 900 * s, y - 420 * s], [x + 900 * s, y + 200 * s], [x - 700 * s, y + 200 * s]], '#b8955a', { w: 1 });
  shape([[x - 420 * s, y - 40 * s], [x + 420 * s, y - 330 * s], [x + 450 * s, y - 260 * s], [x - 380 * s, y + 40 * s]], '#5a4030', { w: 1 }); E(x - 400 * s, y, 70 * s, 60 * s, '#2a1a12', { w: 1 });
  fire(x - 400 * s, y + 30 * s, 0.7 * s, t); c.save(); for (let k = 0; k < 5; k++) { const a = ((t * 0.5 + k / 5) % 1); c.globalAlpha = 0.45 * (1 - a); E(x + 470 * s + a * 60 * s, y - 330 * s - a * 260 * s, (40 + a * 70) * s, (30 + a * 50) * s, '#d8d8d8', { stroke: null }); } c.restore(); };
const buddha = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); E(0, -300, 170, 170, '#f6d24a', { w: 1 }); E(0, -300, 140, 140, null, { w: 0.6, color: '#e0a83a' });
  E(0, -80, 130, 150, '#d9a93a', { w: 1.2 }); E(0, -40, 110, 60, '#c99a2a', { w: 0.8 }); E(0, -290, 66, 72, '#e6bc4a', { w: 1.2 }); E(0, -362, 34, 26, '#b8862a', { w: 1 });
  L([-34, -292], [-12, -288], { w: 0.8 }); L([12, -288], [34, -292], { w: 0.8 }); L([-10, -262], [10, -262], { w: 0.6 }); E(0, -318, 6, 6, '#b8862a', { stroke: null });
  for (let k = -3; k <= 3; k++) E(k * 46, 70, 40, 26, '#f4b6c2', { w: 0.8 }); R(-170, 80, 340, 40, '#b8853a'); c.restore(); };
const kanjiBoard = (x, y, s, k, chars = '漢字') => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); R(-300, -200, 600, 400, '#f2e8d2'); R(-330, -220, 30, 440, '#8a5a32'); R(300, -220, 30, 440, '#8a5a32'); c.restore();
  const n = Math.floor([...chars].length * k + 0.999); text(c, [...chars].slice(0, n).join(''), x, y, { size: 200 * s, color: '#2a2220', ow: 0 }); };
const MAP_LABEL = (u, a, s, x, y, col, size = 44) => pop(s, x, y, u, a, 99, { size, color: '#ffffff', ow: 0, box: col });
// ---------- 高校 第9話（推古朝）の絵 ----------
const palaceBg = (t) => { const c = G.ctx; c.fillStyle = '#f4e6c8'; c.fillRect(-800, -800, W + 1600, 2600); R(-200, 820, W + 400, 600, '#b8854a', { w: 1 }); for (let q = 0; q < 6; q++) R(60 + q * 380, 120, 60, 720, '#c0392b', { w: 1 }); R(-200, 80, W + 400, 70, '#8a3a2a', { w: 1 }); for (let q = 0; q < 12; q++) L([q * 170, 840], [q * 170 - 80, 1080], { w: 0.6, color: '#8a6a3a' }); };
const crown = (x, y, s) => { shape([[x - 50 * s, y], [x + 50 * s, y], [x + 50 * s, y - 40 * s], [x + 25 * s, y - 20 * s], [x, y - 50 * s], [x - 25 * s, y - 20 * s], [x - 50 * s, y - 40 * s]], '#f6d24a', { w: 0.8 }); };
const emperor = (x, y, s, face = { eyes: 'happy', mouth: 'smile' }) => { person(x, y, 'lord', { s, f: -1, face }); crown(x, y - 312 * s, 1.1 * s); };
const paper = (x, y, s, lines) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); R(-330, -170, 660, 340, '#fbf5e6'); R(-350, -190, 24, 380, '#8a5a32'); R(326, -190, 24, 380, '#8a5a32'); c.restore(); lines.forEach((l, k) => text(c, l, x, y + (k - (lines.length - 1) / 2) * 90 * s, { size: 54 * s, color: '#2a2220', ow: 0 })); };
const kanmuri = (x, y, s, col) => { shape([[x - 70 * s, y], [x + 70 * s, y], [x + 60 * s, y - 50 * s], [x + 25 * s, y - 95 * s], [x - 25 * s, y - 95 * s], [x - 60 * s, y - 50 * s]], col, { w: 1 }); R(x - 78 * s, y - 10 * s, 156 * s, 22 * s, '#2a2220', { w: 0.6 }); };
// ---------- 第10話（飛鳥文化）の絵 ----------
const templeBg = (t) => { const c = G.ctx; const g = c.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#8fcdee'); g.addColorStop(1, '#eef4e2'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2600);
  shape([[-300, 640], [200, 470], [700, 560], [1200, 440], [1700, 540], [2200, 470], [2200, 700], [-300, 700]], '#8fb87a', { w: 1 }); R(-300, 690, W + 600, 900, '#e8dcc0', { w: 1 });
  for (let q = 0; q < 40; q++) E((q * 137) % (W + 200) - 100, 760 + (q * 53) % 300, 6, 3, '#c8b898', { stroke: null }); E(1700, 150, 60, 60, '#fff2a0', { stroke: null }); };
const pagoda = (x, y, s) => { R(x - 170 * s, y - 40 * s, 340 * s, 40 * s, '#c9b89a'); let yy = y - 40 * s;
  for (let q = 0; q < 5; q++) { const w = (120 - q * 15) * s, h = (q ? 62 : 84) * s; R(x - w, yy - h, 2 * w, h, '#f4ecd8'); for (const dx of [-0.85, -0.3, 0.3, 0.85]) R(x + dx * w - 5 * s, yy - h, 10 * s, h, '#b8452c', { w: 0.4 }); yy -= h; const rw = w + 70 * s;
    shape([[x - rw, yy + 8 * s], [x + rw, yy + 8 * s], [x + rw - 50 * s, yy - 28 * s], [x - rw + 50 * s, yy - 28 * s]], '#4a4a55', { w: 1 }); yy -= 28 * s; }
  L([x, yy], [x, yy - 210 * s], { w: 1.6, color: '#c9a24a' }); for (let q = 0; q < 9; q++) E(x, yy - 30 * s - q * 18 * s, 18 * s, 4 * s, '#d9b24a', { w: 0.4 }); E(x, yy - 222 * s, 11 * s, 11 * s, '#e0b84a', { w: 0.5 }); };
const hall = (x, y, s, col = '#f4ecd8') => { R(x - 320 * s, y - 40 * s, 640 * s, 40 * s, '#c9b89a'); R(x - 230 * s, y - 210 * s, 460 * s, 170 * s, col); for (let q = 0; q < 7; q++) R(x - 210 * s + q * 70 * s - 6 * s, y - 210 * s, 12 * s, 170 * s, '#b8452c', { w: 0.4 });
  shape([[x - 340 * s, y - 196 * s], [x + 340 * s, y - 196 * s], [x + 260 * s, y - 280 * s], [x - 260 * s, y - 280 * s]], '#4a4a55', { w: 1 }); R(x - 170 * s, y - 360 * s, 340 * s, 80 * s, col);
  shape([[x - 270 * s, y - 348 * s], [x + 270 * s, y - 348 * s], [x + 180 * s, y - 430 * s], [x - 180 * s, y - 430 * s]], '#4a4a55', { w: 1 }); };
const attendant = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); E(0, -250, 70, 70, '#f6d24a', { w: 0.8 }); shape([[-40, -190], [40, -190], [60, 60], [-60, 60]], '#d9a93a', { w: 1 }); E(0, -240, 36, 40, '#e6bc4a', { w: 1 }); shape([[-30, -270], [0, -300], [30, -270]], '#c99a2a', { w: 0.6 }); R(-70, 60, 140, 30, '#b8853a'); c.restore(); };
const sanzon = (x, y, s) => { attendant(x - 300 * s, y, 0.9 * s); attendant(x + 300 * s, y, 0.9 * s); buddha(x, y - 20 * s, 0.9 * s); const c = G.ctx; c.save(); c.globalAlpha = 0.5; E(x, y - 280 * s, 330 * s, 300 * s, null, { w: 1, color: '#e0a83a' }); c.restore(); };
const tamamushi = (x, y, s, t) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s);
  R(-200, -40, 400, 40, '#2a1e16'); R(-160, -200, 320, 160, '#3a2a1e'); R(-190, -230, 380, 30, '#2a1e16'); R(-120, -480, 240, 250, '#3a2a1e');
  const sh = (a) => { const g = c.createLinearGradient(-120, -480, 120, -230); const p = (Math.sin(t * 1.5 + a) + 1) / 2; g.addColorStop(0, '#1f8a6a'); g.addColorStop(p * 0.8 + 0.1, '#7ae0c0'); g.addColorStop(1, '#3a4aa0'); return g; };
  c.fillStyle = sh(0); c.fillRect(-100, -460, 90, 210); c.fillRect(10, -460, 90, 210); c.fillStyle = sh(1.5); c.fillRect(-140, -185, 120, 130); c.fillRect(20, -185, 120, 130);
  c.strokeStyle = '#d9b24a'; c.lineWidth = 4; for (const [a, b, w, h] of [[-100, -460, 90, 210], [10, -460, 90, 210], [-140, -185, 120, 130], [20, -185, 120, 130]]) c.strokeRect(a, b, w, h);
  shape([[-200, -470], [200, -470], [150, -560], [-150, -560]], '#2a1e16', { w: 1 }); shape([[-150, -560], [150, -560], [100, -600], [-100, -600]], '#3a2a1e', { w: 1 }); c.restore(); };
const shuucho = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); R(-300, -220, 600, 440, '#5a3a7a'); for (let q = 0; q < 14; q++) { const xx = -250 + (q * 97) % 500, yy = -170 + Math.floor(q / 4) * 110; E(xx, yy, 22, 22, ['#f4d0a0', '#e86a5a', '#f6d24a', '#7ac0e0'][q % 4], { w: 0.6 }); R(xx - 14, yy + 18, 28, 40, ['#c0392b', '#2f6ab0', '#2f8a4a'][q % 3], { w: 0.5 }); }
  E(150, 150, 60, 36, '#6a9a5a', { w: 0.8 }); E(205, 140, 20, 16, '#6a9a5a', { w: 0.6 }); text(c, '天寿国', -150, 160, { size: 44, color: '#f6d24a', ow: 0 }); c.restore(); };
const hanka = (x, y, s, col = '#4a3a2e') => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); R(-110, -160, 220, 160, '#6a5038'); shape([[-60, -400], [60, -400], [90, -160], [-90, -160]], col, { w: 1 });
  E(0, -470, 58, 66, col, { w: 1 }); E(-20, -540, 24, 20, col, { w: 0.8 }); E(20, -540, 24, 20, col, { w: 0.8 }); L([-20, -470], [-6, -468], { w: 0.5, color: '#2a1e16' }); L([6, -468], [20, -470], { w: 0.5, color: '#2a1e16' }); arc && 0;
  L([50, -380], [110, -280], { w: 3, color: col }); L([110, -280], [40, -455], { w: 3, color: col }); E(40, -455, 14, 14, col, { w: 0.6 });
  shape([[-80, -170], [110, -170], [120, -130], [-60, -120]], col, { w: 1 }); L([-60, -160], [-80, 120], { w: 3.4, color: col }); E(-80, 130, 34, 14, col, { w: 0.6 }); c.restore(); };
const kudara = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); E(0, -700, 90, 90, null, { w: 1, color: '#c99a2a' }); shape([[-40, -620], [40, -620], [60, 0], [-60, 0]], '#6a5a4a', { w: 1 }); E(0, -650, 34, 40, '#7a6a58', { w: 1 }); L([-40, -560], [-60, -260], { w: 2.4, color: '#6a5a4a' }); L([40, -560], [70, -360], { w: 2.4, color: '#6a5a4a' }); E(70, -350, 14, 22, '#5a7a8a', { w: 0.6 }); R(-80, 0, 160, 30, '#5a4a3a'); c.restore(); };
const soseki = (x, y, s) => { E(x, y, 120 * s, 40 * s, '#9a9a92', { w: 1 }); R(x - 40 * s, y - 360 * s, 80 * s, 350 * s, '#b8452c', { w: 1 }); };
const kawara = (x, y, s) => { const c = G.ctx; for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) { const xx = x - 300 * s + q * 100 * s + (r % 2) * 50 * s, yy = y + r * 50 * s; E(xx, yy, 48 * s, 30 * s, '#5a5a66', { w: 0.8 }); } };
const koyomi = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); R(-150, -200, 300, 400, '#fbf5e6'); R(-150, -200, 300, 70, '#c0392b'); text(c, '暦', 0, -165, { size: 52, color: '#ffffff', ow: 0 }); for (let r = 0; r < 4; r++) for (let q = 0; q < 5; q++) E(-110 + q * 55, -90 + r * 70, 14, 14, ['#f6d24a', '#7ac0e0'][(r + q) % 2], { w: 0.5 }); c.restore(); };
const sumi = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); R(-220, -150, 260, 300, '#fbf5e6'); R(80, -110, 60, 200, '#1a1a1e'); L([180, 120], [260, -140], { w: 2.4, color: '#8a5a32' }); shape([[175, 110], [190, 150], [165, 140]], '#1a1a1e', { w: 0.5 }); for (const [cx, col] of [[-170, '#c0392b'], [-110, '#2f6ab0'], [-50, '#f6d24a']]) E(cx, 200, 26, 18, col, { w: 0.6 }); c.restore(); };
const flame = (x, y, s, t) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); c.save(); c.globalAlpha = 0.25; E(0, -60, 160 + Math.sin(t * 9) * 8, 130, '#ffb040', { stroke: null }); c.restore();
  for (const [col, sc] of [['#ff5a2a', 1], ['#ffa030', 0.72], ['#ffe27a', 0.42]]) { const f = k => Math.sin(t * 11 + k) * 10 * sc; shape([[-70 * sc, 0], [-60 * sc + f(1), -80 * sc], [-30 * sc + f(2), -120 * sc], [-10 * sc + f(3), -190 * sc], [20 * sc + f(4), -120 * sc], [50 * sc + f(5), -150 * sc], [60 * sc + f(6), -60 * sc], [70 * sc, 0]], col, { w: 0, stroke: null }); } c.restore(); };
const SC = [
  [(u, t) => { // 0 つかみ：黒板にチョーク → 玉虫厨子 → 問い
    const c = G.ctx, TA = 8.1;
    const band = (s, x, y, col, a, from, size = 58) => { const k = easeOut(prog(u, a, a + 0.3)); if (k <= 0) return; const w = size * [...s].length + 80, xx = lerp(from, x, k); c.save(); c.translate(xx, y); c.rotate(-0.03); shape([[-w / 2 - 20, -size * 0.85], [w / 2, -size * 0.85], [w / 2 + 20, size * 0.85], [-w / 2, size * 0.85]], col, { w: 1.2 }); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
    const card = (s, x, y, col, a, size = 66) => { const k = prog(u, a, a + 0.18); if (k <= 0) return; const w = size * [...s].length * 0.98 + 90, sc = lerp(1.5, 1, easeOut(k)); c.save(); c.translate(x, y); c.rotate(-0.025); c.scale(sc, sc); c.globalAlpha = Math.min(1, k * 3);
      c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(-w / 2 + 10, -size * 0.85 + 12, w, size * 1.7); shape([[-w / 2, -size * 0.85], [w / 2, -size * 0.85], [w / 2, size * 0.85], [-w / 2, size * 0.85]], col, { w: 1.2 });
      E(-w / 2 + 34, -size * 0.85 + 4, 16, 16, '#e2302a', { w: 0.8 }); E(w / 2 - 34, -size * 0.85 + 4, 16, 16, '#e2302a', { w: 0.8 }); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
    if (u < TA) { board(t); let tip = null;
      const r1 = chalkWrite(c, 'アニメでわかる', W / 2, 300, 112, '#ffe14d', prog(u, 0.2, 1.0)); if (r1) tip = [...r1, '#ffe14d'];
      const r2 = chalkWrite(c, '歴史の教科書', W / 2, 500, 236, '#ffffff', prog(u, 1.1, 2.7)); if (r2) tip = [...r2, '#f4f1ea'];
      const ku = prog(u, 2.7, 2.95); if (ku > 0) { c.save(); c.globalAlpha = 0.85; c.lineCap = 'round'; c.strokeStyle = '#ffe14d'; c.lineWidth = 12; for (const [dy, dx] of [[0, 0], [26, 40]]) { c.beginPath(); c.moveTo(W / 2 - 720 + dx, 650 + dy); c.lineTo(lerp(W / 2 - 720 + dx, W / 2 + 720 - dx, ku), 650 + dy - 8 * ku); c.stroke(); } c.restore(); if (ku < 1) tip = [lerp(W / 2 - 720, W / 2 + 720, ku), 650, '#ffe14d']; }
      card('高校教科書版！', 610, 840, '#1f3a8a', 3.0); card('飛鳥時代', 1300, 840, '#8a3a6a', 6.0);
      const r3 = chalkWrite(c, '第10話', 330, 170, 104, '#ff8fb0', prog(u, 4.9, 5.5)); if (r3) tip = [...r3, '#ff8fb0']; if (u > 5.5) { c.save(); c.globalAlpha = 0.85 * prog(u, 5.5, 5.7); c.strokeStyle = '#ff8fb0'; c.lineWidth = 8; c.beginPath(); c.ellipse(330, 170, 200, 78, -0.04, 0, TAU); c.stroke(); c.restore(); }
      chalkDust(c, u, 0.2, 5.5, tip); if (tip) chalkHand(c, tip[0], tip[1], u, tip[2]);
      const fl = prog(u, TA - 0.25, TA); if (fl > 0) { c.fillStyle = `rgba(255,255,255,${fl})`; c.fillRect(0, 0, W, H); } return; }
    const v = u - TA, z = lerp(1.25, 1.0, easeOut(prog(v, 0, 1.2))); const sh = v > 1.2 && v < 1.5 ? 12 : 0;
    cam(960, 560, z, () => { board(t); tamamushi(1280, 1040, 1.25, t); person(520, 1040, 'sci', { s: 1.3, f: 1, face: { eyes: 'wide', mouth: 'o', brows: 'up' } }); for (let q = 0; q < 4; q++) sparkle(1080 + q * 130, 520 + (q % 2) * 220, 26 + 8 * Math.sin(u * 5 + q)); if (v > 2) exclaim(680, 540, 1.1); }, sh);
    if (v < 0.4) { c.save(); c.fillStyle = `rgba(255,255,255,${1 - v / 0.4})`; c.fillRect(0, 0, W, H); c.restore(); }
    const kq = prog(v, 1.2, 1.42); if (kq > 0) { c.save(); c.globalAlpha = 0.85; FX.speedLines(c, W / 2, 360, W, H, { n: 80, col: 'rgba(255,255,255,0.35)', r0: 0.32 }); c.restore();
      c.save(); c.translate(W / 2, 360); const s = lerp(2.6, 1, easeOut(kq)) * (1 + 0.025 * Math.sin(u * 7)); c.scale(s, s); c.globalAlpha = Math.min(1, kq * 2); FX.big(c, '虫の羽でかざった箱？', 0, 0, 120, FX.WHITE, { rot: -0.03, font: 'Dela' }); c.restore(); }
    band('高校教科書版！', 290, 90, '#1f3a8a', 0.3, -400, 44); band('第10話／全100話', 740, 90, '#c2185b', 0.38, -500, 44); band('飛鳥時代', 1190, 90, '#8a3a6a', 0.45, -600, 44); if (v > 0.5) eraBar(c, 1.25, 1240, 150, 640, 40, Math.min(1, (v - 0.5) * 3));
  }],
  [(u, t) => { // 1 今回の流れ
    board(t, '第10話の流れ'); const c = G.ctx;
    [[230, '氏寺と飛鳥寺', 0.4, () => hall(230, 880, 0.42)], [595, '法隆寺', 2.4, () => pagoda(595, 900, 0.42)], [960, '仏像', 3.6, () => buddha(960, 880, 0.5)], [1325, '工芸', 4.6, () => tamamushi(1325, 900, 0.55, t)], [1690, '大陸の技術', 6.0, () => koyomi(1690, 720, 0.55)]].forEach(([x, l, a, fn]) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 580, 340, 500, k, '#fffaf0');
      if (k < 1) return; fn(); text(c, l, x, 390, { size: l.length > 5 ? 40 : 48, color: '#2a2220', ow: 0 }); }); }],
  [(u, t) => { // 2 飛鳥文化の特色
    const c = G.ctx, L1 = off(2, 1), L2 = off(2, 2);
    if (u < L1) { templeBg(t); hall(960, 1000, 1.25); term(c, '飛鳥文化', 'あすかぶんか', 960, 170, prog(u, 0.6, 1.0), 100); pop('7世紀前半 推古朝', 380, 330, u, 2.0, 99, { size: 52, color: '#ffffff', ow: 0, box: '#8a3a6a' }); pop('最初の仏教文化', 1500, 330, u, 4.4, 99, { size: 56, color: '#2a2220', ow: 0, box: '#f6d24a' }); return; }
    board(t); const P = [['ギリシア', 220, '#2f6ab0'], ['西アジア', 580, '#8a4a9a'], ['中国 南北朝', 960, '#a8322c'], ['百済・高句麗', 1340, '#1f3a8a'], ['日本', 1700, '#2f8a4a']];
    P.forEach(([n, x, col], q) => { const a = L1 + [6.0, 5.2, 3.0, 0.4, 0.2][q]; MAP_LABEL(u, a, n, x, 560, col, 50); if (q) arrowPath([[P[q - 1][1] + 130, 640], [x - 130, 640]], prog(u, a - 0.2, a + 0.3), '#ffe14d'); });
    pop('影響を受けた', 960, 300, u, L1 + 1.4, 99, { size: 60, color: '#2a2220', ow: 0, box: '#f6d24a' }); if (u > L2) stamp('世界とつながる！', 960, 850, u, L2, { size: 86 }); }],
  [(u, t) => { // 3 氏寺
    const c = G.ctx, L1 = off(3, 1), L2 = off(3, 2); fieldBg(t);
    const k = easeOut(prog(u, 3.4, 4.4)); c.save(); c.globalAlpha = 1 - k * 0.6; kofunSide(520, 700, 0.75); c.restore(); pop('古墳', 520, 340, u, 1.4, 99, { size: 64, color: '#ffffff', ow: 0, box: '#6a4a2a' });
    if (u > 3.4) { arrowPath([[860, 560], [1100, 560]], prog(u, 3.4, 4.0), '#ffe14d'); c.save(); c.globalAlpha = k; hall(1450, 900, 0.9); c.restore(); pop('寺院', 1450, 340, u, 4.2, 99, { size: 64, color: '#ffffff', ow: 0, box: '#a8322c' }); pop('一族の権威を示す', 960, 200, u, 5.2, 99, { size: 56, color: '#2a2220', ow: 0, box: '#f6d24a' }); }
    if (u > L1) term(c, '氏寺', 'うじでら', 1450, 520, prog(u, L1 + 2.2, L1 + 2.6), 96); if (u > L2) stamp('古墳からお寺へ！', 960, 700, u, L2, { size: 72 }); }],
  [(u, t) => { // 4 飛鳥寺
    const c = G.ctx, L1 = off(4, 1), L2 = off(4, 2);
    if (u < L1) { templeBg(t); hall(1150, 1000, 1.2); person(330, 1020, 'lord', { s: 1.3, f: 1, face: { eyes: 'happy', mouth: 'smile' } }); pop('蘇我馬子', 330, 420, u, 0.5, 99, { size: 54, color: '#ffffff', ow: 0, box: '#7a3a9a' }); term(c, '飛鳥寺', 'あすかでら', 1150, 170, prog(u, 1.6, 2.0), 100); pop('日本で最初の本格的な寺院', 1150, 330, u, 2.8, 99, { size: 54, color: '#2a2220', ow: 0, box: '#f6d24a' }); return; }
    board(t); const k = easeBack(prog(u, L1 + 2.4, L1 + 2.9)); if (k > 0) { c.save(); c.translate(560, 900); c.scale(k, k); soseki(0, 0, 1.4); c.restore(); }
    pop('百済から来た技術者', 960, 170, u, L1 + 0.3, 99, { size: 58, color: '#ffffff', ow: 0, box: '#1f3a8a' }); if (u > L1 + 2.4) pop('礎石の上に柱', 560, 330, u, L1 + 2.6, 99, { size: 52, color: '#2a2220', ow: 0, box: '#f6d24a' });
    if (u > L1 + 4.8) { kawara(1380, 620, 1.1 * easeOut(prog(u, L1 + 4.8, L1 + 5.2))); pop('瓦ぶきの屋根', 1380, 330, u, L1 + 5.0, 99, { size: 52, color: '#2a2220', ow: 0, box: '#f6d24a' }); }
    if (u > L2) stamp('新しい技術！', 1380, 920, u, L2, { size: 80 }); }],
  [(u, t) => { // 5 四天王寺・法隆寺・670年・世界最古
    const c = G.ctx, L1 = off(5, 1), L2 = off(5, 2), L3 = off(5, 3); templeBg(t);
    if (u < L1) { person(400, 1020, 'yamato', { s: 1.3, f: 1, face: { eyes: 'happy', mouth: 'smile' } }); pop('厩戸王', 400, 420, u, 0.4, 99, { size: 54, color: '#ffffff', ow: 0, box: '#2f8a4a' }); hall(1000, 980, 0.6); pagoda(1500, 980, 0.75);
      pop('四天王寺', 1000, 330, u, 1.6, 99, { size: 52, color: '#ffffff', ow: 0, box: '#a8322c' }); term(c, '法隆寺', 'ほうりゅうじ', 1500, 170, prog(u, 3.4, 3.8), 90); pop('斑鳩寺', 1500, 330, u, 2.6, 99, { size: 52, color: '#2a2220', ow: 0, box: '#f6d24a' }); return; }
    if (u < L2) { pagoda(960, 1000, 1.05); const f = prog(u, L1 + 0.8, L1 + 1.2) * (1 - prog(u, L1 + 4.0, L1 + 4.6)); if (f > 0) { c.save(); c.globalAlpha = f; for (let q = 0; q < 4; q++) flame(780 + q * 130, 940 - (q % 2) * 230, 1.0, t + q); c.restore(); }
      pop('670年 焼失', 420, 260, u, L1 + 0.4, 99, { size: 60, color: '#ffffff', ow: 0, box: '#a8322c' }); if (u > L1 + 4.4) pop('のちに再建', 1450, 260, u, L1 + 4.4, 99, { size: 60, color: '#2a2220', ow: 0, box: '#f6d24a' }); return; }
    hall(620, 1000, 1.0); pagoda(1400, 1000, 1.0); pop('現存する世界最古の木造建築群', 960, 200, u, L2 + 0.6, 99, { size: 58, color: '#ffffff', ow: 0, box: '#a8322c' }); pop('世界文化遺産', 960, 330, u, L2 + 3.4, 99, { size: 54, color: '#2a2220', ow: 0, box: '#f6d24a' });
    if (u > L3) stamp('世界最古！', 1550, 620, u, L3, { size: 96 }); }],
  [(u, t) => { // 6 釈迦三尊像
    const c = G.ctx, L1 = off(6, 1), L2 = off(6, 2); board(t); sanzon(960, 980, 1.0);
    term(c, '釈迦三尊像', 'しゃかさんぞんぞう', 960, 150, prog(u, 1.4, 1.8), 90); pop('法隆寺金堂', 300, 300, u, 0.4, 99, { size: 50, color: '#ffffff', ow: 0, box: '#8a3a6a' }); pop('623年', 300, 420, u, 3.0, 99, { size: 64, color: '#f6d24a', ow: 10 }); if (u > 4.0) term(c, '鞍作鳥（止利仏師）', 'くらつくりのとり（とりぶっし）', 1560, 330, prog(u, 4.0, 4.4), 54);
    if (u > L1) { pop('北魏の様式', 330, 600, u, L1 + 0.4, 99, { size: 52, color: '#ffffff', ow: 0, box: '#a8322c' }); pop('左右対称', 1590, 600, u, L1 + 2.4, 99, { size: 52, color: '#2a2220', ow: 0, box: '#f6d24a' }); pop('おごそかな表情', 1590, 720, u, L1 + 4.4, 99, { size: 52, color: '#2a2220', ow: 0, box: '#f6d24a' }); }
    if (u > L2) stamp('アルカイックスマイル', 1480, 880, u, L2, { size: 56 }); }],
  [(u, t) => { // 7 半跏思惟像・百済観音像・南朝
    const c = G.ctx, L1 = off(7, 1); board(t); hanka(640, 960, 1.1); kudara(1400, 1000, 1.0);
    term(c, '半跏思惟像', 'はんかしいぞう', 640, 170, prog(u, 2.6, 3.0), 84); pop('中宮寺・広隆寺', 640, 320, u, 0.8, 99, { size: 48, color: '#ffffff', ow: 0, box: '#8a3a6a' }); term(c, '百済観音像', 'くだらかんのんぞう', 1400, 170, prog(u, 4.6, 5.0), 84);
    pop('南朝の影響', 1000, 470, u, 7.0, 99, { size: 54, color: '#ffffff', ow: 0, box: '#1f3a8a' }); pop('やわらかい表情', 1000, 590, u, 6.0, 99, { size: 52, color: '#2a2220', ow: 0, box: '#f6d24a' });
    if (u > L1) stamp('考えごとポーズ！', 1000, 820, u, L1 + 0.4, { size: 64 }); }],
  [(u, t) => { // 8 玉虫厨子・天寿国繍帳
    const c = G.ctx, L1 = off(8, 1), L2 = off(8, 2); board(t);
    if (u < L1) { tamamushi(960, 1020, 1.25, t); for (let q = 0; q < 3; q++) sparkle(820 + q * 140, 420 + (q % 2) * 200, 24 + 6 * Math.sin(u * 5 + q)); term(c, '玉虫厨子', 'たまむしのずし', 960, 150, prog(u, 2.4, 2.8), 96); pop('工芸', 300, 300, u, 0.4, 99, { size: 56, color: '#ffffff', ow: 0, box: '#8a3a6a' }); pop('タマムシの羽で かざる', 1500, 420, u, 4.4, 99, { size: 48, color: '#2a2220', ow: 0, box: '#f6d24a' }); pop('仏像をおさめる箱', 420, 600, u, 6.4, 99, { size: 48, color: '#ffffff', ow: 0, box: '#1f3a8a' }); return; }
    shuucho(960, 640, 1.2); term(c, '天寿国繍帳', 'てんじゅこくしゅうちょう', 960, 150, prog(u, L1 + 0.6, L1 + 1.0), 90); pop('中宮寺', 300, 300, u, L1 + 0.3, 99, { size: 52, color: '#ffffff', ow: 0, box: '#8a3a6a' }); pop('刺繍', 1620, 600, u, L1 + 6.0, 99, { size: 56, color: '#2a2220', ow: 0, box: '#f6d24a' });
    if (u > L2) { tamamushi(1650, 1040, 0.5, t); stamp('キラキラ！', 1500, 300, u, L2, { size: 80 }); } }],
  [(u, t) => { // 9 観勒・曇徴
    const c = G.ctx, L1 = off(9, 1), L2 = off(9, 2);
    if (u < L1) { sea(t); ship(lerp(1500, 900, u / L1), 820, 1.2, t, ['monk', 'sci', 'monk']); pop('新しい知識や技術', 960, 250, u, 0.6, 99, { size: 62, color: '#2a2220', ow: 0, box: '#f6d24a' }); return; }
    board(t); person(300, 1000, 'monk', { s: 1.1, f: 1, face: { eyes: 'happy', mouth: 'smile' } }); koyomi(640, 640, 1.0); pop('観勒（百済）', 470, 240, u, L1 + 0.4, 99, { size: 54, color: '#ffffff', ow: 0, box: '#1f3a8a' });
    if (u > L1 + 3.0) { person(1700, 1000, 'monk', { s: 1.1, f: -1, seed: 2, face: { eyes: 'happy', mouth: 'smile' } }); sumi(1340, 640, 1.0); pop('曇徴（高句麗）', 1450, 240, u, L1 + 3.0, 99, { size: 54, color: '#ffffff', ow: 0, box: '#a8322c' }); pop('紙・墨・絵の具', 1340, 900, u, L1 + 5.6, 99, { size: 50, color: '#2a2220', ow: 0, box: '#f6d24a' }); }
    if (u > L2) stamp('海の向こうから！', 960, 980, u, L2, { size: 72 }); }],
  [(u, t) => { // 10 まとめ
    board(t, 'まとめ　飛鳥文化'); const c = G.ctx;
    [['飛鳥文化（7世紀前半）', '最初の仏教文化／南北朝などの影響', '#8a3a6a'], ['氏寺と飛鳥寺', '蘇我馬子／礎石と瓦の建物', '#7a3a9a'], ['法隆寺と仏像', '釈迦三尊像（止利仏師）・半跏思惟像', '#a8322c'], ['工芸と大陸の技術', '玉虫厨子・天寿国繍帳／観勒・曇徴', '#2f8a4a']].forEach(([h, b, col], i) => { const k = prog(u, 0.6 + i * 4.2, 1.0 + i * 4.2); if (k <= 0) return; const x = i % 2 ? 1400 : 520, y = 400 + Math.floor(i / 2) * 300;
      c.save(); c.globalAlpha = k; shape([[x - 430, y - 120], [x + 430, y - 120], [x + 430, y + 120], [x - 430, y + 120]], '#fffaf0', { w: 1 }); c.fillStyle = col; c.fillRect(x - 426, y - 116, 18, 232); text(c, h, x, y - 50, { size: 48, color: '#2a2220', ow: 0 }); text(c, b, x, y + 40, { size: 32, color: col, ow: 0 }); c.restore(); }); }],
  [(u, t) => { // 11 登録・いいね＋更新時間＋次回
    const L0 = off(11, 1), L1 = off(11, 2); board(t); const c = G.ctx;
    if (u > L0 && u < L1) { const k = prog(u, L0, L0 + 0.3) * (1 - prog(u, L1 - 0.3, L1)); c.save(); c.globalAlpha = k; c.fillStyle = 'rgba(20,40,30,0.92)'; c.fillRect(160, 560, W - 320, 400); c.restore();
      pop('中学・高校の歴史の教科書にそって', 960, 630, u, L0 + 0.2, L1, { size: 62, color: '#ffffff', ow: 0 }); pop('毎日アニメで解説中！', 960, 730, u, L0 + 1.4, L1, { size: 72, color: '#ffe14d', ow: 0 });
      [['歴史が好きな人に', 520, '#2f8a4a'], ['学び直しに', 960, '#1f3a8a'], ['テスト勉強にも！', 1400, '#c2185b']].forEach(([s, x, col], i) => pop(s, x, 870, u, L0 + 4.4 + i * 0.9, L1, { size: 50, color: '#ffffff', ow: 0, box: col })); }
    pop('見てくれてありがとう！', 960, 200, u, 0.2, 99, { size: 90, color: '#f6d24a', ow: 0 });
    { const k = prog(u, 1.2, 1.6); if (k > 0) { c.save(); c.translate(700, 420); c.scale(easeBack(k), easeBack(k)); shape([[-230, -70], [230, -70], [230, 70], [-230, 70]], '#e2302a', { w: 1.2 }); text(c, 'チャンネル登録', 0, 0, { size: 58, color: '#ffffff', ow: 0 }); c.restore(); } }
    { const k = prog(u, 2.6, 3.0); if (k > 0) { c.save(); c.translate(1260, 420); c.scale(easeBack(k), easeBack(k)); shape([[-170, -70], [170, -70], [170, 70], [-170, 70]], '#ffffff', { w: 1.2 }); text(c, 'いいね！', 0, 0, { size: 58, color: '#2a2220', ow: 0 }); c.restore(); }
      const tap = prog(u, 3.4, 3.8); if (tap > 0 && tap < 1) { c.save(); c.globalAlpha = 1 - tap; E(1260, 420, 200 * tap + 40, 200 * tap + 40, null, { w: 1.4, color: '#f6d24a' }); c.restore(); } }
    if (u > L1) { pop('毎日更新 中学版12時・高校版17時', 960, 640, u, L1 + 0.2, 99, { size: 68, color: '#ffffff', ow: 0, box: '#2f5a46' }); pop('次回 大化改新', 960, 820, u, L1 + 2.4, 99, { size: 70, color: '#2a2220', ow: 0, box: '#f6d24a' }); }
    const e = prog(u, G.dur - 1.0, G.dur); if (e > 0) { c.fillStyle = `rgba(0,0,0,${e})`; c.fillRect(0, 0, W, H); } }],
];
const MIN = [14, 10, 20, 18, 20, 26, 22, 18, 22, 18, 20, 30];
const ERA = ['', '', '7世紀前半', '7世紀前半', '7世紀前半', '7世紀前半', '623年', '7世紀前半', '7世紀前半', '7世紀前半', '', ''];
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
if (a[2] === 'thumb') { const c = cv.getContext('2d'); G.ctx = c; G.t = 1; board(1); tamamushi(1520, 1100, 1.35, 1.2); person(330, 1090, 'sci', { s: 1.6, f: 1, face: { eyes: 'wide', mouth: 'o', brows: 'up' } }); exclaim(480, 520, 1.3); for (let q = 0; q < 4; q++) sparkle(1360 + q * 110, 560 + (q % 2) * 200, 30);
  { const v = c.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(0,0,0,0.55)'); v.addColorStop(0.55, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080); }
  FX.big(c, '虫の羽で', 860, 300, FX.fit(c, '虫の羽で', 220, 1200, 'Dela'), FX.WHITE, { rot: -0.03, font: 'Dela' });
  FX.big(c, 'かざった箱？', 860, 520, FX.fit(c, 'かざった箱？', 230, 1300, 'Dela'), '#ffe14d', { rot: -0.03, font: 'Dela' });
  let BX = 40; const band = (s, y, col, size) => { c.font = `${size}px Zen Maru Gothic`; const w = c.measureText(s).width + 80, x = BX + w / 2; BX += w + 16; c.save(); c.translate(x, y); c.rotate(-0.03); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(-w / 2 + 10, -size * 0.85 + 12, w, size * 1.7); c.fillStyle = col; c.strokeStyle = '#111'; c.lineWidth = 6; c.fillRect(-w / 2, -size * 0.85, w, size * 1.7); c.strokeRect(-w / 2, -size * 0.85, w, size * 1.7); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
  band('高校教科書版！', 110, '#1f3a8a', 74); band('第10話／全100話', 110, '#c2185b', 74); band('飛鳥時代', 110, '#8a3a6a', 74); eraBar(c, 1.25, 160, 975, 1600, 80);
  const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png')); }
