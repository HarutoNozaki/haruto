// 歴史の教科書 第1話 の小物・背景（オリジナル）
import { G, INK, TAU, lerp, clamp, shape, E, L, curve, arc, sparkle, text } from '../urashima2/toon.mjs';
const W = 1920, H = 1080;
const hash = k => { const h = Math.sin(k * 127.1 + 311.7) * 43758.5453; return h - Math.floor(h); };
// 黒板（教科書シリーズの共通背景）
export function board(t, title) { const c = G.ctx; c.fillStyle = '#8a5a32'; c.fillRect(-600, -600, W + 1200, H + 1200);
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2f5a46'); g.addColorStop(1, '#244a39'); c.fillStyle = g; c.fillRect(50, 50, W - 100, H - 100);
  c.save(); c.globalAlpha = 0.06; for (let k = 0; k < 40; k++) curve([[hash(k) * W, hash(k + 9) * H], [hash(k) * W + 200, hash(k + 9) * H + 30], [hash(k) * W + 420, hash(k + 9) * H - 10]], { w: 2, color: '#ffffff' }); c.restore();
  c.lineWidth = 6; c.strokeStyle = '#5a3a1e'; c.strokeRect(50, 50, W - 100, H - 100); c.fillStyle = '#6b4424'; c.fillRect(50, H - 70, W - 100, 30);
  for (const [x, col] of [[300, '#ffffff'], [380, '#f6d24a'], [440, '#f08aa8']]) { c.fillStyle = col; c.fillRect(x, H - 80, 46, 12); }
  if (title) { text(c, title, W / 2, 130, { size: 66, color: '#ffffff', ow: 0 }); c.save(); c.globalAlpha = 0.7; L([W / 2 - title.length * 36, 180], [W / 2 + title.length * 36, 180], { w: 1.2, color: '#f6d24a' }); c.restore(); } }
// サバンナ
export function savanna(t, o = {}) { const c = G.ctx; let g = c.createLinearGradient(0, -300, 0, 800); g.addColorStop(0, o.dusk ? '#f28a4a' : '#8fd0f0'); g.addColorStop(1, o.dusk ? '#ffd890' : '#fff2c4'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2000);
  const sx = o.sun?.[0] ?? 1550, sy = o.sun?.[1] ?? 230; c.save(); c.globalAlpha = 0.3; E(sx, sy, 190, 190, '#fff6c0', { stroke: null }); c.restore(); E(sx, sy, 120, 120, o.dusk ? '#ff7a3a' : '#ffe27a', { w: 0.8 });
  c.beginPath(); c.moveTo(-800, H + 800); for (let x = -800; x <= W + 800; x += 40) c.lineTo(x, 650 - Math.abs(Math.sin(x / 420)) * 90); c.lineTo(W + 800, H + 800); c.closePath(); c.fillStyle = '#c9b06a'; c.fill();
  for (const [x, y, s] of [[260, 760, 1.0], [1350, 720, 0.8], [1780, 790, 1.15], [-100, 740, 0.9]]) acacia(x, y, s);
  g = c.createLinearGradient(0, 780, 0, H); g.addColorStop(0, '#e0c070'); g.addColorStop(1, '#c9a24f'); c.fillStyle = g; c.fillRect(-800, 820, W + 1600, 900); L([-800, 822], [W + 800, 822], { w: 0.8 });
  for (let k = 0; k < 60; k++) { const x = hash(k) * (W + 400) - 200, y = 840 + hash(k + 5) * 220, sw = Math.sin(t * 1.5 + k) * 6; for (const a of [-0.4, 0, 0.4]) L([x, y], [x + Math.sin(a) * 26 + sw, y - 40], { w: 0.5, color: '#9a7a32' }); } }
export function acacia(x, y, s) { const P = (a, b) => [x + a * s, y + b * s]; shape([P(-12, 0), P(12, 0), P(8, -150), P(60, -230), P(46, -236), P(0, -170), P(-50, -240), P(-62, -232), P(-8, -150)], '#6b4a2e', { w: 1 });
  shape([P(-210, -230), P(-120, -290), P(40, -300), P(200, -270), P(230, -235), P(100, -215), P(-100, -212)], '#6f9a3a', { w: 1, smooth: true }); }
