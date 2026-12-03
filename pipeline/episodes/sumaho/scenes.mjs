// もしもスマホが消えたら — ranking format, 36 scenes.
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

// ============ 1-4 cold open: rush-hour train ============
add((ctx, u, o) => { // 1
  trainBg(ctx, u);
  const vt = o.b(0.62); const gone = u > vt;
  const ppl = [['boss', 300], [OL, 620], [STUDENT, 960], ['man', 1300], ['woman', 1620]];
  ppl.forEach(([w, x], i) => { const sx = x + Math.sin(u * 1.5) * 4;
    guy(ctx, w, sx, 470, 0.78, { facing: i % 2 ? -1 : 1, pose: 'hold', tilt: gone ? 0 : 0.18, face: gone ? { eyes: 'shock', mouth: 'o', sweat: i % 2 === 0 } : { eyes: 'closed' }, propFront: gone ? undefined : (c, h) => phone(c, h.front[0] + (i % 2 ? -8 : 8), h.front[1] - 46, 0.62, i % 2 ? 0.2 : -0.2) }, o.t);
    if (gone) { puff(ctx, sx + (i % 2 ? -50 : 50), 560, prog(u, vt, vt + 0.5)); if (u > vt + 0.4) qmark(ctx, sx + (i % 2 ? -70 : 70), 230, 0.8, u + i); } });
  pop(ctx, u, 0.1, 210, 70, c => { rrect(c, -150, -46, 300, 92, 20, '#2f3e66', { w: 6 }); text(c, 'AM 7:00', 0, 2, { size: 56, color: YEL, outline: null }); });
}, { flash: false });
add((ctx, u, o) => { // 2
  liveBg(ctx, u, '#fdf3dc', '#f8e4b8');
  const pat = Math.sin(u * 14) * 0.5;
  guy(ctx, STUDENT, 470, 560, 0.9, { pose: { legF: [0.1, 0], legB: [-0.1, 0], armF: [0.4 + pat * 0.3, 0.6], armB: [-0.4 - pat * 0.3, -0.6] }, face: { eyes: 'shock', mouth: 'wide', brows: -0.8, sweat: true } }, o.t);
  ghostPhone(ctx, 760, 520, 1.3, 0.4 + 0.3 * Math.sin(u * 4)); qmark(ctx, 760, 520, 1.0, u);
  const g = o.b(0.55); const k = easeBack(prog(u, g, g + 0.5));
  if (k > 0) { ctx.save(); ctx.translate(1320, 440); ctx.scale(k, k); globe(ctx, 0, 0, 260, u);
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 + 0.3; const px = Math.cos(a) * 330, py = Math.sin(a) * 330; const f = prog(u, g + 0.4 + i * 0.12, g + 0.8 + i * 0.12); phone(ctx, px, py, 0.7, a, '#9fd0ef', 1 - f); puff(ctx, px, py, f, 0.7); } ctx.restore(); }
  pop(ctx, u, o.b(0.0), 470, 110, c => title(c, 'スマホが、ない！', 0, 0, { size: 90 }));
});
add((ctx, u, o) => { // 3 title
  dotsBg(ctx, '#2f2a4a', '#3b3460', u); rays(ctx, W / 2, 520, '#ffffff', u, 24, 0.07);
  const f = clamp(0.5 + 0.5 * Math.sin(u * 3)); phone(ctx, W / 2, 560, 3.2, 0, '#9fd0ef', 1 - easeOut(prog(u, o.b(0.6), o.b(0.6) + 0.8)));
  ghostPhone(ctx, W / 2, 560, 3.2, 0.7); for (let i = 0; i < 6; i++) L.sparkle ? 0 : 0;
  for (let i = 0; i < 8; i++) { const a = u * 1.5 + i * 0.8; sparkle(ctx, W / 2 + Math.cos(a) * 320, 560 + Math.sin(a) * 260, 0.6 + 0.3 * f, i % 2 ? YEL : '#ffffff'); }
  pop(ctx, u, o.b(0.0), W / 2, 150, c => title(c, 'もしもスマホが', 0, 0, { size: 110, color: '#ffffff' }));
  pop(ctx, u, o.b(0.45), W / 2, 830, c => title(c, '突然消えたら！？', 0, 0, { size: 130, color: YEL }));
}, { zoom: false });
add((ctx, u, o) => { // 4 ranking studio
  flatBg(ctx, '#3a2f5c', '#2a2244'); for (let i = 0; i < 6; i++) { ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = i % 2 ? YEL : '#ffffff'; ctx.beginPath(); const x = 200 + i * 300 + Math.sin(u + i) * 60; ctx.moveTo(x, 0); ctx.lineTo(x - 160, 900); ctx.lineTo(x + 160, 900); ctx.fill(); ctx.restore(); }
  flatRect(ctx, 0, 820, W, 260, '#5a4a86'); line(ctx, [0, 820], [W, 820]);
  rrect(ctx, 620, 120, 680, 620, 20, '#ffffff', { w: 8 }); rrect(ctx, 620, 120, 680, 110, [20, 20, 0, 0], RED, { w: 8 }); text(ctx, 'ワースト5', 960, 176, { size: 70, color: '#ffffff', outline: null });
  for (let i = 0; i < 5; i++) { const n = 5 - i, y = 290 + i * 92, [c1] = RANKC[n]; const k = easeBack(prog(u, o.b(0.3) + i * 0.15, o.b(0.3) + i * 0.15 + 0.35)); if (k <= 0) continue; ctx.save(); ctx.translate(960, y); ctx.scale(k, k);
    circ(ctx, -250, 0, 36, c1, { w: 5 }); text(ctx, String(n), -250, 2, { size: 48, color: '#ffffff', outline: INK, ow: 7 }); rrect(ctx, -190, -32, 450, 64, 12, '#e9e4f2', { w: 4 }); text(ctx, '？？？', 30, 2, { size: 44, color: '#8a7fb0', outline: null }); ctx.restore(); }
  stage(ctx, o, [['takeru', 330, 530, 0.95, { pose: 'point', face: { mouth: 'open', brows: 0.4 } }], ['misaki', 1600, 530, 0.95, { facing: -1, pose: 'cheer', face: { eyes: 'closed', mouth: 'open' } }]]);
});

