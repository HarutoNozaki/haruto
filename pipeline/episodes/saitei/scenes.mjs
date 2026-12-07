// もしも最低賃金が全国一律2000円になったら — 時系列型・約8分, 69 scenes.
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

// 1 hook: 時給2000円 月給32万円
add((ctx, u, o) => { dotsBg(ctx, '#ffe3a8', '#ffd27a', u); rays(ctx, 560, 520, '#ffffff', u, 22, 0.35);
  guy(ctx, 'takeru', 560, 560, 1.0, { pose: u > o.b(0.5) ? 'cheer' : 'stand', face: u > o.b(0.5) ? HAPPY : { mouth: 'o' } }, o.t);
  pop(ctx, u, 0.1, 1350, 300, c => wageTag(c, 0, 0, 1.3, '2000円'));
  pop(ctx, u, o.b(0.45), 1350, 650, c => { envelope(c, 0, 0, 2.6, '月給32万円', -0.05); });
  if (u > o.b(0.5)) flyBills(ctx, u, 1350, 650, 8); }, { zoom: true });
// 2 マジか 13万円
add((ctx, u, o) => { flatBg(ctx, '#fff3d6', '#ffe0a0'); guy(ctx, 'takeru', 700, 560, 1.1, { pose: 'shock', face: SHOCK }, o.t);
  tele(ctx, u, 0.05, 1350, 260, 'マジか…！', { size: 130, color: '#ffffff' }); tele(ctx, u, o.b(0.45), 1380, 560, '+13万円', { size: 190, color: YEL }); });
// 3 でも10年後
add((ctx, u, o) => { flatBg(ctx, '#1c2340', '#3a2a5a'); street(ctx, u, { night: true }); ctx.fillStyle = 'rgba(20,10,40,0.55)'; ctx.fillRect(0, 0, W, H);
  tele(ctx, u, 0.1, W / 2, 330, '10年後', { size: 200, color: YEL }); tele(ctx, u, o.b(0.5), W / 2, 620, 'だれも予想しなかったこと', { size: 96, color: '#ffffff' });
  for (let i = 0; i < 3; i++) qmark(ctx, 400 + i * 560, 830, 1.3, o.t + i); });
// 4 タイトル
add((ctx, u, o) => { dotsBg(ctx, '#ffd27a', '#ffc04d', u); rays(ctx, W / 2, 520, '#ffffff', u, 20, 0.3);
  pop(ctx, u, 0.05, W / 2, 170, c => { rrect(c, -180, -60, 360, 120, 20, RED, { w: 7 }); text(c, 'もしも', 0, 3, { size: 76, color: '#fff', outline: null }); });
  tele(ctx, u, 0.4, W / 2, 400, '最低賃金が全国一律', { size: 120, color: '#ffffff' }); tele(ctx, u, o.b(0.6), W / 2, 640, '2000円になったら', { size: 150, color: YEL });
  guy(ctx, 'takeru', 260, 600, 0.75, { pose: 'point', face: HAPPY }, o.t); guy(ctx, 'misaki', 1660, 600, 0.75, { pose: 'wave', face: HAPPY, facing: -1 }, o.t); }, { zoom: false });
// 5 最低賃金とは
add((ctx, u, o) => { flatBg(ctx, '#eef4ff', '#dbe6fb'); plate(ctx, u, 0.1, W / 2, 260, 1200, 170, [['最低賃金', BLUE, 100]]);
  plate(ctx, u, o.b(0.35), W / 2, 560, 1400, 240, [['これより安い時給で', INK, 66], ['人を雇ってはいけない', RED, 70]]);
  pop(ctx, u, o.b(0.75), 1580, 790, c => { rrect(c, -170, -70, 340, 140, 18, '#2f3e66', { w: 6 }); text(c, '国のルール', 0, 2, { size: 54, color: '#fff', outline: null }); });
  flag(ctx, 330, 790, 0.9, 'jp'); });
// 6 今の最低賃金 3つ
add((ctx, u, o) => { dotsBg(ctx, '#eaf7ee', '#d6efdd', u); const items = [['全国平均', '1,177円', 0.15, BLUE], ['東京都', '1,280円', 0.45, RED], ['宮崎県', '1,085円', 0.72, '#2e8b57']];
  items.forEach(([a, b, f, col], i) => { const k = easeOut(prog(u, o.b(f), o.b(f) + 0.7)); const h = { 0: 470, 1: 510, 2: 430 }[i] * k; bar(ctx, 480 + i * 480, 860, 280, h, col, a, k > 0.95 ? b : ''); text(ctx, a, 480 + i * 480, 920, { size: 52, color: INK, outline: null, alpha: clamp(k * 3) }); });
  tele(ctx, u, 0.05, W / 2, 110, '今の最低賃金（2026年度）', { size: 72, color: '#ffffff' }); });
// 7 一気に2000円 1.7倍
add((ctx, u, o) => { dotsBg(ctx, '#fff1e6', '#ffe0c8', u); bar(ctx, 650, 880, 320, 280, '#6fa8dc', '', '1,177円'); text(ctx, '今の平均', 650, 940, { size: 52, color: INK, outline: null });
  const k = easeOut(prog(u, 0.3, 1.4)); bar(ctx, 1270, 880, 320, 480 * k, ORANGE, '', k > 0.9 ? '2000円' : ''); text(ctx, 'もしも', 1270, 940, { size: 52, color: INK, outline: null });
  tele(ctx, u, o.b(0.55), 960, 200, '約1.7倍！', { size: 170, color: YEL }); });
