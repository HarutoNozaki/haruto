// もしも税金がなくなったら — 39 scenes (one per narration line).
import * as L from './lib2.mjs';
const { W, H, INK, LW, poly, line, circ, ell, rrect, text, clamp, lerp, ease, easeOut, easeBack, prog, guy, POSE, walkPose, CAST, envelope, sign, pop, bubble, thought, arrow, title,
  calendar, priceTag, coins, bill, flatBg, dotsBg, sky, clouds, cloud, skyline, ground, room, windowPane, flatRect, clock, bookshelf, desk, hairMessy, hairBob, hairShort, tree, lampPost, poleWires, shade } = L;

// beat time inside the current line: fraction of the spoken line
function beat(o, f) { return o.line.start + f * (o.line.end - o.line.start) - (o.t - o.u); }
const S = [];
const add = (draw, extra = {}) => S.push({ draw: (ctx, u, o) => { o.u = u; o.b = f => beat(o, f); draw(ctx, u, o); }, ...extra });

// ---------- shared pieces ----------
function street(ctx, u, { night = false, horizon = 640 } = {}) {
  if (night) { sky(ctx, u, '#1e2a4a', '#3b4a78', horizon); } else { sky(ctx, u, '#8fd0f2', '#e6f6fd', horizon); clouds(ctx, u, [120, 230, 90]); }
  if (night) { circ(ctx, 1640, 130, 46, '#fff2b0', { stroke: null }); circ(ctx, 1622, 118, 46, '#2a3658', { stroke: null }); ctx.fillStyle = '#ffffff'; for (let i = 0; i < 40; i++) { const tw = 0.5 + 0.5 * Math.sin(u * 3 + i); ctx.globalAlpha = tw; ctx.fillRect((i * 337) % W, (i * 89) % (horizon - 300), 3, 3); } ctx.globalAlpha = 1; }
  skyline(ctx, horizon, { night, scale: 0.85 }); poleWires(ctx, night); ground(ctx, horizon, night ? '#6a6f80' : '#efe6d4', night ? '#4a4f60' : '#cfc1a8');
  for (const x of [380, 1540]) tree(ctx, x, horizon + 12, 0.9); for (const x of [180, 1740]) lampPost(ctx, x, horizon + 60, 430, night);
}
function panel(ctx, x, y, w, h, bg, k = 1) {
  if (k <= 0) return false; ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-(x + w / 2), -(y + h / 2));
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); bg(ctx, x, y, w, h); return true;
}
function panelEnd(ctx, x, y, w, h) { ctx.restore(); rrect(ctx, x, y, w, h, 6, null, { w: 7 }); ctx.restore(); }
const bgOffice = (ctx, x, y, w, h) => { bgOffice0(ctx, x, y, w, h); rrect(ctx, x + 30, y + h * 0.6, w - 60, 26, 4, '#7a5232'); rrect(ctx, x + w - 110, y + h * 0.6 - 60, 70, 60, 4, '#3b3a39'); rrect(ctx, x + 50, y + h * 0.6 - 30, 80, 30, 3, '#ffffff'); };
const bgOffice0 = (ctx, x, y, w, h) => { flatRect(ctx, x, y, w, h, '#dfe9f3'); rrect(ctx, x + 30, y + 40, w - 60, h * 0.45, 4, '#9fd0ef'); for (let i = 0; i < 5; i++) rrect(ctx, x + 50 + i * (w - 100) / 5, y + 40 + h * 0.45 - (80 + (i * 37) % 90), 50, 80 + (i * 37) % 90, 2, '#6f93bb', { w: 3 }); flatRect(ctx, x, y + h * 0.72, w, h * 0.28, '#b98b62'); line(ctx, [x, y + h * 0.72], [x + w, y + h * 0.72]); };
const bgHospital = (ctx, x, y, w, h, night) => { bgHospital0(ctx, x, y, w, h, night); flatRect(ctx, x, y + h * 0.5, w, 8, night ? '#7b8bb0' : '#a9d8cc'); rrect(ctx, x + 30, y + h * 0.55, 160, 60, 6, '#ffffff'); poly(ctx, [[x + w - 160, y + 40], [x + w - 40, y + 40], [x + w - 30, y + h * 0.7], [x + w - 170, y + h * 0.7]], night ? '#6a7fb8' : '#bfe0f2'); line(ctx, [x + w - 170, y + 40], [x + w - 20, y + 40], { w: 6 }); };
const bgHospital0 = (ctx, x, y, w, h, night) => { flatRect(ctx, x, y, w, h, night ? '#40507a' : '#d8f0ea'); rrect(ctx, x + w / 2 - 45, y + 50, 90, 90, 6, '#ffffff'); poly(ctx, [[x + w / 2 - 12, y + 68], [x + w / 2 + 12, y + 68], [x + w / 2 + 12, y + 83], [x + w / 2 + 27, y + 83], [x + w / 2 + 27, y + 107], [x + w / 2 + 12, y + 107], [x + w / 2 + 12, y + 122], [x + w / 2 - 12, y + 122], [x + w / 2 - 12, y + 107], [x + w / 2 - 27, y + 107], [x + w / 2 - 27, y + 83], [x + w / 2 - 12, y + 83]], '#e0493b', { stroke: null }); flatRect(ctx, x, y + h * 0.72, w, h * 0.28, night ? '#5c6a8a' : '#e9efe9'); line(ctx, [x, y + h * 0.72], [x + w, y + h * 0.72]); };
const bgKonbini = (ctx, x, y, w, h) => { flatRect(ctx, x, y, w, h, '#fffaf0'); flatRect(ctx, x, y, w, 18, '#4cae5a'); flatRect(ctx, x, y + 18, w, 14, '#f08a3c'); flatRect(ctx, x, y + 32, w, 14, '#4f7cc9'); for (let r = 0; r < 3; r++) { rrect(ctx, x + 20, y + 140 + r * 100, w * 0.5, 12, 2, '#b9b9b9', { w: 3 }); for (let c = 0; c < 5; c++) rrect(ctx, x + 26 + c * (w * 0.5 - 12) / 5, y + 92 + r * 100, 30, 46, 3, ['#f2a65a', '#8fc27a', '#e88f8f', '#6fa8dc', '#ffd966'][(c + r) % 5], { w: 3 }); } flatRect(ctx, x, y + h * 0.75, w, h * 0.25, '#dcdcdc'); line(ctx, [x, y + h * 0.75], [x + w, y + h * 0.75]); };
const bgStadium = (ctx, x, y, w, h) => { bgStadium0(ctx, x, y, w, h); for (let i = 0; i < 60; i++) circ(ctx, x + (i * 37) % w, y + h * 0.32 + ((i * 13) % 4) * 22, 7, ['#e0493b', '#ffd23f', '#4f7cc9', '#ffffff'][i % 4], { stroke: null }); for (const lx of [x + 40, x + w - 40]) { rrect(ctx, lx - 5, y + 20, 10, h * 0.3, 2, '#8a8f9c'); rrect(ctx, lx - 30, y + 10, 60, 30, 4, '#fff7d6'); } };
const bgStadium0 = (ctx, x, y, w, h) => { flatRect(ctx, x, y, w, h * 0.5, '#8fd0f2'); for (let i = 0; i < 8; i++) flatRect(ctx, x + i * w / 8, y + h * 0.3, w / 8, h * 0.2, i % 2 ? '#9a9fb0' : '#aab0c0'); flatRect(ctx, x, y + h * 0.5, w, h * 0.5, '#5fb45a'); for (let i = 0; i < 6; i++) flatRect(ctx, x + i * w / 3, y + h * 0.5, w / 6, h * 0.5, '#6cc066'); rrect(ctx, x + w - 150, y + h * 0.38, 130, 80, 2, null, { w: 6, stroke: '#ffffff' }); };
function stage(ctx, o, list) { // list of [who, x, y, sc, opts]
  for (const [who, x, y, sc, opts = {}] of list) guy(ctx, who, x, y, sc, opts, o.t);
}
function confetti(ctx, u, n = 60, seed = 1) { const cols = ['#e0493b', '#ffd23f', '#4cae5a', '#4f7cc9', '#c58ad6']; for (let i = 0; i < n; i++) { const r = Math.sin(i * 91.7 + seed) * 43758.5; const fx = r - Math.floor(r); const x = (fx * W + Math.sin(u * 2 + i) * 30) % W; const y = ((i * 53 + u * (120 + (i % 5) * 30)) % (H + 100)) - 50; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 3 + i); ctx.fillStyle = cols[i % 5]; ctx.fillRect(-8, -4, 16, 8); ctx.restore(); } }
function sparkle(ctx, x, y, s = 1, col = '#ffd23f') { poly(ctx, [[x, y - 30 * s], [x + 8 * s, y - 8 * s], [x + 30 * s, y], [x + 8 * s, y + 8 * s], [x, y + 30 * s], [x - 8 * s, y + 8 * s], [x - 30 * s, y], [x - 8 * s, y - 8 * s]], col, { w: 3 }); }
function heart(ctx, x, y, s = 1, col = '#f06a7a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 18); ctx.bezierCurveTo(-40, -8, -22, -40, 0, -20); ctx.bezierCurveTo(22, -40, 40, -8, 0, 18); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
function stamp(ctx, x, y, label, k, col = '#e0493b', size = 54, rot = -0.15) { if (k <= 0) return; if (k < 0.35) L.cue('stamp', 0.0001 + (globalThis.__U - k * 0.3)); const s = lerp(1.8, 1, easeOut(k)); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); const w = label.length * size + 40; rrect(ctx, -w / 2, -size * 0.75, w, size * 1.5, 10, 'rgba(255,255,255,0.85)', { stroke: col, w: 7 }); text(ctx, label, 0, 2, { size, color: col, outline: null }); ctx.restore(); }
function scale(ctx, x, y, tiltA, lab1, lab2, w1 = null, w2 = null) {
  rrect(ctx, x - 90, y + 300, 180, 30, 8, '#b88a5a'); rrect(ctx, x - 14, y, 28, 300, 6, '#d9a54a'); circ(ctx, x, y, 22, '#d9a54a');
  const dx = Math.cos(tiltA) * 300, dy = Math.sin(tiltA) * 300; line(ctx, [x - dx, y - dy], [x + dx, y + dy], { w: 14 }); line(ctx, [x - dx, y - dy], [x + dx, y + dy], { w: 7, color: '#d9a54a' });
  for (const [sx, sy, lab, wfn] of [[x - dx, y - dy, lab1, w1], [x + dx, y + dy, lab2, w2]]) { line(ctx, [sx, sy], [sx - 80, sy + 150], { w: 3 }); line(ctx, [sx, sy], [sx + 80, sy + 150], { w: 3 }); poly(ctx, [[sx - 110, sy + 150], [sx + 110, sy + 150], [sx + 80, sy + 185], [sx - 80, sy + 185]], '#d9a54a'); if (wfn) wfn(ctx, sx, sy + 150); if (lab) text(ctx, lab, sx, sy + 235, { size: 44, color: '#ffffff', outline: INK, ow: 9 }); }
}
// world map
const CONT = {
  na: [[-165, 65], [-162, 70], [-140, 70], [-120, 72], [-95, 72], [-82, 69], [-75, 62], [-64, 60], [-56, 52], [-66, 45], [-70, 42], [-76, 35], [-80, 31], [-81, 25], [-84, 30], [-90, 29], [-97, 27], [-97, 21], [-91, 18], [-87, 15], [-83, 9], [-79, 8], [-86, 13], [-95, 16], [-105, 20], [-110, 24], [-117, 32], [-124, 40], [-125, 48], [-133, 56], [-150, 60], [-160, 58], [-166, 62]],
  gl: [[-55, 60], [-43, 60], [-22, 70], [-18, 80], [-60, 82], [-72, 77], [-58, 70]],
  sa: [[-79, 8], [-75, 11], [-62, 10], [-50, 2], [-35, -5], [-38, -13], [-48, -25], [-57, -34], [-64, -42], [-68, -52], [-73, -52], [-74, -40], [-71, -25], [-70, -18], [-76, -14], [-81, -5], [-80, 1]],
  eura: [[-10, 36], [-9, 43], [-2, 44], [-4, 48], [2, 51], [8, 54], [10, 58], [5, 62], [15, 69], [30, 71], [50, 69], [70, 73], [100, 77], [130, 72], [160, 70], [180, 67], [170, 60], [160, 58], [156, 51], [141, 47], [135, 43], [129, 35], [122, 30], [120, 23], [109, 21], [106, 10], [100, 13], [99, 8], [103, 1], [98, 8], [97, 16], [92, 21], [88, 22], [80, 15], [77, 8], [73, 20], [67, 25], [58, 25], [56, 22], [52, 17], [43, 13], [35, 28], [36, 36], [28, 37], [26, 40], [23, 36], [20, 40], [16, 38], [18, 45], [12, 44], [8, 44], [3, 43], [-5, 36]],
  af: [[-17, 21], [-17, 14], [-12, 7], [-5, 5], [5, 5], [9, 4], [10, -2], [13, -10], [12, -17], [15, -27], [18, -34], [25, -34], [32, -28], [35, -22], [40, -15], [40, -5], [43, 0], [51, 11], [43, 12], [37, 18], [32, 31], [20, 32], [10, 37], [-5, 36], [-10, 30]],
  au: [[114, -22], [122, -17], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [150, -37], [140, -38], [132, -32], [118, -35], [115, -33]],
  jp: [[130, 31], [132, 34], [135, 34.5], [140, 36], [141, 41], [142, 45], [145, 44], [141.5, 39], [141, 35], [137, 34.5], [132, 33]],
  uk: [[-5, 50], [1, 51], [0, 53], [-3, 56], [-5, 58], [-6, 55]],
  bor: [[109, 2], [117, 7], [119, 0], [115, -4], [110, -2]],
  mad: [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]],
  nz: [[172, -35], [178, -38], [174, -42], [168, -46], [171, -42]],
};
export const MP = (lon, lat) => [140 + (lon + 180) / 360 * 1640, 110 + (80 - lat) / 140 * 760];
const CITY = { tokyo: [139.7, 35.7], ny: [-74, 40.7], london: [0, 51.5], sea: [100.5, 13.7], afr: [36.8, -1.3], sam: [-77, -12], ind: [77, 28.6] };
const LANDC = { na: '#a6d68c', gl: '#e8f3f7', sa: '#8fcc7c', eura: '#b4da8e', af: '#d9c77a', au: '#e0b77a', jp: '#a6d68c', uk: '#a6d68c', bor: '#8fcc7c', mad: '#8fcc7c', nz: '#a6d68c' };
function worldMap(ctx, colors = {}, u = 0) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5fb3e0'); g.addColorStop(1, '#8fd0ee'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.setLineDash([10, 12]); for (let lat = 60; lat >= -40; lat -= 20) { const y = MP(0, lat)[1]; line(ctx, [0, y], [W, y], { color: 'rgba(255,255,255,0.35)', w: 2 }); } for (let lon = -150; lon <= 180; lon += 30) { const x = MP(lon, 0)[0]; line(ctx, [x, 0], [x, H], { color: 'rgba(255,255,255,0.25)', w: 2 }); } ctx.restore();
  for (let i = 0; i < 22; i++) { const x = (i * 293 + u * 10) % W, y = 150 + (i * 131) % 820; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 12, y - 10, x + 24, y); ctx.quadraticCurveTo(x + 36, y + 10, x + 48, y); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.stroke(); }
  for (const [k, pts] of Object.entries(CONT)) { const P = pts.map(p => MP(...p)); poly(ctx, P.map(([x, y]) => [x + 8, y + 10]), 'rgba(30,70,110,0.25)', { stroke: null }); }
  for (const [k, pts] of Object.entries(CONT)) { const P = pts.map(p => MP(...p)); poly(ctx, P, colors[k] || LANDC[k], { w: 5 }); }
  // terrain icons
  for (const [lon, lat] of [[-110, 45], [-70, -20], [85, 32], [95, 30], [10, 46], [-105, 38]]) { const [x, y] = MP(lon, lat); poly(ctx, [[x - 26, y + 14], [x, y - 22], [x + 26, y + 14]], 'rgba(120,100,70,0.55)', { w: 3 }); poly(ctx, [[x - 8, y - 11], [x, y - 22], [x + 8, y - 11]], '#ffffff', { stroke: null }); }
  for (const [lon, lat] of [[-60, -5], [20, 0], [60, 58], [100, 60], [-90, 50], [25, 55]]) { const [x, y] = MP(lon, lat); circ(ctx, x, y - 12, 13, 'rgba(60,140,70,0.7)', { w: 3 }); line(ctx, [x, y], [x, y + 8], { w: 3 }); }
  // compass
  const cx = 230, cy = 900; circ(ctx, cx, cy, 64, 'rgba(255,255,255,0.85)', { w: 4 }); poly(ctx, [[cx, cy - 56], [cx + 14, cy], [cx, cy + 56], [cx - 14, cy]], '#e0493b', { w: 3 }); poly(ctx, [[cx, cy], [cx + 14, cy], [cx, cy + 56], [cx - 14, cy]], '#ffffff', { w: 3 }); text(ctx, 'N', cx, cy - 86, { size: 34 });
  clouds(ctx, u * 0.6, [200, 560, 330]);
}
function pin(ctx, gx, gy, label, k, col = '#e0493b') { if (k <= 0) return; const [x, y] = MP(gx, gy); const s = easeBack(k); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[0, 0], [-20, -36], [20, -36]], col); circ(ctx, 0, -44, 24, col); circ(ctx, 0, -44, 9, '#ffffff', { w: 3 }); ctx.restore(); if (label) text(ctx, label, x, y - 100, { size: 46, alpha: clamp(k * 2) }); }
function plane(ctx, x, y, rot, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -46, -10, 92, 20, 10, '#ffffff'); poly(ctx, [[-6, -6], [-24, -42], [-10, -42], [16, -6]], '#ffffff', { w: 4 }); poly(ctx, [[-6, 6], [-24, 42], [-10, 42], [16, 6]], '#ffffff', { w: 4 }); poly(ctx, [[-40, -6], [-52, -24], [-44, -24], [-30, -6]], '#e0493b', { w: 3 }); ctx.restore(); }
function arc(ctx, a, b, k, h = 160) { const pts = []; const n = 40; for (let i = 0; i <= n * k; i++) { const f = i / n; pts.push([lerp(a[0], b[0], f), lerp(a[1], b[1], f) - Math.sin(f * Math.PI) * h]); } if (pts.length > 1) { ctx.save(); ctx.setLineDash([16, 14]); poly(ctx, pts, null, { close: false, w: 5, stroke: '#ffffff' }); ctx.restore(); } return pts.at(-1); }
function box(ctx, x, y, s = 1, col = '#d9a54a') { rrect(ctx, x - 50 * s, y - 40 * s, 100 * s, 80 * s, 4, col, { w: 4 }); line(ctx, [x - 50 * s, y - 15 * s], [x + 50 * s, y - 15 * s], { w: 3 }); }
function bento(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -170, -100, 340, 200, 18, '#2b2a29'); rrect(ctx, -155, -86, 310, 172, 12, '#3b3a39', { stroke: null }); rrect(ctx, -145, -76, 150, 152, 10, '#ffffff', { w: 4 }); circ(ctx, -70, 0, 9, '#e0493b', { w: 3 }); ell(ctx, 75, -30, 60, 38, '#c97a3a', 0, { stroke: INK }); ell(ctx, 50, 40, 36, 28, '#ffd23f', 0, { stroke: INK }); ell(ctx, 115, 40, 26, 22, '#7fbf5a', 0, { stroke: INK }); ctx.restore(); }
function gear(ctx, x, y, r, rot, col) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const pts = []; for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, rr = i % 2 ? r : r * 1.18; pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); } poly(ctx, pts, col); circ(ctx, 0, 0, r * 0.35, '#ffffff'); ctx.restore(); }
function palm(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-10, 0], [10, 0], [22, -260], [8, -260]], '#a8754a'); for (const a of [-2.6, -2.0, -1.2, -0.5, 0.2]) { ctx.save(); ctx.translate(15, -260); ctx.rotate(a); poly(ctx, [[0, 0], [60, -30], [140, -10], [70, 10]], '#4cae5a'); ctx.restore(); } ctx.restore(); }
function walkers(ctx, o, list, opts = {}) { for (const [who, x, y, sc, f, ph] of list) guy(ctx, who, x, y, sc, { facing: f, pose: walkPose(o.t * 7 + ph), face: opts.face }, o.t); }
function door(ctx, x, y, w, h, col, label, { open = 0, labCol = INK } = {}) { rrect(ctx, x - 16, y - 16, w + 32, h + 16, 8, '#ffffff'); rrect(ctx, x, y, w, h, 4, '#3b3a39'); poly(ctx, [[x, y], [x + w * (1 - open * 0.6), y + open * 20], [x + w * (1 - open * 0.6), y + h - open * 20], [x, y + h]], col); circ(ctx, x + w * (1 - open * 0.6) - 26, y + h / 2, 10, '#ffd23f'); sign(ctx, x + w / 2, y - 70, w + 80, 90, label, { size: 50, color: labCol }); }

