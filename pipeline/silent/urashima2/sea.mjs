// 後半の背景：海の中・竜宮城（外・中）・変わった村・夕方の浜
import { G, INK, TAU, lerp, shape, E, L, curve, arc } from './toon.mjs';
import { fish } from './toon.mjs';
const W = 1920, H = 1080;
const shade = (pts, col = 'rgba(0,0,0,0.14)') => shape(pts, col, { stroke: null });
const hash = k => { const x = Math.sin(k * 127.1) * 43758.5453; return x - Math.floor(x); };
// ---------- 海の中 ----------
function seaweed(x, y, h, t, col = '#3f9a6a') { const pts = []; for (let k = 0; k <= 6; k++) pts.push([x + Math.sin(t * 1.6 + k * 0.8 + x) * k * 4, y - k * h / 6]);
  const c = G.ctx; c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(...pts[0]); for (const p of pts) c.lineTo(...p); c.lineWidth = 20; c.strokeStyle = INK; c.stroke(); c.lineWidth = 15; c.strokeStyle = col; c.stroke(); c.restore();
  for (let k = 1; k < 6; k += 2) E(pts[k][0] + 12, pts[k][1], 12, 6, col, { w: 0.6, rot: -0.5 }); }
function coral(x, y, s, col) { const c = G.ctx; const br = (x0, y0, a, len, d) => { if (d > 3) return; const x1 = x0 + Math.sin(a) * len, y1 = y0 - Math.cos(a) * len;
  c.save(); c.lineCap = 'round'; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.lineWidth = (16 - d * 3) * s + 4; c.strokeStyle = INK; c.stroke(); c.lineWidth = (16 - d * 3) * s; c.strokeStyle = col; c.stroke(); c.restore();
  br(x1, y1, a - 0.45, len * 0.72, d + 1); br(x1, y1, a + 0.5, len * 0.7, d + 1); }; br(x, y, 0, 60 * s, 0); }
function shellFish(x, y, s, col) { E(x, y, 26 * s, 12 * s, col, { w: 0.7 }); for (let k = -2; k <= 2; k++) L([x, y + 10 * s], [x + k * 10 * s, y - 8 * s], { w: 0.35, color: 'rgba(0,0,0,0.3)' }); }
export function bubbles(t, n = 18, area = [0, W, 0, H], sz = 1) { for (let k = 0; k < n; k++) { const sp = 60 + hash(k) * 80, ph = (t * sp / H + hash(k + 9)) % 1, x = area[0] + hash(k + 3) * (area[1] - area[0]) + Math.sin(t * 2 + k) * 10, y = area[3] - ph * (area[3] - area[2]);
  const r = (5 + hash(k + 5) * 10) * sz; E(x, y, r, r, 'rgba(255,255,255,0.25)', { w: 0.5, stroke: 'rgba(255,255,255,0.85)' }); E(x - r * 0.3, y - r * 0.3, r * 0.25, r * 0.25, '#ffffff', { stroke: null }); } }
export function farFish(t, y0, dir = 1, n = 9, col = 'rgba(30,70,120,0.35)') { const c = G.ctx; for (let k = 0; k < n; k++) { const x = ((k * 70 + t * 90 * dir) % (W + 600) + W + 600) % (W + 600) - 300, y = y0 + (k % 3) * 26 + Math.sin(t * 2 + k) * 6;
  c.save(); c.translate(x, y); c.scale(dir, 1); c.fillStyle = col; c.beginPath(); c.ellipse(0, 0, 16, 7, 0, 0, TAU); c.fill(); c.beginPath(); c.moveTo(-12, 0); c.lineTo(-26, -8); c.lineTo(-26, 8); c.closePath(); c.fill(); c.restore(); } }
