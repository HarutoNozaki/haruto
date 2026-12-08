// もしも食料品の消費税が1%になったら — 時系列型・約8分, 74 scenes.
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
function house(ctx, x, y, s = 1, wall = '#f6e3c4', roof = '#c86b5a', lit = true) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -170, -230, 340, 230, 4, wall); poly(ctx, [[-210, -220], [0, -380], [210, -220]], roof); rrect(ctx, 100, -360, 44, 90, 3, shadeS(roof));
  rrect(ctx, -40, -130, 80, 130, 4, '#9c6a40'); circ(ctx, 24, -64, 6, YEL);
  for (const wx of [-130, 70]) { rrect(ctx, wx, -190, 64, 60, 3, lit ? '#ffe9a8' : '#5c6788'); line(ctx, [wx + 32, -190], [wx + 32, -130], { w: 3 }); }
  ctx.restore(); }
const shadeS = c => L.shade(c, -30);
function bigCoin(ctx, x, y, r, label = '¥') { ell(ctx, x, y + r * 0.18, r, r * 0.9, '#c99a2e', 0, { stroke: INK }); circ(ctx, x, y, r, '#f3c63f', { w: 6 }); circ(ctx, x, y, r * 0.75, null, { w: 3, stroke: '#c99a2e' }); text(ctx, label, x, y + 4, { size: r * 0.9, color: '#a8761e', outline: null }); }
function road(ctx, u, horizon = 560) { sky(ctx, u, '#8fd0f2', '#e6f6fd', horizon); clouds(ctx, u, [100, 200, 80]); skyline(ctx, horizon, { scale: 0.7, shops: false });
  poly(ctx, [[0, horizon], [W, horizon], [W, H], [0, H]], '#8fbf6a', { stroke: null }); poly(ctx, [[760, horizon], [1160, horizon], [1700, H], [220, H]], '#6b6f7a', { w: 5 });
  for (let i = 0; i < 6; i++) { const f0 = i / 6, f1 = f0 + 0.08; const y0 = horizon + (H - horizon) * f0 ** 1.6, y1 = horizon + (H - horizon) * f1 ** 1.6; poly(ctx, [[960 - 6 - f0 * 14, y0], [960 + 6 + f0 * 14, y0], [960 + 6 + f1 * 14, y1], [960 - 6 - f1 * 14, y1]], '#ffffff', { stroke: null }); } }

// ---------- smartphone-episode props ----------
const RED = '#e0493b', BLUE = '#1f6fd1', YEL = '#ffde4a', GRN = '#4cae5a';
const KID1 = { top: '#ffd23f', bottom: '#4f7cc9', hair: L.hairShort('#3a2a1e'), collar: '#ffffff' };
const KID2 = { top: '#f2a7b8', bottom: '#c58ad6', hair: L.hairBob('#5a3a26'), collar: '#ffffff' };
const OL = { top: '#e9d8b8', bottom: '#3a3f4a', hair: L.hairBob('#2a2522'), collar: '#ffffff' };
const STUDENT = { top: '#2f3e66', bottom: '#2f3e66', hair: L.hairShort('#1f1d1c'), collar: '#ffffff', tie: '#e0493b' };
function phone(ctx, x, y, s = 1, rot = 0, scr = '#9fd0ef', alpha = 1) { if (alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -34, -64, 68, 128, 12, '#3b3a39'); rrect(ctx, -26, -52, 52, 96, 6, scr, { stroke: null }); rrect(ctx, -10, -60, 20, 5, 2, '#6b6a69', { stroke: null }); ctx.restore(); }
function ghostPhone(ctx, x, y, s = 1, alpha = 1) { ctx.save(); ctx.globalAlpha = alpha; ctx.setLineDash([14, 12]); rrect(ctx, x - 34 * s, y - 64 * s, 68 * s, 128 * s, 12 * s, null, { w: 6, stroke: '#9aa3b5' }); ctx.restore(); }
function puff(ctx, x, y, k, s = 1) { if (k <= 0 || k >= 1) return; for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; circ(ctx, x + Math.cos(a) * 60 * s * k, y + Math.sin(a) * 60 * s * k, 26 * s * (1 - k * 0.6), `rgba(255,255,255,${0.9 * (1 - k)})`, { stroke: `rgba(43,42,41,${0.6 * (1 - k)})`, w: 3 }); } }
function qmark(ctx, x, y, s = 1, t = 0) { text(ctx, '？', x, y + Math.sin(t * 5 + x) * 6, { size: 70 * s, color: YEL, outline: INK, ow: 10 * s, rot: Math.sin(t * 3 + x) * 0.15 }); }
const RANKC = { 5: ['#6fa8dc', '#3d6fa8'], 4: ['#7fbf5a', '#4f8f3a'], 3: ['#d9925a', '#a8622e'], 2: ['#c9d1dc', '#8a96a8'], 1: ['#ffd23f', '#d9a520'] };
function medal(ctx, x, y, n, s = 1, rot = 0) { const [c1, c2] = RANKC[n]; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  poly(ctx, [[-70, 60], [-110, 230], [-60, 200], [-30, 250], [0, 90]], RED); poly(ctx, [[70, 60], [110, 230], [60, 200], [30, 250], [0, 90]], BLUE);
  const pts = []; for (let i = 0; i < 32; i++) { const a = i / 32 * Math.PI * 2, r = i % 2 ? 150 : 166; pts.push([Math.cos(a) * r, Math.sin(a) * r]); } poly(ctx, pts, c2, { w: 6 });
  circ(ctx, 0, 0, 128, c1, { w: 6 }); circ(ctx, 0, 0, 108, null, { w: 3, stroke: c2 });
  text(ctx, '第', -62, -48, { size: 46, color: INK, outline: null }); text(ctx, String(n), 0, 6, { size: 150, color: '#ffffff', outline: INK, ow: 14 }); text(ctx, '位', 64, 62, { size: 46, color: INK, outline: null });
  ctx.restore(); }
function rays(ctx, x, y, col, u, n = 18, alpha = 0.35) { ctx.save(); ctx.translate(x, y); ctx.rotate(u * 0.15); ctx.fillStyle = col; ctx.globalAlpha = alpha; for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.moveTo(0, 0); const a = i / n * Math.PI * 2; ctx.arc(0, 0, 2000, a, a + Math.PI / n); ctx.closePath(); ctx.fill(); } ctx.restore(); }
function rankReveal(n, label, icon) { return (ctx, u, o) => {
  const [c1, c2] = RANKC[n]; flatBg(ctx, L.shade(c1, 40), c1); rays(ctx, 560, 470, '#ffffff', u, 20, 0.3);
  const k = easeBack(prog(u, 0.05, 0.5)); if (k > 0) medal(ctx, 560, 400, n, 1.25 * k, Math.sin(u * 2) * 0.05);
  const k2 = prog(u, o.b(0.35), o.b(0.35) + 0.4); if (k2 > 0) { ctx.save(); ctx.translate(lerp(2200, 1330, easeOut(k2)), 420); ctx.rotate(-0.03); rrect(ctx, -400, -170, 800, 340, 30, '#ffffff', { w: 8 }); if (icon) icon(ctx, -270, 0); text(ctx, label[0], 80, -55, { size: 76, color: INK, outline: null }); text(ctx, label[1], 80, 60, { size: 84, color: n === 1 ? RED : L.shade(c2, -30), outline: null }); ctx.restore(); }
  if (k2 >= 1 && u < o.b(0.35) + 0.6) L.cue('stamp', o.b(0.35) + 0.4);
}; }
function trainBg(ctx, u, { lit = true } = {}) {
  flatBg(ctx, '#e9edf2', '#dfe4ea');
  for (let i = 0; i < 3; i++) { const x0 = 90 + i * 620; rrect(ctx, x0, 150, 520, 300, 18, '#ffffff', { w: 6 }); ctx.save(); ctx.beginPath(); ctx.roundRect(x0 + 14, 164, 492, 272, 10); ctx.clip();
    const g = ctx.createLinearGradient(0, 164, 0, 436); g.addColorStop(0, '#8fd0f2'); g.addColorStop(1, '#e6f6fd'); ctx.fillStyle = g; ctx.fillRect(x0, 164, 520, 272);
    for (let j = 0; j < 9; j++) { const bx = ((j * 170 - u * 420) % 1700 + 1700) % 1700 - 200; const h = 80 + (j * 53) % 120; rrect(ctx, bx, 436 - h, 120, h, 3, ['#c9d6e6', '#e8d5c0', '#d6e6c9'][j % 3], { w: 3 }); }
    for (let j = 0; j < 4; j++) { const px = ((j * 400 - u * 1300) % 1600 + 1600) % 1600 - 100; rrect(ctx, px, 220, 10, 220, 2, '#8a8f9c', { stroke: null }); }
    ctx.restore(); }
  rrect(ctx, 0, 80, W, 18, 8, '#b9c0cc', { w: 4 });
  for (let i = 0; i < 12; i++) { const x = 90 + i * 160, sw = Math.sin(u * 2 + i) * 4; line(ctx, [x, 98], [x + sw, 150], { w: 4, color: '#8a8f9c' }); circ(ctx, x + sw, 170, 20, null, { w: 7, stroke: '#ffffff' }); circ(ctx, x + sw, 170, 20, null, { w: 3 }); }
  flatRect(ctx, 0, 470, W, 14, '#c9a64a'); flatRect(ctx, 0, 840, W, 240, '#9aa3b5'); line(ctx, [0, 840], [W, 840]);
  for (let i = 0; i < 3; i++) rrect(ctx, 80 + i * 620, 690, 560, 150, 20, '#4f7cc9', { w: 5 });
}
function station(ctx, u, { board = false } = {}) {
  sky(ctx, u, '#8fd0f2', '#e6f6fd', 640); clouds(ctx, u, [100, 200, 80]); skyline(ctx, 640, { scale: 0.7, shops: false });
  rrect(ctx, 420, 180, 1080, 460, 8, '#e9dcc4', { w: 6 }); poly(ctx, [[380, 190], [960, 100], [1540, 190]], '#8a5a3c'); rrect(ctx, 740, 210, 440, 90, 10, '#2f3e66'); text(ctx, 'もしも駅', 960, 256, { size: 60, color: '#ffffff', outline: null });
  clock(ctx, 960, 380, u * 0.3, 56); for (const x of [520, 1290]) rrect(ctx, x, 470, 110, 170, 4, '#9fd0ef', { w: 5 });
  ground(ctx, 640, '#efe6d4', '#cfc1a8');
}
function payphone(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -110, -460, 220, 460, 10, 'rgba(200,235,220,0.55)', { w: 6 }); rrect(ctx, -120, -490, 240, 50, 8, GRN, { w: 6 }); text(ctx, '公衆電話', 0, -464, { size: 32, color: '#fff', outline: null });
  rrect(ctx, -60, -340, 120, 170, 10, '#4cae5a', { w: 5 }); rrect(ctx, -40, -320, 80, 30, 4, '#cfe8d6', { w: 3 }); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) rrect(ctx, -38 + c * 28, -278 + r * 28, 20, 20, 4, '#ffffff', { w: 2 }); ctx.restore(); }