// ---------- tax-episode props ----------
const RED = '#e0493b', BLUE = '#1f6fd1', YEL = '#ffde4a';
const KID1 = { top: '#ffd23f', bottom: '#4f7cc9', hair: L.hairShort('#3a2a1e'), collar: '#ffffff' };
const KID2 = { top: '#f2a7b8', bottom: '#c58ad6', hair: L.hairBob('#5a3a26'), collar: '#ffffff' };
const GUARD = { top: '#2f3e66', bottom: '#2f3e66', hair: L.cap('#2f3e66'), collar: '#ffd23f' };
function taxCard(ctx, x, y, label, col, k = 1, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); rrect(ctx, -170, -110, 340, 220, 18, '#ffffff', { w: 7 }); rrect(ctx, -170, -110, 340, 64, [18, 18, 0, 0], col, { w: 7 }); text(ctx, '税', 0, -76, { size: 44, color: '#fff', outline: null }); text(ctx, label, 0, 30, { size: 60, color: INK, outline: null }); ctx.restore(); }
function bigX(ctx, x, y, s, k) { if (k <= 0) return; const r = 120 * s * easeBack(k); line(ctx, [x - r, y - r], [x + r, y + r], { color: INK, w: 40 * s }); line(ctx, [x + r, y - r], [x - r, y + r], { color: INK, w: 40 * s }); line(ctx, [x - r, y - r], [x + r, y + r], { color: RED, w: 26 * s }); line(ctx, [x + r, y - r], [x - r, y + r], { color: RED, w: 26 * s }); }
function house(ctx, x, y, s = 1, wall = '#f6e3c4', roof = '#c86b5a', lit = true) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -170, -230, 340, 230, 4, wall); poly(ctx, [[-210, -220], [0, -380], [210, -220]], roof); rrect(ctx, 100, -360, 44, 90, 3, shadeS(roof));
  rrect(ctx, -40, -130, 80, 130, 4, '#9c6a40'); circ(ctx, 24, -64, 6, YEL);
  for (const wx of [-130, 70]) { rrect(ctx, wx, -190, 64, 60, 3, lit ? '#ffe9a8' : '#5c6788'); line(ctx, [wx + 32, -190], [wx + 32, -130], { w: 3 }); }
  ctx.restore(); }
