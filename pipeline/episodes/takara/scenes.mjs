// もしも宝くじで7億円当たったら — story format, 37 scenes.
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

// ============ 1-2 hook ============
add((ctx, u, o) => { // 1
  flatBg(ctx, NAVY, '#2c3560'); rays(ctx, W / 2, 520, GOLD, u, 22, 0.18);
  for (let i = 0; i < 26; i++) { const x = (i * 173) % W, y = ((i * 97 + u * 260) % (H + 100)) - 60; bigCoin(ctx, x, y, 26, '¥'); }
  ticket(ctx, W / 2, 560, 1.6 * easeBack(prog(u, 0, 0.5)), Math.sin(u * 2) * 0.08);
  pop(ctx, u, o.b(0.0), W / 2, 160, c => title(c, 'もしも宝くじで', 0, 0, { size: 100, color: '#ffffff' }));
  pop(ctx, u, o.b(0.45), W / 2, 820, c => title(c, '7億円当たったら！？', 0, 0, { size: 120, color: GOLD }));
}, { zoom: false });
add((ctx, u, o) => { // 2 timeline
  dotsBg(ctx, '#fdf3dc', '#f8e4b8', u); const k = ease(prog(u, 0.3, o.end - 0.3));
  line(ctx, [220, 560], [1700, 560], { w: 16, color: '#d8cfb8' }); line(ctx, [220, 560], [lerp(220, 1700, k), 560], { w: 16, color: GOLD });
  [['当選', 220], ['1か月', 590], ['3か月', 960], ['半年', 1330], ['1年後', 1700]].forEach(([l, x], i) => { circ(ctx, x, 560, 30, k * 1480 + 220 >= x ? GOLD : '#ffffff', { w: 6 }); text(ctx, l, x, 650, { size: 52, color: INK, outline: '#ffffff', ow: 8 }); });
  guy(ctx, 'takeru', lerp(220, 1700, k), 260, 0.6, { pose: walkPose(o.t * 7), face: { mouth: 'open' } }, o.t);
  pop(ctx, u, o.b(0.5), W / 2, 830, c => title(c, '当選からの1年間', 0, 0, { size: 96 }));
});

// ============ 3-7 the win ============
add((ctx, u, o) => { // 3
  aptRoom(ctx); hud(ctx, u, 0, 200000, { t0: o.b(0.6), dur: 0.8 });
  guy(ctx, { ...L.CAST.takeru, top: '#4a5a7a', tie: '#e0493b' }, 760, 560, 0.95, { pose: 'wave', face: { mouth: 'open' } }, o.t);
  pop(ctx, u, o.b(0.15), 1300, 360, c => sign(c, 0, 0, 520, 100, '会社員 タケル（26）', { size: 50, fill: '#ffffff' }));
  pop(ctx, u, o.b(0.6), 1300, 600, c => { ell(c, 0, 0, 120, 90, '#f2a7b8', 0, { stroke: INK }); circ(c, 110, -20, 30, '#f2a7b8', { w: 5 }); rrect(c, -30, -100, 60, 12, 4, INK); text(c, '貯金', 0, 0, { size: 44, color: INK, outline: null }); });
});
add((ctx, u, o) => { // 4
  aptRoom(ctx, true); badge(ctx, u, '12月31日'); hud(ctx, u, 200000, 200000);
  bigTV(ctx, 1300, 420, 1.0, c => { text(c, '年末ジャンボ', 0, -110, { size: 44, color: '#fff', outline: null }); text(c, '1等', -170, 0, { size: 60, color: GOLD, outline: null }); text(c, '07組', 10, 0, { size: 60, color: '#fff', outline: null }); text(c, '123456', 0, 90, { size: 76, color: '#fff', outline: null }); });
  guy(ctx, 'takeru', 520, 680, 0.85, { pose: 'sit', face: { mouth: 'line' }, propFront: (c, h) => ticket(c, h.front[0] + 40, h.front[1] - 40, 0.35, -0.2) }, o.t);
  rrect(ctx, 380, 700, 300, 120, 20, '#c86b5a', { w: 6 });
});
add((ctx, u, o) => { // 5
  flatBg(ctx, '#20263f', '#2c3560'); const digs = '07123456'.split('');
  ticket(ctx, 560, 360, 1.7, -0.03, ''); bigTV(ctx, 1380, 380, 0.9, c => text(c, '07組 123456', 0, 0, { size: 70, color: '#fff', outline: null }));
  digs.forEach((d, i) => { const x = 420 + i * 100, k = prog(u, 0.3 + i * (o.b(0.65) - 0.3) / 8, 0.5 + i * (o.b(0.65) - 0.3) / 8); text(ctx, d, x, 640, { size: 110, color: k > 0 ? GOLD : '#ffffff', outline: INK, ow: 10 }); if (k > 0) check(ctx, x, 760, 0.7, k); });
  const z = u > o.b(0.7); if (z) { rays(ctx, W / 2, 500, GOLD, u, 20, 0.2); }
  pop(ctx, u, o.b(0.72), 1380, 760, c => title(c, 'ぜんぶ同じ！！', 0, 0, { size: 100, color: GOLD }));
  guy(ctx, 'takeru', 1700, 760, 0.5, { pose: z ? 'shock' : 'think', face: z ? { eyes: 'shock', mouth: 'wide', sweat: true } : { mouth: 'line' } }, o.t);
}, { zoom: false });
add((ctx, u, o) => { // 6
  flatBg(ctx, '#ffe58a', GOLD); rays(ctx, W / 2, 440, '#ffffff', u, 24, 0.35); confetti(ctx, u, 60, 4);
  pop(ctx, u, 0.05, W / 2, 330, c => { text(c, '1等', 0, -110, { size: 90, color: RED, outline: '#ffffff', ow: 12 }); text(c, '7億円', 0, 60, { size: 230, color: '#ffffff', outline: INK, ow: 18 }); });
  pop(ctx, u, o.b(0.5), W / 2, 760, c => { rrect(c, -460, -70, 920, 140, 30, '#ffffff', { w: 7 }); text(c, '確率 およそ2000万分の1', 0, 2, { size: 66, color: INK, outline: null }); });
});
add((ctx, u, o) => { // 7
  aptRoom(ctx, true); clock(ctx, 1500, 250, 2.5 + u * 0.9, 70, true); windowPane(ctx, 1100, 220, 260, 260, { night: true, t: u });
  rrect(ctx, 500, 640, 760, 150, 20, '#8fb0e0', { w: 6 }); rrect(ctx, 520, 600, 220, 70, 30, '#ffffff', { w: 5 });
  const sh = Math.sin(u * 40) * 4; guy(ctx, 'takeru', 760 + sh, 640, 0.8, { pose: 'sit', face: { eyes: 'shock', mouth: 'o', sweat: true } }, o.t);
  rrect(ctx, 640, 640, 640, 110, 30, '#6fa8dc', { w: 6 });
  pop(ctx, u, o.b(0.5), 960, 120, c => title(c, '一睡もできない…', 0, 0, { size: 90 }));
});

