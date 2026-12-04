// ヤマタノオロチ用：背景（出雲の谷・夜・説明用の紙）、オロチ、小道具
import { G, INK, TAU, clamp, lerp, shape, E, L, curve, arc, sparkle, text } from '../urashima2/toon.mjs';
const W = 1920, H = 1080;
const shade = (pts, col = 'rgba(0,0,0,0.14)') => shape(pts, col, { stroke: null });
const hash = k => { const x = Math.sin(k * 127.1) * 43758.5453; return x - Math.floor(x); };
export const RIVERY = x => 704 + x * 0.022 + Math.sin(x / 170) * 9; // 川の中心y（奥を横に流れる）
const RHW = x => 22 + (x + 600) * 0.008;
function cedar(x, y, s, col = '#2f6e45') { shape([[x, y - 120 * s], [x + 34 * s, y - 40 * s], [x + 20 * s, y - 40 * s], [x + 44 * s, y], [x - 44 * s, y], [x - 20 * s, y - 40 * s], [x - 34 * s, y - 40 * s]], col, { w: 0.8 }); shade([[x, y - 120 * s], [x + 34 * s, y - 40 * s], [x + 20 * s, y - 40 * s], [x + 44 * s, y], [x + 4 * s, y]], 'rgba(0,0,0,0.15)'); L([x, y], [x, y + 14 * s], { w: 0.8, color: '#6b4a2e' }); }
function mountains(y0, col, amp, seed, t) { const c = G.ctx; c.fillStyle = col; c.beginPath(); c.moveTo(-600, H + 600); for (let x = -600; x <= W + 600; x += 30) c.lineTo(x, y0 - amp * (0.5 + 0.5 * Math.sin(x / 260 + seed) * Math.sin(x / 140 + seed * 2))); c.lineTo(W + 600, H + 600); c.closePath(); c.fill(); }
export function minka(x, y, s = 1) { const P = (a, b) => [x + a * s, y + b * s];
  shape([P(-150, 0), P(150, 0), P(145, -130), P(-145, -130)], '#c9a57a', { w: 1 }); shade([P(50, 0), P(150, 0), P(145, -130), P(50, -130)]);
  shape([P(-40, 0), P(30, 0), P(30, -100), P(-40, -100)], '#4a3424', { w: 0.9 }); shape([P(60, -95), P(120, -95), P(120, -55), P(60, -55)], '#3b2b1e', { w: 0.8 });
  shape([P(-210, -115), P(-60, -290), P(60, -290), P(210, -115), P(170, -105), P(-170, -105)], '#cdb06a', { w: 1 }); shade([P(0, -290), P(60, -290), P(210, -115), P(170, -105), P(0, -105)], 'rgba(0,0,0,0.12)');
  for (let k = -6; k <= 6; k++) L(P(k * 30, -115), P(k * 9, -280), { w: 0.45, color: '#a88a48' }); L(P(-70, -292), P(70, -292), { w: 2.2, color: '#5a4a30' }); }
export function vat(x, y, s = 1, full = 1, glow = 0) { const P = (a, b) => [x + a * s, y + b * s];
  shape([P(-60, 0), P(60, 0), P(70, -80), P(-70, -80)], '#c49563', { w: 1 }); for (let k = -3; k <= 3; k++) L(P(k * 19, 0), P(k * 22, -80), { w: 0.4, color: '#9a6f45' });
  for (const yy of [-18, -62]) L(P(-66, yy), P(66, yy), { w: 1.2, color: '#5a4a3a' }); E(...P(0, -80), 70 * s, 16 * s, '#8a5a3c', { w: 1 }); if (full > 0) E(...P(0, -80), 60 * s, 12 * s, '#f4ead0', { stroke: null });
  if (glow) for (let k = 0; k < 3; k++) { const ph = (G.t * 0.8 + k / 3) % 1; G.ctx.save(); G.ctx.globalAlpha = (1 - ph) * 0.6; curve([P(-20 + k * 20, -95 - ph * 60), P(-10 + k * 20, -110 - ph * 60), P(-20 + k * 20, -125 - ph * 60)], { w: 0.8, color: '#ffffff' }); G.ctx.restore(); } }