const shadeS = c => L.shade(c, -30);
function flames(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const [dx, h, c, ph] of [[-70, 220, '#e0493b', 0], [60, 250, '#e0493b', 1.3], [0, 300, '#f08a3c', 2.1], [-30, 200, '#ffd23f', 0.7], [40, 170, '#ffd23f', 2.8]]) { const hh = h * (1 + 0.12 * Math.sin(t * 9 + ph)); const sw = Math.sin(t * 6 + ph) * 18;
    poly(ctx, [[dx - 70, 0], [dx - 60, -hh * 0.45], [dx - 20 + sw, -hh * 0.7], [dx + sw, -hh], [dx + 25 + sw, -hh * 0.65], [dx + 60, -hh * 0.4], [dx + 70, 0]], c, { w: 5 }); }
  ctx.restore(); }
function smoke(ctx, x, y, t, n = 6) { for (let i = 0; i < n; i++) { const f = ((t * 0.35 + i / n) % 1); circ(ctx, x + Math.sin(i * 2 + t) * 40 + f * 120, y - f * 420, 40 + f * 70, `rgba(90,90,100,${0.55 * (1 - f)})`, { stroke: null }); } }
function vehicle(ctx, x, y, s, body, label, { siren = '#e0493b', t = 0, stripe = null } = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -230, -170, 360, 150, 10, body, { w: 6 }); rrect(ctx, 130, -130, 110, 110, [30, 10, 6, 6], body, { w: 6 }); rrect(ctx, 150, -116, 70, 50, 6, '#bfe3f6', { w: 4 });
  if (stripe) rrect(ctx, -230, -90, 470, 24, 0, stripe, { w: 4 });
  rrect(ctx, -40, -196, 80, 26, 8, Math.sin(t * 12) > 0 ? siren : '#ffd2cc', { w: 4 });
  text(ctx, label, -50, -115, { size: 52, color: body === '#ffffff' ? RED : '#ffffff', outline: body === '#ffffff' ? null : INK, ow: 8 });
  for (const wx of [-150, 150]) { circ(ctx, wx, -14, 44, '#3a3a3a', { w: 6 }); circ(ctx, wx, -14, 18, '#c9c9c9', { w: 4 }); }
  ctx.restore(); }
function phone(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -34, -64, 68, 128, 12, '#3b3a39'); rrect(ctx, -26, -52, 52, 96, 6, '#9fd0ef', { stroke: null }); ctx.restore(); }
function bag(ctx, x, y, s = 1, col = '#e8e3c8') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-60, 0], [-70, -60], [-40, -110], [-14, -120], [-24, -146], [0, -134], [24, -146], [14, -120], [40, -110], [70, -60], [60, 0]], col, { w: 5 }); ctx.restore(); }
function trafficLight(ctx, x, y, on, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -10, 0, 20, 420, 4, '#6b7280'); rrect(ctx, -120, -70, 240, 90, 18, '#4a5060');
  [['#4cae5a', -70], ['#ffd23f', 0], ['#e0493b', 70]].forEach(([c, dx], i) => { const lit = on > 0 && i === 2; circ(ctx, dx, -25, 28, on > 0 ? (lit ? c : L.shade(c, -90)) : '#2e3240', { w: 4 }); if (lit) circ(ctx, dx, -25, 46, 'rgba(255,120,100,0.25)', { stroke: null }); });
  ctx.restore(); }
function moneyBag(ctx, x, y, s = 1, label = '¥') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-30, -120], [30, -120], [16, -96], [70, -40], [80, 20], [50, 60], [-50, 60], [-80, 20], [-70, -40], [-16, -96]], '#d9b25a', { w: 6 }); line(ctx, [-26, -98], [26, -98], { w: 6 }); text(ctx, label, 0, 4, { size: 64, color: '#8a5a1e', outline: null }); ctx.restore(); }
function building(ctx, x, y, w, h, col, label, { cross = false, clock: ck = false, t = 0 } = {}) { rrect(ctx, x - w / 2, y - h, w, h, 6, col, { w: 6 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) rrect(ctx, x - w / 2 + 30 + c * (w - 60) / 4, y - h + 60 + r * 90, (w - 60) / 4 - 24, 56, 4, '#bfe3f6', { w: 3 });
  rrect(ctx, x - 50, y - 110, 100, 110, 4, '#9c6a40', { w: 5 });
  if (cross) { rrect(ctx, x - 50, y - h - 120, 100, 100, 10, '#ffffff', { w: 5 }); rrect(ctx, x - 12, y - h - 106, 24, 72, 2, RED, { stroke: null }); rrect(ctx, x - 36, y - h - 82, 72, 24, 2, RED, { stroke: null }); }
  if (ck) { circ(ctx, x, y - h - 60, 54, '#ffffff', { w: 6 }); line(ctx, [x, y - h - 60], [x, y - h - 96], { w: 5 }); line(ctx, [x, y - h - 60], [x + 26, y - h - 50], { w: 5 }); }
  sign(ctx, x, y - h + 26, Math.min(w - 40, 60 * label.length + 60), 60, label, { size: 40 }); }
function payslip(ctx, x, y, s, rows, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); rrect(ctx, -230, -200, 460, 400, 12, '#ffffff', { w: 6 }); text(ctx, '給与明細', 0, -150, { size: 44, color: INK, outline: null }); line(ctx, [-190, -110], [190, -110], { w: 4 });
  rows.forEach(([a, b, c], i) => { text(ctx, a, -180, -55 + i * 70, { size: 40, color: c || INK, outline: null, align: 'left' }); text(ctx, b, 190, -55 + i * 70, { size: 42, color: c || INK, outline: null, align: 'right' }); }); ctx.restore(); }
