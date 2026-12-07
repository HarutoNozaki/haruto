// 歴史の教科書 中学 第3話 古代文明 Part2（中国の統一・ギリシャ・ローマ） 1920x1080（ずんだもん×春日部つむぎ）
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
const RIV = [[1440, 410, '#f08a8a', '中国', 120, -110], [1030, 400, '#6aa0d0', 'ギリシャ', 0, -110], [980, 395, '#c27ad0', 'ローマ', -120, 80]];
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
// ---------- 第3話の絵 ----------
const R = (x, y, w, h, col, o = { w: 1 }) => shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], col, o);
const hills = (t) => { const c = G.ctx; const g = c.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#8fc8ec'); g.addColorStop(1, '#e8f0d8'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2600);
  shape([[-200, 760], [200, 520], [560, 700], [900, 480], [1300, 690], [1650, 500], [2100, 720], [2100, 1300], [-200, 1300]], '#9cc47a', { w: 1 }); shape([[-200, 900], [400, 820], [960, 880], [1500, 800], [2100, 880], [2100, 1300], [-200, 1300]], '#7fae5e', { w: 1 }); };
const greatWall = (x, y, s, k = 1) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); const pts = []; for (let i = 0; i <= 40; i++) { const px = -900 + i * 45; pts.push([px, -80 * Math.sin(i / 40 * Math.PI * 2.2) - i * 2]); }
  const n = Math.max(2, Math.round(pts.length * k)); for (let i = 0; i < n - 1; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1]; shape([[x1, y1 - 60], [x2, y2 - 60], [x2, y2 + 20], [x1, y1 + 20]], '#c9b48a', { w: 0.8 }); if (i % 2 === 0) R(x1, y1 - 82, 22, 22, '#c9b48a', { w: 0.6 });
    if (i % 10 === 5) { R(x1 - 40, y1 - 160, 80, 120, '#b8a070', { w: 0.9 }); for (let q = 0; q < 3; q++) R(x1 - 40 + q * 30, y1 - 182, 20, 22, '#b8a070', { w: 0.6 }); } } c.restore(); };
const camel = (x, y, s, t) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(-s, s); const lg = Math.sin(t * 6) * 12; [[-60, lg], [-30, -lg], [40, lg], [70, -lg]].forEach(([lx, d]) => L([lx, 40], [lx + d, 150], { w: 1.6, color: '#8a6a3a' }));
  E(0, 20, 110, 60, '#c9a06a', { w: 1 }); E(-30, -30, 40, 40, '#c9a06a', { w: 1 }); E(40, -24, 36, 36, '#c9a06a', { w: 1 }); shape([[90, 0], [130, -90], [160, -100], [170, -80], [140, -70], [110, 20]], '#c9a06a', { w: 1 }); E(-10, -60, 50, 18, '#c2185b', { w: 0.8 }); c.restore(); };
const temple = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); R(-420, 0, 840, 40, '#efe6d2'); R(-380, -40, 760, 40, '#f4ecdc'); for (let i = 0; i < 8; i++) R(-350 + i * 96, -380, 46, 340, '#fbf6ea', { w: 0.8 }); R(-390, -430, 780, 50, '#efe6d2'); shape([[-400, -430], [0, -560], [400, -430]], '#f4ecdc', { w: 1 }); c.restore(); };
const colosseum = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-480, 0], [-480, -400], [480, -400], [480, 0]], '#d8b98a', { w: 1 }); for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const ax = -430 + i * 105, ay = -360 + r * 125; E(ax + 30, ay + 40, 26, 40, '#6a4a2a', { w: 0.6 }); } L([-480, -130], [480, -130], { w: 1 }); L([-480, -255], [480, -255], { w: 1 }); R(-480, -430, 960, 30, '#c9a878'); c.restore(); };
const hoe = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); L([0, 0], [80, 120], { w: 1.5, color: '#8a5a2a' }); shape([[-10, -10], [40, -40], [55, -20], [5, 10]], '#7a8590', { w: 1 }); c.restore(); };
const palace = (t) => { const c = G.ctx; c.fillStyle = '#f3d79a'; c.fillRect(-800, -800, W + 1600, 2600); R(-200, 260, W + 400, 520, '#b8322c'); shape([[-260, 300], [W / 2, 120], [W + 260, 300]], '#3a3a4a', { w: 1 }); for (let i = 0; i < 9; i++) R(60 + i * 230, 320, 50, 460, '#d9443a', { w: 0.8 }); R(-200, 780, W + 400, 500, '#d9c08a'); };
const ruler = (x, y) => { R(x - 140, y - 25, 280, 50, '#e8c070'); for (let i = 0; i <= 10; i++) L([x - 130 + i * 26, y - 25], [x - 130 + i * 26, y - (i % 5 ? 8 : 0)], { w: 0.6 }); };
const masu = (x, y) => { shape([[x - 100, y - 60], [x + 100, y - 60], [x + 80, y + 80], [x - 80, y + 80]], '#d9b07a', { w: 1 }); shape([[x - 100, y - 60], [x + 100, y - 60], [x + 70, y - 90], [x - 70, y - 90]], '#e8c890', { w: 1 }); };
const scaleB = (x, y) => { L([x, y + 90], [x, y - 80], { w: 1.4 }); L([x - 120, y - 70], [x + 120, y - 70], { w: 1.4 }); [[-120], [120]].forEach(([d]) => { L([x + d, y - 70], [x + d - 40, y + 10], { w: 0.7 }); L([x + d, y - 70], [x + d + 40, y + 10], { w: 0.7 }); E(x + d, y + 14, 56, 14, '#d9b07a', { w: 1 }); }); R(x - 70, y + 90, 140, 20, '#8a6a3a'); };
const coinR = (x, y, s) => { E(x, y, 90 * s, 90 * s, '#c9a24a', { w: 1.2 }); R(x - 24 * s, y - 24 * s, 48 * s, 48 * s, '#8a5a32', { w: 1 }); };
const route = (k) => { const c = G.ctx; const P = [[1440, 410], [1360, 380], [1270, 400], [1180, 410], [1100, 400], [1030, 400], [980, 395]]; c.save(); c.strokeStyle = '#c2185b'; c.lineWidth = 9; c.setLineDash([22, 14]); c.beginPath(); c.moveTo(...P[0]); const n = (P.length - 1) * k;
  for (let i = 1; i < P.length; i++) { if (i - 1 > n) break; const f = Math.min(1, n - (i - 1)); c.lineTo(lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)); } c.stroke(); c.restore(); };