// 進化の行進用：四つ足のサル
export function monkey(x, y, s, t) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); const st = Math.sin(t * 8) * 8; const FUR = '#6b4a2e';
  for (const [lx, ph] of [[-60, 1], [-30, -1], [40, -1], [70, 1]]) L([lx, -70], [lx + st * ph * 0.6, 0], { w: 2.6 });
  E(0, -90, 90, 45, FUR, { w: 1 }); curve([[-80, -100], [-130, -150], [-110, -200]], { w: 1.4 }); E(95, -120, 42, 40, FUR, { w: 1 }); E(110, -112, 26, 22, '#e9c9a6', { w: 0.7 }); E(112, -122, 4, 5, INK, { stroke: null }); E(124, -122, 4, 5, INK, { stroke: null }); c.restore(); }
// 焚き火
export function fire(x, y, s, t) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s);
  for (const a of [-0.5, 0.5, 0.1]) { c.save(); c.rotate(a); shape([[-90, -8], [90, -8], [90, 10], [-90, 10]], '#6b4424', { w: 0.9 }); c.restore(); }
  c.save(); c.globalAlpha = 0.25; E(0, -60, 160 + Math.sin(t * 9) * 8, 130, '#ffb040', { stroke: null }); c.restore();
  for (const [col, sc] of [['#ff5a2a', 1], ['#ffa030', 0.72], ['#ffe27a', 0.42]]) { const f = k => Math.sin(t * 11 + k) * 10 * sc; shape([[-70 * sc, 0], [-60 * sc + f(1), -80 * sc], [-30 * sc + f(2), -120 * sc], [-10 * sc + f(3), -190 * sc], [20 * sc + f(4), -120 * sc], [50 * sc + f(5), -150 * sc], [60 * sc + f(6), -60 * sc], [70 * sc, 0]], col, { w: sc > 0.9 ? 0.9 : 0, stroke: sc > 0.9 ? INK : null, smooth: true }); }
  for (let k = 0; k < 6; k++) { const ph = (t * 0.9 + k / 6) % 1; c.save(); c.globalAlpha = 1 - ph; E(Math.sin(k * 3 + t) * 40, -150 - ph * 220, 5, 5, '#ffd040', { stroke: null }); c.restore(); } c.restore(); }
// 打製石器（ハンドアックス）
export function handAxe(x, y, s, rot = 0, glint = 0) { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  const P = [[0, -120], [42, -70], [62, 10], [50, 80], [0, 110], [-50, 80], [-62, 10], [-42, -70]]; shape(P, '#9a958a', { w: 1.2 });
  for (const [a, b] of [[[0, -120], [10, -20]], [[42, -70], [10, -20]], [[62, 10], [10, -20]], [[-62, 10], [-14, 40]], [[-42, -70], [-14, 40]], [[50, 80], [-14, 40]], [[10, -20], [-14, 40]]]) L(a, b, { w: 0.5, color: '#6a665e' });
  shape([[0, -120], [42, -70], [10, -20], [-42, -70]], 'rgba(255,255,255,0.25)', { w: 0 , stroke: null });
  if (glint > 0) { c.save(); c.globalAlpha = glint; sparkle(30, -80, 34, '#ffffff'); c.restore(); } c.restore(); }
export function rock(x, y, s, col = '#8a857a') { shape([[x - 60 * s, y], [x - 70 * s, y - 40 * s], [x - 30 * s, y - 80 * s], [x + 30 * s, y - 85 * s], [x + 70 * s, y - 40 * s], [x + 60 * s, y]], col, { w: 1, smooth: true }); }
export function chip(x, y, s, rot) { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); shape([[-10 * s, 0], [0, -14 * s], [12 * s, -2 * s], [4 * s, 10 * s]], '#b0aba0', { w: 0.6 }); c.restore(); }
// 簡単な世界地図（教科書風の略図）
const CONT = {
  africa: [[930, 470], [1010, 450], [1080, 480], [1110, 540], [1150, 560], [1120, 650], [1080, 720], [1050, 800], [1000, 830], [970, 760], [950, 680], [900, 620], [860, 560], [880, 500]],
  eurasia: [[880, 420], [900, 330], [960, 260], [1060, 230], [1200, 200], [1380, 190], [1560, 220], [1660, 280], [1640, 340], [1560, 380], [1500, 440], [1420, 470], [1330, 520], [1250, 480], [1180, 460], [1100, 450], [1020, 430], [960, 440]],
  america: [[380, 220], [520, 200], [600, 260], [560, 340], [500, 400], [470, 450], [540, 500], [600, 580], [580, 700], [540, 790], [500, 820], [490, 700], [460, 560], [420, 470], [360, 400], [320, 300]],
  aus: [[1480, 660], [1580, 640], [1640, 690], [1620, 760], [1520, 770], [1470, 720]],
  japan: [[1630, 330], [1650, 350], [1640, 400], [1610, 430], [1600, 410], [1620, 370]],
};
export function worldMap(t, o = {}) { const c = G.ctx; c.fillStyle = '#9fd0ea'; c.fillRect(-800, -800, W + 1600, 2000);
  c.save(); c.globalAlpha = 0.3; for (let y = 120; y < H; y += 90) curve([[0, y], [W / 2, y + 10], [W, y]], { w: 0.5, color: '#ffffff' }); c.restore();
  for (const [k, p] of Object.entries(CONT)) shape(p, k === 'africa' && o.hiAfrica ? '#f2c96a' : '#bfe0a0', { w: 1, smooth: true });
  if (o.labels) { text(c, 'アフリカ', 1000, 640, { size: 44, color: '#2a2220', ow: 0 }); } }