function oilPump(ctx, x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-90, 0], [0, -170], [90, 0]], '#6b7280', { w: 6 }); const a = Math.sin(t * 3) * 0.3; ctx.save(); ctx.translate(0, -170); ctx.rotate(a); rrect(ctx, -170, -16, 300, 32, 8, '#3b3a39'); poly(ctx, [[-170, -40], [-210, -40], [-230, 40], [-170, 40]], '#3b3a39', { w: 4 }); ctx.restore(); circ(ctx, 0, -170, 16, YEL); rrect(ctx, -110, -8, 220, 16, 4, '#4a5060'); ctx.restore(); }
function desertCity(ctx, u) { sky(ctx, u, '#7cc7f0', '#fde9c4', 700); circ(ctx, 1640, 170, 80, '#ffd45e', { stroke: null });
  const T = [[300, 260, 120], [470, 380, 90], [640, 300, 130], [860, 620, 70], [1040, 340, 140], [1230, 430, 100], [1420, 280, 120], [1600, 360, 90]];
  for (const [x, h, w] of T) { const c = '#9fb7cc'; poly(ctx, [[x - w / 2, 700], [x - w / 2, 700 - h], [x, 700 - h - 40], [x + w / 2, 700 - h], [x + w / 2, 700]], c, { w: 5 }); for (let r = 0; r < h / 50 - 1; r++) line(ctx, [x - w / 2 + 14, 700 - h + 30 + r * 50], [x + w / 2 - 14, 700 - h + 30 + r * 50], { w: 3, color: '#cfe0ee' }); }
  poly(ctx, [[860, 80], [880, 700], [840, 700]], '#c4d6e6', { w: 5 });
  ctx.fillStyle = '#f1d49a'; ctx.fillRect(0, 700, W, 380); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(200 + i * 330, 820 + (i % 2) * 90, 220, 30, 0, Math.PI, 0); ctx.fillStyle = '#e6c27f'; ctx.fill(); } line(ctx, [0, 700], [W, 700], { w: 5 });
  palm(ctx, 150, 760, 0.9); palm(ctx, 1780, 780, 1.0); }
function road(ctx, u, horizon = 560) { sky(ctx, u, '#8fd0f2', '#e6f6fd', horizon); clouds(ctx, u, [100, 200, 80]); skyline(ctx, horizon, { scale: 0.7, shops: false });
  poly(ctx, [[0, horizon], [W, horizon], [W, H], [0, H]], '#8fbf6a', { stroke: null }); poly(ctx, [[760, horizon], [1160, horizon], [1700, H], [220, H]], '#6b6f7a', { w: 5 });
  for (let i = 0; i < 6; i++) { const f0 = i / 6, f1 = f0 + 0.08; const y0 = horizon + (H - horizon) * f0 ** 1.6, y1 = horizon + (H - horizon) * f1 ** 1.6; poly(ctx, [[960 - 6 - f0 * 14, y0], [960 + 6 + f0 * 14, y0], [960 + 6 + f1 * 14, y1], [960 - 6 - f1 * 14, y1]], '#ffffff', { stroke: null }); } }
function bigCoin(ctx, x, y, r, label = '¥') { ell(ctx, x, y + r * 0.18, r, r * 0.9, '#c99a2e', 0, { stroke: INK }); circ(ctx, x, y, r, '#f3c63f', { w: 6 }); circ(ctx, x, y, r * 0.75, null, { w: 3, stroke: '#c99a2e' }); text(ctx, label, x, y + 4, { size: r * 0.9, color: '#a8761e', outline: null }); }
function iconCircle(ctx, x, y, k, label, draw, col = '#ffffff') { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(easeBack(k), easeBack(k)); circ(ctx, 0, 0, 110, col, { w: 6 }); draw(ctx); text(ctx, label, 0, 158, { size: 48 }); ctx.restore(); }
const IC = {
  road: c => { poly(c, [[-30, -60], [30, -60], [70, 60], [-70, 60]], '#6b6f7a', { w: 4 }); for (let i = 0; i < 3; i++) rrect(c, -4, -50 + i * 40, 8, 22, 2, '#fff', { stroke: null }); },
  trash: c => { rrect(c, -46, -40, 92, 100, 8, '#4cae5a', { w: 5 }); rrect(c, -56, -60, 112, 22, 6, '#3d8f4a', { w: 5 }); },
  light: c => trafficLight(c, 0, 10, 1, 0.55),
  lamp: c => { rrect(c, -6, -40, 12, 100, 3, '#4a5568'); circ(c, 0, -50, 26, '#fff2b0', { w: 5 }); },
  school: c => { rrect(c, -70, -30, 140, 80, 4, '#f6e3c4', { w: 5 }); poly(c, [[-80, -30], [0, -80], [80, -30]], '#c86b5a', { w: 5 }); circ(c, 0, -2, 16, '#fff', { w: 4 }); },
  police: c => { poly(c, [[0, -70], [60, -40], [50, 30], [0, 70], [-50, 30], [-60, -40]], '#2f3e66', { w: 5 }); sparkle(c, 0, 0, 1.1, YEL); },
  fire: c => flames(c, 0, 60, 0.4, 0),
  heart: c => heart(c, 0, 10, 2.2),
  hosp: c => { rrect(c, -60, -60, 120, 120, 16, '#ffffff', { w: 5 }); rrect(c, -14, -44, 28, 88, 2, RED, { stroke: null }); rrect(c, -44, -14, 88, 28, 2, RED, { stroke: null }); },
  elder: c => guy(c, 'elder', 0, -10, 0.38, { pose: 'stand' }, 0),
};
function magnifier(ctx, x, y, s, rot = -0.6) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -16, 80, 32, 160, 10, '#8a5a3c'); circ(ctx, 0, 0, 90, 'rgba(200,235,255,0.45)', { w: 14 }); ctx.restore(); }

// ============ 1-4 intro ============
add((ctx, u, o) => { // 1
  street(ctx, u);
  const ppl = [['boss', 330], ['misaki', 690], ['clerk', 1050], ['man', 1410], ['takeru', 1720]];
  ppl.forEach(([w, x], i) => { const k = easeBack(prog(u, 0.1 + i * 0.12, 0.45 + i * 0.12)); if (k <= 0) return; ctx.save(); ctx.translate(x, 900); ctx.scale(1, k); ctx.translate(-x, -900);
    guy(ctx, w, x, 720, 0.72, { pose: u > o.b(0.7) ? 'cheer' : 'stand', facing: i % 2 ? -1 : 1, face: u > o.b(0.7) ? { eyes: 'shock', mouth: 'wide' } : {} }, o.t); ctx.restore(); });
  [['消費税', RED], ['所得税', BLUE], ['住民税', '#4cae5a']].forEach(([l, c], i) => { const k = prog(u, o.b(0.5) + i * 0.1, o.b(0.5) + i * 0.1 + 0.3); const fly = easeOut(prog(u, o.b(0.75), o.b(0.75) + 0.8));
    taxCard(ctx, 560 + i * 400, 470 - fly * 900, l, c, easeBack(k) * 0.75, Math.sin(u * 2 + i) * 0.06 + fly * (i - 1)); });
  pop(ctx, u, o.b(0.0), W / 2, 140, c => title(c, 'もしも税金が', 0, 0, { size: 96, color: '#ffffff' }));
  pop(ctx, u, o.b(0.4), W / 2, 280, c => title(c, 'なくなったら！？', 0, 0, { size: 112, color: YEL }));
});
add((ctx, u, o) => { // 2
  dotsBg(ctx, '#fdf3dc', '#f8e4b8', u);
  [['消費税', RED], ['所得税', BLUE], ['住民税', '#4cae5a']].forEach(([l, c], i) => { const x = 420 + i * 540, k = prog(u, o.b(i * 0.25), o.b(i * 0.25) + 0.35);
    taxCard(ctx, x, 470, l, c, easeBack(k) * 1.2, -0.03 + i * 0.03); stamp(ctx, x, 500, '0円', prog(u, o.b(0.78) + i * 0.12, o.b(0.78) + i * 0.12 + 0.35), RED, 90); });
  pop(ctx, u, o.b(0.78), W / 2, 150, c => title(c, 'ぜんぶゼロ！', 0, 0, { size: 120, color: YEL }));
});
add((ctx, u, o) => { // 3
  room(ctx, { wall: '#f6f0e4', rug: [880, 860, 700, '#e9b872'], plant: [1500, 760] }); windowPane(ctx, 1150, 240, 300, 300);
  const k = easeOut(prog(u, o.b(0.35), o.b(0.35) + 0.6));
  payslip(ctx, 560, 420, 0.95, [['支給額', '300,000円'], ['税金', k > 0 ? '0円' : '-45,000円', k > 0 ? RED : '#7a7a7a'], ['手取り', k > 0 ? '300,000円' : '255,000円', k > 0 ? RED : INK]], easeBack(prog(u, 0, 0.4)));
  if (k > 0 && k < 1) for (let i = 0; i < 6; i++) bigCoin(ctx, lerp(560, 1260, k) + Math.sin(i * 2) * 60, 360 + i * 30 - Math.sin(k * 3.14) * 160, 34);
  guy(ctx, 'man', 1290, 600, 0.86, { facing: -1, pose: k >= 1 ? 'cheer' : 'stand', face: k >= 1 ? { eyes: 'closed', mouth: 'open' } : {} }, o.t);
  pop(ctx, u, o.b(0.7), 960, 110, c => title(c, 'まるまる自分のもの！', 0, 0, { size: 92 }));
});
add((ctx, u, o) => { // 4
  dotsBg(ctx, '#2f3b5c', '#3a4870', u);
  pop(ctx, u, 0.05, W / 2, 280, c => text(c, '？', 0, 0, { size: 300, color: YEL, outline: INK, ow: 16, rot: Math.sin(u * 3) * 0.08 }));
  const steps = ['翌日', '1週間後', '1か月後', 'そして…']; const k0 = o.b(0.42);
  const kk = ease(prog(u, k0, k0 + 1.2)); if (kk > 0) arrow(ctx, [200, 650], [lerp(200, 1740, kk), 650], { color: YEL, w: 18 });
  steps.forEach((s, i) => pop(ctx, u, k0 + 0.25 + i * 0.3, 330 + i * 430, 650, c => { circ(c, 0, 0, 30, '#ffffff', { w: 6 }); text(c, s, 0, -90, { size: 56, color: '#ffffff' }); }));
}, { flash: true });

