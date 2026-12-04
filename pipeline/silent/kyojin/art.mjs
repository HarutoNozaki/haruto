// 巨人は実在した？ 用の絵
import { G, INK, TAU, clamp, lerp, shape, E, L, curve, arc, sparkle, text } from '../urashima2/toon.mjs';
const W = 1920, H = 1080;
const shade = (pts, col = 'rgba(0,0,0,0.14)') => shape(pts, col, { stroke: null });
const hash = k => { const x = Math.sin(k * 127.1) * 43758.5453; return x - Math.floor(x); };
export function fuji(x, y, s, k = 1) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s * k);
  shape([[-420, 0], [-120, -330], [-60, -360], [60, -360], [120, -330], [420, 0]], '#6f8fc0', { w: 1 }); shade([[0, -360], [60, -360], [120, -330], [420, 0], [0, 0]], 'rgba(0,0,0,0.12)');
  shape([[-120, -330], [-60, -360], [60, -360], [120, -330], [80, -280], [40, -305], [0, -270], [-45, -300], [-85, -275]], '#ffffff', { w: 0.9 }); c.restore(); }
export function lake(x, y, rx, ry, t) { E(x, y, rx, ry, '#5bb0dc', { w: 1 }); for (let k = 0; k < 6; k++) { const xx = x - rx * 0.6 + ((k * 97 + t * 20) % (rx * 1.2)), yy = y - ry * 0.4 + (k % 3) * ry * 0.35; curve([[xx - 14, yy], [xx, yy - 4], [xx + 14, yy]], { w: 0.5, color: '#fff' }); } }
export function footPond(x, y, s, t) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-60, 120], [-80, 0], [-60, -120], [0, -150], [60, -120], [80, 0], [60, 120], [0, 150]], '#5bb0dc', { w: 1, smooth: true });
  for (const [a, b, r] of [[-70, -200, 26], [-25, -225, 24], [20, -228, 22], [60, -212, 20], [92, -185, 17]]) E(a, b, r, r * 1.1, '#5bb0dc', { w: 0.9 }); c.restore(); }
export function scroll(x, y, s, title) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-260, -160], [260, -160], [260, 160], [-260, 160]], '#f4ead0', { w: 1 });
  for (const sx of [-270, 270]) { shape([[sx - 16, -180], [sx + 16, -180], [sx + 16, 180], [sx - 16, 180]], '#8a5a3c', { w: 1 }); }
  for (let k = 0; k < 7; k++) L([170 - k * 50, -110], [170 - k * 50, 110], { w: 0.4, color: 'rgba(60,40,20,0.5)' }); text(c, title, 0, 0, { size: 56, color: '#2a2220', ow: 0 }); c.restore(); }
export function clam(x, y, s, rot = 0, col = '#efe3d0') { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); shape([[-22, 6], [-18, -10], [0, -18], [18, -10], [22, 6]], col, { w: 0.7, smooth: true }); for (let k = -2; k <= 2; k++) L([k * 3, 4], [k * 7, -12], { w: 0.3, color: 'rgba(0,0,0,0.3)' }); c.restore(); }
export function shellMound(x, y, w, h, s = 1) { shape([[x - w, y], [x - w * 0.6, y - h * 0.8], [x, y - h], [x + w * 0.6, y - h * 0.8], [x + w, y]], '#e6d8bc', { w: 1, smooth: true });
  for (let k = 0; k < Math.round(w * h / 1400); k++) { const a = hash(k) * 2 - 1, yy = y - hash(k + 7) * h * (1 - Math.abs(a) * 0.8) * 0.95; clam(x + a * w * 0.85, yy, s * (0.6 + hash(k + 3) * 0.5), hash(k + 5) * 6, ['#efe3d0', '#e2cfa8', '#f6efe2', '#d9c4a0'][k % 4]); } }
export function temple(x, y, s) { const P = (a, b) => [x + a * s, y + b * s]; shape([P(-260, 0), P(260, 0), P(260, -24), P(-260, -24)], '#e9e2d0', { w: 1 });
  for (let k = 0; k < 6; k++) { const cx = -210 + k * 84; shape([P(cx - 20, -24), P(cx + 20, -24), P(cx + 20, -260), P(cx - 20, -260)], '#f4efe2', { w: 0.8 }); for (let j = -1; j <= 1; j++) L(P(cx + j * 9, -30), P(cx + j * 9, -255), { w: 0.3, color: 'rgba(0,0,0,0.2)' }); }
  shape([P(-280, -260), P(280, -260), P(280, -290), P(-280, -290)], '#e9e2d0', { w: 1 }); shape([P(-280, -290), P(0, -380), P(280, -290)], '#e9e2d0', { w: 1 }); }