// ============ 5-9 rank 5 ============
const IC5 = (c, x, y) => { clock(c, x, y, 3.3, 80); qmark(c, x + 70, y - 70, 0.8, 0); };
add(rankReveal(5, ['待ち合わせが', 'できない！'], IC5));
add((ctx, u, o) => { // 6
  station(ctx, u);
  guy(ctx, 'misaki', 700, 470, 0.85, { pose: 'think', face: { eyes: 'shock', mouth: 'line', sweat: u > o.b(0.5) } }, o.t);
  const k1 = prog(u, 0.1, 0.4); if (k1 > 0) { ctx.save(); ctx.globalAlpha = clamp(k1 * 2); chat(ctx, 1220, 120, 460, '駅に着いたよ', -1, '#c9f0c0'); ctx.restore(); bigNo(ctx, 1420, 120, 0.8, prog(u, o.b(0.3), o.b(0.3) + 0.3)); }
  pop(ctx, u, o.b(0.55), 1250, 440, c => { rrect(c, -110, -110, 220, 220, 40, '#ffffff', { w: 6 }); poly(c, [[-70, 60], [-70, -40], [-20, -60], [20, -40], [70, -60], [70, 40], [20, 60], [-20, 40]], '#bfe3a6', { w: 4 }); poly(c, [[0, -50], [-24, -80], [24, -80]], RED, { w: 3 }); circ(c, 0, -90, 22, RED, { w: 4 }); });
  bigNo(ctx, 1250, 440, 1.2, prog(u, o.b(0.75), o.b(0.75) + 0.3));
});
add((ctx, u, o) => { // 7
  station(ctx, u); const fast = u * 6; clock(ctx, 960, 380, fast, 56);
  const W7 = [['man', 0], [OL, 1.3], ['woman', 2.6], [STUDENT, 3.9], ['boss', 5.2], ['takeru', 6.5]];
  W7.forEach(([w, ph], i) => { const x = 960 + Math.sin(u * 0.6 + ph) * 760, f = Math.cos(u * 0.6 + ph) > 0 ? 1 : -1; guy(ctx, w, x, 520 + (i % 3) * 50, 0.62, { facing: f, pose: walkPose(o.t * 6 + ph), face: { eyes: 'shock', mouth: 'line' } }, o.t); qmark(ctx, x, 420 + (i % 3) * 50, 0.6, u + i); });
  pop(ctx, u, o.b(0.6), 960, 90, c => title(c, '何時間もウロウロ…', 0, 0, { size: 84 }));
});
add((ctx, u, o) => { // 8
  street(ctx, u); payphone(ctx, 420, 860, 1.0);
  const Q = [['boss', 680], [OL, 880], ['man', 1080], [STUDENT, 1280], ['woman', 1480], ['elder', 1680]];
  Q.forEach(([w, x], i) => { const k = easeOut(prog(u, 0.1 + i * 0.25, 0.5 + i * 0.25)); if (k <= 0) return; guy(ctx, w, lerp(2100, x, k), 640, 0.62, { facing: -1, pose: k < 1 ? walkPose(o.t * 7 + i) : 'stand', face: { mouth: 'line', eyes: i === 2 ? 'closed' : undefined } }, o.t); });
  guy(ctx, 'takeru', 420, 650, 0.6, { pose: 'hold', face: { mouth: 'open' }, propFront: (c, h) => { rrect(c, h.front[0] - 12, h.front[1] - 70, 24, 80, 10, GRN, { w: 4 }); } }, o.t);
  pop(ctx, u, o.b(0.5), 1180, 130, c => title(c, '公衆電話に大行列！', 0, 0, { size: 84 }));
});
add((ctx, u, o) => { // 9 chart
  flatBg(ctx, '#f6f3e6', '#ece6d2'); for (let i = 0; i < 6; i++) line(ctx, [300, 200 + i * 120], [1620, 200 + i * 120], { w: 2, color: '#d8d1bd' }); line(ctx, [300, 820], [1620, 820], { w: 6 });
  const k1 = easeOut(prog(u, o.b(0.2), o.b(0.2) + 0.7)), k2 = easeOut(prog(u, o.b(0.6), o.b(0.6) + 0.5));
  rrect(ctx, 520, 820 - 600 * k1, 300, 600 * k1, [10, 10, 0, 0], '#8fb7e0', { w: 6 }); rrect(ctx, 1100, 820 - 60 * k2, 300, 60 * k2, [10, 10, 0, 0], RED, { w: 6 });
  text(ctx, 'ピークのころ', 670, 880, { size: 52, color: INK, outline: null }); text(ctx, 'いま', 1250, 880, { size: 52, color: INK, outline: null });
  for (let i = 0; i < 3; i++) payphone(ctx, 600 + i * 70, 820 - 600 * k1 + 260, 0.25);
  if (k1 >= 1) payphone(ctx, 1250, 820 - 60 * k2 + 0, 0.15);
  pop(ctx, u, o.b(0.75), 1250, 520, c => { c.rotate(-0.06); rrect(c, -200, -80, 400, 160, 24, YEL, { w: 7 }); text(c, '約10分の1', 0, 2, { size: 68, color: RED, outline: null }); });
  pop(ctx, u, 0.1, 960, 110, c => text(c, '公衆電話の数', 0, 0, { size: 72, color: INK, outline: '#ffffff', ow: 10 }));
});