// ============ 5-9 the next day ============
add((ctx, u, o) => { // 5
  street(ctx, u); confetti(ctx, u, 50, 3);
  stage(ctx, o, [['man', 260, 700, 0.66, { pose: 'cheer', face: { eyes: 'closed', mouth: 'open' } }], ['woman', 1640, 700, 0.66, { facing: -1, pose: 'cheer', face: { eyes: 'closed', mouth: 'open' } }], ['clerk', 480, 730, 0.6, { pose: 'wave', face: { mouth: 'open' } }], ['elder', 1440, 730, 0.6, { facing: -1, pose: 'wave', face: { mouth: 'open' } }]]);
  pop(ctx, u, 0.1, W / 2, 400, c => { c.rotate(-0.04); rrect(c, -380, -250, 760, 500, 6, '#fbf8ef', { w: 6 }); text(c, '号外', -250, -170, { size: 64, color: RED, outline: null }); line(c, [-340, -110], [340, -110], { w: 5 });
    text(c, '税金', 0, -30, { size: 92, color: INK, outline: null }); text(c, 'すべて廃止！', 0, 90, { size: 92, color: RED, outline: null }); for (let i = 0; i < 3; i++) line(c, [-300, 170 + i * 26], [300 - i * 80, 170 + i * 26], { w: 6, color: '#c9c3b5' }); }, 0.45);
});
add((ctx, u, o) => { // 6
  bgKonbini(ctx, 0, 0, W, H); flatRect(ctx, 0, 820, W, 260, '#e9e4d8'); line(ctx, [0, 820], [W, 820], { w: 5 });
  rrect(ctx, 1100, 520, 600, 300, 8, '#f6f6f6', { w: 6 }); for (let i = 0; i < 3; i++) bento(ctx, 1220 + i * 180, 620, 0.42);
  const sh = u > o.b(0.6);
  guy(ctx, 'takeru', 720, 590, 0.98, { pose: sh ? 'cheer' : 'stand', face: sh ? { eyes: 'closed', mouth: 'wide' } : { mouth: 'open' } }, o.t);
  if (sh) for (let i = 0; i < 4; i++) sparkle(ctx, 620 + i * 80 + Math.sin(u * 4 + i) * 10, 200 + (i % 2) * 40, 0.9 + 0.2 * Math.sin(u * 8 + i));
  pop(ctx, u, o.b(0.1), 540, 120, c => sign(c, 0, 0, 420, 90, '大学生 タケル', { size: 50 }));
});
add((ctx, u, o) => { // 7
  dotsBg(ctx, '#fff2c9', '#ffe49a', u);
  bento(ctx, 760, 520, 1.5);
  const k = prog(u, o.b(0.32), o.b(0.32) + 0.35);
  priceTag(ctx, 1360, 380, '1,080円', 1.3, 0.08, '#ffffff'); if (k > 0) line(ctx, [1230, 380], [1230 + 260 * easeOut(k), 380], { color: RED, w: 12 });
  pop(ctx, u, o.b(0.4), 1380, 600, c => priceTag(c, 0, 0, '1,000円', 1.5, -0.05));
  stamp(ctx, 760, 260, '消費税0円', prog(u, o.b(0.72), o.b(0.72) + 0.35), RED, 70);
});
add((ctx, u, o) => { // 8
  room(ctx, { wall: '#e7eef6', side: '#dbe4ee', floor: '#b9c2cc', floorLine: '#9aa4b0', plant: [1520, 760] }); windowPane(ctx, 1100, 230, 320, 280); desk(ctx, 380, 640, 420); rrect(ctx, 460, 540, 130, 100, 6, '#3b3a39'); rrect(ctx, 470, 550, 110, 70, 3, '#9fd0ef', { stroke: null });
  const up = u > o.b(0.55);
  guy(ctx, 'misaki', 960, 600, 0.9, { pose: up ? 'cheer' : 'stand', face: up ? { eyes: 'closed', mouth: 'open' } : { mouth: 'smile' } }, o.t);
  pop(ctx, u, o.b(0.05), 960, 120, c => sign(c, 0, 0, 480, 90, '会社員 ミサキさん', { size: 50 }));
  const kk = ease(prog(u, o.b(0.6), o.b(0.6) + 0.8)); if (kk > 0) { arrow(ctx, [1450, 820], [1450, lerp(820, 380, kk)], { color: '#4cae5a', w: 40, head: 90 }); text(ctx, '手取りUP!', 1450, 300, { size: 70, color: YEL, alpha: kk }); }
});
add((ctx, u, o) => { // 9
  room(ctx, { wall: '#e7eef6', side: '#dbe4ee', floor: '#b9c2cc', floorLine: '#9aa4b0' }); bookshelf(ctx, 1300, 260, 260, 380);
  guy(ctx, 'misaki', 640, 600, 0.9, { pose: 'hold', face: u > o.b(0.5) ? { eyes: 'shock', mouth: 'o', sweat: true } : { mouth: 'open' }, propFront: (c, h) => { const [hx, hy] = h.front; c.save(); c.translate(hx, hy - 40); c.rotate(-0.1); rrect(c, -55, -70, 110, 140, 4, '#ffffff'); for (let i = 0; i < 4; i++) line(c, [-35, -40 + i * 25], [35, -40 + i * 25], { w: 3, color: '#9a9a9a' }); c.restore(); } }, o.t);
  pop(ctx, u, o.b(0.0), 640, 170, c => bubble(c, 0, 0, 640, 150, 30, 140, 'こんなに税金を\n払ってたんだ…', 46));
  payslip(ctx, 1320, 480, 1.0, [['所得税', '16,000円', '#7a7a7a'], ['住民税', '21,000円', '#7a7a7a'], ['消費税(毎月)', '約2万円', '#7a7a7a']], easeBack(prog(u, o.b(0.45), o.b(0.45) + 0.35)));
});