export function underwater(t, o = {}) { const c = G.ctx; let g = c.createLinearGradient(0, -300, 0, H); g.addColorStop(0, '#7fd3ea'); g.addColorStop(0.45, '#2f8fc4'); g.addColorStop(1, '#14507f'); c.fillStyle = g; c.fillRect(-600, -600, W + 1200, H + 1200);
  c.save(); c.globalCompositeOperation = 'lighter'; for (let k = 0; k < 7; k++) { const x = 200 + k * 260 + Math.sin(t * 0.4 + k) * 40; c.globalAlpha = 0.05 + 0.04 * Math.sin(t * 0.8 + k * 1.3);
    c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 40, -300); c.lineTo(x + 40, -300); c.lineTo(x + 220, H); c.lineTo(x + 60, H); c.closePath(); c.fill(); } c.restore();
  if (o.surface !== false) { c.save(); c.globalAlpha = 0.5; for (let k = 0; k < 14; k++) curve([[k * 160 - 80 + Math.sin(t + k) * 10, -40], [k * 160 + Math.sin(t * 1.3 + k) * 10, -30], [k * 160 + 80, -40]], { w: 0.6, color: '#ffffff' }); c.restore(); }
  for (const [x, y, s] of [[-100, 860, 1.3], [500, 900, 1], [1300, 880, 1.2], [1900, 870, 1]]) shape([[x - 320 * s, H + 300], [x - 260 * s, y + 40], [x - 120 * s, y - 50 * s], [x + 60 * s, y - 70 * s], [x + 240 * s, y - 20 * s], [x + 330 * s, H + 300]], '#1f6a8a', { smooth: true, stroke: null });
  farFish(t, 260, 1, 10); farFish(t + 3, 420, -1, 7, 'rgba(30,70,120,0.25)');
  if (o.palace) palace(o.palace[0], o.palace[1], o.palace[2], t, true);
  const fl = o.floor ?? 900; c.fillStyle = '#e8d6a0'; c.beginPath(); c.moveTo(-600, H + 600); for (let x = -600; x <= W + 600; x += 40) c.lineTo(x, fl + Math.sin(x / 140) * 18); c.lineTo(W + 600, H + 600); c.closePath(); c.fill();
  c.fillStyle = 'rgba(0,0,0,0.08)'; c.beginPath(); c.moveTo(-600, H + 600); for (let x = -600; x <= W + 600; x += 40) c.lineTo(x, fl + 40 + Math.sin(x / 90) * 10); c.lineTo(W + 600, H + 600); c.closePath(); c.fill();
  c.save(); c.globalAlpha = 0.25; for (let k = 0; k < 10; k++) { const x = (k * 233 + t * 20) % W; curve([[x, fl + 60 + (k % 3) * 30], [x + 40, fl + 50 + (k % 3) * 30], [x + 80, fl + 60 + (k % 3) * 30]], { w: 0.6, color: '#ffffff' }); } c.restore();
  for (const [x, h, col] of [[80, 300, '#3f9a6a'], [150, 220, '#5fb070'], [700, 180, '#3f9a6a'], [1180, 250, '#5fb070'], [1760, 320, '#3f9a6a'], [1840, 230, '#5fb070']]) seaweed(x, fl + 30, h, t, col);
  coral(330, fl + 40, 1.1, '#ff7a8a'); coral(1500, fl + 50, 1.2, '#ff9f5a'); coral(960, fl + 60, 0.7, '#c58ae0'); coral(1680, fl + 60, 0.7, '#ff7a8a');
  shellFish(560, fl + 70, 1, '#f7d6e0'); shellFish(1380, fl + 90, 0.8, '#ffe2b0');
  for (const [x, y] of [[420, fl + 110], [1100, fl + 120]]) { const st = []; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5 + 0.3, rr = k % 2 ? 7 : 16; st.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } shape(st, '#f29a4a', { w: 0.6 }); }
  bubbles(t, 16);
}
// ---------- 竜宮城（外観） ----------
function roof(x, y, w, h, col = '#3fae9a') { shape([[x - w * 0.62, y], [x - w * 0.5, y - h * 0.2], [x - w * 0.35, y - h * 0.8], [x + w * 0.35, y - h * 0.8], [x + w * 0.5, y - h * 0.2], [x + w * 0.62, y], [x + w * 0.5, y + h * 0.06], [x - w * 0.5, y + h * 0.06]], col, { smooth: false, w: 1 });
  shade([[x, y - h * 0.8], [x + w * 0.35, y - h * 0.8], [x + w * 0.5, y - h * 0.2], [x + w * 0.62, y], [x + w * 0.5, y + h * 0.06], [x, y + h * 0.06]]);
  for (let k = -4; k <= 4; k++) L([x + k * w * 0.11, y + h * 0.02], [x + k * w * 0.075, y - h * 0.78], { w: 0.4, color: 'rgba(0,0,0,0.25)' });
  L([x - w * 0.37, y - h * 0.8], [x + w * 0.37, y - h * 0.8], { w: 1.4, color: '#f6c945' }); for (const s of [-1, 1]) E(x + s * w * 0.4, y - h * 0.86, 10, 14, '#f6c945', { w: 0.7 }); }