// ============ 10-13 rank 4 ============
const IC4 = (c, x, y) => { rrect(c, x - 90, y - 60, 180, 120, 14, '#7fbf5a', { w: 6 }); rrect(c, x - 90, y - 34, 180, 26, 0, '#3b3a39', { stroke: null }); text(c, '¥', x, y + 22, { size: 50, color: '#fff', outline: INK, ow: 6 }); };
add(rankReveal(4, ['お金が', '払えない！'], IC4));
add((ctx, u, o) => { // 11 pie
  flatBg(ctx, '#eef6ff', '#dcebfa'); const f = 0.428 * easeOut(prog(u, o.b(0.3), o.b(0.3) + 1.0));
  pie(ctx, 640, 480, 300, f, BLUE); if (f > 0.05) { phone(ctx, 760, 330, 0.9, 0.2, '#ffffff'); }
  pop(ctx, u, o.b(0.7), 1320, 380, c => { text(c, 'キャッシュレス', 0, -90, { size: 72, color: INK, outline: null }); text(c, '約4割', 0, 40, { size: 150, color: BLUE, outline: '#ffffff', ow: 12 }); });
  pop(ctx, u, o.b(0.45), 1320, 620, c => sign(c, 0, 0, 420, 80, '2024年', { size: 52, fill: YEL }));
  text(ctx, '出典：経済産業省', 1700, 920, { size: 30, color: '#6b7280', outline: null, align: 'right' });
});
add((ctx, u, o) => { // 12 register
  bgKonbini(ctx, 0, 0, W, H); rrect(ctx, 800, 560, 1000, 280, 8, '#f0ebe0', { w: 6 }); rrect(ctx, 1200, 470, 160, 100, 8, '#3b3a39'); rrect(ctx, 1214, 484, 132, 72, 4, '#9fd0ef', { stroke: null });
  const pale = u > o.b(0.5); text(ctx, pale ? 'ERROR' : '¥648', 1280, 520, { size: 36, color: pale ? RED : INK, outline: null });
  guy(ctx, 'clerk', 1480, 400, 0.8, { facing: -1, pose: 'stand', face: { mouth: 'line' } }, o.t);
  guy(ctx, 'man', 560, 440, 0.95, { pose: 'hold', face: pale ? { eyes: 'shock', mouth: 'wide', brows: -0.8, sweat: true } : { mouth: 'open' }, propFront: pale ? undefined : (c, h) => phone(c, h.front[0] + 10, h.front[1] - 60, 0.9, 0.2) }, o.t);
  if (pale) { ghostPhone(ctx, 680, 420, 1, 0.8); ctx.save(); ctx.globalAlpha = 0.35; circ(ctx, 560, 380, 80, '#6fa8dc', { stroke: null }); ctx.restore(); }
  pop(ctx, u, o.b(0.6), 960, 110, c => title(c, '真っ青…', 0, 0, { size: 96, color: '#9fd0ef' }));
});
add((ctx, u, o) => { // 13 ATM queue
  flatBg(ctx, '#eef1f6', '#dfe4ea'); flatRect(ctx, 0, 760, W, 320, '#c9ced8'); line(ctx, [0, 760], [W, 760]); atm(ctx, 260, 820, 1.1); atm(ctx, 560, 820, 1.1);
  for (let i = 0; i < 9; i++) { const x = 820 + i * 150 - ((u * 20) % 150); const w = ['man', OL, 'boss', STUDENT, 'woman', 'elder', 'takeru', 'man', OL][i]; guy(ctx, w, x, 520, 0.6, { facing: -1, pose: i % 3 === 1 ? 'think' : 'stand', face: { mouth: 'line', sweat: i % 2 === 0 } }, o.t); }
  pop(ctx, u, o.b(0.45), 1280, 120, c => title(c, 'ATMに大行列！', 0, 0, { size: 96 }));
});