// ============ 8-13 the bank ============
add((ctx, u, o) => { // 8
  street(ctx, u); badge(ctx, u, '1月', '#c0392b'); hud(ctx, u, 200000, 200000);
  for (const x of [1180, 1660]) { rrect(ctx, x - 50, 520, 100, 130, 10, '#7fbf5a', { w: 5 }); for (const dx of [-24, 0, 24]) rrect(ctx, x + dx - 9, 460 - Math.abs(dx), 18, 120, 6, '#9fd08a', { w: 3 }); }
  rrect(ctx, 1220, 260, 400, 400, 6, '#d8dee8', { w: 6 }); rrect(ctx, 1220, 220, 400, 70, 6, BLUE, { w: 6 }); text(ctx, 'もしも銀行', 1420, 256, { size: 50, color: '#fff', outline: null }); rrect(ctx, 1370, 520, 100, 140, 4, '#9fd0ef', { w: 5 });
  guy(ctx, 'takeru', 300 + u * 160, 620, 0.7, { pose: walkPose(o.t * 7), face: { mouth: 'smirk' }, propFront: (c, h) => ticket(c, h.front[0] + 30, h.front[1] - 20, 0.25) }, o.t);
});
add((ctx, u, o) => { // 9
  bankRoom(ctx); rrect(ctx, 640, 700, 640, 40, 8, '#6b4a2b', { w: 6 });
  guy(ctx, 'takeru', 420, 560, 0.85, { pose: 'sit', face: { eyes: 'shock', mouth: 'o' } }, o.t); guy(ctx, BANKER, 1500, 560, 0.85, { facing: -1, pose: 'hold', face: { mouth: 'smirk' }, propFront: (c, h) => booklet(c, h.front[0] - 40, h.front[1] - 40, 0.35, 0.1) }, o.t);
  rrect(ctx, 300, 600, 260, 150, 30, '#a83a3a', { w: 6 }); rrect(ctx, 1360, 600, 260, 150, 30, '#a83a3a', { w: 6 });
  pop(ctx, u, o.b(0.15), 960, 120, c => sign(c, 0, 0, 340, 90, '奥の個室', { size: 54, fill: GOLD }));
});
add((ctx, u, o) => { // 10
  flatBg(ctx, '#e6eefb', '#d4e1f6'); rays(ctx, 640, 480, '#ffffff', u, 18, 0.5);
  booklet(ctx, 640, 480, 1.5 * easeBack(prog(u, 0, 0.5)), -0.04);
  pop(ctx, u, o.b(0.55), 1360, 420, c => { rrect(c, -340, -130, 680, 260, 24, '#ffffff', { w: 7 }); text(c, '高額当せん者に', 0, -50, { size: 58, color: INK, outline: null }); text(c, '実際に配られる冊子', 0, 50, { size: 58, color: BLUE, outline: null }); });
});
add((ctx, u, o) => { // 11
  flatBg(ctx, '#fbf6e8', '#f2ead2');
  ctx.save(); ctx.translate(700, 480); poly(ctx, [[0, 300], [-460, 260], [-460, -260], [0, -230]], '#ffffff', { w: 6 }); poly(ctx, [[0, 300], [460, 260], [460, -260], [0, -230]], '#ffffff', { w: 6 });
  for (let i = 0; i < 8; i++) line(ctx, [-420, -170 + i * 50], [-40, -150 + i * 50], { w: 4, color: '#d0cbbd' });
  const k = prog(u, o.b(0.3), o.b(0.3) + 0.6); ctx.fillStyle = 'rgba(255,222,74,0.7)'; ctx.fillRect(40, -60, 380 * k, 90); text(ctx, 'だれにも', 230, -110, { size: 60, color: INK, outline: null }); text(ctx, '言わないこと', 230, -15, { size: 60, color: RED, outline: null }); ctx.restore();
  guy(ctx, 'takeru', 1520, 560, 0.85, { facing: -1, pose: { legF: [0.06, 0], legB: [-0.06, 0], armF: [0.6, 2.9], armB: [-0.18, -0.1] }, face: { eyes: 'closed', mouth: 'line' } }, o.t);
  pop(ctx, u, o.b(0.6), 1660, 220, c => text(c, 'シーッ', 0, 0, { size: 64, color: '#ffffff', rot: 0.1 }));
});
add((ctx, u, o) => { // 12
  dotsBg(ctx, '#eaf7ee', '#d6efdd', u);
  taxCard(ctx, 560, 440, '当せん金', '#2e8b57', easeBack(prog(u, 0, 0.4)) * 1.3, -0.04);
  stamp(ctx, 560, 470, '税金0円', prog(u, o.b(0.25), o.b(0.25) + 0.35), RED, 80);
  const k = prog(u, o.b(0.6), o.b(0.6) + 1.0); if (k > 0) { for (let i = 0; i < 8; i++) bigCoin(ctx, lerp(700, 1400, k) + Math.sin(i * 2) * 60, 400 + i * 20 - Math.sin(k * 3.14) * 200, 30); }
  pop(ctx, u, o.b(0.65), 1400, 520, c => { text(c, '7億円が', 0, -60, { size: 80, color: INK, outline: '#ffffff', ow: 10 }); text(c, 'まるまる口座へ！', 0, 60, { size: 80, color: '#2e8b57', outline: '#ffffff', ow: 10 }); });
});
function taxCard(ctx, x, y, label, col, k = 1, rot = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(k, k); rrect(ctx, -200, -120, 400, 240, 18, '#ffffff', { w: 7 }); rrect(ctx, -200, -120, 400, 64, [18, 18, 0, 0], col, { w: 7 }); text(ctx, '¥', 0, -86, { size: 44, color: '#fff', outline: null }); text(ctx, label, 0, 30, { size: 64, color: INK, outline: null }); ctx.restore(); }
add((ctx, u, o) => { // 13
  flatBg(ctx, '#f3f8f4', '#e4f0e7'); badge(ctx, u, '1週間後', '#2e8b57'); hud(ctx, u, 200000, 700200000, { t0: 0.3, dur: 2.0 });
  const k = easeOut(prog(u, 0.3, 2.3)); passbook(ctx, 960, 500, 1.4, lerp(200000, 700200000, k), k >= 1);
  for (let i = 0; i < 8; i++) pop(ctx, u, o.b(0.5) + i * 0.12, 700 + i * 75, 760, c => { circ(c, 0, 0, 30, GOLD, { w: 4 }); text(c, String(i + 1), 0, 2, { size: 36, color: INK, outline: null }); });
}, { zoom: false });