export function arrowPath(pts, k, col = '#e2483d') { if (k <= 0) return; const c = G.ctx; const n = pts.length - 1, m = k * n, i = Math.min(n - 1, Math.floor(m)), f = m - i;
  const sub = pts.slice(0, i + 1).concat([[lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]]);
  c.save(); c.setLineDash([22, 14]); curve(sub, { w: 2.2, color: col }); c.restore(); const a = sub.at(-1), b = sub.at(-2), ang = Math.atan2(a[1] - b[1], a[0] - b[0]);
  c.save(); c.translate(...a); c.rotate(ang); shape([[14, 0], [-16, -16], [-16, 16]], col, { w: 0.6 }); c.restore(); }
// 洞くつ（壁画）
export function cave(t, k = 1) { const c = G.ctx; c.fillStyle = '#2a1a12'; c.fillRect(-800, -800, W + 1600, 2000);
  const g = c.createRadialGradient(960, 520, 100, 960, 520, 1000); g.addColorStop(0, '#d9a36a'); g.addColorStop(1, '#5a3820'); c.fillStyle = g;
  c.beginPath(); c.moveTo(-100, 1200); c.bezierCurveTo(-200, 200, 300, 60, 960, 70); c.bezierCurveTo(1620, 60, 2120, 200, 2020, 1200); c.closePath(); c.fill(); c.lineWidth = 5; c.strokeStyle = INK; c.stroke();
  c.save(); c.globalAlpha = 0.15; for (let q = 0; q < 30; q++) E(hash(q) * W, 150 + hash(q + 3) * 700, 60 + hash(q + 7) * 90, 20, '#3a2212', { stroke: null }); c.restore();
  const paint = [[560, 420, 1.2, '#8a2a18', 0.0], [1150, 340, 1.0, '#3a2014', 0.3], [1380, 560, 0.8, '#a0401c', 0.6]];
  paint.forEach(([x, y, s, col, d], i) => { const a = clamp((k - d) / 0.4); if (a <= 0) return; c.save(); c.globalAlpha = a * 0.9; (i === 1 ? horseP : bisonP)(x, y, s, col); c.restore(); });
  for (let q = 0; q < 5; q++) { const a = clamp((k - 0.5 - q * 0.08) / 0.2); if (a <= 0) continue; c.save(); c.globalAlpha = a * 0.8; hand(300 + q * 70, 700 + (q % 2) * 40, 0.8, '#b0401c'); c.restore(); } }
function bisonP(x, y, s, col) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-160, 20], [-150, -50], [-80, -90], [20, -110], [90, -90], [140, -40], [150, 20], [110, 40], [-120, 40]], col, { stroke: null, smooth: true });
  for (const lx of [-120, -70, 70, 110]) shape([[lx - 10, 30], [lx + 10, 30], [lx + 8, 110], [lx - 8, 110]], col, { stroke: null }); curve([[120, -70], [160, -110], [150, -140]], { w: 2, color: col }); c.restore(); }
function horseP(x, y, s, col) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-140, 0], [-120, -50], [60, -60], [110, -100], [170, -110], [180, -80], [130, -40], [120, 20], [-120, 20]], col, { stroke: null, smooth: true });
  for (const lx of [-110, -60, 60, 100]) L([lx, 10], [lx + (lx % 3) * 4, 110], { w: 3.2, color: col }); curve([[-140, -10], [-190, 20], [-200, 70]], { w: 2.4, color: col }); c.restore(); }