export function skull(x, y, s, hi = 0) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s);
  shape([[-200, 60], [-230, -60], [-160, -190], [0, -230], [160, -190], [230, -60], [200, 60], [120, 150], [60, 200], [-60, 200], [-120, 150]], '#efe6d2', { w: 1.2, smooth: true }); shade([[40, -230], [160, -190], [230, -60], [200, 60], [120, 150], [60, 200], [40, 200]], 'rgba(0,0,0,0.08)');
  for (const sx of [-1, 1]) E(sx * 160, -10, 30, 22, '#5a4a3a', { w: 0.8 });
  E(0, -60, 90, 80, '#3a2e24', { w: 1.2 }); if (hi > 0) { c.save(); c.globalAlpha = hi; c.lineWidth = 10; c.strokeStyle = '#e2483d'; c.beginPath(); c.ellipse(0, -60, 120, 110, 0, 0, TAU); c.stroke(); c.restore(); }
  for (const sx of [-1, 1]) { shape([[sx * 70, 160], [sx * 100, 160], [sx * 90, 300], [sx * 78, 300]], '#f4efe2', { w: 0.8 }); } c.restore(); }
export function elephant(x, y, s, t) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); const st = Math.sin(t * 6) * 6;
  for (const [lx, ph] of [[-50, 0], [-20, 1], [40, 1], [70, 0]]) shape([[lx - 14, -40], [lx + 14, -40], [lx + 14 + (ph ? st : -st) * 0.3, 0], [lx - 14 + (ph ? st : -st) * 0.3, 0]], '#9aa0a8', { w: 0.8 });
  E(10, -80, 90, 60, '#a8aeb6', { w: 1 }); E(100, -110, 48, 44, '#a8aeb6', { w: 1 }); E(80, -112, 28, 34, '#9aa0a8', { w: 0.7 });
  curve([[140, -100], [160, -60], [150, -20], [165, -8]], { w: 3.2, color: INK }); curve([[140, -100], [160, -60], [150, -20], [165, -8]], { w: 2.4, color: '#a8aeb6' }); E(116, -120, 5, 6, INK, { stroke: null }); c.restore(); }
export function ape(x, y, s, o = {}) { const c = G.ctx, t = G.t; c.save(); c.translate(x, y); c.scale((o.f ?? 1) * s, s); const sc0 = G.sc; G.sc = s; const FUR = '#b86a3a', SK = '#e9c9a6';
  const br = Math.sin(t * 2) * 3;
  for (const lx of [-40, 40]) shape([[lx - 34, -150], [lx + 34, -150], [lx + 30, 0], [lx - 30, 0]], FUR, { w: 1 }); for (const lx of [-40, 40]) E(lx + 10, -4, 40, 14, '#6b3a20', { w: 0.8 });
  const arm = (sx, a) => { c.save(); c.translate(sx, -380); c.rotate(a); shape([[-30, 0], [30, 0], [26, 300], [-26, 300]], FUR, { w: 1 }); E(0, 310, 34, 26, '#6b3a20', { w: 0.8 }); c.restore(); };
  arm(-110, 0.15 + (o.wave ? Math.sin(t * 6) * 0.3 : 0));
  shape([[-120, -150], [-130, -380], [-60, -450], [60, -450], [130, -380], [120, -150]], FUR, { w: 1, smooth: true }); E(0, -260 + br, 70, 90, '#d49a6a', { stroke: null });
  arm(110, -0.15);
  E(0, -500, 90, 82, FUR, { w: 1 }); E(-6, -470, 66, 52, SK, { w: 0.8 }); E(0, -540, 60, 22, '#a05a30', { stroke: null });
  for (const ex of [-26, 26]) { E(ex, -505, 9, 11, INK, { stroke: null }); E(ex + 3, -509, 3, 3, '#fff', { stroke: null }); } E(-6, -470, 22, 10, '#c9a080', { w: 0.6 }); for (const nx of [-14, 2]) E(nx, -470, 4, 4, INK, { stroke: null });
  if (o.happy) arc(-6, -455, 22, 0.2 * Math.PI, 0.8 * Math.PI, { w: 1 }); else L([-26, -440], [14, -440], { w: 1 });
  G.sc = sc0; c.restore(); }
