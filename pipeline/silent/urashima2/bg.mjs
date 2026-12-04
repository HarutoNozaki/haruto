// 描き込んだ浜辺の背景（影つき・フラット）
import { G, INK, TAU, lerp, shape, E, L, curve, arc } from './toon.mjs';
const W = 1920, H = 1080;
const SKY = { dusk: ['#f2936e', '#fbd3a2'], dawn: ['#f7b98f', '#fde3c4'], day: ['#a9dcf0', '#e4f5fb'], morning: ['#b8e2f2', '#fff1d8'] };
const shade = (pts, col = 'rgba(0,0,0,0.14)') => shape(pts, col, { stroke: null });
function cloud(x, y, s) { for (const [a, b, r] of [[0, 0, 60], [55, -24, 50], [108, 0, 46], [52, 12, 56]]) E(x + a * s, y + b * s, r * s, r * 0.68 * s, '#ffffff', { stroke: null }); E(x + 52 * s, y + 18 * s, 120 * s, 22 * s, 'rgba(180,210,230,0.35)', { stroke: null }); }
function island(x, y, w, h, col) { shape([[x, y], [x + w * 0.15, y - h * 0.6], [x + w * 0.35, y - h], [x + w * 0.55, y - h * 0.75], [x + w * 0.75, y - h * 0.9], [x + w, y]], col, { smooth: true, stroke: null }); }
function sailboat(x, y, s, t) { const bob = Math.sin(t * 2) * 2; shape([[x - 40 * s, y + bob], [x + 40 * s, y + bob], [x + 28 * s, y + 14 * s + bob], [x - 28 * s, y + 14 * s + bob]], '#8a5a3c', { w: 0.6 }); L([x, y + bob], [x, y - 70 * s + bob], { w: 0.6 }); shape([[x + 3, y - 66 * s + bob], [x + 3, y - 6 * s + bob], [x + 42 * s, y - 10 * s + bob]], '#fffdf5', { w: 0.6 }); }
function pine(x, y, sz, lean = 1) { shape([[x - 14 * sz, y], [x + 14 * sz, y], [x + 22 * sz * lean, y - 120 * sz], [x + 4 * sz * lean, y - 230 * sz], [x - 12 * sz * lean, y - 228 * sz], [x + 4 * sz * lean, y - 120 * sz]], '#8a5a3c', { w: 1 });
  shade([[x + 2 * sz, y], [x + 14 * sz, y], [x + 22 * sz * lean, y - 120 * sz], [x + 10 * sz * lean, y - 118 * sz]]);
  for (const [a, b, w] of [[-80, -130, 110], [70, -180, 105], [-40, -245, 95], [30, -300, 75]]) { E(x + a * sz * lean, y + b * sz, w * sz, 34 * sz, '#4f9a5a', { w: 1 }); E(x + a * sz * lean + 10 * sz, y + b * sz + 12 * sz, w * 0.85 * sz, 16 * sz, 'rgba(0,0,0,0.15)', { stroke: null }); for (let k = -2; k <= 2; k++) L([x + a * sz * lean + k * 24 * sz, y + b * sz - 14 * sz], [x + a * sz * lean + k * 24 * sz + 5, y + b * sz + 4 * sz], { w: 0.5, color: '#2f6e3b' }); } }
function hut(x, y, s = 1, fishes = true) { const P = (a, b) => [x + a * s, y + b * s];
  shape([P(-125, 0), P(125, 0), P(120, -140), P(-120, -140)], '#c49563', { w: 1 }); for (let k = 0; k < 5; k++) L(P(-118, -24 - k * 26), P(118, -24 - k * 26), { w: 0.5, color: '#9a6f45' });
  shade([P(40, 0), P(125, 0), P(120, -140), P(40, -140)]);
  shape([P(-80, 0), P(-20, 0), P(-20, -100), P(-80, -100)], '#5a3d26', { w: 1 }); shape([P(-82, -100), P(-18, -100), P(-18, -62), P(-82, -62)], '#2f4f7a', { w: 0.8 }); L(P(-50, -100), P(-50, -62), { w: 0.6, color: '#fff' });
  shape([P(30, -95), P(90, -95), P(90, -55), P(30, -55)], '#3b2b1e', { w: 0.9 }); for (let k = 1; k < 4; k++) L(P(30 + k * 15, -95), P(30 + k * 15, -55), { w: 0.5, color: '#c49563' });
  shape([P(-185, -122), P(0, -285), P(185, -122), P(150, -112), P(-150, -112)], '#dcbc72', { w: 1 }); shade([P(0, -285), P(185, -122), P(150, -112), P(20, -112)], 'rgba(0,0,0,0.12)');
  for (let k = -5; k <= 5; k++) L(P(k * 30, -122), P(k * 14, -240), { w: 0.5, color: '#b0904a' }); for (let k = 0; k < 3; k++) curve([P(-150 + k * 25, -150 - k * 40), P(0, -160 - k * 40 - 8), P(150 - k * 25, -150 - k * 40)], { w: 0.5, color: '#b0904a' });
  if (fishes) { L(P(-110, -112), P(110, -112), { w: 0.5 }); for (let k = 0; k < 6; k++) { const fx = -90 + k * 36; L(P(fx, -112), P(fx, -100), { w: 0.4 }); E(...P(fx, -86), 6 * s, 14 * s, '#a9b8c4', { w: 0.6 }); } } }
