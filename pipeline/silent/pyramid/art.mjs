// ピラミッドの謎 の小物・背景（オリジナル）
import { G, INK, TAU, lerp, clamp, shape, E, L, curve, arc, sparkle, text } from '../urashima2/toon.mjs';
const W = 1920, H = 1080;
const hash = k => { const h = Math.sin(k * 127.1 + 311.7) * 43758.5453; return h - Math.floor(h); };
// 砂漠の背景
export function desert(t, o = {}) { const c = G.ctx, tod = o.tod || 'day';
  const sk = { day: ['#7fc4ef', '#f8ecc8'], dusk: ['#f08a5a', '#fcd9a0'], night: ['#0c1430', '#2a3566'] }[tod];
  let g = c.createLinearGradient(0, -300, 0, 700); g.addColorStop(0, sk[0]); g.addColorStop(1, sk[1]); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 1600);
  if (tod === 'night') for (let k = 0; k < 90; k++) { c.save(); c.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + k)); E(hash(k) * W * 1.5 - 300, hash(k + 40) * 560 - 260, 2.4, 2.4, '#fff', { stroke: null }); c.restore(); }
  else { const sx = o.sun?.[0] ?? 1600, sy = o.sun?.[1] ?? 150; c.save(); c.globalAlpha = 0.35; E(sx, sy, 130, 130, '#fff6c0', { stroke: null }); c.restore(); E(sx, sy, 80, 80, tod === 'dusk' ? '#ffb060' : '#fff2a0', { w: 0.8 }); }
  if (o.far !== false) { for (const [x, s] of [[300, 0.35], [520, 0.5], [700, 0.28]]) pyramid(x + (o.farX ?? 0), 640, s, { far: true }); }
  for (const [y, col, amp, ph] of [[640, '#e9c98a', 26, 0], [720, '#e2bb75', 34, 2], [820, '#d9ad62', 40, 4]]) { c.beginPath(); c.moveTo(-800, H + 600); for (let x = -800; x <= W + 800; x += 40) c.lineTo(x, y + Math.sin(x / 260 + ph) * amp); c.lineTo(W + 800, H + 600); c.closePath(); c.fillStyle = tod === 'night' ? '#5a5070' : col; c.fill(); c.lineWidth = 3; c.strokeStyle = 'rgba(80,50,20,0.35)'; c.stroke(); }
  if (o.palms) for (const [x, y, s] of o.palms) palm(x, y, s, t);
  if (tod === 'night') { c.save(); c.globalAlpha = 0.25; c.fillStyle = '#0a1030'; c.fillRect(-800, 600, W + 1600, 1200); c.restore(); }
}
export function palm(x, y, s, t) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); curve([[0, 0], [10, -120], [30, -240]], { w: 5, color: '#7a5a3a' }); curve([[0, 0], [10, -120], [30, -240]], { w: 3.4, color: '#a8804e' });
  for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + (k - 2.5) * 0.55 + Math.sin(t * 1.5 + k) * 0.05; shape([[30, -240], [30 + Math.cos(a - 0.15) * 90, -240 + Math.sin(a - 0.15) * 60], [30 + Math.cos(a) * 150, -230 + Math.sin(a) * 90 + 40], [30 + Math.cos(a + 0.15) * 90, -240 + Math.sin(a + 0.15) * 60 + 10]], '#4f9a4a', { w: 0.8, smooth: true }); } c.restore(); }