function atm(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -130, -420, 260, 420, 12, '#d8dee8', { w: 6 }); rrect(ctx, -140, -470, 280, 60, 8, BLUE, { w: 6 }); text(ctx, 'ATM', 0, -440, { size: 42, color: '#fff', outline: null });
  rrect(ctx, -90, -380, 180, 120, 8, '#9fd0ef', { w: 5 }); text(ctx, '¥', 0, -320, { size: 60, color: BLUE, outline: null }); rrect(ctx, -90, -230, 180, 70, 6, '#ffffff', { w: 4 }); rrect(ctx, -70, -130, 140, 16, 4, '#3b3a39'); ctx.restore(); }
function laptop(ctx, x, y, s, scr) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -300, -380, 600, 380, 18, '#3b3a39'); rrect(ctx, -276, -356, 552, 332, 8, '#ffffff', { stroke: null }); if (scr) scr(ctx); poly(ctx, [[-340, 0], [340, 0], [380, 40], [-380, 40]], '#c9ced8', { w: 6 }); ctx.restore(); }
function taxi(ctx, x, y, s, alpha = 1) { ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -230, -150, 460, 110, 20, '#ffd23f', { w: 6 }); poly(ctx, [[-130, -150], [-90, -240], [110, -240], [150, -150]], '#ffd23f', { w: 6 }); for (const wx of [-110, 30]) rrect(ctx, wx, -228, 100, 70, 6, '#bfe3f6', { w: 4 }); rrect(ctx, -40, -280, 80, 40, 6, '#ffffff', { w: 4 }); text(ctx, 'TAXI', 0, -259, { size: 26, color: INK, outline: null }); for (const wx of [-140, 140]) { circ(ctx, wx, -36, 42, '#3a3a3a', { w: 6 }); circ(ctx, wx, -36, 16, '#c9c9c9', { w: 4 }); } ctx.restore(); }
function book(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); poly(ctx, [[0, 10], [-130, -10], [-130, -110], [0, -90]], '#ffffff', { w: 5 }); poly(ctx, [[0, 10], [130, -10], [130, -110], [0, -90]], '#ffffff', { w: 5 }); for (let i = 0; i < 4; i++) { line(ctx, [-110, -88 + i * 18], [-20, -74 + i * 18], { w: 3, color: '#b9b9b9' }); line(ctx, [20, -74 + i * 18], [110, -88 + i * 18], { w: 3, color: '#b9b9b9' }); } ctx.restore(); }
function tv(ctx, x, y, s, u) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -110, -80, 220, 150, 10, '#3b3a39'); rrect(ctx, -94, -66, 188, 122, 6, '#e0493b', { stroke: null }); text(ctx, '速報', 0, -10, { size: 44, color: '#fff', outline: null }); rrect(ctx, -40, 70, 80, 20, 4, '#3b3a39'); ctx.restore(); }
function radio(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); line(ctx, [60, -70], [110, -150], { w: 6 }); rrect(ctx, -110, -70, 220, 140, 16, '#d9925a', { w: 6 }); circ(ctx, -45, 0, 40, '#3b3a39', { w: 5 }); for (let i = 0; i < 3; i++) circ(ctx, -45, 0, 12 + i * 10, null, { w: 2, stroke: '#8a8f9c' }); rrect(ctx, 20, -40, 70, 24, 4, '#fff3c4', { w: 3 }); circ(ctx, 55, 30, 16, '#ffffff', { w: 4 }); ctx.restore(); }
function speakerPole(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -8, -300, 16, 300, 3, '#8a8f9c'); for (const [dx, a] of [[-50, -0.4], [50, 0.4]]) { ctx.save(); ctx.translate(dx * 0.4, -270); ctx.rotate(a); poly(ctx, [[-14, -16], [14, -16], [40, -46], [-40, -46]], '#d8dee8', { w: 5 }); ctx.restore(); } ctx.restore(); }
function msgBoard(ctx, x, y, s, notes, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -330, -230, 660, 400, 10, '#9c6a40', { w: 6 }); rrect(ctx, -300, -200, 600, 340, 4, '#2f5a43', { stroke: null }); text(ctx, '伝言板', 0, -260, { size: 50, color: INK, outline: null });
  notes.forEach((n, i) => { if (k * notes.length > i) text(ctx, n, -270, -140 + i * 82, { size: 44, color: '#f6f3e6', outline: null, align: 'left' }); }); ctx.restore(); }
function pie(ctx, x, y, r, f, col) { circ(ctx, x, y, r, '#e9e4d8', { w: 6 }); if (f > 0) { ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); } }
function globe(ctx, x, y, r, u) { circ(ctx, x, y, r, '#5fb3e0', { w: 7 }); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 3, 0, Math.PI * 2); ctx.clip(); const o = (u * 40) % (r * 4);
  for (const [dx, dy, rx, ry] of [[-0.4, -0.3, 0.35, 0.25], [0.3, -0.1, 0.3, 0.4], [-0.1, 0.45, 0.25, 0.2], [0.75, 0.4, 0.2, 0.15]]) for (const sh of [0, r * 4]) ell(ctx, x + dx * r - o + sh - r, y + dy * r, rx * r, ry * r, '#8fcc7c', 0.3, { w: 5 }); ctx.restore(); circ(ctx, x, y, r, null, { w: 7 }); }
function chat(ctx, x, y, w, label, side = 1, col = '#ffffff') { rrect(ctx, x - w / 2, y - 45, w, 90, 40, col, { w: 5 }); poly(ctx, [[x + side * (w / 2 - 50), y + 38], [x + side * (w / 2 - 10), y + 70], [x + side * (w / 2 - 80), y + 44]], col, { w: 5 }); ctx.fillStyle = col; ctx.fillRect(x + side * (w / 2 - 80) - 20, y + 30, 50, 12); text(ctx, label, x, y + 2, { size: 44, color: INK, outline: null }); }
function bigNo(ctx, x, y, s, k) { if (k <= 0) return; const r = 70 * s * easeBack(k); circ(ctx, x, y, r, null, { w: 30 * s, stroke: INK }); circ(ctx, x, y, r, null, { w: 18 * s, stroke: RED }); line(ctx, [x - r * 0.7, y - r * 0.7], [x + r * 0.7, y + r * 0.7], { w: 30 * s }); line(ctx, [x - r * 0.7, y - r * 0.7], [x + r * 0.7, y + r * 0.7], { w: 18 * s, color: RED }); }
function park(ctx, u) { sky(ctx, u, '#8fd0f2', '#e6f6fd', 600); clouds(ctx, u, [100, 220, 90]); flatRect(ctx, 0, 600, W, 480, '#8fcf6a'); line(ctx, [0, 600], [W, 600]); for (const x of [160, 560, 1380, 1760]) tree(ctx, x, 620, 1.2);
  poly(ctx, [[1080, 600], [1100, 380], [1130, 380], [1250, 600]], '#ffd23f'); rrect(ctx, 1085, 360, 60, 30, 6, RED); }
function liveBg(ctx, u, c1, c2) { dotsBg(ctx, c1, c2, u); }
function shakeT(u, amt) { return [Math.sin(u * 40) * amt, Math.cos(u * 47) * amt]; }
function lie(ctx, who, x, y, sc, t) { ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2); guy(ctx, who, 0, 0, sc, { pose: 'slump', face: { eyes: 'closed', mouth: 'o' } }, t); ctx.restore(); }


// ---------- lottery-episode props ----------
const GOLD = '#ffd23f', NAVY = '#1c2340';
const shadesHair = (ctx, fr) => { L.hairShort('#1f1d1c')(ctx, fr); const a = fr(66 * 0.08, 0), b = fr(66 * 0.48, 0); for (const p of [a, b]) ell(ctx, p[0], p[1], 20, 14, '#1f1d1c', 0, { w: 3 }); line(ctx, a, b, { w: 5 }); };
const SCAM = { top: '#2b2a29', bottom: '#2b2a29', hair: shadesHair, collar: '#ffffff', tie: '#c9a520' };
const BANKER = { top: '#4a5568', bottom: '#4a5568', hair: L.combine(L.hairShort('#6b6a69'), L.glasses), collar: '#ffffff', tie: '#1f6fd1' };
const MOM = { top: '#e8a0a0', bottom: '#6a5f55', hair: L.hairBob('#6b6a69') };
const yen = n => '¥' + Math.round(n).toLocaleString('en-US');
function ticket(ctx, x, y, s = 1, rot = 0, nums = '07組 123456') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -200, -100, 400, 200, 12, '#fff3f6', { w: 6 }); rrect(ctx, -200, -100, 400, 56, [12, 12, 0, 0], '#e0493b', { w: 6 }); text(ctx, '年末ジャンボ', 0, -72, { size: 34, color: '#fff', outline: null });
  circ(ctx, -140, 30, 40, GOLD, { w: 4 }); text(ctx, '宝', -140, 32, { size: 40, color: '#a8761e', outline: null }); text(ctx, nums, 50, 30, { size: 46, color: INK, outline: null }); ctx.restore(); }