function boat(x, y, s = 1) { const P = (a, b) => [x + a * s, y + b * s]; shape([P(-150, -40), P(160, -50), P(120, 0), P(-120, 0)], '#9a6a42', { w: 1 }); L(P(-140, -30), P(150, -38), { w: 0.6, color: '#6b4a2e' }); shade([P(-120, 0), P(120, 0), P(140, -25), P(-135, -20)]);
  L(P(-60, -45), P(-90, -120), { w: 0.8, color: '#7a5233' }); }
function netRack(x, y, s = 1) { const P = (a, b) => [x + a * s, y + b * s]; L(P(-100, 0), P(-100, -150), { w: 1.1, color: '#7a5233' }); L(P(100, 0), P(100, -150), { w: 1.1, color: '#7a5233' }); L(P(-110, -145), P(110, -145), { w: 1.0, color: '#7a5233' });
  const c = G.ctx; c.save(); c.globalAlpha = 0.7; for (let k = 0; k <= 8; k++) { L(P(-95 + k * 23.75, -145), P(-90 + k * 22.5, -40 + Math.sin(k) * 6), { w: 0.35, color: '#5a5a5a' }); } for (let k = 1; k <= 4; k++) curve([P(-96, -145 + k * 24), P(0, -138 + k * 26), P(96, -145 + k * 24)], { w: 0.35, color: '#5a5a5a' }); c.restore(); }
function rock(x, y, s = 1) { const P = (a, b) => [x + a * s, y + b * s]; shape([P(-80, 0), P(-70, -45), P(-20, -70), P(45, -60), P(80, -20), P(85, 0)], '#a7a39a', { w: 1 }); shade([P(10, 0), P(85, 0), P(80, -20), P(45, -60), P(20, -40)]); }
function crab(x, y, t) { const w = Math.sin(t * 12) * 4; for (const s of [-1, 1]) for (let k = 0; k < 3; k++) L([x + s * 10, y + 2 + k * 3], [x + s * (26 + k * 3), y + 10 + k * 4 + (k % 2 ? w : -w)], { w: 0.6 }); E(x, y, 20, 13, '#e2573f', { w: 0.9 });
  for (const s of [-1, 1]) { E(x + s * 26, y - 14, 9, 7, '#e2573f', { w: 0.8 }); L([x + s * 6, y - 10], [x + s * 6, y - 20], { w: 0.6 }); E(x + s * 6, y - 22, 3, 3, INK, { stroke: null }); } }