// ============ 14-21 word gets out ============
add((ctx, u, o) => { // 14
  bgOffice0(ctx, 0, 0, W, H); hud(ctx, u, 700200000, 700200000);
  guy(ctx, 'takeru', 700, 690, 0.85, { pose: 'sit', face: { eyes: 'sly', mouth: 'smirk' } }, o.t); rrect(ctx, 520, 710, 820, 200, 8, '#b88a5a', { w: 6 }); rrect(ctx, 880, 560, 200, 140, 8, '#3b3a39'); rrect(ctx, 894, 574, 172, 110, 4, '#9fd0ef', { stroke: null }); rrect(ctx, 950, 700, 60, 14, 3, '#3b3a39');
  guy(ctx, 'boss', 1500, 520, 0.85, { facing: -1, pose: 'think', face: { mouth: 'line', brows: 0.5 } }, o.t);
  pop(ctx, u, o.b(0.55), 700, 170, c => text(c, 'ニヤニヤ…', 0, 0, { size: 80, color: '#f06a7a', rot: -0.08 }));
  if (u > o.b(0.7)) bubble(ctx, 1500, 180, 300, 100, 1480, 290, '…？', 54);
});
add((ctx, u, o) => { // 15
  bgOffice0(ctx, 0, 0, W, H); hud(ctx, u, 700200000, 700200000);
  guy(ctx, 'takeru', 760, 540, 0.95, { pose: 'point', lean: 0.12, face: { eyes: 'sly', mouth: 'open' } }, o.t);
  const s = u > o.b(0.7); guy(ctx, 'misaki', 1160, 540, 0.95, { facing: -1, pose: s ? 'shock' : 'stand', face: s ? { eyes: 'shock', mouth: 'wide' } : { mouth: 'line' } }, o.t);
  pop(ctx, u, o.b(0.3), 640, 200, c => bubble(c, 0, 0, 380, 100, 120, 120, 'ここだけの話…', 44));
  pop(ctx, u, o.b(0.72), 1320, 200, c => bubble(c, 0, 0, 300, 110, -120, 120, 'えっ！？', 60));
});
add((ctx, u, o) => { // 16 rumor spread
  bgOffice0(ctx, 0, 0, W, H); hud(ctx, u, 700200000, 700200000);
  const P = [['misaki', 300, 520], [OL0, 700, 560], ['man', 1100, 520], ['boss', 1500, 560], ['clerk', 1780, 520]];
  P.forEach(([w, x, y], i) => { guy(ctx, w, x, y, 0.62, { facing: i % 2 ? -1 : 1, pose: 'point', face: { eyes: 'shock', mouth: 'open' } }, o.t); const k = prog(u, 0.2 + i * 0.4, 0.5 + i * 0.4); if (k > 0) { ctx.save(); ctx.globalAlpha = clamp(k * 2); bubble(ctx, x, y - 260, 240, 90, x, y - 180, '7億！？', 44); ctx.restore(); } if (i > 0 && k > 0) { ctx.save(); ctx.setLineDash([14, 12]); line(ctx, [P[i - 1][1], P[i - 1][2] - 300], [lerp(P[i - 1][1], x, clamp(k * 1.5)), y - 300], { w: 5, color: RED }); ctx.restore(); } });
  pop(ctx, u, o.b(0.4), 960, 880, c => title(c, 'あっという間に…', 0, 0, { size: 80 }));
});
const OL0 = { top: '#e9d8b8', bottom: '#3a3f4a', hair: L.hairBob('#2a2522'), collar: '#ffffff' };
add((ctx, u, o) => { // 17 calls
  aptRoom(ctx); badge(ctx, u, '1か月後', '#8a4fbf'); hud(ctx, u, 700200000, 700200000);
  guy(ctx, 'takeru', 960, 560, 0.9, { pose: 'hold', face: { eyes: 'shock', mouth: 'o', sweat: true }, propFront: (c, h) => phone(c, h.front[0] + 10, h.front[1] - 60, 0.9, 0.2, '#7fd08a') }, o.t);
  const C = [['おじさん', 380, 260], ['いとこ', 1540, 300], ['同級生', 420, 620], ['昔の友達', 1500, 660], ['知らない人', 960, 160]];
  C.forEach(([l, x, y], i) => pop(ctx, u, 0.3 + i * 0.5, x, y, c => { const r = Math.sin(u * 30 + i) * 0.1; c.rotate(r); rrect(c, -150, -50, 300, 100, 24, '#ffffff', { w: 5 }); phone(c, -100, 0, 0.5, 0, '#7fd08a'); text(c, l, 30, 2, { size: 40, color: INK, outline: null }); text(c, '♪', 130, -50, { size: 40, color: RED }); }));
});
add((ctx, u, o) => { // 18 asks
  street(ctx, u); hud(ctx, u, 700200000, 700200000);
  guy(ctx, 'takeru', 960, 620, 0.75, { pose: 'shock', face: { eyes: 'shock', mouth: 'wide', sweat: true } }, o.t);
  const R0 = [['man', 420], ['elder', 620], [OL0, 1300], [SCAM, 1520]]; R0.forEach(([w, x], i) => guy(ctx, w, x, 640, 0.66, { facing: x < 960 ? 1 : -1, pose: 'point', face: { mouth: 'open', eyes: i === 3 ? undefined : 'closed' } }, o.t));
  pop(ctx, u, 0.2, 520, 220, c => bubble(c, 0, 0, 460, 110, 0, 140, 'お金貸して！', 54));
  pop(ctx, u, o.b(0.45), 1420, 220, c => bubble(c, 0, 0, 520, 110, 40, 140, 'いい投資の話が…', 50));
});
add((ctx, u, o) => { // 19 gift
  room(ctx, { wall: '#f6efe0', rug: [960, 880, 700, '#e9c27a'], plant: [1600, 760] }); hud(ctx, u, 700200000, 700200000);
  stage(ctx, o, [['elder', 1240, 560, 0.8, { facing: -1, pose: 'cheer', face: { eyes: 'closed', mouth: 'open' } }], [MOM, 1520, 560, 0.8, { facing: -1, pose: 'cheer', face: { eyes: 'closed', mouth: 'open' } }]]);
  guy(ctx, 'takeru', 560, 560, 0.85, { pose: 'hold', face: { mouth: 'open', eyes: 'closed' } }, o.t); giftBox(ctx, 820, 600, 0.9, '1億円');
  pop(ctx, u, o.b(0.4), 1380, 190, c => { thought(c, 0, 0, 420, 240, -40, 200, '', 40); house(c, 0, 90, 0.42); });
});
add((ctx, u, o) => { // 20 trap
  flatBg(ctx, '#3a2f2f', '#2a2020'); hud(ctx, u, 700200000, 700200000);
  pop(ctx, u, 0.1, 960, 130, c => title(c, '落とし穴！', 0, 0, { size: 110, color: RED }));
  giftBox(ctx, 520, 520, 1.0, '1億円'); arrow(ctx, [700, 520], [1150, 520], { color: GOLD, w: 18 });
  pop(ctx, u, o.b(0.4), 1420, 520, c => { rrect(c, -260, -150, 520, 300, 24, '#ffffff', { w: 7 }); text(c, '1年に110万円を', 0, -70, { size: 48, color: INK, outline: null }); text(c, '超えてあげると', 0, -10, { size: 48, color: INK, outline: null }); text(c, '贈与税！', 0, 80, { size: 84, color: RED, outline: null }); });
});
add((ctx, u, o) => { // 21 half gone
  flatBg(ctx, '#fff1ef', '#ffe0dc'); hud(ctx, u, 700200000, 600200000, { t0: 0.3, dur: 1.5 });
  const k = easeOut(prog(u, o.b(0.2), o.b(0.2) + 1.2)); rrect(ctx, 560, 240, 800, 120, 20, '#ffffff', { w: 6 }); rrect(ctx, 560, 240, 800 * 0.55 * k, 120, [20, 0, 0, 20], RED, { w: 6 }); text(ctx, '1億円', 960, 180, { size: 60, color: INK, outline: '#ffffff', ow: 8 });
  if (k > 0.3) text(ctx, '税金 半分以上', 560 + 800 * 0.55 * k / 2, 302, { size: 44, color: '#fff', outline: null });
  guy(ctx, 'takeru', 960, 640, 0.75, { pose: 'shock', face: { eyes: 'shock', mouth: 'wide', sweat: true, brows: -0.8 } }, o.t);
  flyBills(ctx, u, 1100, 900, 8);
});