// ピラミッド（2面・石の段）
export function pyramid(x, y, s, o = {}) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); const w = 420, h = 400;
  const A = [0, -h], Lp = [-w, 0], M = [w * 0.22, 26], R = [w, -8];
  const light = o.white ? '#fbf6ea' : o.far ? '#e8cf98' : '#ecca85', dark = o.white ? '#d9d2c0' : o.far ? '#cfae70' : '#c99b55';
  if (o.built != null && o.built < 1) { c.save(); c.beginPath(); c.rect(-w - 20, -h * o.built, 2 * w + 40, h * o.built + 60); c.clip(); }
  shape([A, Lp, M], light, { w: o.far ? 0.6 : 1 }); shape([A, M, R], dark, { w: o.far ? 0.6 : 1 });
  if (!o.white && !o.far) { c.save(); c.globalAlpha = 0.35; for (let k = 1; k < 14; k++) { const v = k / 14; L([lerp(A[0], Lp[0], v), lerp(A[1], Lp[1], v)], [lerp(A[0], M[0], v), lerp(A[1], M[1], v)], { w: 0.4, color: '#8a6a3a' }); L([lerp(A[0], M[0], v), lerp(A[1], M[1], v)], [lerp(A[0], R[0], v), lerp(A[1], R[1], v)], { w: 0.4, color: '#6a4a2a' }); } c.restore(); }
  if (o.white) { c.save(); c.globalAlpha = 0.5 + 0.3 * Math.sin(G.t * 3); shape([[-40, -h + 40], [-10, -h + 30], [-w * 0.5, -h * 0.3], [-w * 0.6, -h * 0.25]], '#ffffff', { stroke: null }); c.restore(); }
  if (o.built != null && o.built < 1) c.restore();
  c.restore(); }
// 石のブロック
export function block(x, y, s = 1, col = '#d9b878') { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-60, 0], [60, 0], [60, -70], [-60, -70]], col, { w: 1 }); shape([[-60, -70], [60, -70], [84, -88], [-36, -88]], '#ecd29a', { w: 1 }); shape([[60, 0], [84, -18], [84, -88], [60, -70]], '#b8945a', { w: 1 });
  c.save(); c.globalAlpha = 0.3; L([-40, -30], [-10, -34], { w: 0.4 }); L([10, -50], [40, -46], { w: 0.4 }); c.restore(); c.restore(); }
// そり＋石
export function sledge(x, y, s = 1, wet = 0) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s);
  if (wet > 0) { c.save(); c.globalAlpha = 0.5 * wet; E(170, 6, 120, 14, '#a07a40', { stroke: null }); c.restore(); }
  shape([[-110, -6], [110, -6], [140, -26], [150, -14], [120, 6], [-110, 6]], '#8a5a32', { w: 1 }); for (const xx of [-70, 0, 70]) shape([[xx - 8, -6], [xx + 8, -6], [xx + 8, -20], [xx - 8, -20]], '#6b4428', { w: 0.6 });
  block(0, -20, 1.4); c.restore(); }
export function rope(a, b) { curve([a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 14], b], { w: 1.1, color: '#8a6a3a' }); }
// 船＋石
export function boat(x, y, s, t, withBlock = true) { const c = G.ctx; c.save(); c.translate(x, y + Math.sin(t * 2) * 4); c.scale(s, s);
  shape([[-260, -40], [260, -40], [300, -90], [220, 20], [-220, 20], [-300, -90]], '#a0703f', { w: 1, smooth: false }); shape([[-230, -40], [230, -40], [220, -20], [-220, -20]], '#7a522c', { w: 0.6 });
  L([-140, -40], [-140, -300], { w: 1.2, color: '#6b4428' }); shape([[-140, -290], [-10, -250], [-10, -90], [-140, -60]], '#f3ead2', { w: 0.9 });
  if (withBlock) { block(80, -40, 1.1); block(190, -40, 0.9); } c.restore(); }