// 8 たける紹介
add((ctx, u, o) => { konbini(ctx, u); counter(ctx); register(ctx, 1240, 700, 1.1);
  guy(ctx, { ...CAST.clerk, hair: CAST.takeru.hair }, 900, 470, 0.95, { pose: 'wave', face: HAPPY }, o.t);
  plate(ctx, u, 0.1, 380, 230, 520, 210, [['たける', RED, 80], ['26歳・コンビニバイト', INK, 40]]);
  plate(ctx, u, o.b(0.6), 1540, 230, 560, 200, [['1日8時間', INK, 58], ['月に20日', INK, 58]]); });
// 9 月給計算
add((ctx, u, o) => { flatBg(ctx, '#f6f8fb', '#e8edf4');
  plate(ctx, u, 0.1, 960, 320, 1500, 240, [['1,177円 × 8時間 × 20日', INK, 64], ['＝ 約18万8千円', BLUE, 80]]);
  plate(ctx, u, o.b(0.55), 960, 720, 1500, 260, [['2000円 × 8時間 × 20日', INK, 64], ['＝ 32万円', RED, 110]], { fill: '#fff7d6' }); });
// 10 13万円アップ 家賃 貯金
add((ctx, u, o) => { aptRoom(ctx); guy(ctx, 'takeru', 560, 600, 0.9, { pose: 'cheer', face: HAPPY }, o.t);
  tele(ctx, u, 0.1, 1350, 220, '+13万円/月', { size: 130, color: YEL });
  pop(ctx, u, o.b(0.4), 1180, 560, c => { rrect(c, -170, -80, 340, 160, 18, '#ffffff', { w: 6 }); text(c, '家賃 ✓', 0, 2, { size: 64, color: '#2e8b57', outline: null }); });
  pop(ctx, u, o.b(0.7), 1560, 560, c => { rrect(c, -170, -80, 340, 160, 18, '#ffffff', { w: 6 }); text(c, '貯金 ✓', 0, 2, { size: 64, color: '#2e8b57', outline: null }); });
  if (u > o.b(0.7)) coins(ctx, 1560, 820, Math.min(8, Math.floor((u - o.b(0.7)) * 8))); });
// 11 宮崎 1.8倍
add((ctx, u, o) => { dotsBg(ctx, '#e9f7ff', '#d2ecfb', u); palm(ctx, 260, 900, 1.2); palm(ctx, 1700, 920, 1.0);
  plate(ctx, u, 0.1, W / 2, 200, 760, 150, [['宮崎県', '#2e8b57', 90]]);
  pop(ctx, u, o.b(0.45), 700, 520, c => wageTag(c, 0, 0, 1.1, '1,085円', '#ffffff', -0.04)); arrow(ctx, [960, 520], [1110, 520]);
  pop(ctx, u, o.b(0.55), 1380, 520, c => wageTag(c, 0, 0, 1.1, '2000円', YEL, 0.04)); tele(ctx, u, o.b(0.8), W / 2, 830, '約1.8倍！', { size: 160, color: RED }); });
// 12 東京と地方の差ゼロ
add((ctx, u, o) => { flatBg(ctx, '#f3f0ff', '#e2dcfb'); const k = easeOut(prog(u, o.b(0.25), o.b(0.25) + 1.2));
  hpk(ctx, 560, 420, 1.3, '東京', lerp(1280, 2000, k).toFixed(0) + '円', RED); hpk(ctx, 1360, 420, 1.3, '地方', lerp(1085, 2000, k).toFixed(0) + '円', '#2e8b57');
  tele(ctx, u, o.b(0.45), W / 2, 760, '差がゼロに！', { size: 150, color: YEL }); });
// 13 高校生 8万円
add((ctx, u, o) => { konbini(ctx, u); counter(ctx, 1100); guy(ctx, KOU, 700, 480, 0.9, { pose: 'wave', face: HAPPY }, o.t);
  plate(ctx, u, 0.1, 1400, 220, 820, 160, [['高校生も 時給2000円', INK, 60]]);
  plate(ctx, u, o.b(0.35), 1400, 480, 820, 200, [['土日 5時間 × 月8日', INK, 54], ['＝ 40時間', BLUE, 60]]);
  tele(ctx, u, o.b(0.6), 1400, 760, '8万円（+3万円以上）', { size: 92, color: YEL }); });
// 14 お小づかいよりバイト
add((ctx, u, o) => { aptRoom(ctx); guy(ctx, KOU, 620, 600, 0.9, { pose: 'hold', face: HAPPY }, o.t); phone(ctx, 760, 600, 1.3);
  pop(ctx, u, o.b(0.2), 1300, 300, c => { rrect(c, -330, -80, 660, 160, 18, '#ffffff', { w: 6 }); text(c, 'スマホ代 ・ 部活の道具', 0, 2, { size: 54, color: INK, outline: null }); });
  pop(ctx, u, o.b(0.55), 1300, 620, c => { rrect(c, -330, -110, 660, 220, 18, YEL, { w: 6 }); text(c, 'お小づかい ＜ バイト', 0, 2, { size: 62, color: INK, outline: null }); }); });
// 15 店長みさき 計算
add((ctx, u, o) => { bgOffice0(ctx, 0, 0, W, H); desk(ctx, 300, 760, 1300); guy(ctx, 'misaki', 620, 520, 0.9, { pose: 'think', face: WORRY }, o.t);
  plate(ctx, u, 0.1, 1350, 230, 700, 150, [['バイト 5人', INK, 72]]); plate(ctx, u, o.b(0.35), 1350, 460, 800, 160, [['1人1時間 +800円ちょっと', RED, 56]]);
  for (let i = 0; i < 3; i++) qmark(ctx, 1150 + i * 200, 720, 1.2, o.t + i); });