export function fence(gx, y, n, open, t) { // n個の門のある垣根
  const xs = gx; L([xs[0] - 160, y - 100], [xs.at(-1) + 160, y - 100], { w: 1.2, color: '#7a5233' }); L([xs[0] - 160, y - 40], [xs.at(-1) + 160, y - 40], { w: 1.2, color: '#7a5233' });
  for (let x = xs[0] - 160; x <= xs.at(-1) + 160; x += 26) { if (xs.some(g => Math.abs(x - g) < 52)) continue; shape([[x - 7, y], [x + 7, y], [x + 7, y - 120], [x, y - 132], [x - 7, y - 120]], '#b88a5a', { w: 0.6 }); }
  for (let i = 0; i < n; i++) { const g = xs[i]; for (const s of [-1, 1]) shape([[g + s * 56 - 9, y], [g + s * 56 + 9, y], [g + s * 56 + 9, y - 170], [g + s * 56 - 9, y - 170]], '#8a5a3c', { w: 0.8 }); shape([[g - 76, y - 170], [g + 76, y - 170], [g + 70, y - 184], [g - 70, y - 184]], '#6b4a2e', { w: 0.8 }); } }
export function valley(t, o = {}) { const c = G.ctx, tod = o.tod || 'day';
  const sk = { day: ['#9fd6ef', '#e9f6ee'], dawn: ['#f7c49a', '#fde9c9'], night: ['#0f1834', '#2b3866'], storm: ['#1a1830', '#3a2f48'] }[tod];
  let g = c.createLinearGradient(0, -300, 0, 640); g.addColorStop(0, sk[0]); g.addColorStop(1, sk[1]); c.fillStyle = g; c.fillRect(-600, -600, W + 1200, 1300);
  if (tod === 'night' || tod === 'storm') { for (let k = 0; k < 60; k++) { c.save(); c.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 1.5 + k)); E(hash(k) * W * 1.4 - 200, hash(k + 50) * 420 - 200, 2.2, 2.2, '#fff', { stroke: null }); c.restore(); }
    if (tod === 'night') { E(1560, 140, 60, 60, '#fff6d0', { stroke: null }); E(1585, 128, 52, 52, sk[0], { stroke: null }); } }
  else { for (const [cx, cy, sp, s] of [[200, 120, 6, 1], [900, 70, 4, 0.8], [1500, 160, 5, 1.1]]) { const x = ((cx + t * sp) % (W + 500)) - 200; for (const [a, b, r] of [[0, 0, 60], [55, -24, 50], [108, 0, 46]]) E(x + a * s, cy + b * s, r * s, r * 0.68 * s, '#ffffff', { stroke: null }); } }
  const dk = tod === 'night' ? 1 : tod === 'storm' ? 1 : 0, mc = (a, b) => dk ? b : a;
  mountains(470, mc('#9fc4c0', '#2a3a5a'), 170, 1, t); mountains(560, mc('#7fb08f', '#223250'), 150, 3, t); mountains(640, mc('#5e9a6c', '#1c2a44'), 120, 5, t);
  for (let k = 0; k < 22; k++) cedar(-100 + k * 100 + (k % 2) * 30, 640 + (k % 3) * 16, 0.55 + (k % 3) * 0.08, mc('#2f6e45', '#162238'));
  g = c.createLinearGradient(0, 640, 0, H); g.addColorStop(0, mc('#a5cf7a', '#2c3e3a')); g.addColorStop(1, mc('#8fc06a', '#24342f')); c.fillStyle = g; c.fillRect(-600, 640, W + 1200, H + 600);
  if (o.river !== false) { c.beginPath(); for (let x = -600; x <= W + 600; x += 20) c.lineTo(x, RIVERY(x) - RHW(x)); for (let x = W + 600; x >= -600; x -= 20) c.lineTo(x, RIVERY(x) + RHW(x)); c.closePath();
    c.fillStyle = o.redRiver ? '#b5584a' : mc('#5bb0dc', '#2a4c78'); c.fill(); c.lineWidth = 4; c.strokeStyle = INK; c.stroke();
    c.save(); c.globalAlpha = 0.25; c.beginPath(); for (let x = -600; x <= W + 600; x += 20) c.lineTo(x, RIVERY(x) + RHW(x) + 6); c.lineWidth = 8; c.strokeStyle = '#6b8a4a'; c.stroke(); c.restore();
    for (let k = 0; k < 22; k++) { const x = ((k * 113 - t * 50) % (W + 400) + W + 400) % (W + 400) - 200, y = RIVERY(x) + Math.sin(k * 2.3) * RHW(x) * 0.5; c.save(); c.globalAlpha = 0.75; curve([[x - 16, y], [x, y - 4], [x + 16, y]], { w: 0.5, color: '#ffffff' }); c.restore(); } }
  if (o.house) minka(o.house[0], o.house[1], o.house[2] ?? 1);
  for (const [x, y, s] of [[80, 960, 1.2], [460, 1040, 1], [1880, 980, 1.1], [700, 900, 0.8]]) for (const a of [-0.5, -0.2, 0.15, 0.45]) curve([[x, y], [x + Math.sin(a) * 16 * s, y - 18 * s], [x + Math.sin(a) * 26 * s, y - 34 * s]], { w: 0.7, color: mc('#4f8a3a', '#1c2c28') });
  for (const [x, y, s] of [[1040, 920, 0.7], [1760, 800, 0.9]]) { shape([[x - 70 * s, y], [x - 50 * s, y - 50 * s], [x + 20 * s, y - 64 * s], [x + 70 * s, y - 20 * s], [x + 74 * s, y]], mc('#a7a39a', '#3a4250'), { w: 0.9 }); }
  if (dk) { c.save(); c.globalAlpha = 0.25; c.fillStyle = '#0a1030'; c.fillRect(-600, 400, W + 1200, H + 600); c.restore(); }
}
export function rain(t, a = 1) { const c = G.ctx; c.save(); c.globalAlpha = 0.35 * a; for (let k = 0; k < 120; k++) { const x = (hash(k) * (W + 400) + t * 200) % (W + 400) - 200, y = (hash(k + 7) * H + t * 1400) % (H + 100) - 50; L([x, y], [x - 12, y + 40], { w: 0.4, color: '#cfe2ff' }); } c.restore(); }
export function lightning(t, every = 3.1) { const ph = t % every; if (ph > 0.18) return 0; const c = G.ctx, x0 = 300 + hash(Math.floor(t / every)) * 1300; c.save(); c.globalAlpha = 1 - ph / 0.18;
  c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(-600, -600, W + 1200, H + 1200); const pts = [[x0, -50]]; for (let k = 1; k < 8; k++) pts.push([pts[k - 1][0] + (hash(k + x0) - 0.5) * 120, k * 70]);
  c.beginPath(); c.moveTo(...pts[0]); for (const p of pts) c.lineTo(...p); c.lineWidth = 10; c.strokeStyle = '#fffbd0'; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#ffffff'; c.stroke(); c.restore(); return 1 - ph / 0.18; }
// ---------- オロチ ----------
const OC = '#5f7f4c', OB = '#d8c98a', OD = '#3f5a33';
function neck(a, b, ctl, w, col = OC) { const c = G.ctx; c.save(); c.lineCap = 'round'; c.beginPath(); c.moveTo(...a); c.quadraticCurveTo(...ctl, ...b);
  c.lineWidth = w + 10; c.strokeStyle = INK; c.stroke(); c.lineWidth = w; c.strokeStyle = col; c.stroke(); c.lineWidth = w * 0.35; c.strokeStyle = OB; c.globalAlpha = 0.7; c.setLineDash([w * 0.3, w * 0.25]); c.stroke(); c.restore(); }
export function ohead(x, y, ang, s, st = {}) { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s); const sc0 = G.sc; G.sc = s * sc0;
  const open = st.open ?? 0, t = G.t;
  if (st.tongue) { const fl = Math.sin(t * 18 + x) > 0 ? 1 : 0.4; L([80, 10], [80 + 50 * fl, 10], { w: 1, color: '#e2483d' }); L([80 + 50 * fl, 10], [92 + 54 * fl, 0], { w: 0.8, color: '#e2483d' }); L([80 + 50 * fl, 10], [92 + 54 * fl, 20], { w: 0.8, color: '#e2483d' }); }
  shape([[-50, -10], [-20, -44], [40, -42], [92, -14], [96, 6], [60, 22 + open * 30], [10, 30 + open * 10], [-44, 24]], st.drunk ? '#8a9f5c' : OC, { smooth: true, w: 1 });
  if (open > 0.05) { shape([[20, 10], [94, 4], [60, 20 + open * 28]], '#7a1f1a', { w: 0.7 }); for (const fx of [70, 84]) shape([[fx, 4], [fx + 5, 4], [fx + 2, 16]], '#fff', { w: 0.4 }); }
  L([30, 6], [92, 0], { w: 0.7 }); E(78, -16, 3, 2.5, INK, { stroke: null });
  for (let k = 0; k < 4; k++) arc(-20 + k * 20, -30, 10, Math.PI * 1.1, Math.PI * 1.9, { w: 0.4, color: OD });
  const ex = 28, ey = -22;
  if (st.dead) { L([ex - 10, ey - 10], [ex + 10, ey + 10], { w: 1.1 }); L([ex - 10, ey + 10], [ex + 10, ey - 10], { w: 1.1 }); }
  else if (st.sleep) arc(ex, ey, 10, 0.1 * Math.PI, 0.9 * Math.PI, { w: 1 });
  else if (st.drunk) { const c2 = G.ctx; c2.save(); c2.beginPath(); for (let k = 0; k < 40; k++) { const a = k * 0.45 + t * 6, r = k * 0.4; c2.lineTo(ex + Math.cos(a) * r, ey + Math.sin(a) * r); } c2.lineWidth = 2.2 / (G.sc * G.camz); c2.strokeStyle = INK; c2.stroke(); c2.restore(); }
  else { c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(ex, ey, 2, ex, ey, 40); g.addColorStop(0, 'rgba(255,60,40,0.8)'); g.addColorStop(1, 'rgba(255,60,40,0)'); c.fillStyle = g; c.fillRect(ex - 40, ey - 40, 80, 80); c.restore();
    E(ex, ey, 14, 13, '#ff3b2a', { w: 0.9 }); E(ex + 2, ey, 3.5, 10, INK, { stroke: null }); L([ex - 14, ey - 18], [ex + 18, ey - 10], { w: 1.2 }); }
  if (st.drunk || st.sleep) { c.save(); c.globalAlpha = 0.6; E(40, 4, 16, 9, '#ff6a7a', { stroke: null }); c.restore(); }
  G.sc = sc0; c.restore(); }