function hud(ctx, u, from, to, { dur = 1.4, t0 = 0.3 } = {}) { const k = easeOut(prog(u, t0, t0 + dur)); const v = lerp(from, to, k); const down = to < from && k > 0 && k < 1, up = to > from && k > 0 && k < 1;
  ctx.save(); ctx.translate(1530, 70); rrect(ctx, -330, -46, 660, 92, 22, 'rgba(255,255,255,0.95)', { w: 6 }); rrect(ctx, -330, -46, 150, 92, [22, 0, 0, 22], '#2f5a43', { w: 6 }); text(ctx, '残高', -255, 2, { size: 40, color: '#fff', outline: null });
  text(ctx, yen(v), 70, 3, { size: 50, color: down ? RED : up ? '#2e8b57' : INK, outline: null }); ctx.restore(); }
function badge(ctx, u, label, col = NAVY) { pop(ctx, u, 0.05, 200, 70, c => { rrect(c, -170, -46, 340, 92, 20, col, { w: 6 }); text(c, label, 0, 2, { size: 50, color: GOLD, outline: null }); }); }
function bigTV(ctx, x, y, s, draw) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -300, -190, 600, 370, 18, '#3b3a39'); rrect(ctx, -276, -168, 552, 326, 8, '#1f6fd1', { stroke: null }); if (draw) draw(ctx); rrect(ctx, -60, 180, 120, 30, 6, '#3b3a39'); rrect(ctx, -160, 206, 320, 20, 6, '#3b3a39'); ctx.restore(); }
function booklet(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -150, -200, 300, 400, 10, '#2f5aa8', { w: 7 }); rrect(ctx, -150, -200, 34, 400, [10, 0, 0, 10], '#24477f', { w: 5 });
  text(ctx, '【その日】', 16, -90, { size: 44, color: '#fff', outline: null }); text(ctx, 'から', 16, -20, { size: 44, color: '#fff', outline: null }); text(ctx, '読む本', 16, 50, { size: 54, color: GOLD, outline: null }); for (let i = 0; i < 3; i++) line(ctx, [-90, 120 + i * 20], [120, 120 + i * 20], { w: 3, color: '#8fb0e0' }); ctx.restore(); }
function passbook(ctx, x, y, s, amount, hl = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -380, -230, 760, 460, 16, '#2e8b57', { w: 7 }); rrect(ctx, -350, -200, 700, 400, 8, '#fbfbf3', { w: 4 }); text(ctx, '普通預金 通帳', 0, -160, { size: 40, color: '#2e8b57', outline: null });
  for (let i = 0; i < 4; i++) line(ctx, [-320, -110 + i * 70], [320, -110 + i * 70], { w: 2, color: '#cfd8cf' }); text(ctx, 'お預り', -220, -40, { size: 38, color: INK, outline: null }); text(ctx, '残高', -220, 100, { size: 44, color: INK, outline: null });
  text(ctx, yen(amount), 120, 100, { size: 64, color: hl ? RED : INK, outline: null }); ctx.restore(); }
function sportsCar(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-260, -40], [-250, -100], [-110, -120], [-40, -180], [110, -180], [200, -110], [260, -95], [270, -40]], col, { w: 6 }); poly(ctx, [[-30, -170], [100, -170], [170, -115], [-80, -115]], '#bfe3f6', { w: 4 });
  for (const wx of [-160, 170]) { circ(ctx, wx, -36, 48, '#2b2a29', { w: 6 }); circ(ctx, wx, -36, 22, '#c9c9c9', { w: 4 }); } ctx.restore(); }
function tower(ctx, x, y, s, u, lit = true) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -150, -900, 300, 900, 8, '#9fb0c8', { w: 6 }); for (let r = 0; r < 16; r++) for (let c = 0; c < 4; c++) rrect(ctx, -126 + c * 66, -870 + r * 54, 48, 34, 3, r === 0 && lit ? GOLD : '#5d6a88', { w: 2 });
  if (lit) { ctx.globalAlpha = 0.25 + 0.15 * Math.sin(u * 6); circ(ctx, 0, -860, 220, GOLD, { stroke: null }); } ctx.restore(); }
function discoBall(ctx, x, y, r, u) { line(ctx, [x, 0], [x, y - r], { w: 4 }); circ(ctx, x, y, r, '#c9d1dc', { w: 5 }); for (let i = -2; i <= 2; i++) { line(ctx, [x - r * 0.95, y + i * r * 0.35], [x + r * 0.95, y + i * r * 0.35], { w: 2, color: '#8a96a8' }); } for (let i = 0; i < 6; i++) { const a = u * 2 + i; sparkle(ctx, x + Math.cos(a) * r * 1.6, y + Math.sin(a) * r * 1.2, 0.5, i % 2 ? GOLD : '#ffffff'); } }
function suitcase(ctx, x, y, s, label) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -40, -130, 80, 40, 10, null, { w: 8 }); rrect(ctx, -150, -100, 300, 200, 18, '#6b4a2b', { w: 6 }); line(ctx, [-150, -20], [150, -20], { w: 4 }); text(ctx, label, 0, 40, { size: 52, color: GOLD, outline: INK, ow: 7 }); ctx.restore(); }
function giftBox(ctx, x, y, s, label) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -130, -100, 260, 200, 8, '#e0493b', { w: 6 }); rrect(ctx, -150, -140, 300, 50, 8, '#e85a4c', { w: 6 }); rrect(ctx, -20, -140, 40, 240, 0, GOLD, { w: 4 }); ell(ctx, -40, -160, 40, 22, GOLD, -0.4, { stroke: INK }); ell(ctx, 40, -160, 40, 22, GOLD, 0.4, { stroke: INK }); text(ctx, label, 0, 30, { size: 56, color: '#fff', outline: INK, ow: 8 }); ctx.restore(); }
function check(ctx, x, y, s, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * easeBack(k), s * easeBack(k)); circ(ctx, 0, 0, 40, '#2e8b57', { w: 5 }); poly(ctx, [[-20, 0], [-6, 16], [22, -16]], null, { close: false, w: 9, stroke: '#ffffff' }); ctx.restore(); }
function flyBills(ctx, u, x, y, n = 10, sp = 1) { for (let i = 0; i < n; i++) { const f = ((u * 0.6 * sp + i / n) % 1); bill(ctx, x + Math.sin(i * 2.3) * 300 * f + f * 200, y - f * 600, Math.sin(u * 4 + i) * 0.6, 0.8); } }
function newsCard(ctx, x, y, s, head, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -230, -150, 460, 300, 6, '#fbf8ef', { w: 6 }); text(ctx, 'NEWS', -140, -105, { size: 40, color: RED, outline: null }); line(ctx, [-200, -70], [200, -70], { w: 4 });
  head.split('\n').forEach((h, i) => text(ctx, h, 0, -20 + i * 60, { size: 44, color: INK, outline: null })); for (let i = 0; i < 2; i++) line(ctx, [-190, 90 + i * 22], [190 - i * 80, 90 + i * 22], { w: 5, color: '#c9c3b5' }); ctx.restore(); }
function aptRoom(ctx, night = false) { room(ctx, { wall: night ? '#4a5070' : '#f3ead8', side: night ? '#3c4260' : '#e8dcc4', ceil: night ? '#363b55' : '#ebe2cf', floor: night ? '#7a5a40' : '#c88f5c', rug: [960, 900, 600, night ? '#6a5a8a' : '#e9b872'] }); }
function bankRoom(ctx) { flatBg(ctx, '#efe6d2', '#e4d8bf'); for (let i = 0; i < 9; i++) line(ctx, [i * 240, 0], [i * 240, 700], { w: 3, color: '#dccfb2' }); flatRect(ctx, 0, 700, W, 380, '#7a2e2e'); line(ctx, [0, 700], [W, 700]);
  rrect(ctx, 760, 140, 400, 280, 8, '#c9a64a', { w: 6 }); rrect(ctx, 780, 160, 360, 240, 4, '#8fb7a0', { stroke: null }); poly(ctx, [[780, 400], [900, 260], [980, 340], [1060, 280], [1140, 400]], '#5d8a6a', { stroke: null }); }
function taxCard(ctx, x, y, label, col, k = 1, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); rrect(ctx, -200, -120, 400, 240, 18, '#ffffff', { w: 7 }); rrect(ctx, -200, -120, 400, 64, [18, 18, 0, 0], col, { w: 7 }); text(ctx, '¥', 0, -86, { size: 44, color: '#fff', outline: null }); text(ctx, label, 0, 30, { size: 64, color: INK, outline: null }); ctx.restore(); }
const OL0 = { top: '#e9d8b8', bottom: '#3a3f4a', hair: L.hairBob('#2a2522'), collar: '#ffffff' };
const ORANGE = '#ff9f1c', TEAL = '#2a9d8f';
function envB(ctx, x, y, s, label = '100万円', rot = 0) { envelope(ctx, x, y, s, label, rot); }
function bar(ctx, x, base, w, h, col, label, val) { rrect(ctx, x - w / 2, base - h, w, h, 10, col, { w: 6 }); text(ctx, val, x, base - h - 50, { size: 64, color: INK, outline: '#fff', ow: 8 }); text(ctx, label, x, base + 50, { size: 48, color: INK, outline: '#fff', ow: 6 }); }
function payslip(ctx, x, y, s, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -260, -330, 520, 660, 12, '#ffffff', { w: 7 }); text(ctx, '賞与明細', 0, -270, { size: 50, color: INK, outline: null }); line(ctx, [-220, -230], [220, -230], { w: 4 });
  const R = [['支給額', '1,000,000', INK], ['社会保険料', '−', RED], ['所得税', '−', RED], ['差引支給額', '約80万円', '#2e8b57']]; R.forEach(([a, b, c], i) => { if (k < i / 4) return; const yy = -160 + i * 120; text(ctx, a, -110, yy, { size: 40, color: INK, outline: null }); text(ctx, b, 120, yy, { size: 44, color: c, outline: null }); line(ctx, [-220, yy + 50], [220, yy + 50], { w: 2, color: '#ccc' }); }); ctx.restore(); }