// ============ 14-17 rank 3 ============
const IC3 = (c, x, y) => { rrect(c, x - 90, y - 50, 180, 120, 10, '#a8622e', { w: 6 }); rrect(c, x - 40, y - 80, 80, 34, 8, null, { w: 6 }); line(c, [x - 90, y], [x + 90, y], { w: 5 }); };
add(rankReveal(3, ['仕事が', '止まる！'], IC3));
add((ctx, u, o) => { // 15 office
  ctx.save(); bgOffice0(ctx, 0, 0, W, H); ctx.restore(); desk(ctx, 600, 700, 760);
  guy(ctx, 'boss', 980, 430, 0.95, { pose: 'shock', face: { eyes: 'shock', mouth: 'wide', sweat: true } }, o.t);
  const B = [['会議は何時？', 380, 210, 1], ['資料どこ？', 1540, 260, -1], ['至急連絡を！', 420, 470, 1], ['返事まだ？', 1520, 520, -1]];
  B.forEach(([l, x, y, s], i) => { const t0 = 0.2 + i * 0.4; const k = prog(u, t0, t0 + 0.3); if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); chat(ctx, x, y, 420, l, s, '#c9f0c0'); ctx.restore(); bigNo(ctx, x + s * 170, y - 20, 0.55, prog(u, o.b(0.6) + i * 0.1, o.b(0.6) + i * 0.1 + 0.3)); });
});
add((ctx, u, o) => { // 16 taxi
  road(ctx, u); const k = prog(u, o.b(0.45), o.b(0.45) + 1.2);
  taxi(ctx, 960 + k * 300, 860 - k * 280, 1 - k * 0.6, 1 - k); puff(ctx, 960, 760, prog(u, o.b(0.45) + 1.0, o.b(0.45) + 1.5), 2);
  guy(ctx, OL, 300, 560, 0.85, { pose: 'wave', face: { eyes: 'shock', mouth: 'o' } }, o.t);
  pop(ctx, u, o.b(0.2), 1580, 260, c => { rrect(c, -100, -100, 200, 200, 40, '#ffffff', { w: 6 }); taxi(c, 0, 60, 0.32); bigNo(c, 0, 0, 1.2, prog(u, o.b(0.35), o.b(0.35) + 0.3)); });
  pop(ctx, u, o.b(0.4), 1580, 560, c => { rrect(c, -100, -100, 200, 200, 40, '#ffffff', { w: 6 }); box(c, 0, 10, 1.2, '#f08a3c'); bigNo(c, 0, 0, 1.2, prog(u, o.b(0.5), o.b(0.5) + 0.3)); });
});
add((ctx, u, o) => { // 17 2FA
  flatBg(ctx, '#e4ecf6', '#d0dcec');
  laptop(ctx, 1080, 760, 1.15, c => { text(c, '確認コードを入力', 0, -290, { size: 46, color: INK, outline: null }); for (let i = 0; i < 6; i++) rrect(c, -225 + i * 76, -210, 60, 80, 8, '#f0f2f6', { w: 4 }); const lk = (Math.sin(u * 6) > 0); if (lk) for (let i = 0; i < 6; i++) line(c, [-210 + i * 76, -146], [-180 + i * 76, -146], { w: 4 }); rrect(c, -150, -90, 300, 70, 14, '#9aa3b5', { stroke: null }); text(c, 'ログイン', 0, -54, { size: 40, color: '#fff', outline: null });
    const k = prog(u, o.b(0.45), o.b(0.45) + 0.3); if (k > 0) { ctx.save(); ctx.globalAlpha = clamp(k * 2); rrect(c, -220, -110, 440, 110, 12, '#ffe0dc', { w: 4, stroke: RED }); text(c, 'コードが届きません', 0, -54, { size: 40, color: RED, outline: null }); ctx.restore(); } });
  guy(ctx, 'takeru', 330, 540, 0.85, { pose: 'shock', face: { eyes: 'shock', mouth: 'wide', brows: -0.8, sweat: true } }, o.t);
  pop(ctx, u, o.b(0.15), 330, 130, c => { rrect(c, -70, -40, 140, 110, 14, YEL, { w: 6 }); ctx.save(); c.beginPath(); c.arc(0, -40, 46, Math.PI, 0); c.lineWidth = 14; c.strokeStyle = INK; c.stroke(); c.restore(); circ(c, 0, 14, 14, INK, { stroke: null }); });
});