// 16 1か月後
add((ctx, u, o) => secCard(ctx, u, '1か月後', 'いいこと と 困ったこと', '#7fc8f8', '#bfe3fb'), { zoom: false });
// 17 いいこと お金を使い始めた
add((ctx, u, o) => { street(ctx, u); walkers(ctx, o, [['man', ((u * 140) % 2200) - 150, 700, 0.6, 1, 0], ['woman', 1900 - ((u * 120) % 2200), 710, 0.6, -1, 2], ['takeru', ((u * 100 + 900) % 2200) - 150, 720, 0.6, 1, 4]], { face: HAPPY });
  pop(ctx, u, 0.05, W / 2, 180, c => { rrect(c, -330, -80, 660, 160, 24, '#2e8b57', { w: 7 }); text(c, 'いいこと①', 0, 3, { size: 80, color: '#fff', outline: null }); });
  tele(ctx, u, o.b(0.5), W / 2, 400, 'お金を使い始めた！', { size: 110, color: YEL }); });
// 18 回転寿司
add((ctx, u, o) => { flatBg(ctx, '#fff4e0', '#ffe5c0'); rrect(ctx, 0, 650, W, 60, 0, '#c9a64a', { w: 5 });
  for (let i = 0; i < 7; i++) { const x = ((i * 320 - u * 160) % 2240 + 2240) % 2240 - 160; sushi(ctx, x, 640, 0.9, ['#f28a6b', '#ffd23f', '#e0493b', '#f6b26b'][i % 4], i % 2 ? '#ffffff' : '#ffd23f'); }
  guy(ctx, 'takeru', 960, 760, 0.8, { pose: 'point', face: HAPPY }, o.t); tele(ctx, u, o.b(0.3), 500, 220, '100円 →', { size: 110, color: '#ffffff' }); tele(ctx, u, o.b(0.65), 1350, 220, 'いいネタ！', { size: 120, color: YEL }); });
// 19 レジがにぎやか
add((ctx, u, o) => { konbini(ctx, u); counter(ctx); register(ctx, 960, 700, 1.1); guy(ctx, { ...CAST.clerk, hair: L.hairBob('#3a2a1e') }, 960, 470, 0.8, { pose: 'wave', face: HAPPY }, o.t);
  for (let i = 0; i < 4; i++) guy(ctx, ['man', 'woman', 'elder', KOU][i], 220 + i * 160, 560, 0.7, { face: HAPPY }, o.t);
  tele(ctx, u, o.b(0.15), 1500, 200, 'お客さん↑', { size: 100, color: YEL }); tele(ctx, u, o.b(0.6), 1500, 380, '働きたい人も↑', { size: 90, color: '#ffffff' }); });
// 20 困ったこと 値上げ
add((ctx, u, o) => { flatBg(ctx, '#3a1f2a', '#5a2a3a'); pop(ctx, u, 0.05, W / 2, 180, c => { rrect(c, -330, -80, 660, 160, 24, RED, { w: 7 }); text(c, '困ったこと①', 0, 3, { size: 80, color: '#fff', outline: null }); });
  tele(ctx, u, o.b(0.3), W / 2, 420, '人を雇うお金 ↑', { size: 110, color: '#ffffff' }); tele(ctx, u, o.b(0.7), W / 2, 680, '商品の値段も ↑', { size: 130, color: YEL }); });
// 21 人の手ほど値上がり
add((ctx, u, o) => { dotsBg(ctx, '#fff1e6', '#ffe0c8', u); bento(ctx, 400, 520, 0.9); ramen(ctx, 960, 540, 1.1);
  pop(ctx, u, o.b(0.15), 1500, 500, c => { circ(c, 0, 0, 130, '#ffffff', { w: 6 }); text(c, '✂', 0, 6, { size: 120, color: INK, outline: null }); text(c, '美容院', 0, 180, { size: 52, color: INK, outline: null }); });
  for (const [x, f] of [[400, 0.05], [960, 0.12], [1500, 0.2]]) pop(ctx, u, o.b(f), x + 120, 330, c => text(c, '↑', 0, 0, { size: 120, color: RED, outline: INK, ow: 10 }));
  plate(ctx, u, o.b(0.6), W / 2, 850, 1300, 140, [['人の手 ＝ 値上がりしやすい', RED, 64]]); });
// 22 たける ラーメン
add((ctx, u, o) => { flatBg(ctx, '#fff3d6', '#ffe0a0'); ramen(ctx, 1350, 640, 1.6); pop(ctx, u, 0.1, 1350, 330, c => priceTag(c, 0, 0, '???円', 1.6, 0.08, RED));
  guy(ctx, 'takeru', 560, 560, 1.0, { pose: 'shock', face: SHOCK }, o.t); tele(ctx, u, o.b(0.6), 560, 160, '意味ないじゃん！', { size: 96, color: '#ffffff' }); });
// 23 みさき 取り返さないと
add((ctx, u, o) => { bgOffice0(ctx, 0, 0, W, H); guy(ctx, 'misaki', 700, 520, 1.0, { pose: 'slump', face: WORRY }, o.t);
  pop(ctx, u, 0.15, 1350, 330, c => bubble(c, 0, 0, 740, 220, -300, 160, 'どこかで\n取り返さないと…', 58)); });
// 24 小さなお店 人数減らす 営業時間
add((ctx, u, o) => { street(ctx, u); pop(ctx, u, 0.1, 560, 560, c => { door(c, -150, -200, 300, 420, '#c86b5a', '個人のお店'); });
  plate(ctx, u, o.b(0.4), 1350, 330, 740, 150, [['バイトの人数 ↓', RED, 70]]); plate(ctx, u, o.b(0.7), 1350, 560, 740, 150, [['営業時間 ↓', RED, 70]]);
  if (u > o.b(0.7)) sign(ctx, 560, 860, 520, 90, '22時 → 20時閉店', { size: 48, fill: YEL }); });