// state: {targets:[[x,y]...]|null, blend, drunk, sleep, dead, open, red}
const qpt = (a, c, b, u) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
export function orochi(x, y, s, st = {}) { const c = G.ctx, t = G.t; c.save(); c.translate(x, y); c.scale(s, s); const sc0 = G.sc; G.sc = s; const low = st.sleep || st.dead;
  // しっぽ：地面をはうように右へ
  for (let i = 0; i < 8; i++) { const wag = Math.sin(t * 1.6 + i * 0.8) * (low ? 6 : 22), a0 = [360, -10 + i * 7], b0 = [760 + i * 34, 70 + i * 6 + wag], c0 = [560 + i * 10, 90 + i * 4 - wag * 0.5];
    neck(a0, b0, c0, 24 - i, OC); E(b0[0], b0[1], 10, 8, OD, { w: 0.6 }); }
  const body = () => { c.beginPath(); c.ellipse(0, 0, 440, 180, 0, Math.PI, TAU); c.lineTo(440, 40); c.quadraticCurveTo(0, 90, -440, 40); c.closePath(); };
  body(); c.fillStyle = OC; c.fill(); c.save(); body(); c.clip(); c.fillStyle = st.red ? '#b5483a' : OB; c.fillRect(-460, 0, 920, 120);
  for (let k = 0; k < 30; k++) E(-400 + hash(k) * 800, -150 + hash(k + 3) * 140, 20 + hash(k + 5) * 20, 10, '#7fa35a', { stroke: null }); c.restore(); body(); c.lineWidth = 5 / (G.sc * G.camz) * Math.pow(G.camz, 0.45); c.strokeStyle = INK; c.stroke();
  for (let k = 0; k < 9; k++) cedar(-360 + k * 90, -150 - Math.sin(k / 8 * Math.PI) * 30 + (k % 2) * 10, 0.55 + (k % 3) * 0.1, '#2f5e3b');
  const bl = st.targets ? (st.blend ?? 1) : 0, order = [0, 7, 1, 6, 2, 5, 3, 4];
  for (const i of order) { const bx = -300 + i * 86, by = -140 - Math.sin(i / 7 * Math.PI) * 30, B0 = [bx, by];
    const th = Math.PI * (1.12 + i * 0.76 / 7) + Math.sin(t * 1.1 + i * 0.7) * 0.07, R = 430 + Math.sin(t * 1.6 + i * 1.3) * 18 + (i === 3 || i === 4 ? 40 : 0);
    const rest = [Math.cos(th) * R * 1.25, -120 + Math.sin(th) * R], restC = [bx + (rest[0] - bx) * 0.12, by + (rest[1] - by) * 0.9];
    let H0 = rest, C0 = restC;
    if (bl > 0) { const tg = st.targets[i], tc = [bx * 0.3 + tg[0] * 0.7, -230]; H0 = [lerp(rest[0], tg[0], bl), lerp(rest[1], tg[1], bl)]; C0 = [lerp(restC[0], tc[0], bl), lerp(restC[1], tc[1], bl)]; }
    neck(B0, H0, C0, 54, OC);
    const p2 = qpt(B0, C0, H0, 0.97), dx = H0[0] - p2[0], dy = H0[1] - p2[1], left = dx < 0;
    c.save(); c.translate(H0[0], H0[1]); if (left) c.scale(-1, 1); ohead(-20, 0, Math.atan2(dy, Math.abs(dx)), 1.15, { ...st, open: st.open ? (0.5 + 0.5 * Math.sin(t * 5 + i * 1.7)) * st.open : 0, tongue: !low && !st.drunk && bl === 0 }); c.restore(); }
  G.sc = sc0; c.restore(); }