// ============ 18-23 rank 2 ============
const IC2 = (c, x, y) => { heart(c, x, y, 3, '#f06a7a'); line(c, [x - 30, y - 50], [x + 6, y - 10], { w: 7, color: INK }); line(c, [x + 6, y - 10], [x - 14, y + 20], { w: 7, color: INK }); };
add(rankReveal(2, ['心が', 'ピンチに！'], IC2));
add((ctx, u, o) => { // 19 fidget
  room(ctx, { wall: '#efe8f6', rug: [960, 880, 720, '#c9b8e6'], plant: [1560, 760] }); windowPane(ctx, 1200, 240, 300, 300);
  const tap = Math.sin(u * 9); const touch = (u > o.b(0.55)) && tap > 0; const Y19 = 130;
  guy(ctx, 'takeru', 840, 560, 0.88, { pose: { legF: [0.06 + tap * 0.05, 0], legB: [-0.06, 0], armF: touch ? [0.1, 0.9] : [0.5 + tap * 0.3, 1.6 + tap * 0.3], armB: [-0.18, -0.1] }, face: { eyes: 'shock', mouth: 'line', sweat: true, brows: -0.5 } }, o.t);
  if (touch) { text(ctx, 'ポン', 1000, 650, { size: 48, color: YEL, rot: -0.2 }); }
  for (let i = 0; i < 3; i++) { const a = u * 4 + i * 2; line(ctx, [700 + Math.cos(a) * 20, 520 + i * 40], [660 + Math.cos(a) * 20, 520 + i * 40], { w: 6 }); }
  pop(ctx, u, o.b(0.3), 840, 120, c => title(c, 'ソワソワ…', 0, 0, { size: 100, color: '#c58ad6' }));
  ghostPhone(ctx, 1150, 600, 1.2, 0.3 + 0.3 * Math.sin(u * 3));
});
add((ctx, u, o) => { // 20 SNS
  liveBg(ctx, u, '#fde4ec', '#fbd0de'); const f = prog(u, o.b(0.55), o.b(0.55) + 0.9);
  ctx.save(); ctx.translate(960, 470); ctx.rotate(-0.02); rrect(ctx, -420, -330, 840, 660, 30, '#ffffff', { w: 8 }); circ(ctx, -300, -220, 60, '#ffd8a8', { w: 6 }); text(ctx, '@takeru', -60, -240, { size: 50, color: INK, outline: null, align: 'left' });
  rrect(ctx, -360, -130, 720, 280, 16, '#9fd0ef', { w: 5 }); for (let i = 0; i < 3; i++) tree(ctx, -220 + i * 220, 130, 0.7);
  ctx.globalAlpha = 1 - f; heart(ctx, -280, 230, 1.6); text(ctx, '1,234', -140, 232, { size: 56, color: '#f06a7a', outline: null, align: 'left' }); text(ctx, 'フォロワー 5,678', 330, 232, { size: 44, color: INK, outline: null, align: 'right' }); ctx.globalAlpha = 1;
  if (f > 0) { ctx.globalAlpha = f; text(ctx, '- - -', -40, 232, { size: 60, color: '#9aa3b5', outline: null }); ctx.globalAlpha = 1; }
  ctx.restore(); for (let i = 0; i < 10; i++) puff(ctx, 600 + i * 80, 700 + Math.sin(i) * 20, prog(u, o.b(0.55) + i * 0.05, o.b(0.55) + i * 0.05 + 0.6), 0.5);
}, { zoom: true });
add((ctx, u, o) => { // 21 three days later
  const k = ease(prog(u, 0.1, 1.6)); sky(ctx, u, L.shade('#8fd0f2', Math.round(-60 + 60 * k)), '#ffe9c4', 700); circ(ctx, 960, lerp(900, 360, k), 110, '#ffd45e', { w: 6 }); rays(ctx, 960, lerp(900, 360, k), '#fff3c4', u, 16, 0.25 * k); flatRect(ctx, 0, 700, W, 380, '#8fcf6a'); line(ctx, [0, 700], [W, 700]);
  pop(ctx, u, 0.2, 960, 560, c => calendar(c, 0, 0, '3日後', 1.4));
  pop(ctx, u, o.b(0.6), 960, 140, c => title(c, '少しずつ変化が…', 0, 0, { size: 96 }));
}, { flash: true });
add((ctx, u, o) => { // 22 park + dinner
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, 955, H); ctx.clip(); ctx.translate(-480, 0); park(ctx, u);
  walkers(ctx, o, [[KID1, 480 + 560 + Math.sin(u * 1.4) * 260, 600, 0.6, Math.cos(u * 1.4) > 0 ? 1 : -1, 0], [KID2, 480 + 760 + Math.sin(u * 1.4 + 1) * 220, 640, 0.56, Math.cos(u * 1.4 + 1) > 0 ? 1 : -1, 2]], { face: { eyes: 'closed', mouth: 'open' } }); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(965, 0, 955, H); ctx.clip(); flatBg(ctx, '#fff4e0', '#f6e6c8'); rrect(ctx, 1120, 620, 640, 40, 8, '#b88a5a', { w: 6 }); rrect(ctx, 1150, 660, 24, 200, 4, '#9c6a40'); rrect(ctx, 1706, 660, 24, 200, 4, '#9c6a40');
  stage(ctx, o, [['man', 1180, 500, 0.7, { pose: 'sit', face: { mouth: 'open' } }], ['woman', 1700, 500, 0.7, { facing: -1, pose: 'sit', face: { eyes: 'closed', mouth: 'open' } }]]);
  rrect(ctx, 1120, 620, 640, 40, 8, '#b88a5a', { w: 6 }); rrect(ctx, 1150, 660, 24, 200, 4, '#9c6a40'); rrect(ctx, 1706, 660, 24, 200, 4, '#9c6a40');
  for (const x of [1300, 1440, 1580]) { ell(ctx, x, 610, 52, 14, '#ffffff', 0, { stroke: INK }); circ(ctx, x, 598, 22, ['#f08a3c', '#7fbf5a', '#e0493b'][(x / 140) % 3 | 0], { w: 3 }); }
  if (Math.sin(u * 3) > 0) bubble(ctx, 1440, 180, 300, 110, 1220, 300, 'それでね！', 44); else bubble(ctx, 1440, 180, 300, 110, 1680, 300, 'へぇ〜！', 44);
  ctx.restore(); flatRect(ctx, 955, 0, 10, H, INK);
}, { zoom: false });
add((ctx, u, o) => { // 23 reading
  park(ctx, u); rrect(ctx, 700, 700, 520, 30, 6, '#9c6a40', { w: 5 }); for (const x of [730, 1160]) rrect(ctx, x, 730, 24, 110, 4, '#8a5a3c');
  guy(ctx, 'misaki', 960, 700, 0.9, { pose: 'sit', face: u > o.b(0.4) ? { eyes: 'closed', mouth: 'open' } : { mouth: 'line' }, propFront: (c, h) => book(c, h.front[0] + 10, h.front[1] + 50, 0.5, -0.1) }, o.t);
  if (u > o.b(0.4)) for (let i = 0; i < 4; i++) sparkle(ctx, 820 + i * 100, 260 + (i % 2) * 50, 0.9 + 0.2 * Math.sin(u * 8 + i));
  pop(ctx, u, o.b(0.45), 1400, 300, c => bubble(c, 0, 0, 380, 120, -300, 160, 'おもしろい！', 50));
});