// 25 シフト週5→週3
add((ctx, u, o) => { aptRoom(ctx); guy(ctx, 'takeru', 560, 600, 0.95, { pose: 'shock', face: SHOCK }, o.t); phone(ctx, 700, 590, 1.2);
  pop(ctx, u, 0.1, 1350, 480, c => { rrect(c, -380, -260, 760, 520, 24, '#ffffff', { w: 7 }); text(c, 'シフト表', 0, -190, { size: 54, color: INK, outline: null });
    ['月', '火', '水', '木', '金'].forEach((d, i) => { const on = i % 2 === 0; rrect(c, -330 + i * 135, -110, 120, 240, 10, on ? '#bfe3f6' : '#eeeeee', { w: 4 }); text(c, d, -270 + i * 135, -60, { size: 48, color: INK, outline: null }); if (!on && u > o.b(0.4)) text(c, '×', -270 + i * 135, 50, { size: 100, color: RED, outline: null }); }); });
  tele(ctx, u, o.b(0.5), 1350, 850, '週5日 → 週3日', { size: 100, color: YEL }); });
// 26 時給↑ 時間↓
add((ctx, u, o) => { dotsBg(ctx, '#f3f0ff', '#e2dcfb', u); plate(ctx, u, 0.1, 560, 450, 640, 300, [['時給', INK, 80], ['↑', '#2e8b57', 150]]);
  plate(ctx, u, o.b(0.45), 1360, 450, 640, 300, [['働ける時間', INK, 80], ['↓', RED, 150]]); tele(ctx, u, o.b(0.7), W / 2, 850, '給料が増えない人も', { size: 96, color: '#ffffff' }); });
// 27 ゆみ 扶養 130万
add((ctx, u, o) => { aptRoom(ctx); guy(ctx, YUMI, 520, 600, 0.95, { pose: 'think', face: WORRY }, o.t);
  plate(ctx, u, 0.1, 1350, 200, 620, 140, [['パートのゆみさん', RED, 62]]);
  plate(ctx, u, o.b(0.3), 1350, 470, 900, 260, [['家族の扶養', INK, 64], ['年収 約130万円の壁', RED, 74]]);
  plate(ctx, u, o.b(0.7), 1350, 760, 900, 160, [['こえると 社会保険料を自分で', INK, 52]]); });
// 28 650時間
add((ctx, u, o) => { flatBg(ctx, '#f6f8fb', '#e8edf4'); plate(ctx, u, 0.1, W / 2, 330, 1500, 220, [['2000円 × 650時間', INK, 90]]);
  tele(ctx, u, o.b(0.5), W / 2, 640, '＝ 130万円', { size: 170, color: RED });
  pop(ctx, u, o.b(0.7), W / 2, 880, c => text(c, '（今の時給なら 約1,100時間）', 0, 0, { size: 52, color: INK, outline: null })); });
// 29 ゆみ セリフ
add((ctx, u, o) => { aptRoom(ctx); guy(ctx, YUMI, 640, 600, 1.0, { pose: 'slump', face: SAD }, o.t); calendar(ctx, 1400, 420, '出勤↓', 1.6); });
// 30 人手不足
add((ctx, u, o) => { konbini(ctx, u); counter(ctx); register(ctx, 960, 700, 1.1); guy(ctx, { ...CAST.clerk, hair: CAST.takeru.hair }, 960, 470, 0.8, { pose: 'shock', face: SHOCK }, o.t);
  for (let i = 0; i < 6; i++) guy(ctx, ['man', 'woman', 'elder', KOU, 'man', 'woman'][i], 120 + i * 120, 580, 0.6, { face: WORRY }, o.t);
  tele(ctx, u, o.b(0.55), 1500, 220, '人が足りない！', { size: 110, color: YEL }); });
// 31 本当にヤバいのはここから
add((ctx, u, o) => { flatBg(ctx, '#140c1e', '#2a1030'); rays(ctx, W / 2, 540, RED, u, 18, 0.15);
  tele(ctx, u, 0.1, W / 2, 470, '本当にヤバいのは', { size: 130, color: '#ffffff' }); tele(ctx, u, o.b(0.6), W / 2, 680, 'ここから', { size: 190, color: RED }); }, { zoom: true });
// 32 1年後 レジから何かが消えた
add((ctx, u, o) => { secCard(ctx, u, '1年後', '', '#4a3a6a', '#6a4a8a'); tele(ctx, u, o.b(0.45), W / 2, 820, 'レジから「あるもの」が消えた', { size: 92, color: YEL }); }, { zoom: false });
// 33 ヒント
add((ctx, u, o) => { konbini(ctx, u); counter(ctx); register(ctx, 960, 700, 1.1); ctx.fillStyle = 'rgba(20,20,40,0.5)'; ctx.fillRect(0, 0, W, H);
  pop(ctx, u, 0.1, 960, 450, c => { circ(c, 0, 0, 160, '#ffffff', { w: 7 }); text(c, '?', 0, 8, { size: 220, color: RED, outline: null }); });
  tele(ctx, u, o.b(0.4), W / 2, 820, 'ヒント：毎日見ているもの', { size: 96, color: '#ffffff' }); });
// 34 それは何？ (シンキングタイム)
add((ctx, u, o) => { flatBg(ctx, '#1c2340', '#2c3560'); const n = Math.max(0, 3 - Math.floor(u)); pop(ctx, u, 0.05, W / 2, 450, c => { circ(c, 0, 0, 200, YEL, { w: 8 }); text(c, String(n || 1), 0, 10, { size: 240, color: INK, outline: null }); });
  tele(ctx, u, 0.2, W / 2, 820, '考えてみてね！', { size: 100, color: '#ffffff' }); }, { zoom: false });