const march = (k) => { const c = G.ctx; const P = [[1030, 400], [1090, 430], [1170, 440], [1220, 450], [1265, 455]]; c.save(); c.strokeStyle = '#e2483d'; c.lineWidth = 10; c.beginPath(); c.moveTo(...P[0]); const n = (P.length - 1) * k; let last = P[0];
  for (let i = 1; i < P.length; i++) { if (i - 1 > n) break; const f = Math.min(1, n - (i - 1)); last = [lerp(P[i - 1][0], P[i][0], f), lerp(P[i - 1][1], P[i][1], f)]; c.lineTo(...last); } c.stroke(); c.restore(); if (k > 0) text(c, '▶', last[0], last[1], { size: 40, color: '#e2483d', ow: 6 }); };
const seaCoast = (t) => { const c = G.ctx; const g = c.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#8fd0f0'); g.addColorStop(1, '#2f7fc0'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2600);
  shape([[-200, 700], [300, 600], [700, 700], [1000, 610], [1300, 700], [1700, 620], [2100, 700], [2100, 820], [-200, 820]], '#e8d6a6', { w: 1 }); for (let k = 0; k < 6; k++) { const y = 900 + k * 30; L([-100 + (t * 40 % 200), y], [W + 100, y + 4], { w: 0.4, color: 'rgba(255,255,255,0.4)' }); } };