// ============ 24-29 rank 1 ============
add((ctx, u, o) => { // 24 drumroll
  flatBg(ctx, '#15121f', '#221c33'); const sp = 0.5 + 0.5 * Math.sin(u * 2); ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#fff6c9'; ctx.beginPath(); ctx.moveTo(900, 0); ctx.lineTo(1020, 0); ctx.lineTo(1300, 900); ctx.lineTo(620, 900); ctx.fill(); ctx.restore();
  ell(ctx, 960, 880, 340, 50, 'rgba(255,246,201,0.3)', 0, { stroke: null });
  const [sx, sy] = shakeT(u, 6); ctx.save(); ctx.translate(sx, sy); circ(ctx, 960, 470, 200, '#3b3460', { w: 8 }); text(ctx, '？', 960, 480, { size: 260, color: YEL, outline: INK, ow: 14 }); ctx.restore();
  pop(ctx, u, 0.1, 960, 120, c => title(c, '栄えある第1位は…', 0, 0, { size: 90, color: '#ffffff' }));
}, { zoom: true });
const IC1 = (c, x, y) => { circ(c, x, y, 90, RED, { w: 6 }); text(c, 'SOS', x, y + 2, { size: 64, color: '#fff', outline: null }); };
add(rankReveal(1, ['助けを', '呼べない！'], IC1));
add((ctx, u, o) => { // 26 119 infographic
  flatBg(ctx, '#fff1ef', '#ffe0dc');
  pop(ctx, u, 0.1, 520, 440, c => { circ(c, 0, 0, 230, RED, { w: 8 }); text(c, '119', 0, 6, { size: 170, color: '#ffffff', outline: INK, ow: 12 }); });
  const k = easeOut(prog(u, o.b(0.4), o.b(0.4) + 0.6));
  if (k > 0) { ctx.save(); ctx.globalAlpha = k; phone(ctx, 1240, 440, 2.6 * k + 0.2, -0.1); rrect(ctx, 1500, 520, 170, 110, 14, '#d8dee8', { w: 5 }); rrect(ctx, 1520, 480, 130, 40, 18, '#3b3a39'); ctx.restore(); arrow(ctx, [1240, 640], [760, 560], { color: RED, w: 18 }); }
  pop(ctx, u, o.b(0.7), 1340, 820, c => sign(c, 0, 0, 760, 100, '多くはスマホ・携帯から', { size: 56, fill: YEL }));
});
add((ctx, u, o) => { // 27 collapse
  street(ctx, u); lie(ctx, 'elder', 640, 830, 0.62, o.t);
  const run = u > o.b(0.4); const x = run ? 900 + (u - o.b(0.4)) * 420 : 900;
  guy(ctx, 'takeru', x, 590, 0.8, { pose: run ? walkPose(o.t * 12, 0.8) : 'shock', lean: run ? 0.2 : 0, face: { eyes: 'shock', mouth: 'wide', sweat: true } }, o.t);
  if (run) for (let i = 0; i < 4; i++) line(ctx, [x - 120 - i * 10, 640 + i * 40], [x - 240 - i * 30, 640 + i * 40], { w: 6 });
  bubble(ctx, 640, 560, 260, 100, 640, 700, 'うぅ…', 44);
  pop(ctx, u, o.b(0.25), 1700, 400, c => { ghostPhone(c, 0, 0, 1.4, 0.8); bigNo(c, 0, 0, 1.3, 1); });
  pop(ctx, u, o.b(0.6), 1500, 90, c => title(c, '誰か〜！', 0, 0, { size: 96, color: RED }));
});
add((ctx, u, o) => { // 28 quake & rain
  const sh = u > 0.3 ? shakeT(u, 10) : [0, 0]; ctx.save(); ctx.translate(...sh); sky(ctx, u, '#5d6475', '#9aa3b5', 700); flatRect(ctx, 0, 700, W, 380, '#6a7f5a'); line(ctx, [0, 700], [W, 700]);
  for (const [x, s] of [[420, 0.9], [1000, 1.1], [1560, 0.85]]) { ctx.save(); ctx.translate(x, 720); ctx.rotate(Math.sin(u * 20 + x) * 0.02); ctx.translate(-x, -720); house(ctx, x, 720, s); ctx.restore(); }
  ctx.restore(); ctx.strokeStyle = 'rgba(200,220,255,0.7)'; ctx.lineWidth = 3; for (let i = 0; i < 90; i++) { const x = (i * 97 + u * 300) % W, y = (i * 53 + u * 1400) % H; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 12, y + 40); ctx.stroke(); }
  pop(ctx, u, o.b(0.4), 960, 300, c => { rrect(c, -340, -90, 680, 180, 24, '#ffffff', { w: 7 }); text(c, '緊急速報', -60, 2, { size: 80, color: RED, outline: null }); phone(c, 240, 0, 0.9); });
  bigNo(ctx, 960, 300, 1.6, prog(u, o.b(0.7), o.b(0.7) + 0.3));
  if (u > o.b(0.4)) text(ctx, '届かない！', 960, 470, { size: 72, color: YEL });
}, { zoom: false });
add((ctx, u, o) => { // 29 TV radio speakers
  flatBg(ctx, '#e8f4ec', '#d4ecdc');
  [[440, (c) => tv(c, 0, 0, 1.6, u), 'テレビ', 0.1], [960, (c) => radio(c, 0, 0, 1.4), 'ラジオ', 0.32], [1480, (c) => speakerPole(c, 0, 170, 1.0), '防災スピーカー', 0.55]].forEach(([x, d, l, f]) => pop(ctx, u, o.b(f), x, 430, c => { circ(c, 0, 0, 210, '#ffffff', { w: 7 }); d(c); text(c, l, 0, 290, { size: 56 }); }));
  for (let i = 0; i < 3; i++) { const r = ((u * 120 + i * 60) % 180); ctx.save(); ctx.globalAlpha = 1 - r / 180; circ(ctx, 1480, 260, 40 + r, null, { w: 5, stroke: GRN }); ctx.restore(); }
  pop(ctx, u, o.b(0.75), 960, 100, c => title(c, '命を守るカギ', 0, 0, { size: 100, color: GRN }));
});