// ---------- 説明用の紙 ----------
export function paper(t, title) { const c = G.ctx; c.fillStyle = '#efe3c4'; c.fillRect(-600, -600, W + 1200, H + 1200);
  c.save(); c.globalAlpha = 0.25; for (let x = 0; x < W; x += 60) L([x, 0], [x, H], { w: 0.3, color: '#b89a68' }); for (let y = 0; y < H; y += 60) L([0, y], [W, y], { w: 0.3, color: '#b89a68' }); c.restore();
  shape([[40, 40], [W - 40, 40], [W - 40, H - 40], [40, H - 40]], null, { w: 1.2, color: '#8a6a3a', stroke: '#8a6a3a' });
  if (title) { shape([[70, 70], [70 + title.length * 62 + 60, 70], [70 + title.length * 62 + 40, 160], [70, 160]], '#b8322c', { w: 1 }); text(c, title, 100 + title.length * 31, 116, { size: 58, color: '#ffffff', ow: 0 }); } }
export function iconOrochi(x, y, s, t) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); for (let i = 0; i < 8; i++) { const a = -Math.PI * 0.9 + i * Math.PI * 0.8 / 7, hx = Math.cos(a) * 170, hy = Math.sin(a) * 150 - 30 + Math.sin(t * 2 + i) * 6; neck([Math.cos(a) * 40, -20], [hx, hy], [Math.cos(a) * 90, Math.sin(a) * 60], 22); c.save(); c.translate(hx, hy); if (hx < 0) c.scale(-1, 1); ohead(0, 0, -0.5, 0.45, {}); c.restore(); }
  E(0, 0, 130, 50, OC, { w: 1 }); c.restore(); }