function hand(x, y, s, col) { E(x, y, 26 * s, 32 * s, col, { stroke: null }); for (const [a, l] of [[-0.9, 46], [-0.35, 58], [0, 62], [0.35, 56], [0.9, 40]]) { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(a); E(0, -l * s * 0.7, 8 * s, l * s * 0.45, col, { stroke: null }); c.restore(); } }
// 雪の氷河時代
export function iceLand(t, o = {}) { const c = G.ctx; let g = c.createLinearGradient(0, -300, 0, 800); g.addColorStop(0, '#9bb4d4'); g.addColorStop(1, '#e6eef6'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2000);
  for (const [y, col, amp, f] of [[520, '#cbd8e8', 200, 1], [640, '#dfe8f2', 150, 1.8]]) { c.beginPath(); c.moveTo(-800, H + 800); for (let x = -800; x <= W + 800; x += 30) c.lineTo(x, y - Math.abs(Math.sin(x / 320 * f + f)) * amp); c.lineTo(W + 800, H + 800); c.closePath(); c.fillStyle = col; c.fill(); c.lineWidth = 3; c.strokeStyle = 'rgba(40,60,90,0.5)'; c.stroke(); }
  for (let k = 0; k < 16; k++) { const x = -100 + k * 130, y = 790 + (k % 3) * 18; shape([[x, y], [x + 36, y - 130], [x + 72, y]], '#3f6a5a', { w: 0.8 }); shape([[x + 14, y - 70], [x + 36, y - 130], [x + 58, y - 70]], '#ffffff', { w: 0.5 }); }
  c.fillStyle = '#f2f6fa'; c.fillRect(-800, 820, W + 1600, 800); L([-800, 822], [W + 800, 822], { w: 0.8 });
  if (o.snow !== false) for (let k = 0; k < 90; k++) { const x = (hash(k) * W * 1.3 + t * 30 * (0.5 + hash(k + 2))) % (W + 200) - 100, y = (hash(k + 4) * H + t * 90 * (0.6 + hash(k + 3))) % H; E(x, y, 4, 4, '#ffffff', { stroke: null }); } }
// 海の断面（大陸・日本）level 0=低い(陸つづき) 1=今
export function seaSection(t, level, o = {}) { const c = G.ctx; c.fillStyle = '#cfe9f6'; c.fillRect(-800, -800, W + 1600, 2000);
  const seaY = lerp(760, 560, level);
  const land = [[-200, H + 100], [-200, 420], [200, 400], [560, 440], [700, 600], [820, 680], [960, 700], [1100, 680], [1220, 600], [1300, 480], [1500, 430], [1700, 460], [2100, 440], [2100, H + 100]];
  shape(land, '#a8c88a', { w: 1.2, smooth: true });
  c.save(); c.beginPath(); c.rect(-800, seaY, W + 1600, 900); c.clip(); c.beginPath(); c.rect(-800, -800, W + 1600, 2600); land.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.clip('evenodd');
  const g2 = c.createLinearGradient(0, seaY, 0, 760); g2.addColorStop(0, '#4fa3d6'); g2.addColorStop(1, '#2a72aa'); c.fillStyle = g2; c.fillRect(-800, seaY, W + 1600, 900);
  for (let k = 0; k < 10; k++) { const x = (k * 230 + t * 40) % (W + 200) - 100; curve([[x - 30, seaY + 4], [x, seaY - 6], [x + 30, seaY + 4]], { w: 0.6, color: '#ffffff' }); }
  c.beginPath(); c.moveTo(-800, seaY); c.lineTo(W + 800, seaY); c.lineWidth = 3; c.strokeStyle = '#1f4a7a'; c.stroke(); c.restore();
  shape(land, null, { w: 1.2, smooth: true });
  text(c, '大陸', 260, 300, { size: 64, color: '#2a2220', ow: 0 }); text(c, '日本', 1600, 330, { size: 64, color: '#2a2220', ow: 0 }); }