// ============ 30-33 adapting ============
add((ctx, u, o) => { // 30
  dotsBg(ctx, '#2f3b5c', '#3a4870', u);
  guy(ctx, 'takeru', 640, 380, 1.05, { pose: 'think', face: { eyes: 'sly', mouth: 'smirk' } }, o.t);
  pop(ctx, u, 0.2, 1260, 420, c => { thought(c, 0, 0, 640, 300, -460, 180, '', 40); text(c, 'どう慣れていく？', 0, 0, { size: 68, color: INK, outline: null }); });
});
add((ctx, u, o) => { // 31
  station(ctx, u); msgBoard(ctx, 520, 440, 0.8, ['12時 東口で ミサキ', 'タケルへ 先に行く', '3時 時計の下'], prog(u, 0.2, o.b(0.7)));
  pop(ctx, u, o.b(0.55), 1500, 150, c => { rrect(c, -230, -90, 460, 180, 20, GRN, { w: 7 }); text(c, '待ち合わせ', 0, -30, { size: 54, color: '#fff', outline: null }); text(c, '広場', 0, 44, { size: 60, color: YEL, outline: null }); });
  stage(ctx, o, [['misaki', 1260, 560, 0.62, { pose: 'wave', face: { mouth: 'open' } }], ['takeru', 1700, 560, 0.62, { facing: -1, pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }]]);
  pop(ctx, u, 0.1, 960, 80, c => sign(c, 0, 0, 380, 90, '1か月後', { size: 60, fill: YEL }));
});
add((ctx, u, o) => { // 32
  bgKonbini(ctx, 0, 0, W, H); stage(ctx, o, [['clerk', 1500, 440, 0.75, { facing: -1, pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }]]); rrect(ctx, 300, 600, 1320, 260, 8, '#f0ebe0', { w: 6 }); rrect(ctx, 820, 430, 280, 180, 10, '#3b3a39'); rrect(ctx, 840, 450, 240, 100, 4, '#9fd0ef', { stroke: null });
  const k = prog(u, 0.2, 1.2); coins(ctx, 520, 590, Math.floor(k * 6)); bill(ctx, 700, 560, -0.1, 1.2);
  pop(ctx, u, o.b(0.4), 1320, 540, c => { rrect(c, -130, -80, 260, 160, 14, BLUE, { w: 6 }); rrect(c, -130, -46, 260, 30, 0, INK, { stroke: null }); rrect(c, -100, 10, 70, 46, 6, YEL, { w: 3 }); });
  pop(ctx, u, o.b(0.6), 600, 150, c => title(c, '現金とカードが復活', 0, 0, { size: 84 }));
});
add((ctx, u, o) => { // 33
  room(ctx, { wall: '#f6f0e4', rug: [960, 880, 700, '#e9b872'], plant: [1560, 760] });
  guy(ctx, 'misaki', 700, 560, 0.9, { pose: 'hold', face: { mouth: 'smirk' }, propFront: (c, h) => { line(c, [h.front[0], h.front[1]], [h.front[0] + 30, h.front[1] + 40], { w: 8, color: '#3b3a39' }); } }, o.t);
  rrect(ctx, 400, 700, 900, 200, 8, '#b88a5a', { w: 6 }); line(ctx, [400, 740], [1300, 740], { w: 4, color: '#9c6a40' }); envelope(ctx, 880, 690, 1.1, 'お元気ですか', -0.05);
  const m = easeOut(prog(u, o.b(0.35), o.b(0.35) + 0.8)); if (m > 0) { ctx.save(); ctx.translate(1300, 430); ctx.scale(m, 1); rrect(ctx, -240, -170, 480, 340, 6, '#f6edd0', { w: 6 }); for (let i = 1; i < 4; i++) line(ctx, [-240 + i * 120, -170], [-240 + i * 120, 170], { w: 3, color: '#cbbf98' }); ctx.beginPath(); ctx.moveTo(-200, 120); ctx.bezierCurveTo(-80, 40, 40, 120, 180, -100); ctx.setLineDash([14, 10]); ctx.lineWidth = 6; ctx.strokeStyle = RED; ctx.stroke(); ctx.setLineDash([]); circ(ctx, 180, -100, 16, RED, { w: 4 }); ctx.restore(); }
  pop(ctx, u, o.b(0.7), 960, 110, c => title(c, '手紙と紙の地図', 0, 0, { size: 90 }));
});