function hall(x, y, w, h, t) { shape([[x - w / 2, y], [x + w / 2, y], [x + w / 2, y - h], [x - w / 2, y - h]], '#fff4dc', { w: 1 }); shade([[x + w * 0.2, y], [x + w / 2, y], [x + w / 2, y - h], [x + w * 0.2, y - h]], 'rgba(0,0,0,0.08)');
  const n = Math.max(3, Math.round(w / 90)); for (let k = 0; k <= n; k++) { const px = x - w / 2 + k * w / n; shape([[px - 9, y], [px + 9, y], [px + 9, y - h], [px - 9, y - h]], '#e2483d', { w: 0.8 }); }
  for (let k = 0; k < n; k++) { const px = x - w / 2 + (k + 0.5) * w / n, gl = 0.6 + 0.4 * Math.sin(t * 2 + k); shape([[px - w / n * 0.3, y - h * 0.25], [px + w / n * 0.3, y - h * 0.25], [px + w / n * 0.3, y - h * 0.75], [px - w / n * 0.3, y - h * 0.75]], `rgba(255,214,110,${gl})`, { w: 0.6 }); }
  L([x - w / 2 - 10, y - h], [x + w / 2 + 10, y - h], { w: 1.4, color: '#b8322c' }); }
export function palace(x, y, s, t, far = false) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); if (far) c.globalAlpha = 1;
  c.save(); c.globalCompositeOperation = 'lighter'; const gl = c.createRadialGradient(0, -260, 50, 0, -260, 700); gl.addColorStop(0, 'rgba(255,230,150,0.45)'); gl.addColorStop(1, 'rgba(255,230,150,0)'); c.fillStyle = gl; c.fillRect(-800, -1000, 1600, 1100); c.restore();
  shape([[-520, 0], [520, 0], [470, -60], [-470, -60]], '#f2e2c0', { w: 1 }); for (let k = 0; k < 4; k++) L([-470 + k * 8, -15 * k], [470 - k * 8, -15 * k], { w: 0.5, color: '#c9b48a' });
  hall(-330, -60, 220, 150, t); roof(-330, -210, 300, 110); hall(330, -60, 220, 150, t + 1); roof(330, -210, 300, 110);
  hall(0, -60, 360, 210, t + 2); roof(0, -270, 520, 140); hall(0, -330, 220, 120, t + 3); roof(0, -450, 340, 120, '#36a08c'); hall(0, -490, 120, 70, t); roof(0, -560, 200, 90, '#36a08c');
  E(0, -655, 16, 16, '#f6c945', { w: 0.8 }); L([0, -640], [0, -600], { w: 1, color: '#c99a1e' });
  shape([[-80, -60], [80, -60], [80, -175], [-80, -175]], '#b8322c', { w: 1 }); arc(0, -60, 70, Math.PI, TAU, { fill: '#3a1f1a', w: 0.8 });
  for (const s2 of [-1, 1]) { const gx = s2 * 430; shape([[gx - 12, 0], [gx + 12, 0], [gx + 12, -260], [gx - 12, -260]], '#e2483d', { w: 0.9 }); }
  c.restore(); }
export function palaceOutside(t, o = {}) { underwater(t, { floor: 940, surface: false }); palace(o.x ?? 960, o.y ?? 930, o.s ?? 1.1, t);
  const c = G.ctx; for (let k = 0; k < 14; k++) { const a = t * 0.8 + k * 0.45, rr = 520 + (k % 4) * 60; c.save(); c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 4 + k * 2); const x = (o.x ?? 960) + Math.cos(a) * rr, y = (o.y ?? 930) - 380 + Math.sin(a) * rr * 0.4;
    const r = 10 + (k % 3) * 4; shape([[x, y - r], [x + r * 0.25, y - r * 0.25], [x + r, y], [x + r * 0.25, y + r * 0.25], [x, y + r], [x - r * 0.25, y + r * 0.25], [x - r, y], [x - r * 0.25, y - r * 0.25]], '#fff3a0', { w: 0.5 }); c.restore(); }
  bubbles(t + 5, 10); }