export function water(y, t, col = '#4fa3d6') { const c = G.ctx; c.fillStyle = col; c.fillRect(-800, y, W + 1600, H + 800 - y); c.save(); c.globalAlpha = 0.6; for (let k = 0; k < 28; k++) { const x = ((k * 137 - t * 60) % (W + 400) + W + 400) % (W + 400) - 200, yy = y + 30 + (k % 5) * 45; curve([[x - 30, yy], [x, yy - 6], [x + 30, yy]], { w: 0.6, color: '#ffffff' }); } c.restore(); }
// 日干しれんがの家
export function hut(x, y, s = 1) { const P = (a, b) => [x + a * s, y + b * s]; shape([P(-100, 0), P(100, 0), P(100, -130), P(-100, -130)], '#d8b07a', { w: 1 }); shape([P(-110, -130), P(110, -130), P(110, -150), P(-110, -150)], '#b88a56', { w: 1 }); shape([P(-26, 0), P(26, 0), P(26, -70), P(-26, -70)], '#5a3a22', { w: 0.8 }); shape([P(50, -100), P(80, -100), P(80, -76), P(50, -76)], '#5a3a22', { w: 0.6 }); }
export function bread(x, y, s = 1) { E(x, y, 40 * s, 24 * s, '#d99a4a', { w: 0.9 }); curve([[x - 20 * s, y - 6 * s], [x - 10 * s, y - 14 * s]], { w: 0.5 }); curve([[x + 2 * s, y - 8 * s], [x + 12 * s, y - 16 * s]], { w: 0.5 }); }
export function jar(x, y, s = 1, col = '#b8693a') { shape([[x - 24 * s, y - 120 * s], [x + 24 * s, y - 120 * s], [x + 50 * s, y - 70 * s], [x + 30 * s, y], [x - 30 * s, y], [x - 50 * s, y - 70 * s]], col, { w: 1, smooth: true }); shape([[x - 28 * s, y - 128 * s], [x + 28 * s, y - 128 * s], [x + 24 * s, y - 112 * s], [x - 24 * s, y - 112 * s]], '#8a4a2a', { w: 0.8 }); }
export function tomb(x, y, s = 1) { pyramid(x, y, s * 0.3, { far: true }); }
// 治った骨
export function healedBone(x, y, s, k = 1) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); c.rotate(-0.25);
  for (const yy of [-160, 160]) { E(-22, yy, 34, 30, '#f4efe2', { w: 1 }); E(22, yy, 34, 30, '#f4efe2', { w: 1 }); }
  shape([[-22, -150], [22, -150], [22, 150], [-22, 150]], '#f4efe2', { w: 1 }); c.save(); c.globalAlpha = k; E(0, 10, 34, 26, '#e6dcc4', { w: 1 }); curve([[-22, 8], [-6, 16], [8, 2], [22, 12]], { w: 0.7, color: '#a0886a' }); c.restore();
  c.restore(); }
// パピルス
export function papyrus(x, y, s, k = 1) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); const w = 340 * k;
  shape([[-w, -200], [w, -200], [w, 200], [-w, 200]], '#e9d29a', { w: 1 }); c.save(); c.globalAlpha = 0.35; for (let i = -w + 20; i < w; i += 22) L([i, -196], [i, 196], { w: 0.3, color: '#a0843a' }); c.restore();
  E(-w, 0, 26, 205, '#d8bc7a', { w: 1 }); E(w, 0, 26, 205, '#d8bc7a', { w: 1 });
  if (k > 0.6) { c.save(); c.globalAlpha = (k - 0.6) / 0.4; for (let r = 0; r < 6; r++) for (let q = 0; q < 9; q++) { const xx = -240 + q * 60, yy = -140 + r * 56, m = (r * 9 + q) % 5;
    if (m === 0) E(xx, yy, 12, 12, null, { w: 0.6 }); if (m === 1) L([xx - 14, yy + 10], [xx + 14, yy - 10], { w: 0.6 }); if (m === 2) arc(xx, yy + 8, 14, Math.PI, TAU, { w: 0.6 }); if (m === 3) { L([xx, yy - 14], [xx, yy + 14], { w: 0.6 }); L([xx - 10, yy], [xx + 10, yy], { w: 0.6 }); } if (m === 4) curve([[xx - 14, yy + 6], [xx - 4, yy - 8], [xx + 6, yy + 6], [xx + 14, yy - 6]], { w: 0.6 }); }
    c.restore(); boat(170, 150, 0.22, G.t, true); }
  c.restore(); }