function hotel(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -200, -520, 400, 520, 8, '#e8d6c0', { w: 7 }); rrect(ctx, -220, -560, 440, 60, 8, '#8a4a5a', { w: 7 }); text(ctx, 'HOTEL', 0, -528, { size: 40, color: '#fff', outline: null });
  for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) rrect(ctx, -170 + c * 90, -470 + r * 80, 60, 50, 4, '#ffe27a', { w: 4 }); rrect(ctx, -50, -110, 100, 110, 4, BROWN, { w: 5 }); ctx.restore(); }
const BROWN = '#8a5a3c';
function wallet(ctx, x, y, s, fat = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -140, -90 * fat, 280, 180 * fat, 26, '#6b4a2b', { w: 7 }); rrect(ctx, 40, -40, 110, 80, 20, '#8a6a4a', { w: 6 }); circ(ctx, 110, 0, 14, GOLD, { w: 4 }); ctx.restore(); }
function people(ctx, x, y, n, cols, s = 1) { for (let i = 0; i < n; i++) { const px = x + (i % 25) * 46 * s, py = y + Math.floor(i / 25) * 70 * s; circ(ctx, px, py, 14 * s, '#f2c9a5', { w: 3 }); rrect(ctx, px - 16 * s, py + 16 * s, 32 * s, 36 * s, 10 * s, cols[i % cols.length], { w: 3 }); } }
function cart(ctx, x, y, s, n) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-200, -160], [180, -160], [150, 20], [-170, 20]], '#cfd8e3', { w: 7 }); line(ctx, [-200, -160], [-260, -230], { w: 8 }); circ(ctx, -120, 70, 30, INK, { stroke: null }); circ(ctx, 110, 70, 30, INK, { stroke: null });
  const C = ['#e0493b', '#ffd23f', '#4cae5a', '#4f7cc9', '#c58ad6', '#ff9f1c']; for (let i = 0; i < n; i++) rrect(ctx, -170 + (i % 3) * 110, -240 - Math.floor(i / 3) * 90, 90, 80, 10, C[i % 6], { w: 5 }); ctx.restore(); }

// ---------- minimum-wage episode helpers ----------
const YUMI = { top: '#e8a0a0', bottom: '#5a6a8a', hair: L.hairBob('#3a2a1e'), collar: '#ffffff' };
const KOU = { top: '#2f3e66', bottom: '#2f3e66', hair: L.hairShort('#1f1d1c'), collar: '#ffffff' };
const CLERKT = { ...CAST.clerk, hair: L.hairMessy || CAST.takeru.hair };
function konbini(ctx, u) { bgKonbini(ctx, 0, 0, W, H); rrect(ctx, 0, 690, W, 40, 0, '#4cae5a', { stroke: null }); }
function counter(ctx, x = 960, w = 900) { rrect(ctx, x - w / 2, 700, w, 240, 10, '#e9dcc4', { w: 6 }); rrect(ctx, x - w / 2, 690, w, 30, 6, '#b88a5a', { w: 5 }); }
function register(ctx, x, y, s = 1, self = false) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -110, -60, 220, 70, 8, '#3b3a39'); rrect(ctx, -90, -190, 180, 120, 8, self ? '#4f7cc9' : '#4a4a4a'); rrect(ctx, -76, -176, 152, 92, 4, self ? '#bfe3f6' : '#9fd0ef', { stroke: null }); if (self) text(ctx, 'セルフ', 0, -130, { size: 34, color: '#1f6fd1', outline: null }); else text(ctx, '¥', 0, -130, { size: 50, color: '#1f6fd1', outline: null }); ctx.restore(); }
function tele(ctx, u, t0, x, y, s, { size = 150, color = YEL, rot = -0.03 } = {}) { pop(ctx, u, t0, x, y, c => title(c, s, 0, 0, { size, color, rot })); }
function plate(ctx, u, t0, x, y, w, h, lines, { fill = '#ffffff', col = INK, size = 60 } = {}) { pop(ctx, u, t0, x, y, c => { rrect(c, -w / 2, -h / 2, w, h, 26, fill, { w: 7 }); lines.forEach((l, i) => text(c, l[0], 0, (i - (lines.length - 1) / 2) * size * 1.3, { size: l[2] || size, color: l[1] || col, outline: null })); }); }
function wageTag(ctx, x, y, s, label, col = YEL, rot = 0.05) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -200, -80, 400, 160, 22, col, { w: 7 }); text(ctx, '時給', -120, 0, { size: 44, color: INK, outline: null }); text(ctx, label, 50, 4, { size: 70, color: INK, outline: null }); ctx.restore(); }
function secCard(ctx, u, label, sub, c1, c2) { flatBg(ctx, c1, c2); rays(ctx, W / 2, 500, '#ffffff', u, 20, 0.22); pop(ctx, u, 0.05, W / 2, 430, c => { calendar(c, 0, 0, label, 2.2); }); if (sub) tele(ctx, u, 0.4, W / 2, 800, sub, { size: 96, color: '#ffffff' }); }
function sushi(ctx, x, y, s, col = '#f28a6b', plateCol = '#ffffff') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(ctx, 0, 20, 110, 30, plateCol, 0, { stroke: INK }); ell(ctx, 0, 0, 70, 26, '#ffffff', 0, { stroke: INK }); ell(ctx, 0, -18, 78, 22, col, 0, { stroke: INK }); ctx.restore(); }
function ramen(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-150, -40], [150, -40], [100, 80], [-100, 80]], '#e0493b'); ell(ctx, 0, -40, 150, 34, '#f3d9a0', 0, { stroke: INK }); for (let i = 0; i < 4; i++) line(ctx, [-90 + i * 50, -46], [-70 + i * 50, -30], { w: 4, color: '#d9a54a' }); circ(ctx, 60, -48, 22, '#ffffff'); circ(ctx, 60, -48, 10, YEL, { stroke: null }); ctx.restore(); }
function onigiri(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[0, -80], [80, 50], [-80, 50]], '#ffffff', { w: 6 }); rrect(ctx, -40, 0, 80, 54, 4, '#2b3a2b'); ctx.restore(); }
function tablet(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -120, -170, 240, 300, 18, '#3b3a39'); rrect(ctx, -104, -154, 208, 268, 8, '#ffffff', { stroke: null }); for (let i = 0; i < 4; i++) rrect(ctx, -90 + (i % 2) * 100, -140 + Math.floor(i / 2) * 110, 80, 90, 8, ['#f2a65a', '#8fc27a', '#e88f8f', '#6fa8dc'][i], { w: 3 }); rrect(ctx, -90, 90, 180, 34, 8, '#e0493b', { w: 3 }); ctx.restore(); }
function robotArm(ctx, x, y, s, u) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -80, -30, 160, 60, 10, '#8a96a8'); const a = -1.2 + Math.sin(u * 2) * 0.3; const p1 = [Math.cos(a) * 160, Math.sin(a) * 160]; line(ctx, [0, 0], p1, { w: 30, color: INK }); line(ctx, [0, 0], p1, { w: 20, color: '#ffb347' }); circ(ctx, ...p1, 22, '#8a96a8'); ctx.restore(); }
function wrench(ctx, x, y, s, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -12, -10, 24, 160, 8, '#9aa3b5'); circ(ctx, 0, -20, 40, '#9aa3b5'); circ(ctx, 0, -40, 22, '#ffffff', { stroke: null }); ctx.restore(); }
function flag(ctx, x, y, s, kind) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -150, -100, 300, 200, 6, '#ffffff', { w: 6 });
  if (kind === 'us') { for (let i = 0; i < 7; i++) rrect(ctx, -150, -100 + i * 29, 300, 15, 0, RED, { stroke: null }); rrect(ctx, -150, -100, 130, 100, 0, BLUE, { stroke: null }); rrect(ctx, -150, -100, 300, 200, 6, null, { w: 6 }); }
  else if (kind === 'kr') { circ(ctx, 0, 0, 50, RED, { stroke: null }); ctx.beginPath(); ctx.arc(0, 0, 50, 0, Math.PI); ctx.fillStyle = BLUE; ctx.fill(); }
  else if (kind === 'jp') circ(ctx, 0, 0, 56, RED, { stroke: null });
  ctx.restore(); }