function star(x, y, r, rot) { const pts = []; for (let k = 0; k < 10; k++) { const a = rot + k * Math.PI / 5, rr = k % 2 ? r * 0.45 : r; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } shape(pts, '#f29a4a', { w: 0.7 }); }
function shell(x, y, s) { shape([[x - 12 * s, y], [x, y - 14 * s], [x + 12 * s, y]], '#f7e6e0', { w: 0.6 }); for (let k = -1; k <= 1; k++) L([x, y - 12 * s], [x + k * 7 * s, y], { w: 0.35, color: '#c9a7a0' }); }
function grass(x, y, s = 1) { for (const a of [-0.6, -0.3, 0, 0.3, 0.6]) curve([[x, y], [x + Math.sin(a) * 16 * s, y - 18 * s], [x + Math.sin(a) * 28 * s, y - 36 * s]], { w: 0.7, color: '#5c8f46' }); }
export function beach(t, o = {}) {
  const c = G.ctx, sk = SKY[o.tod || 'day']; let g = c.createLinearGradient(0, 0, 0, 525); g.addColorStop(0, sk[0]); g.addColorStop(1, sk[1]); c.fillStyle = g; c.fillRect(-500, -500, W + 1000, 1025);
  if (o.sun) { const [sx, sy] = o.sun; for (let k = 3; k > 0; k--) E(sx, sy, 70 + k * 26, 70 + k * 26, `rgba(255,240,180,${0.12})`, { stroke: null }); E(sx, sy, 66, 66, o.tod === 'dawn' ? '#ffd56e' : '#fff3a8', { stroke: null }); }
  for (const [cx, cy, sp, s] of [[260, 130, 8, 1], [1050, 90, 5, 0.8], [1640, 180, 7, 1.1], [700, 230, 3, 0.5], [1380, 260, 4, 0.45]]) cloud(((cx + t * sp) % (W + 500)) - 200, cy, s);
  for (let k = 0; k < 3; k++) { const bx = ((600 + k * 120 + t * 40) % (W + 400)) - 200; curve([[bx - 12, 330 + k * 20], [bx, 322 + k * 20 + Math.sin(t * 8 + k) * 3], [bx + 12, 330 + k * 20]], { w: 0.6 }); }
  island(-60, 524, 520, 46, '#9cbcb0'); island(1280, 524, 460, 70, '#8fb3a6'); island(1520, 524, 300, 40, '#a7c6ba');
  g = c.createLinearGradient(0, 522, 0, 750); g.addColorStop(0, '#3f8fc8'); g.addColorStop(1, '#79c6e4'); c.fillStyle = g; c.fillRect(-500, 522, W + 1000, 235);
  for (let k = 0; k < 5; k++) { c.fillStyle = 'rgba(255,255,255,0.12)'; c.fillRect(-500, 545 + k * 40, W + 1000, 6); }
  sailboat(((300 + t * 12) % (W + 300)) - 100, 538, 0.8, t);
  for (let k = 0; k < 26; k++) { const x = (k * 263) % W, y = 560 + (k * 47) % 170, a = 0.5 + 0.5 * Math.sin(t * 3 + k * 1.7); c.save(); c.globalAlpha = a; L([x - 10, y], [x + 10, y], { w: 0.6, color: '#ffffff' }); c.restore(); }
  for (let r = 0; r < 3; r++) for (let k = 0; k < 8; k++) { const xx = ((k * 290 + r * 140 + t * (16 + r * 8)) % (W + 400)) - 200, yy = 575 + r * 52; arc(xx, yy, 18 + r * 4, 1.15 * Math.PI, 1.85 * Math.PI, { w: 0.6, color: 'rgba(255,255,255,0.9)' }); }
  const sh = x => 745 + Math.sin(x / 95 + t * 1.5) * 10;
  c.fillStyle = '#e2c894'; c.beginPath(); c.moveTo(-500, H + 500); for (let x = -500; x <= W + 500; x += 40) c.lineTo(x, sh(x)); c.lineTo(W + 500, H + 500); c.closePath(); c.fill();
  c.fillStyle = '#f2ddab'; c.beginPath(); c.moveTo(-500, H + 500); for (let x = -500; x <= W + 500; x += 40) c.lineTo(x, sh(x) + 34 + Math.sin(x / 60) * 4); c.lineTo(W + 500, H + 500); c.closePath(); c.fill();
  c.beginPath(); for (let x = -500; x <= W + 500; x += 40) { const yy = sh(x) - 3; x > -500 ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.lineWidth = 12; c.strokeStyle = 'rgba(255,255,255,0.95)'; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#6fb0cc'; c.stroke();
  for (const [x, y] of [[300, 840], [900, 830], [1500, 850]]) curve([[x - 120, y], [x, y - 8], [x + 120, y]], { w: 0.5, color: '#d8bf88' });
  if (o.village === 'new') { } else { if (o.hut !== false) { hut(1650, 790, 1); hut(1930, 770, 0.8, false); } boat(470, 795, 0.75); netRack(900, 800, 0.9); }
  pine(230, 815, 0.85); pine(60, 800, 0.6, -1);
  rock(1860, 905, 0.9); rock(120, 960, 0.6);
  if (o.rock) { const [rx, ry] = o.rock; shape([[rx - 150, ry + 10], [rx - 130, ry - 60], [rx - 40, ry - 95], [rx + 80, ry - 80], [rx + 150, ry - 20], [rx + 160, ry + 10]], '#a7a39a', { w: 1 }); shade([[rx + 20, ry + 10], [rx + 160, ry + 10], [rx + 150, ry - 20], [rx + 80, ry - 80], [rx + 50, ry - 40]]); }
  for (const [x, y, s] of [[420, 985, 1], [1400, 1025, 0.9], [980, 1050, 1.1], [1720, 965, 0.8]]) shell(x, y, s);
  star(620, 1010, 16, 0.3); star(1560, 1045, 13, 1.1);
  for (const [x, y, s] of [[60, 1010, 1.3], [350, 1060, 1], [1150, 1010, 0.9], [1880, 1040, 1.2], [640, 930, 0.8], [1520, 945, 0.9]]) grass(x, y, s);
  for (let k = 0; k < 6; k++) { E(500 + k * 45, 960 + (k % 2) * 16, 7, 4, 'rgba(160,120,70,0.25)', { stroke: null }); }
  crab(380 + Math.sin(t * 0.6) * 90, 1000, t);
}