export function tooth(x, y, s) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-60, -40], [-50, -70], [-20, -60], [0, -76], [24, -60], [50, -70], [60, -40], [56, 10], [40, 70], [20, 20], [-20, 20], [-40, 70], [-56, 10]], '#f6f0e0', { w: 1.1, smooth: true }); shade([[10, -70], [50, -70], [60, -40], [56, 10], [40, 70], [20, 20], [10, 20]], 'rgba(0,0,0,0.1)'); c.restore(); }
export function jaw(x, y, s) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(-120, -60); c.quadraticCurveTo(-130, 90, 0, 110); c.quadraticCurveTo(130, 90, 120, -60); c.lineTo(80, -60); c.quadraticCurveTo(90, 50, 0, 64); c.quadraticCurveTo(-90, 50, -80, -60); c.closePath(); c.fillStyle = '#e8dcc0'; c.fill(); c.lineWidth = 5 / G.camz; c.strokeStyle = INK; c.stroke();
  for (let k = 0; k < 7; k++) { const a = Math.PI * (0.05 + k / 6 * 0.9), tx = Math.cos(a) * 100, ty = Math.sin(a) * 80 - 10; E(tx, ty, 13, 11, '#faf5e8', { w: 0.6 }); } c.restore(); }
export function shop(t) { const c = G.ctx; let g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#6b4a34'); g.addColorStop(1, '#4a3424'); c.fillStyle = g; c.fillRect(-600, -600, W + 1200, H + 1200);
  for (let r = 0; r < 3; r++) { shape([[-100, 220 + r * 190], [W + 100, 220 + r * 190], [W + 100, 240 + r * 190], [-100, 240 + r * 190]], '#8a5a3c', { w: 0.8 });
    for (let k = 0; k < 11; k++) { const x = 90 + k * 175, y = 220 + r * 190; shape([[x - 50, y], [x + 50, y], [x + 46, y - 120], [x - 46, y - 120]], ['#c9a46a', '#a8c4b0', '#d9b48a'][(k + r) % 3], { w: 0.8 }); E(x, y - 124, 50, 12, '#7a5233', { w: 0.6 });
      shape([[x - 30, y - 90], [x + 30, y - 90], [x + 30, y - 40], [x - 30, y - 40]], '#f4ead0', { w: 0.5 }); text(c, ['竜骨', '薬', '漢方'][(k * 7 + r) % 3], x, y - 64, { size: 22, color: '#b8322c', ow: 0 }); } }
  shape([[-100, 820], [W + 100, 820], [W + 100, H + 100], [-100, H + 100]], '#7a5233', { w: 1 }); L([-100, 850], [W + 100, 850], { w: 0.6, color: '#5a3d26' }); }
export function forest(t, o = {}) { const c = G.ctx; let g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#bfe3c8'); g.addColorStop(1, '#e8f4dc'); c.fillStyle = g; c.fillRect(-600, -600, W + 1200, 1600);
  for (let k = 0; k < 40; k++) { const x = -300 + k * 70 + (k % 3) * 20, h = 900 + (k % 5) * 80, col = ['#7fb06a', '#6a9a58', '#8fc07a'][k % 3]; shape([[x - 9, 880], [x + 9, 880], [x + 7, 880 - h], [x - 7, 880 - h]], col, { w: 0.5 }); for (let j = 1; j < 8; j++) L([x - 9, 880 - j * 120], [x + 9, 880 - j * 120], { w: 0.4, color: 'rgba(0,0,0,0.25)' });
    for (let j = 0; j < 3; j++) E(x + 30 * (j % 2 ? 1 : -1), 880 - h + 120 + j * 160 + Math.sin(t + k) * 4, 34, 9, col, { w: 0.4, rot: j % 2 ? 0.4 : -0.4 }); }
  g = c.createLinearGradient(0, 860, 0, H); g.addColorStop(0, '#9ac07a'); g.addColorStop(1, '#86b06a'); c.fillStyle = g; c.fillRect(-600, 860, W + 1200, 900); L([-600, 862], [W + 600, 862], { w: 0.8 }); }