// ============ 22-26 the spending ============
add((ctx, u, o) => { // 22 quit
  bgOffice0(ctx, 0, 0, W, H); badge(ctx, u, '3か月後', '#c0392b'); hud(ctx, u, 600200000, 600200000);
  guy(ctx, 'boss', 1380, 540, 0.9, { facing: -1, pose: 'shock', face: { eyes: 'shock', mouth: 'wide' } }, o.t);
  guy(ctx, 'takeru', 620, 540, 0.9, { pose: 'point', face: { eyes: 'sly', mouth: 'smirk' } }, o.t);
  const k = easeOut(prog(u, o.b(0.4), o.b(0.4) + 0.6)); envelope(ctx, lerp(760, 1180, k), 460 - Math.sin(k * 3.14) * 120, 1.6, '退職届', k * 6);
});
add((ctx, u, o) => { // 23 luxury montage
  const ph = u < o.b(0.3) ? 0 : u < o.b(0.62) ? 1 : 2; hud(ctx, u, 600200000, 600200000);
  if (ph === 0) { road(ctx, u); sportsCar(ctx, 700, 900, 1.2, RED); sportsCar(ctx, 1300, 860, 1.0, GOLD); text(ctx, '高級車 ×2', 960, 200, { size: 96, color: '#ffffff' }); }
  else if (ph === 1) { sky(ctx, u, '#1e2a4a', '#3b4a78', 900); tower(ctx, 960, 980, 1.05, u); text(ctx, 'タワマン最上階', 960, 200, { size: 96, color: GOLD }); }
  else { flatBg(ctx, '#2a1f45', '#3b2a60'); discoBall(ctx, 960, 180, 70, u); confetti(ctx, u, 70, 6); stage(ctx, o, [['takeru', 960, 560, 0.85, { pose: 'cheer', face: { eyes: 'closed', mouth: 'wide' } }], ['man', 560, 600, 0.7, { pose: 'cheer', face: { mouth: 'open' } }], [OL0, 1360, 600, 0.7, { facing: -1, pose: 'cheer', face: { mouth: 'open' } }]]); text(ctx, '毎晩パーティー！', 960, 880, { size: 90, color: GOLD }); }
  hud(ctx, u, 600200000, 600200000);
}, { flash: true });
add((ctx, u, o) => { // 24 draining
  flatBg(ctx, '#f6f3e6', '#ece6d2'); hud(ctx, u, 600200000, 400200000, { t0: 0.2, dur: o.end - 0.4 });
  line(ctx, [300, 820], [1620, 820], { w: 6 }); line(ctx, [300, 820], [300, 220], { w: 6 }); const k = prog(u, 0.2, o.end - 0.2);
  const pts = []; for (let i = 0; i <= 40 * k; i++) { const f = i / 40; pts.push([300 + f * 1320, 260 + f * f * 380 + Math.sin(f * 20) * 10]); } if (pts.length > 1) poly(ctx, pts, null, { close: false, w: 10, stroke: RED });
  flyBills(ctx, u, 900, 900, 12, 1.5);
  pop(ctx, u, o.b(0.4), 1300, 200, c => title(c, 'どんどん減る…', 0, 0, { size: 90, color: RED }));
});
add((ctx, u, o) => { // 25 scammer
  flatBg(ctx, '#2a1f45', '#3b2a60'); discoBall(ctx, 1500, 160, 50, u); badge(ctx, u, '半年後', '#6b3fa0'); hud(ctx, u, 400200000, 400200000);
  guy(ctx, 'takeru', 760, 560, 0.95, { pose: 'stand', face: { eyes: 'shock', mouth: 'o' } }, o.t);
  guy(ctx, SCAM, 1140, 560, 0.95, { facing: -1, pose: 'point', lean: -0.12, face: { mouth: 'smirk' } }, o.t);
  pop(ctx, u, o.b(0.4), 1300, 200, c => bubble(c, 0, 0, 640, 140, -160, 160, '必ず倍になる\n特別な投資です', 50));
});
add((ctx, u, o) => { // 26 scam
  street(ctx, u, { night: true }); hud(ctx, u, 400200000, 100200000, { t0: o.b(0.35), dur: 0.8 });
  const g = u > o.b(0.5); guy(ctx, 'takeru', 640, 620, 0.8, { pose: g ? 'shock' : 'hold', face: g ? { eyes: 'shock', mouth: 'wide', sweat: true } : { mouth: 'smirk' } }, o.t);
  const k = easeOut(prog(u, 0.2, o.b(0.35))); suitcase(ctx, lerp(820, 1180, k), 720, 0.9, '3億円');
  if (!g) guy(ctx, SCAM, 1320, 620, 0.8, { facing: -1, pose: 'hold', face: { mouth: 'smirk' } }, o.t);
  puff(ctx, 1320, 620, prog(u, o.b(0.5), o.b(0.5) + 0.7), 2.2);
  if (g) { pop(ctx, u, o.b(0.6), 1320, 380, c => { phone(c, 0, 0, 1.8, 0.1, '#2b2a29'); text(c, 'つながりません', 0, 160, { size: 54, color: RED }); }); }
});