// 35 答え レジに立つ人
add((ctx, u, o) => { konbini(ctx, u); counter(ctx); register(ctx, 760, 700, 1.0, true); register(ctx, 1160, 700, 1.0, true);
  const k = prog(u, 0.2, 1.2); if (k < 1) guy(ctx, { ...CAST.clerk, hair: CAST.takeru.hair }, 960, 470, 0.8, { face: SAD }, o.t); puff(ctx, 960, 560, k, 2.2);
  tele(ctx, u, o.b(0.4), W / 2, 200, '消えたのは レジに立つ人', { size: 110, color: YEL }); });
// 36 機械のほうが安い セルフレジ
add((ctx, u, o) => { dotsBg(ctx, '#eef4ff', '#dbe6fb', u); scale(ctx, 960, 330, lerp(0, -0.25, easeOut(prog(u, o.b(0.2), o.b(0.2) + 1))), '人 2000円/時', '機械');
  pop(ctx, u, o.b(0.55), 330, 700, c => register(c, 0, 0, 1.3, true)); pop(ctx, u, o.b(0.7), 1600, 680, c => tablet(c, 0, 0, 1.2));
  tele(ctx, u, o.b(0.8), W / 2, 850, '一気に広がった', { size: 80, color: '#ffffff' }); });
// 37 みさき 機械は休まない
add((ctx, u, o) => { konbini(ctx, u); ctx.fillStyle = 'rgba(20,30,70,0.45)'; ctx.fillRect(0, 0, W, H); register(ctx, 1300, 700, 1.4, true);
  guy(ctx, 'misaki', 600, 560, 1.0, { pose: 'think', face: { mouth: 'line', brows: -0.3 } }, o.t); clock(ctx, 1300, 230, o.t * 2, 80, true);
  tele(ctx, u, o.b(0.3), 1300, 850, '24時間 休まない', { size: 90, color: YEL }); });
// 38 実は本当に上げた国がある
add((ctx, u, o) => { worldMap(ctx, {}, u); tele(ctx, u, 0.05, W / 2, 120, '実は…本当に上げた国がある', { size: 90, color: YEL });
  pin(ctx, -122.3, 47.6, 'シアトル', prog(u, o.b(0.4), o.b(0.4) + 0.4)); pin(ctx, 127, 37.5, '韓国', prog(u, o.b(0.6), o.b(0.6) + 0.4)); }, { zoom: false });
// 39 シアトル 15ドル
add((ctx, u, o) => { flatBg(ctx, '#e6f0fb', '#cfe0f5'); skyline(ctx, 760, { scale: 0.9 }); ground(ctx, 760, '#c9ced8', '#a9aeb8'); flag(ctx, 260, 180, 0.7, 'us');
  pop(ctx, u, 0.15, 960, 230, c => wageTag(c, 0, 0, 1.2, '15ドル', YEL, -0.03));
  plate(ctx, u, o.b(0.5), 960, 620, 1300, 240, [['ワシントン大学の研究', BLUE, 56], ['時給は↑ でも 働く時間は↓', RED, 66]]); });
// 40 他の研究 影響は小さい 意見は分かれる
add((ctx, u, o) => { flatBg(ctx, '#f6f8fb', '#e8edf4'); plate(ctx, u, 0.1, 560, 420, 700, 260, [['ほかの大学', INK, 56], ['「影響は小さい」', '#2e8b57', 66]]);
  plate(ctx, u, 0.1, 1360, 420, 700, 260, [['ワシントン大学', INK, 56], ['「時間が減った」', RED, 66]]); scale(ctx, 960, 650, Math.sin(o.t * 2) * 0.1, '', '');
  tele(ctx, u, o.b(0.7), W / 2, 850, '専門家の意見は分かれている', { size: 76, color: '#ffffff' }); });
// 41 韓国 16.4%
add((ctx, u, o) => { flatBg(ctx, '#fdf0f0', '#f8dede'); flag(ctx, 260, 180, 0.7, 'kr'); tele(ctx, u, 0.1, 960, 180, '韓国 2018年', { size: 100, color: '#ffffff' });
  tele(ctx, u, o.b(0.25), 960, 420, '1年で +16.4%', { size: 160, color: RED }); plate(ctx, u, o.b(0.6), 960, 760, 1400, 220, [['小さなお店の負担 ↑', INK, 60], ['→ 国が人件費の一部を手伝う仕組み', BLUE, 54]]); });
// 42 新しい工夫が必要
add((ctx, u, o) => { dotsBg(ctx, '#fff8ec', '#ffeccc', u); gear(ctx, 700, 520, 160, o.t, '#6fa8dc'); gear(ctx, 1000, 640, 110, -o.t * 1.4, '#ffd23f');
  tele(ctx, u, o.b(0.3), 1300, 320, '大きく上げるほど', { size: 80, color: '#ffffff' }); tele(ctx, u, o.b(0.55), 1350, 520, '新しい工夫が必要', { size: 96, color: YEL }); });
// 43 業務改善助成金
add((ctx, u, o) => { flatBg(ctx, '#eaf7ee', '#d6efdd'); flag(ctx, 260, 180, 0.7, 'jp');
  plate(ctx, u, 0.1, 960, 300, 1300, 170, [['業務改善助成金', '#2e8b57', 100]]); pop(ctx, u, o.b(0.4), 600, 680, c => robotArm(c, 0, 80, 1.3, o.t)); pop(ctx, u, o.b(0.4), 900, 720, c => register(c, 0, 0, 1.0, true));
  plate(ctx, u, o.b(0.6), 1450, 680, 700, 200, [['機械の代金などを', INK, 50], ['国が手伝う', RED, 64]]); });