function scaleBal(ctx, u, x, y, l, r, tilt) { scale(ctx, x, y, tilt, l, r); }
function hpk(ctx, x, y, s, label, sub, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -170, -110, 340, 220, 20, col, { w: 7 }); text(ctx, label, 0, -30, { size: 52, color: '#ffffff', outline: INK, ow: 8 }); text(ctx, sub, 0, 45, { size: 46, color: '#ffffff', outline: INK, ow: 8 }); ctx.restore(); }
const T = (who, x, y, sc, pose, face, facing = 1) => [who, x, y, sc, { pose, face, facing }];
const HAPPY = { mouth: 'open', brows: 0.3 }, SHOCK = { eyes: 'shock', mouth: 'wide', brows: -0.8, sweat: true }, WORRY = { mouth: 'o', brows: -0.7, sweat: true }, SAD = { mouth: 'line', brows: -0.9, eyes: 'closed' };
const CLERK = { ...CAST.clerk, hair: CAST.takeru.hair }, KYAKU = CAST.woman, TENCHO = { ...CAST.misaki, top: '#ffffff', collar: '#e0493b' };
// ---------- shohizei props ----------
function receipt(ctx, x, y, s, rows, total, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); const h = 140 + rows.length * 56;
  poly(ctx, [[-170, -h / 2], [170, -h / 2], [170, h / 2], ...Array.from({ length: 9 }, (_, i) => [170 - (i + 1) * 340 / 9 + (i % 2 ? 0 : 0), h / 2 + (i % 2 ? 0 : 14)]), [-170, h / 2]], '#ffffff', { w: 5 });
  text(ctx, 'レシート', 0, -h / 2 + 40, { size: 34, color: INK, outline: null }); rows.forEach(([a, b, c], i) => { text(ctx, a, -150, -h / 2 + 100 + i * 56, { size: 34, color: c || INK, outline: null, align: 'left' }); text(ctx, b, 150, -h / 2 + 100 + i * 56, { size: 34, color: c || INK, outline: null, align: 'right' }); });
  line(ctx, [-150, h / 2 - 50], [150, h / 2 - 50], { w: 3 }); text(ctx, total, 0, h / 2 - 16, { size: 44, color: RED, outline: null }); ctx.restore(); }
function taxBadge(ctx, x, y, s, label, col = RED) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); circ(ctx, 0, 0, 90, col, { w: 7 }); circ(ctx, 0, 0, 72, null, { w: 4, stroke: '#ffffff' }); text(ctx, label, 0, 4, { size: label.length > 2 ? 62 : 80, color: '#ffffff', outline: null }); ctx.restore(); }
function bag(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-90, -60], [90, -60], [110, 120], [-110, 120]], '#f6efe0', { w: 6 }); line(ctx, [-50, -60], [-40, -120], { w: 6 }); line(ctx, [50, -60], [40, -120], { w: 6 }); line(ctx, [-40, -120], [40, -120], { w: 6 }); text(ctx, '持ち帰り', 0, 40, { size: 30, color: INK, outline: null }); ctx.restore(); }
function eatTable(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -200, -20, 400, 30, 6, '#b88a5a', { w: 5 }); rrect(ctx, -12, 10, 24, 140, 4, '#8a6a4a', { w: 4 }); rrect(ctx, -90, 140, 180, 16, 4, '#8a6a4a', { w: 4 }); ctx.restore(); }
function superBg(ctx, u, night = false) { flatBg(ctx, night ? '#3a4466' : '#fff6e6', night ? '#2a3150' : '#ffeccc'); flatRect(ctx, 0, 0, W, 60, RED); text(ctx, 'スーパー', 200, 34, { size: 40, color: '#fff', outline: null });
  for (let r = 0; r < 3; r++) { rrect(ctx, 60, 200 + r * 150, W - 120, 14, 2, '#b9b9b9', { w: 3 }); for (let c = 0; c < 16; c++) rrect(ctx, 80 + c * 112, 132 + r * 150, 70, 68, 6, ['#f2a65a', '#8fc27a', '#e88f8f', '#6fa8dc', '#ffd966', '#c58ad6'][(c + r * 2) % 6], { w: 3 }); }
  flatRect(ctx, 0, 700, W, 380, night ? '#5c6a8a' : '#e6e0d4'); line(ctx, [0, 700], [W, 700]); }
function shokudo(ctx, u, dim = false) { flatBg(ctx, dim ? '#d9cbb3' : '#fbe9cf', dim ? '#cdbc9f' : '#f6dcb6'); rrect(ctx, 0, 0, W, 120, 0, '#7a2e2e', { stroke: null }); text(ctx, '定食 さくら', W / 2, 62, { size: 60, color: '#fff3d6', outline: null });
  for (let i = 0; i < 4; i++) rrect(ctx, 140 + i * 430, 180, 300, 90, 8, '#fffaf0', { w: 4 }); ['からあげ定食', 'さば定食', 'カレー', 'うどん'].forEach((s, i) => text(ctx, s, 290 + i * 430, 226, { size: 38, color: INK, outline: null }));
  flatRect(ctx, 0, 720, W, 360, '#c99a6a'); line(ctx, [0, 720], [W, 720]); }
function shelfTags(ctx, u, k) { for (let i = 0; i < 5; i++) { const flip = k > i / 5; pop(ctx, u, 0, 260 + i * 350, 560, c => priceTag(c, 0, 0, flip ? '1%' : '8%', 1.1, 0.06, flip ? YEL : '#ffffff')); } }
function money(ctx, x, y, label, col = YEL, s = 1) { pop(ctx, 1, 0, x, y, c => { rrect(c, -260 * s, -80 * s, 520 * s, 160 * s, 24, col, { w: 7 }); text(c, label, 0, 4, { size: 80 * s, color: INK, outline: null }); }); }
function bigPct(ctx, u, t0, x, y, label, col = RED, size = 220) { tele(ctx, u, t0, x, y, label, { size, color: col }); }
function queue(ctx, o, n, x0, y) { for (let i = 0; i < n; i++) guy(ctx, [CAST.man, CAST.woman, CAST.elder, KYAKU][i % 4], x0 + i * 170, y, 0.55, { pose: 'stand', face: { mouth: 'line' }, facing: -1 }, o.t + i); }
function shutter(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -200, -300, 400, 300, 4, '#b9bfc8', { w: 6 }); for (let i = 1; i < 10; i++) line(ctx, [-200, -300 + i * 30], [200, -300 + i * 30], { w: 3 }); rrect(ctx, -110, -200, 220, 80, 6, '#ffffff', { w: 4 }); text(ctx, '閉店', 0, -158, { size: 44, color: RED, outline: null }); ctx.restore(); }

// ---------- kabe props ----------
const PART = { ...CAST.misaki, top: '#4cae5a', collar: '#ffffff' }, BOSS = { ...CAST.man, top: '#ffffff', collar: '#e0493b' };
function wall(ctx, x, y, label, { s = 1, col = '#c0603f', alpha = 1, crack = 0 } = {}) { if (alpha <= 0) return; ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.scale(s, s);
  rrect(ctx, -150, -300, 300, 300, 6, col, { w: 6 }); for (let r = 0; r < 6; r++) { line(ctx, [-150, -300 + r * 50], [150, -300 + r * 50], { w: 3, color: '#8a3f28' }); for (let c = 0; c < 3; c++) { const bx = -150 + c * 100 + (r % 2 ? 50 : 0); if (bx > -150 && bx < 150) line(ctx, [bx, -300 + r * 50], [bx, -250 + r * 50], { w: 3, color: '#8a3f28' }); } }
  if (crack > 0) poly(ctx, [[-20, -300], [10, -220], [-30, -150], [20, -60], [-10, 0]], null, { close: false, w: 8 * crack, stroke: INK });
  rrect(ctx, -170, -380, 340, 90, 14, '#ffffff', { w: 6 }); text(ctx, label, 0, -334, { size: 56, color: INK, outline: null }); ctx.restore(); }
function graph(ctx, x, y, w, h, kind, k = 1, col = BLUE) { line(ctx, [x, y], [x, y - h], { w: 6 }); line(ctx, [x, y], [x + w, y], { w: 6 }); text(ctx, '手取り', x + 10, y - h - 40, { size: 40, color: INK, outline: null, align: 'left' }); text(ctx, '年収', x + w - 40, y + 44, { size: 40, color: INK, outline: null });
  const pts = []; const n = 60; for (let i = 0; i <= n * k; i++) { const f = i / n; let v = f; if (kind === 'step') v = f < 0.55 ? f : f - 0.22; if (kind === 'cliff') v = f < 0.55 ? f : f - 0.4; pts.push([x + f * w, y - v * h * 0.9]); if (kind !== 'slope' && i > 0 && Math.abs(i / n - 0.55) < 1 / n / 2 + 1e-9) {} }
  if (pts.length > 1) poly(ctx, pts, null, { close: false, w: 12, stroke: col }); }
function shiftTable(ctx, x, y, marks, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -380, -220, 760, 440, 16, '#ffffff', { w: 6 }); text(ctx, '12月 シフト表', 0, -180, { size: 44, color: INK, outline: null });
  for (let r = 0; r < 4; r++) { line(ctx, [-360, -130 + r * 80], [360, -130 + r * 80], { w: 3, color: '#b9b9b9' }); for (let c = 0; c < 7; c++) { const m = marks[(r * 7 + c) % marks.length]; text(ctx, m, -290 + c * 96, -90 + r * 80, { size: 48, color: m === '○' ? GRN : RED, outline: null }); } } ctx.restore(); }