// ---------- 竜宮城（中） ----------
function lantern(x, y, t) { const sw = Math.sin(t * 1.2 + x) * 0.05; const c = G.ctx; c.save(); c.translate(x, y); c.rotate(sw); L([0, -200], [0, -40], { w: 0.6 });
  c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(0, 0, 10, 0, 0, 160); g.addColorStop(0, 'rgba(255,200,120,0.35)'); g.addColorStop(1, 'rgba(255,200,120,0)'); c.fillStyle = g; c.fillRect(-160, -160, 320, 320); c.restore();
  E(0, 0, 38, 48, '#ff6a4d', { w: 1 }); for (const k of [-16, 0, 16]) curve([[k * 1.3, -44], [k * 1.8, 0], [k * 1.3, 44]], { w: 0.4, color: 'rgba(0,0,0,0.3)' }); shape([[-18, -52], [18, -52], [18, -44], [-18, -44]], INK, { stroke: null }); shape([[-18, 44], [18, 44], [18, 52], [-18, 52]], INK, { stroke: null });
  for (const k of [-6, 0, 6]) L([k, 52], [k, 80], { w: 0.4, color: '#f6c945' }); c.restore(); }
export function feastTable(x, y, s = 1, t = 0) { const P = (a, b) => [x + a * s, y + b * s];
  shape([P(-230, 0), P(230, 0), P(210, -40), P(-210, -40)], '#b8322c', { w: 1 }); shape([P(-200, 0), P(-180, 0), P(-180, 60), P(-200, 60)], '#7a1f1a', { w: 0.7 }); shape([P(180, 0), P(200, 0), P(200, 60), P(180, 60)], '#7a1f1a', { w: 0.7 });
  E(...P(-120, -48), 62 * s, 16 * s, '#ffffff', { w: 0.8 }); fish(...P(-120, -62), 0.5 * s, 1, '#f07a6a');
  for (const [a, col] of [[10, '#e2483d'], [90, '#3a2a22']]) { E(...P(a, -50), 30 * s, 10 * s, col, { w: 0.7 }); E(...P(a, -58), 26 * s, 10 * s, '#fff3dc', { w: 0.6 }); }
  for (let k = 0; k < 4; k++) { E(...P(150 + (k % 2) * 30, -50 - Math.floor(k / 2) * 14), 14 * s, 8 * s, '#fff', { w: 0.6 }); E(...P(150 + (k % 2) * 30, -56 - Math.floor(k / 2) * 14), 12 * s, 5 * s, ['#ff8a6a', '#f6c945', '#ff8a6a', '#7fd36a'][k], { w: 0.4 }); }
  L(P(-30, -44), P(40, -70), { w: 0.6, color: '#7a5233' }); }