// 44 いい変化 給料上げた会社に人が集まる
add((ctx, u, o) => { street(ctx, u); pop(ctx, u, 0.1, W / 2, 160, c => { rrect(c, -330, -80, 660, 160, 24, '#2e8b57', { w: 7 }); text(c, 'いいこと②', 0, 3, { size: 80, color: '#fff', outline: null }); });
  sign(ctx, 1400, 420, 520, 110, '時給UP！募集中', { size: 56, fill: YEL }); walkers(ctx, o, [['man', lerp(200, 1200, (u * 0.15) % 1), 700, 0.6, 1, 0], ['woman', lerp(100, 1150, (u * 0.13 + 0.4) % 1), 720, 0.6, 1, 2]], { face: HAPPY });
  tele(ctx, u, o.b(0.6), 600, 380, 'ほかの会社も 給料UP', { size: 80, color: '#ffffff' }); });
// 45 厚生年金
add((ctx, u, o) => { dotsBg(ctx, '#eef4ff', '#dbe6fb', u); plate(ctx, u, 0.1, 560, 430, 680, 300, [['厚生年金の', INK, 56], ['保険料 ↑', RED, 86]]);
  plate(ctx, u, o.b(0.5), 1360, 430, 680, 300, [['将来の', INK, 56], ['年金も ↑', '#2e8b57', 86]]); guy(ctx, 'elder', 1360, 700, 0.5, { pose: 'wave', face: HAPPY }, o.t); });
// 46 税金 学校 病院
add((ctx, u, o) => { street(ctx, u); plate(ctx, u, 0.1, 560, 260, 760, 160, [['所得税・住民税 ↑', RED, 64]]);
  pop(ctx, u, o.b(0.55), 1200, 560, c => house(c, 0, 0, 0.8, '#ffffff', '#4f7cc9')); pop(ctx, u, o.b(0.55), 1600, 560, c => bgHospital0(c, -150, -300, 300, 300));
  tele(ctx, u, o.b(0.7), 1400, 220, '学校・病院へ', { size: 90, color: YEL }); });
// 47 たける 手取り
add((ctx, u, o) => { aptRoom(ctx); guy(ctx, 'takeru', 600, 600, 0.95, { pose: 'think', face: { mouth: 'smirk', brows: 0.2 } }, o.t); payslip(ctx, 1350, 520, 0.9);
  tele(ctx, u, o.b(0.55), 1350, 850, 'みんなのために', { size: 80, color: YEL }); });
// 48 得した人 損した人
add((ctx, u, o) => { flatBg(ctx, '#fdf6e8', '#f5e6c8'); line(ctx, [960, 100], [960, 980], { w: 10 });
  text(ctx, '得をした人', 480, 140, { size: 80, color: '#2e8b57', outline: INK, ow: 10 }); text(ctx, '損をした人', 1440, 140, { size: 80, color: RED, outline: INK, ow: 10 });
  guy(ctx, 'man', 360, 500, 0.7, { pose: 'cheer', face: HAPPY }, o.t); guy(ctx, KOU, 600, 520, 0.65, { pose: 'wave', face: HAPPY }, o.t);
  guy(ctx, 'takeru', 1320, 520, 0.7, { pose: 'slump', face: SAD }, o.t); guy(ctx, 'elder', 1580, 520, 0.65, { pose: 'slump', face: SAD }, o.t);
  tele(ctx, u, o.b(0.7), W / 2, 850, 'くっきり分かれた', { size: 90, color: YEL }); });
// 49 資格の勉強
add((ctx, u, o) => { aptRoom(ctx, true); desk(ctx, 700, 720, 700); guy(ctx, 'takeru', 1000, 560, 0.85, { pose: 'sit', face: { mouth: 'line', brows: 0.4 } }, o.t); book(ctx, 1150, 710, 0.8);
  pop(ctx, u, o.b(0.5), 500, 260, c => { rrect(c, -260, -70, 520, 140, 18, '#ffffff', { w: 6 }); text(c, '資格の勉強', 0, 2, { size: 64, color: BLUE, outline: null }); }); });
// 50 機械にできない仕事
add((ctx, u, o) => { aptRoom(ctx, true); guy(ctx, 'takeru', 600, 600, 0.95, { pose: 'point', face: HAPPY }, o.t);
  pop(ctx, u, 0.2, 1350, 380, c => thought(c, 0, 0, 760, 360, -500, 200, '機械にできない\n仕事 → 時給UP？', 60)); });
// 51 10年後
add((ctx, u, o) => secCard(ctx, u, '10年後', '', '#ff9f6b', '#ffd0a8'), { zoom: false });
// 52 たける 機械を直す仕事
add((ctx, u, o) => { bgOffice0(ctx, 0, 0, W, H); register(ctx, 1200, 760, 1.6, true); guy(ctx, { ...CAST.worker, hair: CAST.takeru.hair }, 700, 520, 1.0, { pose: 'hold', face: HAPPY }, o.t);
  wrench(ctx, 860, 640, 1.2, 0.6 + Math.sin(o.t * 6) * 0.2); tele(ctx, u, o.b(0.5), 1300, 200, '機械を直す仕事', { size: 100, color: YEL }); });