function pieK(ctx, x, y, r, f, col = RED) { circ(ctx, x, y, r, '#e3e9f3', { w: 6 }); ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * f); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
function clockK(ctx, x, y, r, hrs) { circ(ctx, x, y, r, '#ffffff', { w: 6 }); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; line(ctx, [x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8], [x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92], { w: 4 }); } line(ctx, [x, y], [x, y - r * 0.6], { w: 8 }); line(ctx, [x, y], [x + r * 0.5, y + r * 0.1], { w: 8 }); text(ctx, hrs, x, y + r + 60, { size: 60, color: INK, outline: null }); }
function hole(ctx, x, y, s = 1) { ell(ctx, x, y, 260 * s, 70 * s, '#3b3a39', 0, { stroke: INK }); ell(ctx, x, y - 6 * s, 230 * s, 52 * s, '#1f1d1c', 0, { stroke: null }); }
const shop = (ctx, u) => konbini(ctx, u);
const N = (ctx, u, o, a, b, c2 = YEL, bg = ['#f3f6fb', '#e3e9f3']) => { flatBg(ctx, bg[0], bg[1]); if (a) tele(ctx, u, 0.05, W / 2, 360, a, { size: 110, color: '#ffffff' }); if (b) tele(ctx, u, o.b(0.35), W / 2, 600, b, { size: 130, color: c2 }); };
const TK = (ctx, u, o, face, pose, a, b, col = YEL) => { dotsBg(ctx, '#ffe3a8', '#ffd27a', u); guy(ctx, CLERK, 560, 580, 1.05, { pose, face }, o.t); if (a) tele(ctx, u, 0.05, 1340, 300, a, { size: 110, color: '#ffffff' }); if (b) tele(ctx, u, o.b(0.4), 1340, 540, b, { size: 100, color: col }); };
// 1
add((ctx, u, o) => { shop(ctx, u); guy(ctx, PART, 760, 640, 1.0, { pose: 'slump', face: WORRY }, o.t); guy(ctx, BOSS, 1240, 640, 1.0, { pose: 'think', face: { mouth: 'o' }, facing: -1 }, o.t); plate(ctx, u, 0.2, 760, 220, 820, 150, [['12月は シフトに入れません…', INK, 56]]); });
// 2
add((ctx, u, o) => { shop(ctx, u); guy(ctx, CLERK, 600, 640, 1.1, { pose: 'shock', face: SHOCK }, o.t); tele(ctx, u, 0.05, 1320, 260, 'マジか…！', { size: 130, color: '#ffffff' }); tele(ctx, u, o.b(0.5), 1320, 500, 'パートさん 3人目！', { size: 100, color: RED }); });
// 3
add((ctx, u, o) => { flatBg(ctx, '#fff8ec', '#ffeccc'); calendar(ctx, 460, 520, '12月', 1.1); wall(ctx, 1300, 820, '年収の壁', { s: 1.4 }); tele(ctx, u, o.b(0.3), W / 2, 140, '働きたいのに 働けない', { size: 100, color: RED }); });
// 4 title
add((ctx, u, o) => { dotsBg(ctx, '#ffd27a', '#ffc04d', u); rays(ctx, W / 2, 520, '#ffffff', u, 20, 0.3);
  pop(ctx, u, 0.05, W / 2, 170, c => { rrect(c, -180, -60, 360, 120, 20, RED, { w: 7 }); text(c, 'もしも', 0, 3, { size: 76, color: '#fff', outline: null }); });
  tele(ctx, u, 0.3, W / 2, 400, '年収の壁が', { size: 130, color: '#ffffff' }); tele(ctx, u, o.b(0.35), W / 2, 640, 'ぜんぶ消えたら', { size: 150, color: YEL });
  guy(ctx, 'takeru', 230, 640, 0.7, { pose: 'point', face: HAPPY }, o.t); guy(ctx, PART, 1690, 640, 0.7, { pose: 'wave', face: HAPPY, facing: -1 }, o.t); }, { zoom: false });
// 5
add((ctx, u, o) => { flatBg(ctx, '#eef4ff', '#dbe6fb'); graph(ctx, 240, 900, 800, 600, 'step', clamp(u * 1.5)); pop(ctx, u, o.b(0.6), 690, 520, c => text(c, 'がくん！', 0, 0, { size: 80, color: RED }));
  plate(ctx, u, o.b(0.3), 1450, 520, 720, 300, [['年収の壁', RED, 100], ['手取りがへる', INK, 60], ['さかいめ', INK, 60]]); });
// 6
add((ctx, u, o) => { flatBg(ctx, '#fff8ec', '#ffeccc'); ['？', '？', '？', '？'].forEach((l, i) => pop(ctx, u, o.b(0.1 + i * 0.2), 330 + i * 420, 0, c => wall(c, 0, 820, l))); tele(ctx, u, 0.05, W / 2, 180, '有名な壁は 4つ', { size: 120, color: YEL }); });
// 7
add((ctx, u, o) => { flatBg(ctx, '#eef7ee', '#d6ecd6'); tele(ctx, u, 0.05, 500, 160, '① 所得税の壁', { size: 100, color: '#ffffff' }); wall(ctx, 500, 860, '103万円', { alpha: u < o.b(0.5) ? 1 : 0.35 }); if (u > o.b(0.5)) line(ctx, [380, 520], [620, 760], { w: 14, color: RED });
  pop(ctx, u, o.b(0.55), 1350, 0, c => wall(c, 0, 860, '160万円', { col: '#5f8fc0' })); tele(ctx, u, o.b(0.6), 1350, 200, '2025年 引き上げ', { size: 80, color: YEL }); pop(ctx, u, o.b(0.55), 930, 640, c => text(c, '→', 0, 0, { size: 150, color: RED })); });
// 8
add((ctx, u, o) => { flatBg(ctx, '#eef4ff', '#dbe6fb'); tele(ctx, u, 0.05, 520, 160, '② 106万円の壁', { size: 100, color: '#ffffff' }); wall(ctx, 520, 880, '106万円'); plate(ctx, u, o.b(0.3), 1350, 380, 760, 180, [['大きな会社で働く人', INK, 56]]); plate(ctx, u, o.b(0.6), 1350, 640, 760, 220, [['健康保険', BLUE, 70], ['厚生年金', BLUE, 70]]); });
// 9
add((ctx, u, o) => { flatBg(ctx, '#eef4ff', '#dbe6fb'); const k = clamp((u - o.b(0.3)) * 2); wall(ctx, 520, 880, '106万円', { alpha: 1 - k * 0.8, crack: k }); puff(ctx, 520, 700, k, 2);
  plate(ctx, u, 0.1, 1350, 340, 800, 220, [['2026年10月', RED, 76], ['金額のルール なくなる', INK, 56]]); plate(ctx, u, o.b(0.6), 1350, 660, 800, 200, [['週20時間以上で 加入', BLUE, 66]]); tele(ctx, u, 0.05, 1350, 860, '厚生労働省の資料より', { size: 50, color: '#ffffff' }); });
// 10
add((ctx, u, o) => TK(ctx, u, o, { mouth: 'o' }, 'think', '106万円の壁', 'もう消えた？'));
// 11
add((ctx, u, o) => { flatBg(ctx, '#fff1ec', '#ffd9cc'); pop(ctx, u, 0.05, W / 2, 0, c => wall(c, 0, 900, '130万円', { s: 1.6 })); tele(ctx, u, o.b(0.5), W / 2, 130, '③ 130万円の壁', { size: 120, color: RED }); });
// 12
add((ctx, u, o) => { flatBg(ctx, '#fff8ec', '#ffeccc'); house(ctx, 420, 760, 1.3); guy(ctx, PART, 760 + 300 * clamp((u - 0.3) * 2), 700, 0.8, { pose: 'stand', face: WORRY }, o.t); sign(ctx, 420, 140, 260, 100, '扶養', { size: 60 });
  plate(ctx, u, o.b(0.55), 1450, 420, 700, 260, [['自分で払う', INK, 60], ['国民年金', RED, 70], ['健康保険', RED, 70]]); });
// 13
add((ctx, u, o) => { flatBg(ctx, '#fff3d6', '#ffe0a0'); money(ctx, W / 2, 460, '年 20万円以上', '#ffffff', 1.4); tele(ctx, u, o.b(0.4), W / 2, 760, 'になることも', { size: 110, color: RED }); });
// 14
add((ctx, u, o) => { flatBg(ctx, '#eef4ff', '#dbe6fb'); guy(ctx, CLERK, 300, 640, 0.9, { pose: 'shock', face: SHOCK }, o.t);
  plate(ctx, u, 0.15, 900, 460, 560, 320, [['129万円', INK, 80], ['手取り 多い', GRN, 70]]); plate(ctx, u, o.b(0.45), 1520, 460, 560, 320, [['131万円', INK, 80], ['手取り 少ない', RED, 70]]); tele(ctx, u, o.b(0.7), 1200, 820, '逆転！？', { size: 130, color: YEL }); });
// 15
add((ctx, u, o) => { flatBg(ctx, '#f3f6fb', '#e3e9f3'); shiftTable(ctx, 640, 540, ['○', '○', '×', '×', '×', '○', '×'], 1.1); tele(ctx, u, o.b(0.55), 1480, 540, '働き控え', { size: 150, color: RED }); });
// 16
add((ctx, u, o) => { flatBg(ctx, '#eef7ee', '#d6ecd6'); pieK(ctx, 600, 540, 280, 0.6 * clamp(u * 2)); text(ctx, '約6割', 600, 540, { size: 110, color: '#fff' });
  plate(ctx, u, 0.15, 1400, 420, 760, 260, [['パートで働く', INK, 56], ['結婚している女性', INK, 56], ['働く時間を調整', RED, 64]]); text(ctx, '民間の調査', 1400, 700, { size: 50, color: INK, outline: null }); });
// 17
add((ctx, u, o) => N(ctx, u, o, '④ 新しい線', 'ニュースで話題'));
// 18
add((ctx, u, o) => { flatBg(ctx, '#f3f6fb', '#e3e9f3'); tv(ctx, 460, 480, 2.2, u); plate(ctx, u, 0.1, 1300, 230, 900, 150, [['報道：2029年度から', INK, 60]]); plate(ctx, u, o.b(0.3), 1300, 430, 900, 170, [['1人 年間 最大10万円ほど', RED, 64]]); plate(ctx, u, o.b(0.55), 1300, 640, 900, 170, [['年収 480万円くらいまで', BLUE, 64]]); tele(ctx, u, o.b(0.8), 1300, 820, '※調整中', { size: 70, color: '#ffffff' }); });
// 19
add((ctx, u, o) => { flatBg(ctx, '#fff8ec', '#ffeccc'); guy(ctx, CLERK, 300, 640, 0.9, { pose: 'shock', face: SHOCK }, o.t);
  plate(ctx, u, 0.1, 900, 460, 560, 320, [['480万円', INK, 80], ['10万円', GRN, 100]]); plate(ctx, u, o.b(0.45), 1520, 460, 560, 320, [['480万1円', INK, 80], ['0円？', RED, 110]]); });