// ============ 10-14 one week later ============
add((ctx, u, o) => { // 10
  street(ctx, u); ctx.fillStyle = 'rgba(60,60,90,0.25)'; ctx.fillRect(0, 0, W, H);
  stage(ctx, o, [['takeru', 760, 700, 0.7, { pose: 'think', face: { eyes: 'dot', mouth: 'line', brows: 0.5 } }], ['man', 1160, 700, 0.7, { facing: -1, pose: 'think', face: { eyes: 'dot', mouth: 'line', brows: 0.5 } }]]);
  pop(ctx, u, 0.1, 420, 300, c => calendar(c, 0, 0, '1週間後', 0.9));
  pop(ctx, u, o.b(0.6), 1350, 280, c => text(c, '？？', 0, 0, { size: 140, color: YEL, ow: 14 }));
});
add((ctx, u, o) => { // 11
  road(ctx, u);
  const g = 1 + 0.15 * prog(u, 0, o.end); ell(ctx, 900, 860, 190 * g, 60 * g, '#3a3a3a', 0, { stroke: INK }); ell(ctx, 900, 850, 150 * g, 40 * g, '#262626', 0, { stroke: null });
  for (const [x, y] of [[640, 830], [1160, 880]]) { poly(ctx, [[x - 40, y], [x, y - 120], [x + 40, y]], '#f08a3c', { w: 5 }); rrect(ctx, x - 22, y - 70, 44, 18, 2, '#ffffff', { stroke: null }); rrect(ctx, x - 55, y - 6, 110, 16, 4, '#3b3a39'); }
  const cx = lerp(1700, 700, prog(u, 0.5, 3.5)), bump = Math.abs(cx - 900) < 120 ? Math.sin(u * 30) * 12 : 0;
  ctx.save(); ctx.translate(cx, 760 + bump); rrect(ctx, -150, -110, 300, 90, 20, '#4f7cc9', { w: 6 }); rrect(ctx, -90, -170, 180, 70, 20, '#4f7cc9', { w: 6 }); rrect(ctx, -70, -158, 60, 46, 6, '#bfe3f6', { w: 4 }); rrect(ctx, 10, -158, 60, 46, 6, '#bfe3f6', { w: 4 }); for (const wx of [-90, 90]) circ(ctx, wx, -20, 34, '#3a3a3a', { w: 6 }); ctx.restore();
  if (bump) text(ctx, 'ガタン!', cx, 520, { size: 80, color: YEL });
  pop(ctx, u, o.b(0.55), W / 2, 130, c => title(c, '道路の穴が直らない…', 0, 0, { size: 88, color: '#ffffff' }));
});
add((ctx, u, o) => { // 12
  street(ctx, u);
  rrect(ctx, 560, 560, 800, 300, 8, '#cfd6dc', { w: 6 }); sign(ctx, 960, 520, 420, 80, 'ゴミ置き場', { size: 46 });
  const n = Math.floor(lerp(4, 22, prog(u, 0, o.end))); for (let i = 0; i < n; i++) bag(ctx, 620 + (i * 97) % 700, 860 - Math.floor(i / 7) * 80, 0.9, i % 3 ? '#e8e3c8' : '#cbd8e8');
  for (let i = 0; i < 5; i++) { const a = u * 4 + i * 1.3; circ(ctx, 960 + Math.cos(a) * (200 + i * 30), 560 + Math.sin(a * 1.3) * 80, 6, INK, { stroke: null }); }
  guy(ctx, 'woman', 1600, 640, 0.86, { facing: -1, pose: 'think', face: { eyes: 'closed', mouth: 'line', brows: 0.8, sweat: true } }, o.t);
  const tx = lerp(-400, -800, prog(u, 0, 3)); vehicle(ctx, 200 + tx * 0, 900, 0.7, '#4cae5a', 'ゴミ収集', { siren: '#4cae5a', t: u }); bigX(ctx, 200, 790, 0.6, prog(u, o.b(0.1), o.b(0.1) + 0.3));
  pop(ctx, u, o.b(0.55), W / 2, 130, c => title(c, 'ゴミがあふれる！', 0, 0, { size: 96, color: '#ffffff' }));
});
add((ctx, u, o) => { // 13
  street(ctx, u, { night: true });
  const offs = [o.b(0.2), o.b(0.45), o.b(0.65), o.b(0.8)];
  trafficLight(ctx, 960, 300, u < offs[0] ? 1 : 0, 1.0);
  [[180, 1], [1740, 2]].forEach(([x, k]) => { if (u >= offs[k]) { ctx.fillStyle = 'rgba(10,15,35,0.35)'; ctx.beginPath(); ctx.arc(x, 300, 120, 0, 7); ctx.fill(); } else { circ(ctx, x, 260, 110, 'rgba(255,240,170,0.25)', { stroke: null }); } });
  if (u > offs[3]) { ctx.fillStyle = 'rgba(5,8,20,0.45)'; ctx.fillRect(0, 0, W, H); }
  guy(ctx, 'takeru', 700, 640, 0.86, { pose: 'shock', face: { eyes: 'shock', mouth: 'o', sweat: true } }, o.t);
  pop(ctx, u, o.b(0.55), W / 2, 120, c => title(c, '電気代が払えない！', 0, 0, { size: 90, color: '#ffffff' }));
});
add((ctx, u, o) => { // 14
  dotsBg(ctx, '#e7f4ff', '#cfe7fb', u);
  const k = easeBack(prog(u, 0.1, 0.5)); if (k > 0) { ctx.save(); ctx.translate(960, 560); ctx.scale(k, k); bigCoin(ctx, 0, 0, 150, '税'); ctx.restore(); }
  const P = [[400, 330, '道路', IC.road], [400, 790, 'ゴミ収集', IC.trash], [1520, 330, '信号機', IC.light], [1520, 790, '街灯', IC.lamp]];
  P.forEach(([x, y, l, d], i) => { const kk = prog(u, o.b(0.25) + i * 0.15, o.b(0.25) + i * 0.15 + 0.35); if (kk > 0) arrow(ctx, [960 + (x - 960) * 0.22, 560 + (y - 560) * 0.22], [960 + (x - 960) * 0.75, 560 + (y - 560) * 0.75], { color: YEL, w: 14 }); iconCircle(ctx, x, y - 30, kk, l, d); });
  pop(ctx, u, o.b(0.55), W / 2, 110, c => title(c, '税金で動いていた！', 0, 0, { size: 92 }));
});

// ============ 15-20 one month later ============
add((ctx, u, o) => { // 15
  dotsBg(ctx, '#3a2f4c', '#4a3c60', u);
  pop(ctx, u, 0.1, W / 2, 420, c => calendar(c, 0, 0, '1か月後', 1.3));
  pop(ctx, u, o.b(0.5), W / 2, 820, c => title(c, 'もっと大きな問題が…', 0, 0, { size: 96, color: '#ffffff' }));
}, { flash: true });
const fireBg = (ctx, u) => { street(ctx, u, { night: true }); ctx.fillStyle = 'rgba(255,120,60,0.18)'; ctx.fillRect(0, 0, W, H); house(ctx, 1350, 860, 1.25, '#f6e3c4', '#8a5a3c', false); smoke(ctx, 1350, 440, u); flames(ctx, 1350, 640, 1.1, u); flames(ctx, 1220, 700, 0.6, u + 1); };
add((ctx, u, o) => { // 16
  fireBg(ctx, u);
  const call = u > o.b(0.55);
  guy(ctx, 'takeru', 560, 630, 0.9, { pose: call ? 'hold' : 'shock', face: { eyes: 'shock', mouth: 'wide', sweat: true }, propFront: call ? (c, h) => phone(c, h.front[0] + 10, h.front[1] - 70, 1.1, 0.2) : undefined }, o.t);
  pop(ctx, u, o.b(0.1), 1350, 140, c => title(c, '火事だ！', 0, 0, { size: 110, color: YEL }));
  if (call) pop(ctx, u, o.b(0.6), 520, 200, c => bubble(c, 0, 0, 420, 130, 40, 130, '119番！', 70));
});
add((ctx, u, o) => { // 17
  dotsBg(ctx, '#2f3b5c', '#3a4870', u);
  guy(ctx, 'takeru', 1500, 600, 0.92, { facing: -1, pose: 'hold', face: u > o.b(0.5) ? { eyes: 'shock', mouth: 'o', brows: -0.8, sweat: true } : { eyes: 'dot', mouth: 'line' }, propFront: (c, h) => phone(c, h.front[0] - 10, h.front[1] - 70, 1.1, -0.2) }, o.t);
  pop(ctx, u, 0.15, 720, 360, c => { rrect(c, -520, -170, 1040, 340, 40, '#ffffff', { w: 7 }); poly(c, [[480, 60], [640, 140], [470, 120]], '#ffffff'); text(c, '「出動には、', 0, -60, { size: 84, color: INK, outline: null }); text(c, '料金がかかります」', 0, 60, { size: 84, color: RED, outline: null }); });
  pop(ctx, u, o.b(0.7), 720, 760, c => priceTag(c, 0, 0, '出動料 ¥50,000', 1.6, -0.06));
});
add((ctx, u, o) => { // 18
  street(ctx, u);
  [['#e0493b', '消防', '#ffffff'], ['#ffffff', '救急', RED], ['#2f3e66', '警察', '#ffffff']].forEach(([c, l, s], i) => { const k = easeOut(prog(u, o.b(i * 0.18), o.b(i * 0.18) + 0.6)); vehicle(ctx, lerp(2300, 380 + i * 590, k), 900, 0.95, c, l, { t: u, stripe: i === 1 ? RED : (i === 2 ? '#ffffff' : null) }); });
  [0, 1, 2].forEach(i => stamp(ctx, 330 + i * 590, 560, '無料', prog(u, o.b(0.7) + i * 0.1, o.b(0.7) + i * 0.1 + 0.35), '#4cae5a', 70));
  pop(ctx, u, o.b(0.55), W / 2, 130, c => title(c, 'これまでは税金で無料', 0, 0, { size: 88, color: '#ffffff' }));
});
add((ctx, u, o) => { // 19
  street(ctx, u);
  [['#e0493b', '消防', '¥50,000'], ['#ffffff', '救急', '¥30,000'], ['#2f3e66', '警察', '¥20,000']].forEach(([c, l, p], i) => { vehicle(ctx, 380 + i * 590, 900, 0.95, c, l, { t: 0, stripe: i === 1 ? RED : (i === 2 ? '#ffffff' : null) });
    pop(ctx, u, o.b(0.3) + i * 0.2, 340 + i * 590, 560, cc => priceTag(cc, 0, 0, p, 1.2, 0.08 - i * 0.04)); });
  pop(ctx, u, o.b(0.55), W / 2, 150, c => title(c, '守ってもらうにもお金', 0, 0, { size: 92, color: YEL }));
});
add((ctx, u, o) => { // 20
  sky(ctx, u, '#8fd0f2', '#e6f6fd', 760); flatRect(ctx, W / 2, 0, W / 2, H, 'rgba(40,50,80,0.45)'); ground(ctx, 760);
  house(ctx, 480, 840, 1.25, '#ffffff', '#4f7cc9'); rrect(ctx, 120, 760, 720, 20, 4, '#cfd6dc'); for (let i = 0; i < 9; i++) rrect(ctx, 130 + i * 80, 690, 14, 90, 3, '#cfd6dc');
  guy(ctx, GUARD, 880, 612, 0.75, { facing: -1, pose: 'stand', face: { mouth: 'line' } }, o.t); pop(ctx, u, o.b(0.1), 480, 200, c => sign(c, 0, 0, 380, 80, '警備会社と契約', { size: 44 }));
  guy(ctx, 'boss', 260, 612, 0.75, { pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }, o.t);
  if (u > o.b(0.55)) { house(ctx, 1450, 840, 0.95, '#d8cdb8', '#8a7a6a', false); guy(ctx, 'man', 1150, 612, 0.75, { pose: 'slump', face: { eyes: 'dot', mouth: 'line', brows: 0.8, sweat: true } }, o.t); pop(ctx, u, o.b(0.75), 1450, 200, c => text(c, '…', 0, 0, { size: 160, color: '#ffffff' })); }
  line(ctx, [W / 2, 0], [W / 2, H], { w: 8 });
});