// 53 みさき 接客のプロ
add((ctx, u, o) => { konbini(ctx, u); register(ctx, 1600, 760, 1.2, true); guy(ctx, 'misaki', 760, 520, 0.9, { pose: 'wave', face: HAPPY }, o.t); guy(ctx, 'elder', 1100, 540, 0.85, { face: HAPPY, facing: -1 }, o.t);
  tele(ctx, u, o.b(0.55), 900, 180, '人は「接客のプロ」', { size: 100, color: YEL }); });
// 54 たける セリフ
add((ctx, u, o) => { bgOffice0(ctx, 0, 0, W, H); guy(ctx, { ...CAST.worker, hair: CAST.takeru.hair }, 700, 520, 1.0, { pose: 'point', face: HAPPY }, o.t);
  plate(ctx, u, o.b(0.5), 1350, 420, 760, 260, [['機械を直す人が', INK, 64], ['足りない！', RED, 90]]); });
// 55 仕事の中身が入れかわった
add((ctx, u, o) => { dotsBg(ctx, '#f3f0ff', '#e2dcfb', u); const k = easeOut(prog(u, o.b(0.4), o.b(0.4) + 1));
  hpk(ctx, lerp(560, 1360, k), 460, 1.3, 'レジ打ち', '→ 機械', '#8a96a8'); hpk(ctx, lerp(1360, 560, k), 460, 1.3, '修理・相談', '→ 人', '#2e8b57');
  tele(ctx, u, o.b(0.6), W / 2, 830, '仕事の中身が入れかわった', { size: 90, color: YEL }); });
// 56 物の値段も上がった
add((ctx, u, o) => { dotsBg(ctx, '#fff1e6', '#ffe0c8', u); onigiri(ctx, 560, 520, 1.6); pop(ctx, u, o.b(0.3), 560, 300, c => text(c, '↑', 0, 0, { size: 140, color: RED, outline: INK, ow: 10 }));
  pop(ctx, u, o.b(0.4), 1350, 500, c => { rrect(c, -260, -110, 520, 220, 30, '#4cae5a', { w: 7 }); for (let i = 0; i < 4; i++) rrect(c, -220 + i * 110, -80, 90, 80, 8, '#bfe3f6', { w: 4 }); text(c, '運賃 ↑', 0, 70, { size: 60, color: '#fff', outline: INK, ow: 8 }); });
  tele(ctx, u, o.b(0.75), W / 2, 860, '2000円は「すごい金額」じゃない', { size: 82, color: '#ffffff' }); });
// 57 え…ふつうじゃん
add((ctx, u, o) => { konbini(ctx, u); sign(ctx, 1350, 300, 620, 160, '時給2000円 募集', { size: 64, fill: '#ffffff' }); guy(ctx, { ...CAST.worker, hair: CAST.takeru.hair }, 640, 520, 1.0, { pose: 'stand', face: { mouth: 'line', brows: 0 } }, o.t);
  tele(ctx, u, o.b(0.5), 1350, 620, 'ふつうじゃん', { size: 120, color: YEL }); });
// 58 本当の数字を見てほしい
add((ctx, u, o) => { flatBg(ctx, '#140c1e', '#1c2340'); rays(ctx, W / 2, 540, YEL, u, 18, 0.12); tele(ctx, u, 0.1, W / 2, 480, '本当の数字', { size: 180, color: YEL }); tele(ctx, u, o.b(0.6), W / 2, 720, '（ここからは もしもじゃない）', { size: 70, color: '#ffffff' }); }, { zoom: true });
// 59 2006年度 673円 → 1,177円
add((ctx, u, o) => { dotsBg(ctx, '#eaf7ee', '#d6efdd', u); const k1 = easeOut(prog(u, o.b(0.2), o.b(0.2) + 0.6)), k2 = easeOut(prog(u, o.b(0.55), o.b(0.55) + 0.8));
  bar(ctx, 650, 860, 320, 300 * k1, '#9aa3b5', '', k1 > 0.9 ? '673円' : ''); text(ctx, '2006年度', 650, 930, { size: 54, color: INK, outline: null });
  bar(ctx, 1270, 860, 320, 520 * k2, '#2e8b57', '', k2 > 0.9 ? '1,177円' : ''); text(ctx, '2026年度', 1270, 930, { size: 54, color: INK, outline: null });
  tele(ctx, u, o.b(0.8), 960, 160, '約1.7倍！', { size: 150, color: RED }); });
// 60 もう1.7倍の世界に住んでいる
add((ctx, u, o) => { street(ctx, u); ctx.fillStyle = 'rgba(255,240,200,0.45)'; ctx.fillRect(0, 0, W, H);
  plate(ctx, u, 0.2, W / 2, 400, 1500, 300, [['私たちは もう', INK, 70], ['「最低賃金1.7倍」の世界', RED, 90]]); });
// 61 マジか もしもの中に
add((ctx, u, o) => { dotsBg(ctx, '#ffe3a8', '#ffd27a', u); rays(ctx, 600, 520, '#ffffff', u, 22, 0.35); guy(ctx, 'takeru', 600, 560, 1.1, { pose: 'shock', face: SHOCK }, o.t);
  tele(ctx, u, 0.1, 1350, 300, 'マジか…！', { size: 140, color: '#ffffff' }); tele(ctx, u, o.b(0.5), 1350, 560, 'もう「もしも」の中', { size: 100, color: YEL }); });
// 62 20年前の人 夢だ
add((ctx, u, o) => { flatBg(ctx, '#e9dcc4', '#d9c8a8'); ctx.save(); ctx.filter = 'none'; guy(ctx, 'elder', 560, 560, 1.0, { pose: 'think', face: { mouth: 'o', brows: 0.4 } }, o.t); ctx.restore();
  sign(ctx, 560, 160, 420, 100, '2006年', { size: 60, fill: '#ffffff' });
  pop(ctx, u, 0.2, 1350, 330, c => thought(c, 0, 0, 760, 280, -500, 150, '時給1,177円？\nそんなの夢だ！', 64)); });