// 断面図（王の間・大回廊・なぞの空間）
export function section(x, y, s, o = {}) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); const w = 560, h = 520;
  shape([[-w, 0], [0, -h], [w, 0]], '#e9cf98', { w: 1.2 }); c.save(); c.globalAlpha = 0.25; for (let k = 1; k < 12; k++) L([-w + k * w / 12, -h * k / 12], [w - k * w / 12, -h * k / 12], { w: 0.4, color: '#8a6a3a' }); c.restore();
  shape([[-180, -30], [20, -190], [36, -182], [-160, -20]], '#5a4630', { w: 0.6 }); // 下り通路
  shape([[-30, -170], [60, -280], [84, -268], [-6, -160]], '#7a5a3a', { w: 0.8 }); // 大回廊
  shape([[90, -300], [170, -300], [170, -260], [90, -260]], '#5a4630', { w: 0.8 }); text(c, '王の間', 210, -330, { size: 34, color: '#3a2a1a', ow: 0 });
  if (o.void > 0) { c.save(); c.globalAlpha = o.void * (0.75 + 0.25 * Math.sin(G.t * 6)); shape([[-40, -240], [60, -360], [110, -340], [10, -220]], '#ffe05a', { w: 1, stroke: '#e2483d' }); c.restore(); }
  if (o.corridor > 0) { c.save(); c.globalAlpha = o.corridor * (0.75 + 0.25 * Math.sin(G.t * 6)); shape([[-250, -110], [-170, -150], [-160, -136], [-240, -96]], '#5aa7ff', { w: 1, stroke: '#2a4fa0' }); c.restore(); }
  c.restore(); }
// ミューオン（上から降る粒）
export function muons(t, x0, x1, y0, y1, n = 40) { const c = G.ctx; for (let k = 0; k < n; k++) { const ph = (t * 0.6 + hash(k)) % 1, x = lerp(x0, x1, hash(k + 7)) + ph * 60, y = lerp(y0, y1, ph); c.save(); c.globalAlpha = 0.85 * (1 - ph * 0.6); L([x - 10, y - 40], [x, y], { w: 0.8, color: '#7fe0ff' }); E(x, y, 5, 5, '#d8fbff', { stroke: null }); c.restore(); } }
export function detector(x, y, s) { shape([[x - 70 * s, y], [x + 70 * s, y], [x + 70 * s, y - 50 * s], [x - 70 * s, y - 50 * s]], '#3a4a6a', { w: 1 }); for (let k = 0; k < 5; k++) E(x - 48 * s + k * 24 * s, y - 25 * s, 6 * s, 6 * s, k % 2 ? '#7fe0ff' : '#ffe05a', { stroke: null }); }
export function car(x, y, s = 1, col = '#e2483d') { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-110, -20], [110, -20], [110, -70], [60, -70], [30, -110], [-60, -110], [-90, -70], [-110, -70]], col, { w: 1 }); shape([[-50, -100], [20, -100], [44, -72], [-74, -72]], '#bfe3f5', { w: 0.7 }); E(-60, -20, 26, 26, '#333', { w: 1 }); E(60, -20, 26, 26, '#333', { w: 1 }); E(-60, -20, 10, 10, '#bbb', { stroke: null }); E(60, -20, 10, 10, '#bbb', { stroke: null }); c.restore(); }
export function building(x, y, w, h, floors) { shape([[x - w / 2, y], [x + w / 2, y], [x + w / 2, y - h], [x - w / 2, y - h]], '#9aa8b8', { w: 1 }); const c = G.ctx; c.save(); c.globalAlpha = 0.7; for (let f = 1; f < floors; f++) { const yy = y - h * f / floors; for (let q = 0; q < 4; q++) shape([[x - w / 2 + 8 + q * (w - 16) / 4, yy - 2], [x - w / 2 + (q + 1) * (w - 16) / 4, yy - 2], [x - w / 2 + (q + 1) * (w - 16) / 4, yy - h / floors + 3], [x - w / 2 + 8 + q * (w - 16) / 4, yy - h / floors + 3]], '#d8eefa', { stroke: null }); } c.restore(); }
export function whip(x, y, s) { curve([[x, y], [x + 40 * s, y - 60 * s], [x + 110 * s, y - 50 * s], [x + 150 * s, y]], { w: 0.9, color: '#5a3a22' }); }