// 20
add((ctx, u, o) => { flatBg(ctx, '#eef7ee', '#d6ecd6'); graph(ctx, 160, 900, 700, 560, 'cliff', clamp(u * 2), RED); text(ctx, '崖', 560, 820, { size: 110, color: RED }); if (u > o.b(0.45)) { graph(ctx, 1060, 900, 700, 560, 'slope', clamp((u - o.b(0.45)) * 2), GRN); text(ctx, '少しずつ', 1480, 300, { size: 90, color: GRN }); }
  tele(ctx, u, 0.05, W / 2, 130, '年収の崖', { size: 110, color: RED }); });
// 21
add((ctx, u, o) => { flatBg(ctx, '#e8f4ff', '#cfe6fb'); const k = clamp((u - 0.15) * 2); [['160万', 330], ['130万', 760], ['480万', 1190]].forEach(([l, x]) => { wall(ctx, x, 880, l, { s: 0.8, alpha: 1 - k }); puff(ctx, x, 700, k, 1.6); });
  if (k >= 1) graph(ctx, 300, 940, 1200, 600, 'slope', clamp((u - o.b(0.5)) * 2), GRN); tele(ctx, u, o.b(0.6), 1500, 200, 'なめらかに増える', { size: 90, color: YEL }); });
// 22
add((ctx, u, o) => { shop(ctx, u); calendar(ctx, W / 2, 460, '12月', 1.2); tele(ctx, u, 0.1, W / 2, 140, '消えた次の日', { size: 120, color: '#ffffff' }); });
// 23
add((ctx, u, o) => { shop(ctx, u); guy(ctx, PART, 760, 640, 1.05, { pose: 'cheer', face: HAPPY }, o.t); guy(ctx, BOSS, 1260, 640, 1.0, { pose: 'shock', face: { mouth: 'open' }, facing: -1 }, o.t); plate(ctx, u, 0.15, 760, 200, 860, 160, [['12月も シフト入れます！', GRN, 60]]); });
// 24
add((ctx, u, o) => { shop(ctx, u); guy(ctx, CLERK, 600, 640, 1.05, { pose: 'shock', face: SHOCK }, o.t); guy(ctx, PART, 1300, 640, 1.0, { pose: 'stand', face: HAPPY, facing: -1 }, o.t); tele(ctx, u, 0.05, 600, 180, 'マジか…！', { size: 110, color: '#ffffff' }); });
// 25
add((ctx, u, o) => { shop(ctx, u); guy(ctx, PART, 600, 640, 1.05, { pose: 'point', face: HAPPY }, o.t); plate(ctx, u, 0.2, 1300, 340, 820, 260, [['130万円をこえても', INK, 56], ['働いたほうが得！', RED, 80]]); });
// 26
add((ctx, u, o) => { flatBg(ctx, '#eef7ee', '#d6ecd6'); shiftTable(ctx, 760, 540, ['○'], 1.1); guy(ctx, BOSS, 1560, 640, 0.95, { pose: 'cheer', face: HAPPY, facing: -1 }, o.t); tele(ctx, u, o.b(0.5), 1560, 180, 'ほっ…', { size: 110, color: '#ffffff' }); });
// 27
add((ctx, u, o) => { dotsBg(ctx, '#e3f0ff', '#cfe3fb', u); [PART, CAST.woman, CAST.man, CAST.elder, CAST.misaki, CAST.nurse].forEach((c, i) => guy(ctx, c, 260 + i * 280, 700, 0.75, { pose: 'cheer', face: HAPPY }, o.t + i)); tele(ctx, u, 0.1, W / 2, 180, '全国で 働けるように', { size: 110, color: YEL }); });
// 28
add((ctx, u, o) => { flatBg(ctx, '#f3f6fb', '#e3e9f3'); const P = [[bgKonbini, 'お店'], [bgHospital, '病院'], [bgOffice, '工場・会社']]; P.forEach(([bg, l], i) => { const x = 100 + i * 590, y = 260; if (panel(ctx, x, y, 540, 480, bg, clamp((u - i * 0.12) * 3))) { panelEnd(ctx, x, y, 540, 480); } text(ctx, l, x + 270, 820, { size: 64, color: INK, alpha: clamp((u - i * 0.12) * 3) }); }); tele(ctx, u, o.b(0.6), W / 2, 150, '人手不足が 楽に', { size: 110, color: GRN }); });
// 29
add((ctx, u, o) => { flatBg(ctx, '#fff8ec', '#ffeccc'); calendar(ctx, W / 2, 500, '給料日', 1.3); tele(ctx, u, 0.1, W / 2, 150, '一か月後', { size: 120, color: '#ffffff' }); });
// 30
add((ctx, u, o) => { flatBg(ctx, '#fff3d6', '#ffe0a0'); guy(ctx, PART, 520, 600, 1.05, { pose: 'cheer', face: HAPPY }, o.t); envelope(ctx, 1300, 460, 1.6, '給料'); tele(ctx, u, o.b(0.5), 1300, 780, '＋8万円くらい', { size: 110, color: RED }); });
// 31
add((ctx, u, o) => TK(ctx, u, o, { mouth: 'o' }, 'think', 'でも保険料は', '払うんでしょ？'));
// 32
add((ctx, u, o) => { flatBg(ctx, '#f3f6fb', '#e3e9f3'); plate(ctx, u, 0.1, W / 2, 440, 1200, 260, [['壁が消えても', INK, 70], ['保険料は ただじゃない', RED, 90]]); });
// 33
add((ctx, u, o) => { flatBg(ctx, '#eef7ee', '#d6ecd6'); graph(ctx, 300, 920, 1300, 640, 'slope', clamp(u * 1.5), GRN); plate(ctx, u, o.b(0.4), 1350, 300, 700, 200, [['保険料も 少しずつ', INK, 60]]); });
// 34
add((ctx, u, o) => { flatBg(ctx, '#eef4ff', '#dbe6fb'); graph(ctx, 160, 900, 700, 560, 'step', 1, RED); text(ctx, '階段', 510, 220, { size: 100, color: RED }); pop(ctx, u, o.b(0.4), 960, 600, c => text(c, '→', 0, 0, { size: 140, color: INK })); if (u > o.b(0.5)) { graph(ctx, 1060, 900, 700, 560, 'slope', clamp((u - o.b(0.5)) * 2), GRN); text(ctx, '坂道', 1410, 220, { size: 100, color: GRN }); } });
// 35
add((ctx, u, o) => TK(ctx, u, o, HAPPY, 'point', 'なるほど', '働くほど 手取り増える', GRN));
// 36
add((ctx, u, o) => { flatBg(ctx, '#fff8ec', '#ffeccc'); guy(ctx, PART, 520, 620, 1.0, { pose: 'point', face: HAPPY }, o.t); clockK(ctx, 1300, 460, 200, '週30時間'); tele(ctx, u, 0.05, W / 2, 120, '半年後', { size: 110, color: '#ffffff' }); });
// 37
add((ctx, u, o) => { flatBg(ctx, '#eef4ff', '#dbe6fb'); guy(ctx, PART, 520, 620, 1.0, { pose: 'cheer', face: HAPPY }, o.t); plate(ctx, u, 0.15, 1300, 340, 760, 180, [['厚生年金', BLUE, 90]]); pop(ctx, u, o.b(0.5), 1300, 600, c => text(c, '将来の年金 ＋', 0, 0, { size: 100, color: GRN })); });
// 38
add((ctx, u, o) => { flatBg(ctx, '#f3f6fb', '#e3e9f3'); plate(ctx, u, 0.05, W / 2, 200, 900, 150, [['保険料', INK, 90]]); pop(ctx, u, o.b(0.25), 620, 560, c => { rrect(c, -300, -150, 600, 300, 26, '#ffffff', { w: 7 }); text(c, '半分', 0, -50, { size: 90, color: INK, outline: null }); text(c, '本人', 0, 70, { size: 80, color: BLUE, outline: null }); });
  pop(ctx, u, o.b(0.4), 1300, 560, c => { rrect(c, -300, -150, 600, 300, 26, YEL, { w: 7 }); text(c, '半分', 0, -50, { size: 90, color: INK, outline: null }); text(c, '会社', 0, 70, { size: 80, color: RED, outline: null }); }); plate(ctx, u, o.b(0.75), W / 2, 880, 900, 140, [['将来の年金に 上乗せ', GRN, 64]]); });