export function palaceIn(t, o = {}) { const c = G.ctx; let g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#f6d88a'); g.addColorStop(1, '#f2c66a'); c.fillStyle = g; c.fillRect(-600, -600, W + 1200, 1360);
  for (let r = 0; r < 6; r++) for (let k = 0; k < 14; k++) { const x = k * 160 - 80 + (r % 2) * 80, y = 120 + r * 100; arc(x, y, 50, Math.PI, TAU, { w: 0.5, color: 'rgba(190,130,40,0.5)' }); arc(x, y, 32, Math.PI, TAU, { w: 0.5, color: 'rgba(190,130,40,0.5)' }); }
  if (o.window) { const [wx, wy, wr] = o.window; c.save(); c.beginPath(); c.arc(wx, wy, wr, 0, TAU); c.clip(); c.translate(wx - W / 2 * 0.5, wy - H / 2 * 0.5); c.scale(0.5, 0.5); underwater(t, { floor: 1000 }); c.restore();
    arc(wx, wy, wr, 0, TAU, { w: 3.2, color: '#b8322c' }); arc(wx, wy, wr + 14, 0, TAU, { w: 1.2, color: '#7a1f1a' }); L([wx - wr, wy], [wx + wr, wy], { w: 1.2, color: '#b8322c' }); L([wx, wy - wr], [wx, wy + wr], { w: 1.2, color: '#b8322c' }); }
  shape([[-600, 0], [W + 600, 0], [W + 600, 60], [-600, 60]], '#b8322c', { w: 1 }); for (let k = 0; k < 30; k++) E(k * 80 - 40, 30, 12, 12, '#f6c945', { w: 0.5 });
  for (const x of o.pillars ?? [60, 560, 1360, 1860]) { shape([[x - 38, 60], [x + 38, 60], [x + 38, 760], [x - 38, 760]], '#e2483d', { w: 1 }); shade([[x + 8, 60], [x + 38, 60], [x + 38, 760], [x + 8, 760]]); shape([[x - 46, 730], [x + 46, 730], [x + 46, 770], [x - 46, 770]], '#f6c945', { w: 0.8 }); shape([[x - 46, 60], [x + 46, 60], [x + 46, 96], [x - 46, 96]], '#f6c945', { w: 0.8 }); }
  g = c.createLinearGradient(0, 760, 0, H); g.addColorStop(0, '#d9c77a'); g.addColorStop(1, '#c9b462'); c.fillStyle = g; c.fillRect(-600, 760, W + 1200, H + 600);
  L([-600, 760], [W + 600, 760], { w: 1 }); for (let k = -8; k <= 8; k++) L([W / 2 + k * 160, 760], [W / 2 + k * 420, H + 300], { w: 0.5, color: 'rgba(80,60,20,0.35)' }); for (const y of [850, 990]) L([-600, y], [W + 600, y], { w: 0.6, color: 'rgba(80,60,20,0.35)' });
  for (const x of o.lanterns ?? [310, 960, 1610]) lantern(x, 260 + Math.sin(x) * 20, t);
  bubbles(t, 7, [0, W, 0, 760], 0.8);
}
// ---------- 変わった村（瓦屋根の家・知らない人） ----------
function house2(x, y, s, col, t) { const P = (a, b) => [x + a * s, y + b * s];
  shape([P(-150, 0), P(150, 0), P(150, -150), P(-150, -150)], '#efe4cf', { w: 1 }); shade([P(60, 0), P(150, 0), P(150, -150), P(60, -150)]);
  for (let k = 0; k < 3; k++) shape([P(-130 + k * 90, -110), P(-70 + k * 90, -110), P(-70 + k * 90, -40), P(-130 + k * 90, -40)], '#8a6a4a', { w: 0.7 });
  for (let k = 0; k < 3; k++) for (let j = 1; j < 3; j++) L(P(-130 + k * 90 + j * 20, -110), P(-130 + k * 90 + j * 20, -40), { w: 0.35, color: '#efe4cf' });
  shape([P(-200, -140), P(-150, -210), P(150, -210), P(200, -140)], col, { w: 1 }); for (let k = 0; k < 8; k++) L(P(-180 + k * 50, -140), P(-150 + k * 42, -210), { w: 0.4, color: 'rgba(0,0,0,0.3)' });
  L(P(-160, -212), P(160, -212), { w: 1.2 }); }
export function newVillage(t, o = {}) { // 浜の背景に重ねる
  house2(1500, 800, 0.85, '#5a6478', t); house2(1800, 780, 0.7, '#6f5a4a', t); house2(1180, 770, 0.6, '#5a6478', t);
  const c = G.ctx; L([1000, 800], [1000, 630], { w: 1, color: '#7a5233' }); shape([[960, 640], [1040, 640], [1040, 700], [960, 700]], '#fff', { w: 0.8 }); L([1000, 650], [1000, 690], { w: 0.4 });
  for (const [x, y] of [[700, 815], [760, 822]]) { shape([[x - 30, y], [x + 30, y], [x + 26, y - 50], [x - 26, y - 50]], '#6b5440', { w: 0.8 }); E(x, y - 50, 26, 8, '#8a6f52', { w: 0.6 }); }
}
export const SKYDUSK = ['#f59a7a', '#fbd0a0'];