export function cube(x, y, a, col, o = {}) { const c = G.ctx, dx = a * 0.5, dy = a * 0.3; shape([[x, y], [x + a, y], [x + a, y - a], [x, y - a]], col, { w: 1 }); shape([[x, y - a], [x + a, y - a], [x + a + dx, y - a - dy], [x + dx, y - a - dy]], 'rgba(255,255,255,0.5)', { w: 1 }); shape([[x + a, y], [x + a + dx, y - dy], [x + a + dx, y - a - dy], [x + a, y - a]], 'rgba(0,0,0,0.18)', { w: 1 });
  if (o.grid) { const n = o.grid; for (let k = 1; k < n; k++) { L([x + a * k / n, y], [x + a * k / n, y - a], { w: 0.4 }); L([x, y - a * k / n], [x + a, y - a * k / n], { w: 0.4 }); L([x + a * k / n, y - a], [x + a * k / n + dx, y - a - dy], { w: 0.4 }); L([x + a, y - a * k / n], [x + a + dx, y - a * k / n - dy], { w: 0.4 }); } } }
export function bone(x, y, len, w, ang, crack = 0) { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(ang); shape([[-w / 2, 0], [w / 2, 0], [w / 2, -len], [-w / 2, -len]], '#f4efe2', { w: 1 }); for (const yy of [0, -len]) { E(-w * 0.45, yy, w * 0.5, w * 0.45, '#f4efe2', { w: 1 }); E(w * 0.45, yy, w * 0.5, w * 0.45, '#f4efe2', { w: 1 }); }
  shape([[-w / 2 + 3, -4], [w / 2 - 3, -4], [w / 2 - 3, -len + 4], [-w / 2 + 3, -len + 4]], '#f4efe2', { stroke: null });
  if (crack > 0) { const m = -len / 2; c.beginPath(); c.moveTo(-w / 2, m); for (let k = 1; k <= 5; k++) c.lineTo(-w / 2 + w * k / 5 * crack, m + (k % 2 ? -12 : 12)); c.lineWidth = 4; c.strokeStyle = INK; c.stroke(); } c.restore(); }
export function statue(x, y, s) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); const ST = '#b8b4aa';
  E(-300, -40, 60, 55, ST, { w: 1 }); shape([[-250, -80], [180, -70], [190, 0], [-250, 0]], ST, { w: 1, smooth: true }); for (const yy of [-50, -20]) shape([[150, yy - 14], [330, yy - 10], [330, yy + 12], [150, yy + 14]], ST, { w: 1 });
  shape([[-200, -70], [-60, -66], [-60, -56], [-200, -58]], ST, { w: 0.6 }); for (const ex of [-318, -290]) L([ex - 8, -50], [ex + 8, -50], { w: 0.8 }); L([-310, -22], [-290, -22], { w: 0.8 }); c.restore(); }
export function phone(x, y, s, t, fake) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-150, -280], [150, -280], [150, 280], [-150, 280]], '#2a2a30', { w: 1.2 }); shape([[-130, -240], [130, -240], [130, 220], [-130, 220]], '#d8cbb0', { w: 0.6 });
  for (let k = 0; k < 5; k++) E(-60 + k * 40, 140 - (k % 2) * 10, 20, 8, '#8a7a6a', { stroke: null }); E(0, 20, 70, 26, '#f4efe2', { w: 0.6 }); shape([[-14, 20], [14, 20], [10, -150], [-10, -150]], '#f4efe2', { w: 0.6 }); E(0, -170, 30, 30, '#f4efe2', { w: 0.6 });
  for (let k = 0; k < 3; k++) E(-90 + k * 15, 160, 6, 14, '#5a7a9a', { stroke: null }); if (fake) { c.save(); c.rotate(-0.25); c.globalAlpha = Math.min(1, fake); shape([[-120, -50], [120, -50], [120, 50], [-120, 50]], null, { w: 2, color: '#e2483d', stroke: '#e2483d' }); text(c, '合成', 0, 0, { size: 70, color: '#e2483d', ow: 0 }); c.restore(); } c.restore(); }
export function ruler(x, y0, pxPerCm, max) { for (let cm = 0; cm <= max; cm += 50) { const y = y0 - cm * pxPerCm; L([x - 20, y], [W - 60, y], { w: 0.3, color: 'rgba(80,60,30,0.35)' }); text(G.ctx, `${cm}`, x - 60, y, { size: 30, color: '#6a5a3a', ow: 0 }); } L([x, y0], [x, y0 - max * pxPerCm], { w: 1 }); }