// 39
add((ctx, u, o) => TK(ctx, u, o, { mouth: 'open' }, 'think', 'へえー', '取られるだけじゃない', GRN));
// 40
add((ctx, u, o) => { flatBg(ctx, '#2f3448', '#1f2333'); hole(ctx, W / 2, 760, 1.5); tele(ctx, u, 0.1, W / 2, 360, 'もしもの 落とし穴', { size: 140, color: YEL }); });
// 41
add((ctx, u, o) => { flatBg(ctx, '#fff1ec', '#ffd9cc'); tele(ctx, u, 0.05, W / 2, 150, '落とし穴 ①', { size: 110, color: RED }); house(ctx, 460, 780, 1.1); guy(ctx, PART, 900, 720, 0.8, { pose: 'think', face: WORRY }, o.t); plate(ctx, u, o.b(0.4), 1450, 520, 700, 260, [['扶養の人も', INK, 60], ['保険料を払う人に', RED, 64]]); });
// 42
add((ctx, u, o) => { flatBg(ctx, '#fff1ec', '#ffd9cc'); plate(ctx, u, 0.1, 700, 460, 860, 220, [['年収が少しだけの人', INK, 64], ['手取りがへることも', RED, 70]]); pop(ctx, u, o.b(0.4), 1500, 480, c => text(c, '↓', 0, 0, { size: 300, color: RED })); });
// 43
add((ctx, u, o) => TK(ctx, u, o, SHOCK, 'shock', 'マジか…！', 'みんな得じゃない', RED));
// 44
add((ctx, u, o) => { shop(ctx, u); tele(ctx, u, 0.05, W / 2, 150, '落とし穴 ② お店の負担', { size: 100, color: RED }); register(ctx, W / 2, 760, 1.2); });
// 45
add((ctx, u, o) => { flatBg(ctx, '#f3f6fb', '#e3e9f3'); plate(ctx, u, 0.1, 620, 460, 760, 260, [['保険料の半分は', INK, 64], ['お店が払う', RED, 90]]); pop(ctx, u, o.b(0.5), 1400, 300, c => { [0, 1, 2].forEach(i => guy(c, [PART, CAST.woman, CAST.man][i], -200 + i * 200, 200, 0.6, { pose: 'stand', face: HAPPY }, o.t)); }); tele(ctx, u, o.b(0.7), 1400, 860, '人が増えるほど 出費も', { size: 80, color: RED }); });
// 46
add((ctx, u, o) => { shop(ctx, u); guy(ctx, BOSS, 760, 640, 1.05, { pose: 'think', face: WORRY }, o.t); plate(ctx, u, 0.15, 1350, 300, 760, 220, [['シフトはうまるけど', INK, 56], ['もうけがへる…', RED, 70]]); });
// 47
add((ctx, u, o) => { flatBg(ctx, '#fff8ec', '#ffeccc'); pop(ctx, u, 0.1, 620, 520, c => priceTag(c, 0, 0, '100円', 1.8, -0.05)); pop(ctx, u, o.b(0.35), 960, 520, c => text(c, '→', 0, 0, { size: 140, color: RED })); pop(ctx, u, o.b(0.45), 1320, 520, c => priceTag(c, 0, 0, '少し↑', 1.8, 0.05, YEL)); tele(ctx, u, o.b(0.7), W / 2, 860, 'かもしれない', { size: 90, color: INK }); });
// 48
add((ctx, u, o) => N(ctx, u, o, '落とし穴 ③', '家族手当', RED, ['#fff1ec', '#ffd9cc']));
// 49
add((ctx, u, o) => { flatBg(ctx, '#f3f6fb', '#e3e9f3'); envelope(ctx, 520, 480, 1.4, '家族手当'); plate(ctx, u, o.b(0.4), 1320, 460, 860, 300, [['会社によっては', INK, 56], ['条件が', INK, 56], ['年収130万円未満', RED, 76]]); });
// 50
add((ctx, u, o) => { flatBg(ctx, '#eef4ff', '#dbe6fb'); guy(ctx, CLERK, 420, 640, 1.0, { pose: 'think', face: WORRY }, o.t); wall(ctx, 1000, 860, '税金の壁', { alpha: 0.3, s: 0.9 }); wall(ctx, 1500, 860, '会社の手当', { s: 0.9 }); tele(ctx, u, o.b(0.5), 1250, 150, 'こっちは残る？', { size: 100, color: RED }); });
// 51
add((ctx, u, o) => { flatBg(ctx, '#eef7ee', '#d6ecd6'); plate(ctx, u, 0.1, 580, 460, 560, 200, [['国の制度', BLUE, 90]]); text(ctx, '＋', 960, 460, { size: 120, color: INK }); plate(ctx, u, o.b(0.25), 1340, 460, 560, 200, [['会社のルール', RED, 90]]); tele(ctx, u, o.b(0.6), W / 2, 800, 'いっしょに変わらないと', { size: 100, color: YEL }); });
// 52
add((ctx, u, o) => { flatBg(ctx, '#fff8ec', '#ffeccc'); tele(ctx, u, 0.05, W / 2, 150, '一年後', { size: 120, color: '#ffffff' }); guy(ctx, PART, 600, 640, 1.0, { pose: 'cheer', face: HAPPY }, o.t); money(ctx, 1300, 520, '年収170万円', YEL, 1.2); });
// 53
add((ctx, u, o) => { dotsBg(ctx, '#ffe3a8', '#ffd27a', u); guy(ctx, PART, 600, 600, 1.05, { pose: 'cheer', face: HAPPY }, o.t); plate(ctx, u, 0.15, 1320, 380, 760, 240, [['保険料を払っても', INK, 56], ['手取り 増えた！', GRN, 90]]); });
// 54
add((ctx, u, o) => TK(ctx, u, o, { mouth: 'smile' }, 'think', 'ぼくはフルタイム', '関係ない？'));
// 55
add((ctx, u, o) => { shop(ctx, u); tele(ctx, u, 0.1, W / 2, 200, 'たけるのお店を 見てみると', { size: 100, color: '#ffffff' }); [PART, CLERK, CAST.woman].forEach((c, i) => guy(ctx, c, 600 + i * 360, 660, 0.9, { pose: 'wave', face: HAPPY }, o.t + i)); });
// 56
add((ctx, u, o) => { flatBg(ctx, '#eef7ee', '#d6ecd6'); guy(ctx, CLERK, 520, 620, 1.0, { pose: 'cheer', face: HAPPY }, o.t); plate(ctx, u, 0.1, 1320, 320, 760, 180, [['残業 へった', GRN, 80]]); plate(ctx, u, o.b(0.45), 1320, 600, 760, 180, [['休日の呼び出し へった', GRN, 64]]); });
// 57
add((ctx, u, o) => { shop(ctx, u); counter(ctx); register(ctx, 760, 700, 0.9); register(ctx, 1160, 700, 0.9); guy(ctx, CLERK, 960, 520, 0.9, { pose: 'cheer', face: HAPPY }, o.t); tele(ctx, u, 0.1, W / 2, 160, 'レジ2つを ひとりで → 卒業！', { size: 90, color: YEL }); });
// 58
add((ctx, u, o) => { dotsBg(ctx, '#e3f0ff', '#cfe3fb', u); tele(ctx, u, 0.05, W / 2, 150, '十年後', { size: 120, color: '#ffffff' }); ['週15時間', '週25時間', '週40時間'].forEach((l, i) => { clockK(ctx, 420 + i * 540, 560, 150, l); }); });
// 59
add((ctx, u, o) => N(ctx, u, o, '壁に合わせる → ×', '生活に合わせて 働く', GRN, ['#eef7ee', '#d6ecd6']));
// 60
add((ctx, u, o) => TK(ctx, u, o, WORRY, 'think', '仕組みを変えるのは', 'すごく大変？', RED));
// 61
add((ctx, u, o) => { flatBg(ctx, '#f3f6fb', '#e3e9f3'); scale(ctx, W / 2, 360, Math.sin(o.t * 1.5) * 0.12, 'だれが払う', 'だれが受け取る'); });
// 62
add((ctx, u, o) => { flatBg(ctx, '#eef4ff', '#dbe6fb'); rrect(ctx, 460, 620, 1000, 60, 10, '#b88a5a', { w: 6 }); [CAST.man, CAST.woman, CAST.elder, CAST.boss].forEach((c, i) => guy(ctx, c, 560 + i * 270, 600, 0.7, { pose: i % 2 ? 'point' : 'think', face: { mouth: 'o' } }, o.t + i)); tele(ctx, u, 0.1, W / 2, 180, '話し合いが 続いている', { size: 100, color: YEL }); });
// 63
add((ctx, u, o) => { flatBg(ctx, '#fffaf0', '#f6ecd6'); tele(ctx, u, 0.05, W / 2, 150, 'まとめ', { size: 130, color: RED }); plate(ctx, u, 0.25, W / 2, 520, 1300, 220, [['年収の壁＝こえると', INK, 70], ['手取りがへる さかいめ', RED, 80]]); });
// 64
add((ctx, u, o) => { flatBg(ctx, '#fffaf0', '#f6ecd6'); plate(ctx, u, 0.1, W / 2, 460, 1300, 240, [['106万円の壁', INK, 80], ['2026年10月 金額のルール なくなる', BLUE, 60]]); });
// 65
add((ctx, u, o) => { flatBg(ctx, '#fffaf0', '#f6ecd6'); plate(ctx, u, 0.1, W / 2, 330, 1300, 180, [['130万円の壁は まだ残る', RED, 70]]); plate(ctx, u, o.b(0.5), W / 2, 640, 1300, 180, [['480万円くらいの 新しい線も', BLUE, 66]]); });
// 66
add((ctx, u, o) => { flatBg(ctx, '#eef7ee', '#d6ecd6'); plate(ctx, u, 0.1, W / 2, 330, 1300, 180, [['もしも 壁が全部消えたら', INK, 70]]); plate(ctx, u, o.b(0.4), W / 2, 640, 1300, 200, [['年末も働ける・人手不足が楽に', GRN, 66]]); });
// 67
add((ctx, u, o) => { flatBg(ctx, '#fff1ec', '#ffd9cc'); hole(ctx, 360, 820, 0.7); plate(ctx, u, 0.1, 1100, 380, 1300, 180, [['でも 落とし穴も', RED, 80]]); plate(ctx, u, o.b(0.4), 1100, 640, 1300, 200, [['新しく保険料・お店の負担', INK, 66]]); });
// 68
add((ctx, u, o) => TK(ctx, u, o, SHOCK, 'shock', 'マジか…！', '壁が働き方を決めてた'));
// 69
add((ctx, u, o) => { dotsBg(ctx, '#ffe3a8', '#ffd27a', u); tele(ctx, u, 0.05, W / 2, 330, '年末に 働く時間を', { size: 110, color: '#ffffff' }); tele(ctx, u, 0.3, W / 2, 540, '調整したことある？', { size: 120, color: YEL }); tele(ctx, u, o.b(0.6), W / 2, 780, 'コメントで教えてね！', { size: 100, color: RED }); }, { zoom: false });
export const scenes = S;