// ============ 27-29 one year later ============
add((ctx, u, o) => { // 27
  aptRoom(ctx, true); badge(ctx, u, '1年後', '#4a5568'); hud(ctx, u, 100200000, 50000000, { t0: 0.3, dur: 1.2 });
  passbook(ctx, 1200, 470, 0.95, 50000000, 1);
  guy(ctx, 'takeru', 440, 560, 0.9, { pose: 'shock', face: { eyes: 'shock', mouth: 'wide', sweat: true, brows: -0.9 } }, o.t);
});
add((ctx, u, o) => { // 28 alone
  flatBg(ctx, '#2a2a3a', '#20202c'); hud(ctx, u, 50000000, 50000000);
  rrect(ctx, 1180, 160, 520, 420, 8, '#3b4a6a', { w: 6 }); ctx.strokeStyle = 'rgba(200,220,255,0.6)'; ctx.lineWidth = 3; for (let i = 0; i < 30; i++) { const x = 1190 + (i * 53) % 500, y = 170 + ((i * 37 + u * 600) % 400); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 8, y + 26); ctx.stroke(); }
  flatRect(ctx, 0, 760, W, 320, '#3a3040'); line(ctx, [0, 760], [W, 760]); rrect(ctx, 520, 640, 640, 140, 30, '#5a4a6a', { w: 6 });
  guy(ctx, 'takeru', 840, 660, 0.85, { pose: 'sit', face: { eyes: 'closed', mouth: 'line', brows: -0.6 } }, o.t);
  for (const x of [300, 1500]) { ctx.save(); ctx.globalAlpha = 0.25; ctx.setLineDash([12, 12]); circ(ctx, x, 560, 60, null, { w: 5, stroke: '#ffffff' }); rrect(ctx, x - 60, 630, 120, 200, 30, null, { w: 5, stroke: '#ffffff' }); ctx.restore(); }
  pop(ctx, u, o.b(0.6), 840, 160, c => title(c, 'だれも来ない…', 0, 0, { size: 90, color: '#9fb0d0' }));
});
add((ctx, u, o) => { // 29 news
  dotsBg(ctx, '#eef1f6', '#dfe4ea', u); globe(ctx, 420, 480, 240, u);
  newsCard(ctx, 1080, 360, 1.0, '高額当せん者\n数年で…', -0.05); newsCard(ctx, 1480, 560, 0.9, 'お金を\n失った例も', 0.06);
  pop(ctx, u, o.b(0.6), 960, 900, c => sign(c, 0, 0, 700, 90, '海外でもたびたび報道', { size: 52, fill: GOLD }));
});