export function furnace(x, y, s, t) { const c = G.ctx, P = (a, b) => [x + a * s, y + b * s];
  shape([P(-180, 0), P(180, 0), P(150, -120), P(-150, -120)], '#a8744a', { w: 1 }); shade([P(40, 0), P(180, 0), P(150, -120), P(40, -120)]); for (let k = 0; k < 4; k++) L(P(-170 + k * 6, -30 * k), P(170 - k * 6, -30 * k), { w: 0.4, color: '#7a5233' });
  for (let k = 0; k < 7; k++) { const ph = (t * 1.6 + k / 7) % 1, fx = -110 + k * 36 + Math.sin(t * 5 + k) * 8; c.save(); c.globalAlpha = 1 - ph; shape([P(fx - 26, -120 - ph * 40), P(fx, -200 - ph * 120), P(fx + 26, -120 - ph * 40)], ['#ff6a3a', '#ffb23a', '#ffe05a'][k % 3], { w: 0.5, smooth: true }); c.restore(); }
  c.save(); c.globalCompositeOperation = 'lighter'; const g = c.createRadialGradient(x, y - 160 * s, 20, x, y - 160 * s, 360 * s); g.addColorStop(0, 'rgba(255,140,60,0.45)'); g.addColorStop(1, 'rgba(255,140,60,0)'); c.fillStyle = g; c.fillRect(x - 400 * s, y - 520 * s, 800 * s, 700 * s); c.restore(); }