// ============ 34-36 wrap-up ============
add((ctx, u, o) => { // 34 sunset reflection
  sky(ctx, u, '#f6a26b', '#ffe0b0', 700); circ(ctx, 1460, 560, 130, '#ffd45e', { stroke: null }); flatRect(ctx, 0, 700, W, 380, '#7a6a8a'); line(ctx, [0, 700], [W, 700]);
  ctx.save(); ctx.globalAlpha = 0.5 + 0.2 * Math.sin(u * 2); ghostPhone(ctx, 1460, 300, 2.2, 1); ctx.restore(); heart(ctx, 1460, 300, 1.4 + 0.1 * Math.sin(u * 4));
  stage(ctx, o, [['takeru', 600, 520, 0.85, { pose: 'stand', facing: 1, face: { mouth: 'smirk' } }], ['misaki', 840, 520, 0.85, { pose: 'stand', facing: 1, face: { eyes: 'closed', mouth: 'line' } }]]);
  pop(ctx, u, o.b(0.55), 720, 160, c => { title(c, 'なくなって気づく', 0, -60, { size: 76, color: '#ffffff' }); title(c, 'ありがたさ', 0, 60, { size: 96, color: YEL }); });
}, { flash: true });
add((ctx, u, o) => { // 35 viewer question
  liveBg(ctx, u, '#fff2c9', '#ffe49a');
  stage(ctx, o, [['takeru', 330, 470, 0.9, { pose: 'point', face: { mouth: 'open' } }], ['misaki', 1600, 470, 0.9, { facing: -1, pose: 'point', face: { mouth: 'open' } }]]);
  pop(ctx, u, 0.1, 960, 130, c => title(c, 'あなたが一番困るのは？', 0, 0, { size: 84 }));
  [[5, '待ち合わせ'], [4, 'お金'], [3, '仕事'], [2, '心'], [1, '助け']].forEach(([n, l], i) => pop(ctx, u, o.b(0.3) + i * 0.15, 960, 300 + i * 120, c => { circ(c, -220, 0, 42, RANKC[n][0], { w: 5 }); text(c, String(n), -220, 2, { size: 50, color: '#fff', outline: INK, ow: 7 }); rrect(c, -160, -42, 420, 84, 16, '#ffffff', { w: 5 }); text(c, l, 50, 2, { size: 50, color: INK, outline: null }); }));
});
add((ctx, u, o) => { // 36 comments
  liveBg(ctx, u, '#e4f2ff', '#cfe6fb');
  stage(ctx, o, [['takeru', 760, 660, 0.75, { pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }], ['misaki', 1160, 660, 0.75, { facing: -1, pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }]]);
  pop(ctx, u, 0.1, W / 2, 250, c => { rrect(c, -480, -110, 960, 220, 40, '#ffffff', { w: 7 }); text(c, 'コメントで教えてね！', 0, 2, { size: 80, color: INK, outline: null }); });
}, { zoom: false });

{ const a = S.splice(0, 3); S.unshift(a[2], a[0], a[1]); }
export const scenes = S;