// ============ 30-35 what should he have done ============
add((ctx, u, o) => { // 30
  dotsBg(ctx, '#2f3b5c', '#3a4870', u);
  guy(ctx, 'takeru', 640, 520, 1.0, { pose: 'think', face: { mouth: 'line', brows: -0.4 } }, o.t);
  pop(ctx, u, 0.2, 1280, 420, c => { thought(c, 0, 0, 640, 300, -460, 180, '', 40); text(c, 'どうすれば', 0, -40, { size: 64, color: INK, outline: null }); text(c, 'よかった？', 0, 44, { size: 64, color: INK, outline: null }); });
  ctx.save(); ctx.translate(1700, 860); ctx.rotate(-u * 2); poly(ctx, [[-40, 0], [0, -40], [0, -14], [40, -14], [40, 14], [0, 14], [0, 40]], GOLD); ctx.restore();
});
add((ctx, u, o) => { // 31
  flatBg(ctx, '#e6eefb', '#d4e1f6'); rays(ctx, W / 2, 480, '#ffffff', u, 18, 0.5); booklet(ctx, W / 2, 480, 1.4, Math.sin(u * 2) * 0.04);
  for (let i = 0; i < 6; i++) sparkle(ctx, W / 2 + Math.cos(u + i) * 360, 480 + Math.sin(u + i) * 280, 0.8, GOLD);
});
add((ctx, u, o) => { // 32
  flatBg(ctx, '#fbf6e8', '#f2ead2'); rrect(ctx, 360, 160, 1200, 640, 24, '#ffffff', { w: 7 });
  [['すぐに大きな買い物をしない', 0.15], ['仕事を急にやめない', 0.6]].forEach(([l, f], i) => { const k = prog(u, o.b(f), o.b(f) + 0.35); check(ctx, 480, 330 + i * 200, 1.2, k); if (k > 0) text(ctx, l, 560, 330 + i * 200, { size: 64, color: INK, outline: null, align: 'left' }); });
  text(ctx, '…', 960, 700, { size: 70, color: '#b0a890', outline: null });
});
add((ctx, u, o) => { // 33
  bankRoom(ctx); rrect(ctx, 640, 700, 640, 40, 8, '#6b4a2b', { w: 6 });
  guy(ctx, 'takeru', 480, 560, 0.85, { pose: 'sit', face: { mouth: 'smirk' } }, o.t); guy(ctx, BANKER, 1440, 560, 0.85, { facing: -1, pose: 'point', face: { mouth: 'open' } }, o.t);
  pop(ctx, u, o.b(0.3), 960, 480, c => { rrect(c, -220, -150, 440, 300, 10, '#ffffff', { w: 6 }); pie(c, -80, 10, 100, 0.65, '#2e8b57'); text(c, '貯金', 90, -40, { size: 40, color: '#2e8b57', outline: null }); text(c, '生活', 90, 40, { size: 40, color: INK, outline: null }); });
  check(ctx, 960, 760, 1.2, prog(u, o.b(0.6), o.b(0.6) + 0.35)); pop(ctx, u, o.b(0.6), 960, 120, c => title(c, '専門家と一緒に決める', 0, 0, { size: 84 }));
});
add((ctx, u, o) => { // 34 alt ending
  street(ctx, u); hud(ctx, u, 50000000, 690000000, { t0: 0.3, dur: 2.0 });
  guy(ctx, { ...L.CAST.takeru, top: '#4a5a7a', tie: '#e0493b' }, 760, 620, 0.85, { pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }, o.t);
  passbook(ctx, 1320, 600, 0.6, 690000000, 0); for (let i = 0; i < 4; i++) sparkle(ctx, 1080 + i * 160, 400 + (i % 2) * 40, 0.8, GOLD);
  pop(ctx, u, 0.1, 760, 160, c => sign(c, 0, 0, 560, 100, 'もしも、こうしていたら', { size: 52, fill: GOLD }));
}, { flash: true });
add((ctx, u, o) => { // 35 fork in road
  road(ctx, u, 520);
  rrect(ctx, 950, 380, 20, 300, 4, '#8a5a3c'); poly(ctx, [[600, 380], [940, 380], [990, 420], [940, 460], [600, 460]], '#7fbf5a', { w: 5 }); text(ctx, 'いい方へ', 770, 422, { size: 44, color: '#fff', outline: null });
  poly(ctx, [[1320, 480], [980, 480], [930, 520], [980, 560], [1320, 560]], '#9aa3b5', { w: 5 }); text(ctx, '悪い方へ', 1150, 522, { size: 44, color: '#fff', outline: null });
  guy(ctx, 'takeru', 960, 760, 0.6, { pose: 'think', face: { mouth: 'line' }, propFront: (c, h) => moneyBagS(c, h.front[0] + 30, h.front[1] + 30, 0.4) }, o.t);
  pop(ctx, u, o.b(0.1), 960, 110, c => title(c, '大金は人生を変える', 0, 0, { size: 90 }));
});
function moneyBagS(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-30, -120], [30, -120], [16, -96], [70, -40], [80, 20], [50, 60], [-50, 60], [-80, 20], [-70, -40], [-16, -96]], '#d9b25a', { w: 6 }); text(ctx, '¥', 0, 4, { size: 64, color: '#8a5a1e', outline: null }); ctx.restore(); }