// ナウマンゾウ
export function naumann(x, y, s, t, f = 1, FUR = '#8a7a6a') { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s * f, s); const st = Math.sin(t * 6) * 10;
  for (const [lx, ph] of [[-120, 1], [-70, -1], [60, -1], [110, 1]]) shape([[lx - 26, -110], [lx + 26, -110], [lx + 24 + st * ph * 0.4, 0], [lx - 24 + st * ph * 0.4, 0]], FUR, { w: 1 });
  shape([[-190, -110], [-200, -220], [-120, -300], [40, -320], [160, -280], [200, -190], [180, -100], [-180, -90]], FUR, { w: 1.2, smooth: true });
  E(210, -260, 90, 85, FUR, { w: 1.2 }); E(160, -250, 50, 70, 'rgba(0,0,0,0.12)', { w: 0.9 }); curve([[290, -250], [320, -160], [300, -60], [330, -30]], { w: 6, color: INK }); curve([[290, -250], [320, -160], [300, -60], [330, -30]], { w: 4.6, color: FUR });
  curve([[260, -190], [340, -170], [380, -230]], { w: 3.2, color: INK }); curve([[260, -190], [340, -170], [380, -230]], { w: 2.2, color: '#f4efe2' }); E(240, -285, 7, 9, INK, { stroke: null });
  c.save(); c.globalAlpha = 0.35; for (let k = 0; k < 14; k++) curve([[-160 + k * 24, -270 + (k % 3) * 20], [-150 + k * 24, -230 + (k % 3) * 20]], { w: 0.5 }); c.restore(); c.restore(); }
// オオツノジカ
export function deer(x, y, s, t, f = 1) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s * f, s); const st = Math.sin(t * 7) * 12, FUR = '#a8784a';
  for (const [lx, ph] of [[-70, 1], [-45, -1], [55, -1], [80, 1]]) L([lx, -110], [lx + st * ph * 0.5, 0], { w: 2.4 });
  E(0, -140, 110, 50, FUR, { w: 1 }); shape([[80, -160], [120, -230], [150, -230], [120, -150]], FUR, { w: 1 }); E(160, -240, 40, 26, FUR, { w: 1, rot: 0.3 }); E(170, -248, 4, 5, INK, { stroke: null });
  for (const sd of [-1, 1]) { const bx = 135, by = -262; curve([[bx, by], [bx - 40 + sd * 10, by - 60], [bx - 110, by - 90 + sd * 10]], { w: 1.6, color: '#7a5a3a' }); shape([[bx - 50, by - 60], [bx - 150, by - 140 + sd * 20], [bx - 190, by - 80 + sd * 15], [bx - 110, by - 80]], '#c9a06a', { w: 0.9, smooth: true }); } c.restore(); }
// 毛皮のテント
export function tent(x, y, s) { const P = (a, b) => [x + a * s, y + b * s]; shape([P(-170, 0), P(0, -260), P(170, 0)], '#b8895a', { w: 1.2 }); shape([P(-50, 0), P(0, -110), P(50, 0)], '#4a2e1a', { w: 0.9 });
  for (const sd of [-1, 1]) L(P(sd * 20, -240), P(sd * 60, -320), { w: 1 }); L(P(0, -260), P(0, -330), { w: 1 }); }
// 土の地層（関東ローム層）
export function soil(x, y, w, h, k = 0, t = 0) { const c = G.ctx; const layers = [['#6a5a3a', 0.18], ['#b8542a', 0.47], ['#8a3a1e', 0.2], ['#7a6a5a', 0.15]]; let yy = y;
  for (const [col, f] of layers) { shape([[x, yy], [x + w, yy], [x + w, yy + h * f], [x, yy + h * f]], col, { w: 0.8 }); yy += h * f; }
  c.save(); c.globalAlpha = 0.25; for (let q = 0; q < 60; q++) E(x + hash(q) * w, y + hash(q + 3) * h, 4, 3, '#2a1a12', { stroke: null }); c.restore();
  if (k > 0) { const tx = x + w * 0.62, ty = y + h * 0.45; c.save(); c.globalAlpha = 0.3 + 0.3 * Math.sin(t * 6); E(tx, ty, 70, 70, '#fff6a0', { stroke: null }); c.restore(); handAxe(tx, ty, 0.45, 0.4, k); } }