export function sword(x, y, ang, s, glow = 0, chip = false) { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  if (glow) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = glow; for (let k = 0; k < 12; k++) { c.save(); c.rotate(k * TAU / 12 + G.t * 0.5); c.fillStyle = 'rgba(255,240,170,0.35)'; c.beginPath(); c.moveTo(0, -130); c.lineTo(-24, -560); c.lineTo(24, -560); c.closePath(); c.fill(); c.restore(); } c.restore(); }
  shape([[-9, 0], [9, 0], [9, -230], [0, -258], [-9, -230]], '#e8eef4', { w: 1 }); L([0, -10], [0, -240], { w: 0.4, color: '#9aa8b8' }); if (chip) shape([[9, -150], [1, -140], [9, -130]], '#2a2220', { stroke: null });
  shape([[-34, 0], [34, 0], [34, 12], [-34, 12]], '#c99a1e', { w: 0.8 }); shape([[-8, 12], [8, 12], [8, 80], [-8, 80]], '#5a3d26', { w: 0.8 }); for (let k = 0; k < 4; k++) L([-8, 22 + k * 15], [8, 30 + k * 15], { w: 0.4, color: '#c99a1e' }); c.restore(); }
export function chopsticks(x, y, a) { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(a); shape([[-60, -4], [60, -2], [60, 2], [-60, 0]], '#c49563', { w: 0.6 }); shape([[-58, 6], [62, 8], [62, 12], [-58, 10]], '#c49563', { w: 0.6 }); c.restore(); }
export function comb(x, y, s, a = 0) { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(a); c.scale(s, s); arc(0, 0, 40, Math.PI, TAU, { fill: '#d9443a', w: 1 }); shape([[-40, 0], [40, 0], [40, 10], [-40, 10]], '#d9443a', { w: 0.8 }); for (let k = -6; k <= 6; k++) L([k * 6, 10], [k * 6, 34], { w: 0.6, color: '#d9443a' }); E(0, -18, 7, 6, '#f6c945', { stroke: null }); c.restore(); }
export function rice(x, y, w, h, t, gold = 1) { const c = G.ctx; shape([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], '#9fbf6a', { w: 1 });
  for (let r = 0; r < h / 40; r++) for (let k = 0; k < w / 40; k++) { const px = x + 20 + k * 40, py = y + 30 + r * 40, sw = Math.sin(t * 2 + k * 0.5) * 4; curve([[px, py], [px + sw, py - 18], [px + sw * 1.5, py - 30]], { w: 0.6, color: '#3f7a2f' }); if (gold) E(px + sw * 1.5 + 4, py - 30, 5, 8, '#e8c04a', { w: 0.4, rot: 0.4 }); } }

export function shrine(x, y, s, t) { const P = (a, b) => [x + a * s, y + b * s];
  for (const k of [-1, 1]) for (let j = 0; j < 3; j++) cedarX(x + k * (330 + j * 90) * s, y - j * 10 * s, (1.3 - j * 0.15) * s);
  shape([P(-220, 0), P(220, 0), P(220, -150), P(-220, -150)], '#e9dcc0', { w: 1 }); shade([P(60, 0), P(220, 0), P(220, -150), P(60, -150)]);
  for (let k = -2; k <= 2; k++) shape([P(k * 90 - 8, 0), P(k * 90 + 8, 0), P(k * 90 + 8, -150), P(k * 90 - 8, -150)], '#8a6a4a', { w: 0.6 });
  shape([P(-290, -140), P(0, -270), P(290, -140), P(250, -130), P(-250, -130)], '#5a5a62', { w: 1 }); for (let k = -3; k <= 3; k++) L(P(k * 40, -262), P(k * 40 + (k > 0 ? 18 : k < 0 ? -18 : 0), -300), { w: 1.4, color: '#c99a1e' }); L(P(-130, -280), P(130, -280), { w: 1.6, color: '#5a5a62' });
  const tx = x - 520 * s; for (const k of [-1, 1]) shape([[tx + k * 110 * s - 12 * s, y + 40 * s], [tx + k * 110 * s + 12 * s, y + 40 * s], [tx + k * 100 * s + 10 * s, y - 230 * s], [tx + k * 100 * s - 10 * s, y - 230 * s]], '#e2483d', { w: 0.9 });
  shape([[tx - 170 * s, y - 250 * s], [tx + 170 * s, y - 250 * s], [tx + 150 * s, y - 225 * s], [tx - 150 * s, y - 225 * s]], '#2a2220', { w: 0.6 }); shape([[tx - 140 * s, y - 200 * s], [tx + 140 * s, y - 200 * s], [tx + 140 * s, y - 185 * s], [tx - 140 * s, y - 185 * s]], '#e2483d', { w: 0.6 }); }