// ============ 36-37 viewer question ============
add((ctx, u, o) => { // 36
  dotsBg(ctx, '#fff2c9', '#ffe49a', u);
  stage(ctx, o, [['takeru', 300, 520, 0.85, { pose: 'point', face: { mouth: 'open' } }], ['misaki', 1620, 520, 0.85, { facing: -1, pose: 'point', face: { mouth: 'open' } }]]);
  pop(ctx, u, 0.1, 960, 130, c => title(c, '7億円、まず何に使う？', 0, 0, { size: 84 }));
  [['家', c => house(c, 0, 60, 0.3)], ['旅行', c => plane(c, 0, 0, -0.3, 1.3)], ['貯金', c => moneyBagS(c, 0, 40, 0.5)], ['車', c => sportsCar(c, 0, 50, 0.3, RED)]].forEach(([l, d], i) => pop(ctx, u, o.b(0.4) + i * 0.15, 560 + i * 270, 520, c => { circ(c, 0, 0, 110, '#ffffff', { w: 6 }); d(c); text(c, l, 0, 160, { size: 52 }); }));
});
add((ctx, u, o) => { // 37
  dotsBg(ctx, '#e4f2ff', '#cfe6fb', u);
  stage(ctx, o, [['takeru', 760, 660, 0.75, { pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }], ['misaki', 1160, 660, 0.75, { facing: -1, pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }]]);
  pop(ctx, u, 0.1, W / 2, 250, c => { rrect(c, -480, -110, 960, 220, 40, '#ffffff', { w: 7 }); text(c, 'コメントで教えてね！', 0, 2, { size: 80, color: INK, outline: null }); });
}, { zoom: false });

export const scenes = S;