// ============ 21-24 schools & hospitals ============
add((ctx, u, o) => { // 21
  sky(ctx, u, '#8fd0f2', '#e6f6fd', 800); clouds(ctx, u); ground(ctx, 800);
  const k1 = easeBack(prog(u, o.b(0.1), o.b(0.1) + 0.4)), k2 = easeBack(prog(u, o.b(0.35), o.b(0.35) + 0.4));
  if (k1 > 0) { ctx.save(); ctx.translate(560, 820); ctx.scale(1, k1); ctx.translate(-560, -820); building(ctx, 560, 820, 640, 420, '#f6e3c4', '学校', { clock: true }); ctx.restore(); }
  if (k2 > 0) { ctx.save(); ctx.translate(1380, 820); ctx.scale(1, k2); ctx.translate(-1380, -820); building(ctx, 1380, 820, 600, 420, '#ffffff', '病院', { cross: true }); ctx.restore(); }
  const g = prog(u, o.b(0.6), o.end); if (g > 0) { ctx.fillStyle = `rgba(40,40,70,${0.35 * g})`; ctx.fillRect(0, 0, W, H); }
});
add((ctx, u, o) => { // 22
  sky(ctx, u, '#8fd0f2', '#e6f6fd', 760); ground(ctx, 760); building(ctx, 960, 760, 900, 480, '#f6e3c4', '市立 第一小学校', { clock: true });
  pop(ctx, u, o.b(0.45), 1560, 380, c => { rrect(c, -230, -150, 460, 300, 12, '#ffffff', { w: 6 }); text(c, 'お知らせ', 0, -95, { size: 44, color: RED, outline: null }); text(c, '授業料', 0, -10, { size: 64, color: INK, outline: null }); text(c, '月 3万円', 0, 80, { size: 72, color: RED, outline: null }); });
  stage(ctx, o, [['woman', 420, 650, 0.8, { pose: 'think', face: { eyes: 'dot', mouth: 'line', brows: 0.8, sweat: true } }], [KID1, 600, 750, 0.45, { pose: 'stand', face: { mouth: 'o' } }], [KID2, 250, 750, 0.45, { pose: 'stand', face: { mouth: 'line' } }]]);
});
add((ctx, u, o) => { // 23
  bgHospital(ctx, 0, 0, W, H); flatRect(ctx, 0, 820, W, 260, '#d9e6e2'); line(ctx, [0, 820], [W, 820], { w: 5 });
  guy(ctx, 'nurse', 1400, 430, 0.6, { facing: -1, pose: 'stand', face: { mouth: 'smile' } }, o.t); rrect(ctx, 1050, 520, 700, 300, 8, '#ffffff', { w: 6 }); rrect(ctx, 1050, 520, 700, 40, 4, '#e6f2ef', { w: 6 }); sign(ctx, 1400, 640, 260, 70, '会計', { size: 44 });
  guy(ctx, 'man', 720, 590, 0.98, { pose: 'shock', face: u > o.b(0.6) ? { eyes: 'shock', mouth: 'wide', sweat: true } : { mouth: 'line' } }, o.t);
  const v = Math.round(lerp(1500, 5000, easeOut(prog(u, o.b(0.55), o.b(0.85))))); pop(ctx, u, o.b(0.5), 1400, 200, c => priceTag(c, 0, 0, `風邪 ${v.toLocaleString()}円`, 1.5, -0.05));
  pop(ctx, u, o.b(0.15), 420, 160, c => sign(c, 0, 0, 520, 80, '国が出していた分 → 0', { size: 40 }));
});
add((ctx, u, o) => { // 24
  dotsBg(ctx, '#fdf3dc', '#f8e4b8', u);
  rrect(ctx, 760, 420, 400, 260, 30, '#8a5a3c', { w: 7 }); rrect(ctx, 1080, 500, 120, 100, 20, '#a8754a', { w: 6 }); text(ctx, '手取り', 960, 470, { size: 46 });
  const outs = [['消防', 300, 300], ['学校', 300, 760], ['病院', 1620, 300], ['警備', 1620, 760]];
  outs.forEach(([l, x, y], i) => { const k = prog(u, o.b(0.3) + i * 0.15, o.b(0.3) + i * 0.15 + 0.7); if (k > 0 && k < 1) bigCoin(ctx, lerp(960, x, easeOut(k)), lerp(550, y, easeOut(k)) - Math.sin(k * 3.14) * 120, 40); if (k > 0) sign(ctx, x, y, 220, 90, l, { size: 50, fill: '#ffefc2' }); });
  const left = 1 - prog(u, o.b(0.3), o.b(0.95)); for (let i = 0; i < Math.round(left * 6); i++) bigCoin(ctx, 880 + (i % 3) * 80, 600 - Math.floor(i / 3) * 40, 34);
  pop(ctx, u, o.b(0.7), W / 2, 130, c => title(c, 'どんどん消えていく…', 0, 0, { size: 92, color: '#ffffff' }));
});

// ============ 25-28 who wins ============
add((ctx, u, o) => { // 25
  dotsBg(ctx, '#2f3b5c', '#3a4870', u);
  pop(ctx, u, 0.1, W / 2, 200, c => title(c, '得をしたのは誰？', 0, 0, { size: 110, color: YEL }));
  [['boss', 560], ['man', 960], ['elder', 1360]].forEach(([w, x], i) => { const k = prog(u, o.b(0.3) + i * 0.15, o.b(0.3) + i * 0.15 + 0.35); if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); guy(ctx, w, x, 560, 0.85, { pose: 'stand', face: { eyes: 'dot', mouth: 'line' } }, o.t); ctx.restore(); text(ctx, '？', x, 380, { size: 90, color: '#ffffff', alpha: clamp(k) }); });
});
add((ctx, u, o) => { // 26
  room(ctx, { wall: '#f4ecd8', side: '#ebe0c8', floor: '#9c6a40', floorLine: '#7a5232', rug: [960, 880, 900, '#c0392b'], picture: [960, 300, '#f3c63f'] });
  const n = Math.round(lerp(2, 9, easeOut(prog(u, o.b(0.4), o.b(0.9))))); for (let i = 0; i < n; i++) moneyBag(ctx, 1250 + (i % 3) * 150, 860 - Math.floor(i / 3) * 140, 0.8);
  guy(ctx, 'boss', 760, 600, 0.95, { pose: 'cheer', face: { eyes: 'closed', mouth: 'open' } }, o.t); for (let i = 0; i < 4; i++) sparkle(ctx, 1300 + i * 110, 380 + Math.sin(u * 5 + i) * 30, 0.8);
  pop(ctx, u, o.b(0.6), W / 2, 130, c => title(c, 'お金持ちはさらにお金持ちに', 0, 0, { size: 82 }));
});
add((ctx, u, o) => { // 27
  room(ctx, { wall: '#ece6dc', side: '#e0d8cc', floor: '#bfa98a', floorLine: '#a08868' }); windowPane(ctx, 1200, 240, 280, 260);
  guy(ctx, 'elder', 640, 600, 0.9, { pose: 'slump', face: { eyes: 'dot', mouth: 'line', brows: 0.8, sweat: true } }, o.t);
  const k = prog(u, o.b(0.15), o.b(0.15) + 0.35), fade = 1 - 0.6 * prog(u, o.b(0.8), o.end);
  if (k > 0) { ctx.save(); ctx.globalAlpha = fade; payslip(ctx, 1280, 620, 0.9, [['年金', '月6.5万円'], ['うち税金', '約半分', RED], ['福祉', '税金で支える', RED]], easeBack(k)); ctx.restore(); }
  pop(ctx, u, o.b(0.05), 640, 150, c => sign(c, 0, 0, 560, 90, '年金の半分は税金から', { size: 46 }));
});
add((ctx, u, o) => { // 28
  dotsBg(ctx, '#fdf3dc', '#f8e4b8', u); line(ctx, [260, 900], [1660, 900], { w: 8 });
  const g = easeOut(prog(u, o.b(0.2), o.b(0.9)));
  rrect(ctx, 500, 900 - lerp(260, 470, g), 260, lerp(260, 470, g), 6, '#f3c63f', { w: 6 }); rrect(ctx, 1160, 900 - lerp(200, 90, g), 260, lerp(200, 90, g), 6, '#9fb7cc', { w: 6 });
  guy(ctx, 'boss', 630, 900 - lerp(260, 470, g) - 128, 0.55, { pose: 'cheer', face: { eyes: 'closed', mouth: 'open' } }, o.t); guy(ctx, 'man', 1290, 900 - lerp(200, 90, g) - 128, 0.55, { pose: 'slump', face: { eyes: 'dot', mouth: 'line', brows: 0.8 } }, o.t);
  if (g > 0.3) { arrow(ctx, [960, 900 - lerp(200, 90, g)], [960, 900 - lerp(260, 470, g) + 20], { color: RED, w: 14 }); arrow(ctx, [960, 900 - lerp(260, 470, g)], [960, 900 - lerp(200, 90, g) - 20], { color: RED, w: 14 }); text(ctx, '格差', 1060, 600, { size: 80, color: RED }); }
});