// 年表バー
export function timeline(u, items, act = -1) { const c = G.ctx; const x0 = 200, x1 = 1720, y = 560; L([x0, y], [x1, y], { w: 3, color: '#ffffff' }); shape([[x1, y - 22], [x1 + 40, y], [x1, y + 22]], '#ffffff', { w: 0 , stroke: null });
  items.forEach(([fx, top, bot, col], i) => { const x = lerp(x0, x1, fx), a = clamp((u - i * 0.5) / 0.4); if (a <= 0) return; c.save(); c.globalAlpha = a; E(x, y, 22, 22, i === act ? '#f6d24a' : col, { w: 1 });
    text(c, top, x, y - 90, { size: 48, color: i === act ? '#f6d24a' : '#ffffff', ow: 0 }); text(c, bot, x, y + 90, { size: 40, color: '#dfe8e0', ow: 0 }); c.restore(); }); }
export function stamp2(c, s, x, y, k, col = '#e2483d', size = 70) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.15); const sc = lerp(2.0, 1, Math.min(1, k)); c.scale(sc, sc); c.globalAlpha = Math.min(1, k * 1.5);
  const w = size * [...s].length + 60; c.lineWidth = 9; c.strokeStyle = col; c.strokeRect(-w / 2, -size * 0.75, w, size * 1.5); text(c, s, 0, 0, { size, color: col, ow: 0 }); c.restore(); }
// 磨製石器（みがいた石斧）
export function polishedAxe(x, y, s, rot = 0, glint = 0) { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s);
  shape([[-40, -120], [40, -120], [55, 60], [0, 110], [-55, 60]], '#6a8a7a', { w: 1.2, smooth: true }); c.save(); c.globalAlpha = 0.35; E(-15, -30, 14, 70, '#ffffff', { stroke: null }); c.restore();
  if (glint > 0) { c.save(); c.globalAlpha = glint; sparkle(-20, -60, 30, '#ffffff'); c.restore(); } c.restore(); }
// 土器
export function pot(x, y, s) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-90, -200], [90, -200], [70, -120], [80, -40], [50, 0], [-50, 0], [-80, -40], [-70, -120]], '#b8743a', { w: 1.2, smooth: true });
  c.save(); c.globalAlpha = 0.5; for (let k = 0; k < 5; k++) curve([[-75, -170 + k * 30], [0, -160 + k * 30], [75, -170 + k * 30]], { w: 0.6, color: '#6a3a1a' }); c.restore(); c.restore(); }
// 麦と羊
export function wheat(x, y, s, t) { const c = G.ctx; const sw = Math.sin(t * 2 + x) * 4; L([x, y], [x + sw, y - 120 * s], { w: 0.8, color: '#a07a2a' }); for (let k = 0; k < 5; k++) for (const sd of [-1, 1]) E(x + sw + sd * 9 * s, y - (70 + k * 12) * s, 6 * s, 10 * s, '#e0b84a', { w: 0.5, rot: sd * 0.4 }); }
export function sheep(x, y, s, t) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); for (const lx of [-40, -15, 25, 45]) L([lx, -40], [lx, 0], { w: 2.2 });
  for (let k = 0; k < 7; k++) E(-50 + k * 17, -70 + Math.sin(k) * 10, 30, 28, '#f8f6ee', { w: 0.8 }); E(70, -80, 26, 22, '#3a3a3a', { w: 0.8 }); E(78, -84, 3, 4, '#fff', { stroke: null }); c.restore(); }
// 年代バッジ（画面左上）
export function eraBadge(c, s) { if (!s) return; const w = s.length * 44 + 56; c.save(); c.globalAlpha = 0.92; shape([[24, 24], [24 + w, 24], [24 + w, 96], [24, 96]], '#1f3a2e', { w: 0.8 }); c.restore(); text(c, s, 24 + w / 2, 60, { size: 44, color: '#f6d24a', ow: 0 }); }
// 用語（漢字＋読み）
export function term(c, kanji, yomi, x, y, k, size = 92, col = '#e2483d') { if (k <= 0) return; c.save(); c.translate(x, y); const sc = 0.6 + 0.4 * Math.min(1, k * 1.4); c.scale(sc, sc); c.globalAlpha = Math.min(1, k * 2);
  const w = Math.max(kanji.length * size, yomi.length * size * 0.38) + 70; shape([[-w / 2, -size * 1.15], [w / 2, -size * 1.15], [w / 2, size * 0.75], [-w / 2, size * 0.75]], '#fffaf0', { w: 1.2 });
  text(c, yomi, 0, -size * 0.74, { size: Math.max(26, size * 0.4), color: '#5a5a5a', ow: 0 }); text(c, kanji, 0, size * 0.05, { size, color: col, ow: 0 }); c.restore(); }