function cedarX(x, y, s) { cedar(x, y, s, '#2f6e45'); }
export function mirror(x, y, s) { E(x, y, 50 * s, 50 * s, '#c99a1e', { w: 1 }); E(x, y, 38 * s, 38 * s, '#e8eef4', { w: 0.6 }); E(x - 12 * s, y - 12 * s, 10 * s, 6 * s, '#ffffff', { stroke: null, rot: -0.7 }); }
export function magatama(x, y, s) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.arc(0, -10, 34, Math.PI * 0.5, Math.PI * 2.1); c.quadraticCurveTo(10, 40, -30, 60); c.quadraticCurveTo(0, 30, 0, 24); c.closePath(); c.fillStyle = '#3fae7a'; c.fill(); c.lineWidth = 5 / (G.sc * G.camz); c.strokeStyle = INK; c.stroke(); E(4, -14, 9, 9, '#efe3c4', { w: 0.6 }); c.restore(); }
export function grassFire(t, k, cut) { const c = G.ctx; for (let i = 0; i < 40; i++) { const x = -100 + i * 52, h = 70 + (i % 3) * 20, bent = cut > 0 && Math.abs(x - 960) < cut * 900; c.save(); c.translate(x, 900); c.rotate(bent ? (x < 960 ? -1.2 : 1.2) * Math.min(1, cut * 2) : Math.sin(t * 2 + i) * 0.1);
    for (const a of [-0.2, 0, 0.2]) curve([[0, 0], [Math.sin(a) * h * 0.5, -h * 0.5], [Math.sin(a) * h, -h]], { w: 0.8, color: '#6f9a3a' }); c.restore(); }
  if (k > 0) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = 0.35 * k; const g = c.createLinearGradient(0, 600, 0, 920); g.addColorStop(0, 'rgba(255,120,40,0)'); g.addColorStop(1, 'rgba(255,120,40,1)'); c.fillStyle = g; c.fillRect(-600, 600, W + 1200, 320); c.restore();
    const flame = (x, hh, col, w) => { c.beginPath(); c.moveTo(x - w, 905); c.bezierCurveTo(x - w, 905 - hh * 0.5, x - w * 0.2, 905 - hh * 0.6, x + Math.sin(t * 7 + x) * w * 0.4, 905 - hh); c.bezierCurveTo(x + w * 0.2, 905 - hh * 0.6, x + w, 905 - hh * 0.5, x + w, 905); c.closePath(); c.fillStyle = col; c.fill(); };
    for (let i = 0; i < 30; i++) { if (cut > 0 && Math.abs(-100 + i * 72 - 960) < cut * 900) continue; const x = -100 + i * 72, hh = (110 + (i % 4) * 35 + Math.sin(t * 9 + i) * 18) * k; c.save(); c.globalAlpha = 0.95;
      flame(x, hh, '#ff5a2a', 34); flame(x, hh * 0.7, '#ffa52a', 22); flame(x, hh * 0.4, '#ffe45a', 12); c.restore(); } }
}
export function pin(x, y, label, k) { if (k <= 0) return; const c = G.ctx; c.save(); c.globalAlpha = Math.min(1, k * 2); c.translate(x, y - (1 - Math.min(1, k * 2)) * 40); shape([[0, 0], [-26, -50], [0, -78], [26, -50]], '#e2483d', { w: 1, smooth: true }); E(0, -52, 10, 10, '#fff', { stroke: null }); c.restore(); text(c, label, x, y + 46, { size: 46, color: '#2a2220', ow: 0, alpha: Math.min(1, k * 2) }); }