// ============ 29-33 reality ============
add((ctx, u, o) => { // 29
  dotsBg(ctx, '#2f3b5c', '#3a4870', u);
  pop(ctx, u, 0.1, W / 2, 440, c => title(c, '実はこれ…', 0, 0, { size: 140, color: '#ffffff' }));
  pop(ctx, u, o.b(0.5), W / 2, 680, c => title(c, 'ただの空想ではない！', 0, 0, { size: 110, color: YEL }));
}, { flash: true });
add((ctx, u, o) => { // 30
  desertCity(ctx, u);
  guy(ctx, 'takeru', 1500, 640, 0.86, { facing: -1, pose: 'point', face: { mouth: 'open' } }, o.t);
  pop(ctx, u, o.b(0.0), 640, 160, c => sign(c, 0, 0, 760, 110, 'アラブ首長国連邦（UAE）', { size: 56 }));
  pop(ctx, u, o.b(0.5), 600, 860, c => { rrect(c, -360, -80, 720, 160, 20, '#ffffff', { w: 6 }); text(c, '給料に税金なし', 0, 4, { size: 76, color: RED, outline: null }); });
});
add((ctx, u, o) => { // 31
  desertCity(ctx, u); ctx.fillStyle = 'rgba(255,240,210,0.35)'; ctx.fillRect(0, 0, W, 700);
  for (const [x, s, ph] of [[420, 1.1, 0], [960, 1.3, 1], [1500, 1.1, 2]]) oilPump(ctx, x, 880, s, u + ph);
  for (let i = 0; i < 6; i++) { const f = (u * 0.5 + i / 6) % 1; bigCoin(ctx, 300 + i * 260, 640 - f * 420, 30 + 10 * Math.sin(i)); }
  pop(ctx, u, o.b(0.35), W / 2, 130, c => title(c, '石油で大きな収入！', 0, 0, { size: 96 }));
});
add((ctx, u, o) => { // 32
  desertCity(ctx, u);
  pop(ctx, u, o.b(0.2), 620, 420, c => { rrect(c, -360, -140, 720, 280, 20, '#ffffff', { w: 6 }); text(c, '消費税のような税金', 0, -50, { size: 52, color: INK, outline: null }); text(c, '5%（2018年〜）', 0, 50, { size: 70, color: RED, outline: null }); });
  pop(ctx, u, o.b(0.55), 1300, 720, c => { rrect(c, -360, -140, 720, 280, 20, '#ffffff', { w: 6 }); text(c, '会社への税金', 0, -50, { size: 52, color: INK, outline: null }); text(c, '9%（2023年〜）', 0, 50, { size: 70, color: RED, outline: null }); });
  stamp(ctx, 1500, 260, '新しく導入', prog(u, o.b(0.8), o.b(0.8) + 0.35), RED, 64);
});
add((ctx, u, o) => { // 33
  dotsBg(ctx, '#e7f4ff', '#cfe7fb', u);
  const tA = lerp(0, -0.25, ease(prog(u, o.b(0.2), o.b(0.6)))); scale(ctx, 1100, 330, tA, null, null, (c, x, y) => { text(c, '国の支出', x, y - 40, { size: 44 }); }, (c, x, y) => bigCoin(c, x, y - 50, 50, '0'));
  guy(ctx, 'takeru', 380, 620, 0.85, { pose: 'think', face: { eyes: 'dot', mouth: 'line', brows: 0.5 } }, o.t);
  pop(ctx, u, o.b(0.6), W / 2, 110, c => title(c, '税金なしで国を回すのは難しい', 0, 0, { size: 80 }));
});

// ============ 34-39 wrap-up ============
add((ctx, u, o) => { // 34
  dotsBg(ctx, '#fff2c9', '#ffe49a', u);
  const n = Math.round(lerp(0, 14, easeOut(prog(u, 0.2, o.b(0.8)))));
  for (let i = 0; i < n; i++) ell(ctx, (i < 7 ? 1180 : 1420), 860 - (i % 7) * 50, 110, 36, '#f3c63f', 0, { stroke: INK });
  guy(ctx, 'misaki', 520, 620, 0.85, { pose: 'point', face: { mouth: 'open' } }, o.t);
  pop(ctx, u, o.b(0.1), W / 2, 150, c => sign(c, 0, 0, 560, 90, '日本の税収（1年）', { size: 50 }));
  pop(ctx, u, o.b(0.6), 1300, 340, c => title(c, '70兆円超え！', 0, 0, { size: 110, color: YEL }));
});
add((ctx, u, o) => { // 35
  dotsBg(ctx, '#e7f4ff', '#cfe7fb', u);
  const k = easeBack(prog(u, 0.1, 0.5)); if (k > 0) { ctx.save(); ctx.translate(960, 540); ctx.scale(k, k); bigCoin(ctx, 0, 0, 140, '税'); ctx.restore(); }
  const P = [[330, 280, '道路', IC.road], [330, 760, '学校', IC.school], [960, 200, '警察', IC.police], [1590, 760, '消防', IC.fire], [1590, 280, '安心', IC.heart]];
  P.forEach(([x, y, l, d], i) => { const kk = prog(u, o.b(0.05) + i * 0.16, o.b(0.05) + i * 0.16 + 0.35); if (kk > 0) arrow(ctx, [960 + (x - 960) * 0.25, 540 + (y - 540) * 0.25], [960 + (x - 960) * 0.72, 540 + (y - 540) * 0.72], { color: YEL, w: 12 }); iconCircle(ctx, x, y - 40, kk, l, d); });
});
add((ctx, u, o) => { // 36
  street(ctx, u);
  rrect(ctx, 760, 420, 400, 360, 40, 'rgba(191,227,246,0.85)', { w: 7 }); rrect(ctx, 800, 380, 320, 50, 12, '#ffffff', { w: 6 }); text(ctx, 'みんなの会費', 960, 340, { size: 52 });
  const fill = prog(u, 0, o.b(0.5)); for (let i = 0; i < Math.round(fill * 10); i++) ell(ctx, 840 + (i % 4) * 80, 740 - Math.floor(i / 4) * 34, 40, 14, '#f3c63f', 0, { stroke: INK });
  const ppl = [['takeru', 260, 1], ['woman', 500, 1], ['man', 1420, -1], ['elder', 1660, -1]];
  ppl.forEach(([w, x, f], i) => { guy(ctx, w, x, 640, 0.7, { facing: f, pose: 'point', face: { eyes: 'closed', mouth: 'open' } }, o.t); const k = (u * 0.6 + i * 0.25) % 1; if (u < o.b(0.5)) bigCoin(ctx, lerp(x + f * 80, 960, k), 500 - Math.sin(k * 3.14) * 150, 22); });
  if (u > o.b(0.55)) [IC.road, IC.school, IC.hosp, IC.police].forEach((d, i) => iconCircle(ctx, 380 + i * 390, 200, prog(u, o.b(0.55) + i * 0.08, o.b(0.55) + i * 0.08 + 0.3) * 0.6, '', d));
});
add((ctx, u, o) => { // 37
  room(ctx, { wall: '#e7eef6', side: '#dbe4ee', floor: '#b9c2cc', floorLine: '#9aa4b0' });
  rrect(ctx, 760, 220, 520, 600, 10, '#ffffff', { w: 6 }); text(ctx, '税金の使い道', 1020, 280, { size: 48, color: INK, outline: null }); [['道路', '○'], ['学校', '○'], ['？？？', '？']].forEach(([a, b], i) => { text(ctx, a, 860, 400 + i * 120, { size: 52, color: INK, outline: null, align: 'left' }); text(ctx, b, 1200, 400 + i * 120, { size: 60, color: i === 2 ? RED : '#4cae5a', outline: null }); line(ctx, [820, 450 + i * 120], [1240, 450 + i * 120], { w: 2, color: '#cccccc' }); });
  const mx = lerp(900, 1050, (Math.sin(u * 1.5) + 1) / 2); magnifier(ctx, mx, 600, 1.0);
  guy(ctx, 'misaki', 480, 600, 0.9, { pose: 'point', face: { mouth: 'line', brows: 0.3 } }, o.t);
  pop(ctx, u, o.b(0.5), 1580, 300, c => title(c, 'みんなでチェック！', 0, 0, { size: 70, rot: 0.05 }));
});
add((ctx, u, o) => { // 38
  dotsBg(ctx, '#fff2c9', '#ffe49a', u);
  pop(ctx, u, 0.05, W / 2, 110, c => title(c, '税金がなくなったら…', 0, 0, { size: 86, color: '#ffffff' }));
  const k1 = prog(u, o.b(0.45), o.b(0.45) + 0.35), k2 = prog(u, o.b(0.72), o.b(0.72) + 0.35);
  if (k1 > 0) { guy(ctx, 'takeru', 560, 560, 0.9, { pose: 'cheer', face: { eyes: 'closed', mouth: 'open' } }, o.t); pop(ctx, u, o.b(0.45), 560, 280, c => bubble(c, 0, 0, 380, 120, 20, 120, 'うれしい！', 60)); }
  if (k2 > 0) { guy(ctx, 'misaki', 1360, 560, 0.9, { facing: -1, pose: 'think', face: { eyes: 'dot', mouth: 'line', brows: 0.8, sweat: true } }, o.t); pop(ctx, u, o.b(0.72), 1360, 280, c => bubble(c, 0, 0, 340, 120, -20, 120, '困る…', 60)); }
  if (k1 > 0 && k2 > 0) text(ctx, 'VS', 960, 560, { size: 120, color: RED, ow: 14 });
});
add((ctx, u, o) => { // 39
  street(ctx, u); confetti(ctx, u, 30, 9);
  stage(ctx, o, [['takeru', 760, 700, 0.8, { pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }], ['misaki', 1160, 700, 0.8, { facing: -1, pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }]]);
  pop(ctx, u, 0.2, W / 2, 250, c => { rrect(c, -480, -110, 960, 220, 40, '#ffffff', { w: 7 }); poly(c, [[-40, 100], [-80, 170], [40, 104]], '#ffffff'); c.fillStyle = '#ffffff'; c.fillRect(-60, 96, 110, 14); text(c, 'コメントで教えてね！', 0, 2, { size: 72, color: INK, outline: null }); });
}, { zoom: false });

export const scenes = S;