// 63 急にか少しずつか
add((ctx, u, o) => { dotsBg(ctx, '#eef4ff', '#dbe6fb', u); const k = easeOut(prog(u, o.b(0.45), o.b(0.45) + 1.4));
  ctx.save(); ctx.translate(220, 860); line(ctx, [0, 0], [1480, 0], { w: 6 }); line(ctx, [0, 0], [0, -620], { w: 6 });
  const P1 = [], P2 = []; for (let i = 0; i <= 40 * k; i++) { const f = i / 40; P1.push([f * 1400, -(f < 0.5 ? 60 : 520)]); P2.push([f * 1400, -60 - 460 * f]); }
  if (P1.length > 1) { poly(ctx, P1, null, { close: false, w: 12, stroke: RED }); poly(ctx, P2, null, { close: false, w: 12, stroke: '#2e8b57' }); } ctx.restore();
  plate(ctx, u, 0.1, 960, 130, 1100, 140, [['問題は 上がり方', INK, 70]]); if (k > 0.9) { text(ctx, '急に', 1100, 260, { size: 64, color: RED, outline: INK, ow: 8 }); text(ctx, '少しずつ', 1500, 420, { size: 64, color: '#2e8b57', outline: INK, ow: 8 }); } });
// 64 給料と物価 どっちが速いか
add((ctx, u, o) => { flatBg(ctx, '#fdf6e8', '#f5e6c8'); const k = easeOut(prog(u, o.b(0.3), o.b(0.3) + 2));
  const lane = (y, lab, col, sp) => { rrect(ctx, 200, y - 60, 1520, 120, 20, '#ffffff', { w: 6 }); const x = 260 + 1300 * k * sp; circ(ctx, x, y, 50, col, { w: 6 }); text(ctx, lab, 300, y - 100, { size: 56, color: col, outline: INK, ow: 8, align: 'left' }); };
  lane(400, '給料', '#2e8b57', 1); lane(720, '物の値段', RED, 0.82 + Math.sin(o.t * 2) * 0.05);
  tele(ctx, u, o.b(0.6), W / 2, 850, 'どっちが速い？', { size: 90, color: YEL }); });
// 65 まとめ
add((ctx, u, o) => { dotsBg(ctx, '#ffd27a', '#ffc04d', u); tele(ctx, u, 0.05, W / 2, 400, 'まとめ', { size: 200, color: '#ffffff' }); tele(ctx, u, 0.5, W / 2, 660, '最低賃金2000円になると', { size: 100, color: YEL }); }, { zoom: false });
// 66 いいこと
add((ctx, u, o) => { flatBg(ctx, '#eaf7ee', '#d6efdd'); pop(ctx, u, 0.05, W / 2, 170, c => { rrect(c, -300, -80, 600, 160, 24, '#2e8b57', { w: 7 }); text(c, 'いいこと', 0, 3, { size: 86, color: '#fff', outline: null }); });
  plate(ctx, u, o.b(0.2), W / 2, 480, 1300, 170, [['月給が 大きく上がる（+13万円）', INK, 66]]); plate(ctx, u, o.b(0.55), W / 2, 720, 1300, 170, [['東京と地方の差が なくなる', INK, 66]]); });
// 67 困ったこと
add((ctx, u, o) => { flatBg(ctx, '#fdf0f0', '#f8dede'); pop(ctx, u, 0.05, W / 2, 150, c => { rrect(c, -300, -80, 600, 160, 24, RED, { w: 7 }); text(c, '困ったこと', 0, 3, { size: 86, color: '#fff', outline: null }); });
  plate(ctx, u, o.b(0.1), W / 2, 400, 1300, 140, [['値上げ', INK, 66]]); plate(ctx, u, o.b(0.3), W / 2, 600, 1300, 140, [['働く時間が へる', INK, 66]]); plate(ctx, u, o.b(0.6), W / 2, 800, 1300, 140, [['機械にかわる仕事が ふえる', INK, 66]]); });
// 68 賛成？反対？
add((ctx, u, o) => { flatBg(ctx, '#fff8ec', '#ffeccc'); pop(ctx, u, 0.1, 560, 460, c => { circ(c, 0, 0, 230, '#2e8b57', { w: 8 }); text(c, '賛成', 0, 6, { size: 120, color: '#fff', outline: null }); });
  pop(ctx, u, o.b(0.5), 1360, 460, c => { circ(c, 0, 0, 230, RED, { w: 8 }); text(c, '反対', 0, 6, { size: 120, color: '#fff', outline: null }); }); tele(ctx, u, 0.05, W / 2, 120, 'あなたは どっち？', { size: 96, color: YEL });
  guy(ctx, 'takeru', 960, 640, 0.6, { pose: 'think', face: { mouth: 'o' } }, o.t); }, { zoom: false });
// 69 コメントで
add((ctx, u, o) => { dotsBg(ctx, '#ffe3a8', '#ffd27a', u); guy(ctx, 'takeru', 500, 600, 0.9, { pose: 'wave', face: HAPPY }, o.t); guy(ctx, 'misaki', 1420, 600, 0.9, { pose: 'wave', face: HAPPY, facing: -1 }, o.t);
  plate(ctx, u, 0.2, W / 2, 470, 760, 220, [['ちょうどいい金額は？', INK, 66], ['理由もコメントで！', RED, 66]]);
  pop(ctx, u, 0.05, W / 2, 180, c => title(c, 'コメントで教えてね！', 0, 0, { size: 110 })); }, { zoom: false });

export const scenes = S;