const polis = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); for (let k = 0; k < 5; k++) { const bx = (k - 2) * 120, h = 90 + (k % 2) * 60; R(bx - 50, -h, 100, h, '#fbf6ea'); shape([[bx - 60, -h], [bx, -h - 40], [bx + 60, -h]], '#d9653a', { w: 0.8 }); } temple(0, -180, 0.35); c.restore(); };
const agora = (t) => { const c = G.ctx; const g = c.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#9fd4f0'); g.addColorStop(1, '#f4ecdc'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2600); R(-200, 760, W + 400, 600, '#e8dcc0'); for (let i = 0; i < 6; i++) R(80 + i * 200, 360, 40, 400, '#fbf6ea', { w: 0.6 }); R(40, 320, 1200, 40, '#efe6d2'); };
const italy = (x, y, s) => { shape([[x - 60, y - 300], [x + 40, y - 280], [x + 60, y - 180], [x + 120, y - 40], [x + 200, y + 80], [x + 230, y + 180], [x + 180, y + 200], [x + 150, y + 120], [x + 60, y + 40], [x - 20, y - 80], [x - 80, y - 200]], '#9cc47a', { w: 1 }); E(x + 20, y - 60, 16, 16, '#c2185b', { w: 1 }); text(G.ctx, 'ローマ', x - 90, y - 60, { size: 40, color: '#f4f1ea', ow: 0 }); };
const romeBg = (t) => { const c = G.ctx; const g = c.createLinearGradient(0, 0, 0, 800); g.addColorStop(0, '#8fcbec'); g.addColorStop(1, '#f6ecd8'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2600); R(-200, 820, W + 400, 500, '#cdb894'); };
const aqueduct = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); R(-560, -420, 1120, 60, '#d8b98a'); for (let i = 0; i < 7; i++) { R(-560 + i * 160, -360, 40, 360, '#d8b98a', { w: 0.8 }); } for (let i = 0; i < 6; i++) E(-460 + i * 160, -360, 60, 40, '#cdb894', { w: 0.6 }); R(-560, -440, 1120, 20, '#4a9ad0', { w: 0.6 }); c.restore(); };
const romeRoad = (t) => { shape([[200, 1080], [520, 820], [640, 820], [760, 1080]], '#9a9080', { w: 1 }); for (let k = 0; k < 6; k++) L([480 - k * 10, 850 + k * 40], [560 + k * 30, 850 + k * 40], { w: 0.5, color: '#7a7060' }); };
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
      card('中学教科書版！', 610, 840, '#2f8a4a', 3.0); card('古代文明 Part2', 1300, 840, '#1f3a8a', 6.0);
      const r3 = chalkWrite(c, '第3話', 330, 170, 104, '#ff8fb0', prog(u, 4.9, 5.5)); if (r3) tip = [...r3, '#ff8fb0']; if (u > 5.5) { c.save(); c.globalAlpha = 0.85 * prog(u, 5.5, 5.7); c.strokeStyle = '#ff8fb0'; c.lineWidth = 8; c.beginPath(); c.ellipse(330, 170, 175, 78, -0.04, 0, TAU); c.stroke(); c.restore(); }
      chalkDust(c, u, 0.2, 5.5, tip); if (tip) chalkHand(c, tip[0], tip[1], u, tip[2]);
      const fl = prog(u, TA - 0.25, TA); if (fl > 0) { c.fillStyle = `rgba(255,255,255,${fl})`; c.fillRect(0, 0, W, H); } return; }
    // B: 進化の行進 → 問い
    const v = u - TA, z = lerp(1.25, 1.0, easeOut(prog(v, 0, 1.2))); const sh = v > 1.2 && v < 1.5 ? 12 : 0;
    cam(960, 560, z, () => { worldMap(t); RIV.forEach(([x, y, col], i) => { const k = prog(v, 0.2 + i * 0.2, 0.5 + i * 0.2); if (k > 0) { G.ctx.save(); G.ctx.globalAlpha = 0.5 * (0.6 + 0.4 * Math.sin(u * 5 + i)); E(x, y, 70 * k, 70 * k, col, { stroke: null }); G.ctx.restore(); E(x, y, 14 * k, 14 * k, '#e2483d', { w: 1 }); } }); }, sh);
    if (v < 0.4) { c.save(); c.fillStyle = `rgba(255,255,255,${1 - v / 0.4})`; c.fillRect(0, 0, W, H); c.restore(); }
    const kq = prog(v, 1.2, 1.42); if (kq > 0) { c.save(); c.globalAlpha = 0.85; FX.speedLines(c, W / 2, 330, W, H, { n: 80, col: 'rgba(255,255,255,0.35)', r0: 0.32 }); c.restore();
      c.save(); c.translate(W / 2, 330); const s = lerp(2.6, 1, easeOut(kq)) * (1 + 0.025 * Math.sin(u * 7)); c.scale(s, s); c.globalAlpha = Math.min(1, kq * 2); FX.big(c, '中国を統一したのは？', 0, 0, 140, FX.WHITE, { rot: -0.03, font: 'Dela' }); c.restore(); }
    band('中学教科書版！', 290, 90, '#2f8a4a', 0.3, -400, 44); band('第3話', 625, 90, '#c2185b', 0.38, -500, 44); band('古代文明 Part2', 1040, 90, '#1f3a8a', 0.45, -600, 44);
    if (u > L1) stamp('秦の始皇帝！', 960, 760, u, L1 + 0.6, { size: 90 }); }],
  [(u, t) => { // 1 今回の流れ
    board(t, '第3話の流れ'); const c = G.ctx;
    [[300, '中国の統一', 0.3, () => greatWall(300, 700, 0.5, 1)], [760, 'シルクロード', 1.2, () => camel(760, 760, 0.9, t)], [1220, 'ギリシャ', 2.1, () => temple(1220, 740, 0.55)], [1650, 'ローマ', 3.0, () => colosseum(1650, 720, 0.5)]].forEach(([x, l, a, fn], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 580, 400, 520, k, '#fffaf0');
      if (k < 1) return; fn(); text(c, l, x, 380, { size: 58, color: '#2a2220', ow: 0 }); if (i < 3) text(c, '▶', x + 230, 580, { size: 50, color: '#f6d24a', ow: 0 }); }); }],
  [(u, t) => { // 2 殷→周→春秋・戦国、鉄器、孔子・儒学
    const L1 = off(2, 1), L2 = off(2, 2), L3 = off(2, 3); const c = G.ctx;
    if (u < L1) { board(t); [['殷', '#8a6a3a'], ['周', '#3d5f8f'], ['春秋・戦国時代', '#b8322c']].forEach(([s, col], i) => pop(s, 360 + i * 560, 480, u, 0.6 + i * 2.4, 99, { size: i < 2 ? 110 : 76, color: '#ffffff', ow: 0, box: col }));
      [0, 1].forEach(i => pop('▶', 640 + i * 560, 480, u, 1.8 + i * 2.4, 99, { size: 70, color: '#f6d24a', ow: 0 }));
      if (u > 6.0) { for (let k = 0; k < 4; k++) { const x = 1280 + k * 130; person(x, 900, 'lord', { s: 0.6, f: k % 2 ? -1 : 1, seed: k, pose: { armF: [2.2 + Math.sin(u * 8 + k) * 0.4, 2.6] }, face: { eyes: 'angry', mouth: 'open' } }); } pop('争いの時代', 1440, 700, u, 6.2, 99, { size: 56, color: '#ffffff', ow: 0, box: '#7a2a2a' }); } return; }
    if (u < L2) { cam(960, 540, 1.0, () => { savanna(t, { sun: [300, 220] }); for (let k = 0; k < 14; k++) wheat(100 + k * 44, 1000, 1.3, t); person(1250, 1000, 'farmer', { s: 1.2, f: -1, pose: POSE.walk(u, 0.3), face: { eyes: 'happy', mouth: 'smile' } }); hoe(1120, 860, 1.4); });
      pop('鉄の農具・武器が広まる', 960, 160, u, L1 + 0.4, 99, { size: 70, color: '#ffffff', ow: 0, box: '#4a4a5a' }); pop('農業が発達！', 960, 300, u, L1 + 2.6, 99, { size: 62, color: '#ffffff', ow: 0, box: '#3a7a5a' }); return; }
    board(t); person(520, 960, 'old', { s: 1.5, f: 1, face: { eyes: 'happy', mouth: 'smile' }, pose: { armF: [1.6, 1.9] } }); pop('孔子', 520, 360, u, L2 + 0.4, 99, { size: 90, color: '#ffffff', ow: 0, box: '#8a6a3a' });
    pop('思いやりの心', 1320, 330, u, L2 + 1.6, 99, { size: 66, color: '#2a2220', ow: 0, box: '#fffaf0' }); pop('礼儀を大切に', 1320, 500, u, L2 + 3.0, 99, { size: 66, color: '#2a2220', ow: 0, box: '#fffaf0' });
    term(c, '儒学（儒教）', 'じゅがく・じゅきょう', 1320, 760, prog(u, L2 + 6.0, L2 + 6.4), 88); }],
  [(u, t) => { // 3 秦の始皇帝・統一・万里の長城
    const L1 = off(3, 1), L2 = off(3, 2), L3 = off(3, 3); const c = G.ctx;
    if (u < L1) { cam(960, 560, lerp(1.15, 1, easeOut(prog(u, 0, 2))), () => { palace(t); person(960, 980, 'lord', { s: 1.7, face: { eyes: 'determined', mouth: 'open' }, pose: { armF: [2.6, 2.9] } }); for (let k = 0; k < 6; k++) person(220 + k * 120 + (k > 2 ? 900 : 0), 1010, 'vil' + (1 + k % 3), { s: 0.7, f: k > 2 ? -1 : 1, seed: k, pose: POSE.kneel ? undefined : undefined, face: { eyes: 'happy', mouth: 'o' } }); });
      pop('紀元前221年', 420, 150, u, 0.6, 99, { size: 72, color: '#ffffff', ow: 0, box: '#b8322c' }); term(c, '秦の始皇帝', 'しんのしこうてい', 1380, 190, prog(u, 3.6, 4.0), 90); stamp('中国を統一！', 960, 420, u, 5.0, { size: 96 }); return; }
    if (u < L2) { board(t); [['ものさし', 400, () => ruler(400, 560)], ['ます', 760, () => masu(760, 560)], ['はかり', 1120, () => scaleB(1120, 560)], ['文字', 1480, () => text(c, '馬', 1480, 560, { size: 150, color: '#f4f1ea', ow: 0 })], ['貨幣', 1480, () => coinR(1480, 560, 1.1)]].forEach(([l, x, fn], i) => {
        const a = L1 + 0.6 + i * 1.2; if (i === 3 && u > L1 + 5.4) return; if (i === 4 && u < L1 + 5.4) return; const k = prog(u, a, a + 0.4); if (k <= 0) return; c.save(); c.globalAlpha = k; fn(); text(c, l, x, 790, { size: 56, color: '#f6d24a', ow: 0 }); c.restore(); });
      pop('国じゅうで 同じに！', 960, 230, u, L1 + 0.3, 99, { size: 80, color: '#ffffff', ow: 0, box: '#b8322c' }); return; }
    cam(960, 540, lerp(1.2, 1, easeOut(prog(u, L2, L2 + 3))), () => { hills(t); greatWall(960, 760, 1.0, prog(u, L2, L2 + 3)); });
    term(c, '万里の長城', 'ばんりのちょうじょう', 960, 190, prog(u, L2 + 3.0, L2 + 3.4), 96); pop('北の遊牧民の侵入を防ぐ', 960, 360, u, L2 + 1.0, 99, { size: 56, color: '#ffffff', ow: 0, box: '#3d5f8f' });
    if (u > L3) pop('ぜんぶ そろえた！', 1500, 560, u, L3 + 0.2, 99, { size: 60, color: '#3f9a3a', ow: 12, outline: '#ffffff' }); }],
  [(u, t) => { // 4 漢・シルクロード・仏教
    const L1 = off(4, 1), L2 = off(4, 2), L3 = off(4, 3); const c = G.ctx;
    if (u < L1) { board(t); pop('秦', 520, 460, u, 0.6, 99, { size: 120, color: '#ffffff', ow: 0, box: '#7a7a7a' }); pop('すぐにほろびる', 520, 640, u, 1.4, 99, { size: 52, color: '#dfe8e0', ow: 0 }); pop('▶', 960, 460, u, 2.4, 99, { size: 80, color: '#f6d24a', ow: 0 });
      term(c, '漢', 'かん', 1400, 440, prog(u, 2.8, 3.2), 150); pop('約400年 続く', 1400, 680, u, 4.6, 99, { size: 64, color: '#ffffff', ow: 0, box: '#2f8a4a' }); return; }
    cam(960, 540, 1.0, () => { worldMap(t); const k = prog(u, L1 + 0.5, L1 + 4.5); route(k); if (k > 0.1) camel(lerp(1440, 980, k), lerp(410, 395, k) - 20, 0.35, t); E(1440, 410, 16, 16, '#e2483d', { w: 1 }); E(980, 395, 16, 16, '#3d5f8f', { w: 1 }); });
    pop('漢', 1500, 330, u, L1 + 0.3, 99, { size: 56, color: '#ffffff', ow: 0, box: '#b8322c' });
    term(c, 'シルクロード', '絹の道', 960, 150, prog(u, L1 + 3.0, L1 + 3.4), 92);
    if (u > L1 + 6) pop('絹 → 西へ', 1300, 620, u, L1 + 6.2, 99, { size: 56, color: '#ffffff', ow: 0, box: '#c2185b' });
    if (u > L2) { pop('馬・ぶどう → 東へ', 700, 620, u, L2 + 0.4, 99, { size: 56, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('仏教も伝わる', 960, 800, u, L2 + 3.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#d9952a' }); } }],
  [(u, t) => { // 5 ギリシャ ポリス・アテネ・民主政
    const L1 = off(5, 1), L2 = off(5, 2), L3 = off(5, 3), L4 = off(5, 4); const c = G.ctx;
    if (u < L2) { cam(960, 540, 1.0, () => { seaCoast(t); [[520, 640, 0.6], [960, 560, 0.45], [1420, 650, 0.55]].forEach(([x, y, s], i) => { if (u > 2 + i * 1.2) polis(x, y, s); }); });
      pop('紀元前8世紀ごろ〜', 420, 140, u, 0.6, 99, { size: 64, color: '#ffffff', ow: 0, box: '#b8322c' }); pop('地中海', 960, 960, u, 1.2, 99, { size: 60, color: '#ffffff', ow: 0, box: '#1f5a8a' });
      if (u > L1) { term(c, 'ポリス', '都市国家', 1380, 170, prog(u, L1 + 0.6, L1 + 1.0), 96); pop('アテネ', 520, 420, u, L1 + 3.0, 99, { size: 56, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('スパルタ', 1420, 430, u, L1 + 3.8, 99, { size: 56, color: '#ffffff', ow: 0, box: '#7a2a2a' }); } return; }
    cam(960, 540, 1.0, () => { agora(t); for (let k = 0; k < 7; k++) { const up = u > L3 && Math.sin(u * 3 + k) > -0.6; person(300 + k * 220, 1000, 'vil' + (1 + k % 3), { s: 0.95, f: k < 3 ? 1 : -1, seed: k + 3, pose: up ? { armF: [2.9, 3.0] } : undefined, face: { eyes: 'happy', mouth: up ? 'open' : 'smile' } }); } temple(1650, 640, 0.45); });
    pop('成人男性の市民が全員参加', 960, 150, u, L2 + 0.6, 99, { size: 60, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('民会', 600, 300, u, L2 + 3.0, 99, { size: 70, color: '#2a2220', ow: 0, box: '#fffaf0' });
    term(c, '民主政', 'みんしゅせい', 1250, 310, prog(u, L2 + 6.6, L2 + 7.0), 96);
    if (u > L4) { c.save(); c.globalAlpha = 0.9 * prog(u, L4, L4 + 0.3); c.fillStyle = 'rgba(20,30,40,0.85)'; c.fillRect(160, 420, 1600, 330); c.restore(); pop('女性・奴隷は 参加できなかった', 960, 500, u, L4 + 0.3, 99, { size: 60, color: '#ffffff', ow: 0 }); pop('パルテノン神殿・演劇・哲学', 960, 650, u, L4 + 4.0, 99, { size: 58, color: '#f6d24a', ow: 0 }); } }],
  [(u, t) => { // 6 アレクサンドロス大王・ヘレニズム
    const L1 = off(6, 1), L2 = off(6, 2), L3 = off(6, 3); const c = G.ctx;
    cam(960, 540, 1.0, () => { worldMap(t); const k = prog(u, L1 - 1, L1 + 3.5); march(k); E(1030, 400, 16, 16, '#3d5f8f', { w: 1 }); if (u > L1 + 1) { E(1170, 440, 60, 40, 'rgba(226,72,61,0.35)', { stroke: null }); } if (k > 0.98) E(1265, 455, 18, 18, '#8ad06a', { w: 1 }); });
    pop('紀元前4世紀', 360, 140, u, 0.4, 99, { size: 64, color: '#ffffff', ow: 0, box: '#b8322c' }); term(c, 'アレクサンドロス大王', 'マケドニア', 1150, 150, prog(u, 1.6, 2.0), 80);
    if (u > L1) { pop('ペルシャ', 1120, 340, u, L1 + 1.0, 99, { size: 48, color: '#ffffff', ow: 0, box: '#7a2a2a' }); pop('インダス川', 1300, 560, u, L1 + 3.0, 99, { size: 48, color: '#ffffff', ow: 0, box: '#2f8a4a' }); }
    if (u > L3) { c.save(); c.globalAlpha = 0.9 * prog(u, L3, L3 + 0.3); c.fillStyle = 'rgba(20,30,40,0.85)'; c.fillRect(160, 640, 1600, 300); c.restore(); pop('ギリシャ文化 ＋ オリエントの文化', 960, 720, u, L3 + 1.0, 99, { size: 58, color: '#ffffff', ow: 0 }); term(c, 'ヘレニズム', '', 960, 860, prog(u, L3 + 5.8, L3 + 6.2), 84); } }],
  [(u, t) => { // 7 ローマ 共和政→帝国
    const L1 = off(7, 1), L2 = off(7, 2); const c = G.ctx;
    if (u < L1) { board(t); text(c, 'イタリア半島', 520, 250, { size: 60, color: '#f4f1ea', ow: 0, alpha: prog(u, 0.6, 1.0) }); italy(520, 640, 1.0);
      pop('紀元前6世紀', 1300, 300, u, 2.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#b8322c' }); pop('王をおかない', 1300, 470, u, 3.6, 99, { size: 60, color: '#2a2220', ow: 0, box: '#fffaf0' }); term(c, '共和政', 'きょうわせい', 1300, 680, prog(u, 5.4, 5.8), 100); return; }
    cam(960, 540, 1.0, () => { worldMap(t); const k = prog(u, L1 + 0.5, L1 + 5); c.save(); c.globalAlpha = 0.45 * k; c.fillStyle = '#c2185b'; c.beginPath(); c.ellipse(1010, 420, 150 * k, 60 * k, 0, 0, TAU); c.fill(); c.restore(); E(980, 395, 16, 16, '#c2185b', { w: 1 }); });
    pop('紀元前1世紀', 360, 140, u, L1 + 0.4, 99, { size: 64, color: '#ffffff', ow: 0, box: '#b8322c' }); pop('地中海のまわりを統一', 960, 280, u, L1 + 4.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#3d5f8f' });
    term(c, 'ローマ帝国', 'ていこく', 960, 820, prog(u, L1 + 8.0, L1 + 8.4), 100); if (u > L2) pop('共和政 → 帝国', 1500, 620, u, L2 + 0.2, 99, { size: 56, color: '#3f9a3a', ow: 12, outline: '#ffffff' }); }],
  [(u, t) => { // 8 ローマの文化・東西のつながり
    const L1 = off(8, 1), L2 = off(8, 2), L3 = off(8, 3); const c = G.ctx;
    if (u < L2) { cam(960, 540, 1.0, () => { romeBg(t); if (u < L1) { aqueduct(1300, 820, 0.9); romeRoad(t); } else colosseum(1250, 820, 1.0); });
      if (u < L1) { pop('道路', 520, 200, u, 1.0, 99, { size: 70, color: '#ffffff', ow: 0, box: '#8a6a3a' }); pop('水道', 1300, 200, u, 2.4, 99, { size: 70, color: '#ffffff', ow: 0, box: '#1f5a8a' }); }
      else { term(c, 'コロッセオ', '闘技場', 600, 200, prog(u, L1 + 0.6, L1 + 1.0), 90); pop('法律・ラテン文字', 600, 420, u, L1 + 3.6, 99, { size: 58, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('→ のちのヨーロッパへ', 600, 540, u, L1 + 5.4, 99, { size: 50, color: '#2a2220', ow: 0, box: '#f6d24a' }); } return; }
    cam(960, 540, 1.0, () => { worldMap(t); route(1); const k = (u * 0.12) % 1; camel(lerp(1440, 980, k), lerp(410, 395, k) - 20, 0.35, t); E(1440, 410, 18, 18, '#e2483d', { w: 1 }); E(980, 395, 18, 18, '#c2185b', { w: 1 }); });
    pop('漢', 1500, 320, u, L2 + 0.6, 99, { size: 60, color: '#ffffff', ow: 0, box: '#b8322c' }); pop('ローマ', 900, 300, u, L2 + 2.0, 99, { size: 60, color: '#ffffff', ow: 0, box: '#c2185b' }); pop('シルクロードでつながる', 960, 820, u, L2 + 3.2, 99, { size: 66, color: '#ffffff', ow: 0, box: '#2f8a4a' }); }],
  [(u, t) => { // 9 まとめ
    board(t, 'まとめ　中国の統一・ギリシャ・ローマ'); const c = G.ctx;
    [['中国', '秦の始皇帝が統一（紀元前221年）', '万里の長城・文字や貨幣の統一', '#f08a8a'], ['漢', 'シルクロード（絹の道）', '仏教が伝わる・孔子の儒学', '#d9a84e'], ['ギリシャ', 'ポリス・アテネの民主政', 'アレクサンドロス大王→ヘレニズム', '#6aa0d0'], ['ローマ', '共和政 → ローマ帝国', '道路・水道・コロッセオ', '#c27ad0']].forEach(([a, b, d, col], i) => {
      const k = prog(u, 0.6 + i * 2.8, 1.0 + i * 2.8); if (k <= 0) return; const x = i % 2 ? 1400 : 520, y = i < 2 ? 380 : 740; c.save(); c.globalAlpha = k; shape([[x - 420, y - 140], [x + 420, y - 140], [x + 420, y + 140], [x - 420, y + 140]], '#fffaf0', { w: 1 }); c.fillStyle = col; c.fillRect(x - 416, y - 136, 18, 272);
      text(c, a, x, y - 80, { size: 54, color: '#2a2220', ow: 0 }); text(c, b, x, y, { size: 40, color: '#1f5a8a', ow: 0 }); text(c, d, x, y + 74, { size: 36, color: '#e2483d', ow: 0 }); c.restore(); }); }],
  [(u, t) => { // 10 登録・いいね＋更新時間＋次回
    const L0 = off(10, 1), L1 = off(10, 2); board(t); const c = G.ctx;
    if (u > L0 && u < L1) { const k = prog(u, L0, L0 + 0.3) * (1 - prog(u, L1 - 0.3, L1)); c.save(); c.globalAlpha = k; c.fillStyle = 'rgba(20,40,30,0.92)'; c.fillRect(160, 560, W - 320, 400); c.restore();
      pop('中学・高校の歴史の教科書にそって', 960, 630, u, L0 + 0.2, L1, { size: 62, color: '#ffffff', ow: 0 }); pop('毎日アニメで解説中！', 960, 730, u, L0 + 1.4, L1, { size: 72, color: '#ffe14d', ow: 0 });
      [['歴史が好きな人に', 520, '#2f8a4a'], ['学び直しに', 960, '#1f3a8a'], ['テスト勉強にも！', 1400, '#c2185b']].forEach(([s, x, col], i) => pop(s, x, 870, u, L0 + 4.4 + i * 0.9, L1, { size: 50, color: '#ffffff', ow: 0, box: col })); }
    pop('見てくれてありがとう！', 960, 200, u, 0.2, 99, { size: 90, color: '#f6d24a', ow: 0 });
    { const k = prog(u, 1.2, 1.6); if (k > 0) { c.save(); c.translate(700, 420); c.scale(easeBack(k), easeBack(k)); shape([[-230, -70], [230, -70], [230, 70], [-230, 70]], '#e2302a', { w: 1.2 }); text(c, 'チャンネル登録', 0, 0, { size: 58, color: '#ffffff', ow: 0 }); c.restore(); } }
    { const k = prog(u, 2.6, 3.0); if (k > 0) { c.save(); c.translate(1260, 420); c.scale(easeBack(k), easeBack(k)); shape([[-170, -70], [170, -70], [170, 70], [-170, 70]], '#ffffff', { w: 1.2 }); text(c, 'いいね！', 0, 0, { size: 58, color: '#2a2220', ow: 0 }); c.restore(); }
      const tap = prog(u, 3.4, 3.8); if (tap > 0 && tap < 1) { c.save(); c.globalAlpha = 1 - tap; E(1260, 420, 200 * tap + 40, 200 * tap + 40, null, { w: 1.4, color: '#f6d24a' }); c.restore(); } }
    if (u > L1) { pop('毎日更新 中学版12時・高校版17時', 960, 640, u, L1 + 0.2, 99, { size: 68, color: '#ffffff', ow: 0, box: '#2f5a46' }); pop('次回 宗教のおこり（仏教・キリスト教・イスラム教）', 960, 820, u, L1 + 2.4, 99, { size: 56, color: '#2a2220', ow: 0, box: '#f6d24a' }); }
    const e = prog(u, G.dur - 1.0, G.dur); if (e > 0) { c.fillStyle = `rgba(0,0,0,${e})`; c.fillRect(0, 0, W, H); } }],
];
const MIN = [14, 8, 26, 22, 26, 34, 26, 22, 24, 16, 12];
const ERA = ['', '', '紀元前11世紀〜', '紀元前221年', '紀元前3世紀末〜', '紀元前8世紀ごろ〜', '紀元前4世紀', '紀元前6世紀〜', '紀元前1世紀〜', '', ''];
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
  for (const b of [ST[1], ST[2], ST[3], ST[4], ST[5], ST[6], ST[7], ST[8], ST[9], ST[10]]) { const d = Math.abs(t - b); if (d < 0.3) { c.fillStyle = `rgba(0,0,0,${1 - d / 0.3})`; c.fillRect(0, 0, W, H); } }
  G.ctx = c; eraBadge(c, ERA[i]); if (!process.env.NOCAP) caption(t); if (t < 0.4) { c.fillStyle = `rgba(0,0,0,${1 - t / 0.4})`; c.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'dur') console.log(ST.map(x => x.toFixed(1)).join(' '));
else if (a[2] === 'frames') { const END = a[3] ? +a[3] : ST.at(-1); for (let k = 0; k < Math.round(END * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let off2 = 0; while (off2 < b.length) { try { off2 += fs.writeSync(1, b, off2, b.length - off2); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
if (a[2] === 'thumb') { const c = cv.getContext('2d'); G.ctx = c; G.t = 1; hills(1); greatWall(1100, 900, 1.3, 1); person(1550, 1080, 'lord', { s: 2.1, f: -1, face: { eyes: 'determined', mouth: 'open' }, pose: { armF: [2.6, 2.9] } }); person(330, 1080, 'man', { s: 1.75, f: 1, seed: 2, pose: POSE.walk(0.5, 0.2), face: { eyes: 'wide', mouth: 'o', brows: 'up' } });
  { const v = c.createLinearGradient(0, 0, 0, 1080); v.addColorStop(0, 'rgba(0,0,0,0.65)'); v.addColorStop(0.55, 'rgba(0,0,0,0)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080); }
  FX.big(c, '中国を統一', 960, 320, FX.fit(c, '中国を統一', 220, 1700, 'Dela'), FX.WHITE, { rot: -0.03, font: 'Dela' });
  FX.big(c, 'したのは？', 1060, 540, 230, '#ffe14d', { rot: -0.03, font: 'Dela' });
  let BX = 40; const band = (s, y, col, size) => { c.font = `${size}px Zen Maru Gothic`; const w = c.measureText(s).width + 80, x = BX + w / 2; BX += w + 16; c.save(); c.translate(x, y); c.rotate(-0.03); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(-w / 2 + 10, -size * 0.85 + 12, w, size * 1.7); c.fillStyle = col; c.strokeStyle = '#111'; c.lineWidth = 6; c.fillRect(-w / 2, -size * 0.85, w, size * 1.7); c.strokeRect(-w / 2, -size * 0.85, w, size * 1.7); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
  band('中学教科書版！', 110, '#2f8a4a', 74); band('第3話', 110, '#c2185b', 74); band('古代文明 Part2', 110, '#1f3a8a', 74);
  const out = createCanvas(1280, 720); out.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), out.toBuffer('image/png')); }
