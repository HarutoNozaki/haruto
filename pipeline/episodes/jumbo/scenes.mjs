// もしも年末ジャンボで7億円が当たったら — 時系列型（当日→翌日→1週間後→1か月後→1年後 やるべきこと）, 35 scenes.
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
const PINK = '#ff7aa2', TEAL = '#2a9d8f';
const DAD = { top: '#7a8aa0', bottom: '#4a4f5c', hair: L.combine(L.hairShort('#8a8a8a'), L.glasses) };
function step(ctx, u, o, n, label, col = TEAL) { pop(ctx, u, 0.05, W / 2, 150, c => { rrect(c, -620, -70, 1240, 140, 30, col, { w: 7 }); text(c, `やるべきこと ${n}`, -400, 2, { size: 54, color: GOLD, outline: null }); text(c, label, 210, 2, { size: 60, color: '#fff', outline: null }); }); }
function trap(ctx, u, n, label) { flatBg(ctx, '#2a1630', '#4a1f3a'); rays(ctx, W / 2, 540, '#ff4d6d', u, 18, 0.15);
  pop(ctx, u, 0.05, W / 2, 200, c => { text(c, `落とし穴 その${n}`, 0, 0, { size: 90, color: '#ff8fa3', outline: INK, ow: 12 }); });
  pop(ctx, u, 0.5, W / 2, 400, c => title(c, label, 0, 0, { size: 130, color: GOLD })); }
function tl(ctx, u, at, big = false) { const P = ['当日', '翌日', '1週間後', '1か月後', '1年後']; const x0 = big ? 260 : 860, x1 = big ? 1660 : 1830, y = big ? 620 : 60, sz = big ? 46 : 28;
  if (!big) rrect(ctx, x0 - 50, y - 40, x1 - x0 + 100, 100, 20, 'rgba(255,255,255,0.9)', { w: 4 });
  line(ctx, [x0, y], [x1, y], { w: big ? 12 : 8, color: '#d8cfb8' });
  P.forEach((l, i) => { const x = lerp(x0, x1, i / 4), on = i <= at; circ(ctx, x, y, i === at ? (big ? 30 : 16) : (big ? 20 : 10), on ? GOLD : '#ffffff', { w: big ? 5 : 3 }); text(ctx, l, x, y + (big ? 70 : 34), { size: i === at ? sz * 1.15 : sz, color: on ? INK : '#8a8a8a', outline: '#fff', ow: 6 }); }); }
function warn(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[0, -120], [120, 90], [-120, 90]], GOLD, { w: 8 }); text(ctx, '!', 0, 30, { size: 130, color: INK, outline: null }); ctx.restore(); }
function mail(ctx, x, y, s, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * easeBack(k), s * easeBack(k)); rrect(ctx, -160, -110, 320, 220, 14, '#ffffff', { w: 6 }); poly(ctx, [[-160, -110], [0, 20], [160, -110]], null, { close: false, w: 6 }); ctx.restore(); }

// 1 hook: 7億円が消える（時効スタンプ）
add((ctx, u, o) => {
  flatBg(ctx, '#ffd9e4', '#ffb3c8'); rays(ctx, W / 2, 480, '#ffffff', u, 22, 0.4);
  const fade = 1 - 0.6 * prog(u, o.b(0.6), o.b(0.6) + 1.0);
  ctx.save(); ctx.globalAlpha = fade; ticket(ctx, 760, 470, 1.9, -0.05); ctx.restore();
  stamp(ctx, 760, 480, '7億円', prog(u, 0.2, 0.55), RED, 110, -0.1);
  guy(ctx, 'misaki', 1520, 720, 0.9, { facing: -1, pose: 'shock', face: { eyes: 'shock', mouth: 'wide', sweat: true } }, o.t);
  pop(ctx, u, o.b(0.0), W / 2, 130, c => title(c, 'もしも年末ジャンボで', 0, 0, { size: 90, color: '#ffffff' }));
  pop(ctx, u, o.b(0.4), 760, 860, c => title(c, '7億円 当たったら！？', 0, 0, { size: 116, color: GOLD }));
}, { zoom: false });
// 2 timeline
add((ctx, u, o) => { dotsBg(ctx, '#eaf6f4', '#d3ece8', u); const at = Math.min(4, Math.floor(prog(u, 0.3, o.end - 0.5) * 5));
  tl(ctx, u, at, true); guy(ctx, 'misaki', 260 + at * 350, 560, 0.55, { pose: walkPose(o.t * 7), face: { mouth: 'open' } }, o.t);
  pop(ctx, u, o.b(0.4), W / 2, 220, c => title(c, '当日から1年後まで', 0, 0, { size: 100 })); pop(ctx, u, o.b(0.7), W / 2, 380, c => title(c, 'やるべきこと', 0, 0, { size: 110, color: TEAL }));
});
// 3 tease
add((ctx, u, o) => { flatBg(ctx, '#20142a', '#3a1e3a'); warn(ctx, W / 2, 420, 1.4 * easeBack(prog(u, 0.2, 0.6)));
  pop(ctx, u, o.b(0.35), W / 2, 760, c => title(c, '7億円が消える！？', 0, 0, { size: 120, color: '#ff8fa3' })); pop(ctx, u, o.b(0.75), W / 2, 920, c => text(c, 'まさかの落とし穴…', 0, 0, { size: 70, color: '#fff' })); }, { zoom: false });
// 4 basics
add((ctx, u, o) => { dotsBg(ctx, '#fff4dc', '#ffe6b0', u); ticket(ctx, 480, 460, 1.4 * easeBack(prog(u, 0, 0.4)), -0.05);
  pop(ctx, u, o.b(0.15), 480, 760, c => priceTag(c, 0, 0, '1枚 300円', 1.3));
  pop(ctx, u, o.b(0.35), 1340, 330, c => { rrect(c, -380, -90, 760, 180, 26, '#ffffff', { w: 7 }); text(c, '1等', -260, 2, { size: 64, color: RED, outline: null }); text(c, '7億円', 90, 2, { size: 110, color: INK, outline: null }); });
  pop(ctx, u, o.b(0.7), 1340, 620, c => { rrect(c, -420, -100, 840, 200, 26, GOLD, { w: 7 }); text(c, '前後賞あわせて', 0, -40, { size: 48, color: INK, outline: null }); text(c, '10億円', 0, 50, { size: 100, color: RED, outline: '#fff', ow: 10 }); });
});
// 5 dates
add((ctx, u, o) => { flatBg(ctx, '#e8f1fb', '#d3e3f6'); pop(ctx, u, o.b(0.05), 560, 520, c => calendar(c, 0, 0, '12/25', 1.6)); pop(ctx, u, o.b(0.5), 1360, 520, c => calendar(c, 0, 0, '12/31', 1.6));
  pop(ctx, u, o.b(0.2), 560, 860, c => title(c, '発売は25日まで', 0, 0, { size: 70, color: '#ffffff' })); pop(ctx, u, o.b(0.6), 1360, 860, c => title(c, '大みそか 抽選', 0, 0, { size: 70, color: GOLD }));
  if (u > o.b(0.5)) { tv(ctx, 1600, 260, 1.0, u); } });
// 6 odds
add((ctx, u, o) => { flatBg(ctx, '#1c2340', '#2c3560'); for (let i = 0; i < 400; i++) { const x = 120 + (i % 40) * 42, y = 260 + Math.floor(i / 40) * 52; circ(ctx, x, y, 12, i === 213 && u > o.b(0.5) ? GOLD : '#4a5a8a', { stroke: null }); }
  if (u > o.b(0.5)) { const x = 120 + (213 % 40) * 42, y = 260 + Math.floor(213 / 40) * 52; circ(ctx, x, y, 34 + Math.sin(u * 8) * 4, null, { w: 6, stroke: GOLD }); }
  pop(ctx, u, o.b(0.3), W / 2, 140, c => title(c, '当たる確率 およそ2000万分の1', 0, 0, { size: 84, color: GOLD })); text(ctx, '（1ユニット2000万枚に1等1本）', W / 2, 860, { size: 44, color: '#fff', alpha: prog(u, o.b(0.6), o.b(0.6) + 0.3) }); }, { zoom: false });
// 7 heroine
add((ctx, u, o) => { aptRoom(ctx); guy(ctx, { ...L.CAST.misaki, top: '#ffffff', collar: TEAL }, 700, 560, 0.95, { pose: 'wave', face: { mouth: 'open' } }, o.t);
  pop(ctx, u, o.b(0.55), 1320, 380, c => sign(c, 0, 0, 560, 110, '会社員 ミサキ（32）', { size: 52, fill: '#ffffff' })); pop(ctx, u, o.b(0.1), 1320, 200, c => title(c, 'もしも本当に当たったら？', 0, 0, { size: 70 })); });
// 8 当日
add((ctx, u, o) => { aptRoom(ctx, true); tl(ctx, u, 0); badge(ctx, u, '12月31日');
  bigTV(ctx, 1300, 400, 0.95, c => { text(c, '1等', -170, -40, { size: 60, color: GOLD, outline: null }); text(c, '07組 123456', 30, 60, { size: 64, color: '#fff', outline: null }); });
  const z = u > o.b(0.6); guy(ctx, 'misaki', 560, 640, 0.85, { pose: z ? 'shock' : 'hold', face: z ? { eyes: 'shock', mouth: 'wide', sweat: true } : { mouth: 'line' }, propFront: (c, h) => ticket(c, h.front[0] + 40, h.front[1] - 40, 0.35, -0.2) }, o.t);
  pop(ctx, u, o.b(0.65), 560, 200, c => text(c, '！！！', 0, 0, { size: 110, color: RED, outline: '#fff', ow: 12 })); });
// 9 だれにも言わない
add((ctx, u, o) => { aptRoom(ctx, true); step(ctx, u, o, 1, 'だれにも言わない');
  guy(ctx, 'misaki', 700, 640, 0.85, { pose: { legF: [0.06, 0], legB: [-0.06, 0], armF: [0.6, 2.9], armB: [-0.18, -0.1] }, face: { eyes: 'closed', mouth: 'line' } }, o.t);
  pop(ctx, u, o.b(0.2), 860, 330, c => text(c, 'シーッ', 0, 0, { size: 70, color: '#ffffff', rot: 0.1 }));
  guy(ctx, MOM, 1380, 660, 0.75, { facing: -1, pose: 'stand', face: { mouth: 'line' } }, o.t); guy(ctx, DAD, 1640, 660, 0.75, { facing: -1, pose: 'stand' }, o.t);
  if (u > o.b(0.45)) pop(ctx, u, o.b(0.45), 1510, 330, c => { rrect(c, -260, -60, 520, 120, 24, '#ffffff', { w: 6 }); text(c, '家族でも最小限', 0, 2, { size: 52, color: RED, outline: null }); }); });
// 10 しまう
add((ctx, u, o) => { aptRoom(ctx, true); step(ctx, u, o, 2, '安全な場所にしまう');
  rrect(ctx, 1100, 420, 420, 360, 16, '#6a7280', { w: 7 }); circ(ctx, 1310, 600, 60, '#9aa3b0', { w: 6 }); line(ctx, [1310, 600], [1310 + 40 * Math.cos(u * 3), 600 + 40 * Math.sin(u * 3)], { w: 8 });
  const k = prog(u, o.b(0.2), o.b(0.2) + 0.8); ticket(ctx, lerp(560, 1310, k), lerp(520, 600, k), lerp(0.6, 0.2, k), 0); guy(ctx, 'misaki', 500, 680, 0.8, { pose: 'hold', face: { mouth: 'line' } }, o.t);
  pop(ctx, u, o.b(0.6), 600, 300, c => { rrect(c, -330, -60, 660, 120, 24, '#ffffff', { w: 6 }); text(c, 'なくしたら0円！', 0, 2, { size: 56, color: RED, outline: null }); }); });
// 11 ネット購入
add((ctx, u, o) => { dotsBg(ctx, '#eef4ff', '#dbe6fb', u); laptop(ctx, 700, 700, 1.0, c => { text(c, '当せん！', 0, -230, { size: 70, color: RED, outline: null }); }); 
  const k = prog(u, o.b(0.4), o.b(0.4) + 1.0); for (let i = 0; i < 5; i++) bigCoin(ctx, lerp(900, 1380, k) + i * 20, 500 - Math.sin(k * 3.14) * 160 + i * 10, 26);
  passbook(ctx, 1450, 560, 0.6, 700000000, k >= 1); pop(ctx, u, o.b(0.1), W / 2, 140, c => title(c, 'ネット購入なら 自動で口座へ', 0, 0, { size: 80 })); });
// 12 翌日
add((ctx, u, o) => { sky(ctx, u, '#ffd8a8', '#fff1dc', 700); circ(ctx, 960, 640, 160, '#ff8a3c', { stroke: null }); ground(ctx, 700); tl(ctx, u, 1); badge(ctx, u, '1月1日', RED);
  guy(ctx, 'misaki', 600, 820, 0.8, { pose: 'think', face: { mouth: 'line', brows: 0.4 } }, o.t); pop(ctx, u, o.b(0.45), 1300, 300, c => { rrect(c, -380, -80, 760, 160, 28, '#ffffff', { w: 7 }); text(c, 'まだ受け取れない', 0, 2, { size: 70, color: RED, outline: null }); }); });
// 13 1/8から
add((ctx, u, o) => { flatBg(ctx, '#f3f8f4', '#e4f0e7'); for (let d = 1; d <= 8; d++) { const x = 260 + (d - 1) * 200, k = prog(u, 0.2 + d * 0.15, 0.4 + d * 0.15); rrect(ctx, x - 80, 380, 160, 180, 14, d === 8 ? GOLD : '#ffffff', { w: 6 }); text(ctx, `1/${d}`, x, 470, { size: 56, color: INK, outline: null }); if (k > 0 && d < 8) { line(ctx, [x - 50, 420], [x + 50, 520], { w: 9, color: RED }); } }
  pop(ctx, u, o.b(0.5), W / 2, 760, c => title(c, '支払い開始は 1月8日', 0, 0, { size: 100, color: TEAL })); });
// 14 何もしない
add((ctx, u, o) => { bgOffice0(ctx, 0, 0, W, H); step(ctx, u, o, 3, '1週間は何もしない', '#4a5a8a');
  guy(ctx, 'misaki', 640, 720, 0.85, { pose: 'sit', face: { mouth: 'smirk' } }, o.t); rrect(ctx, 460, 740, 520, 160, 8, '#b88a5a', { w: 6 });
  [['退職届', 1250, 520], ['高級車', 1600, 520], ['家', 1425, 800]].forEach(([l, x, y], i) => { const k = prog(u, o.b(0.45) + i * 0.3, o.b(0.45) + i * 0.3 + 0.3); if (k > 0) { pop(ctx, u, o.b(0.45) + i * 0.3, x, y, c => { rrect(c, -150, -60, 300, 120, 20, '#ffffff', { w: 6 }); text(c, l, 0, 2, { size: 54, color: INK, outline: null }); }); bigNo(ctx, x + 150, y - 50, 0.55, k); } }); });
// 15 1週間後 銀行へ
add((ctx, u, o) => { street(ctx, u); tl(ctx, u, 2); badge(ctx, u, '1月8日', '#2e8b57');
  rrect(ctx, 1220, 260, 440, 420, 6, '#d8dee8', { w: 6 }); rrect(ctx, 1220, 220, 440, 70, 6, BLUE, { w: 6 }); text(ctx, 'みずほ銀行', 1440, 256, { size: 50, color: '#fff', outline: null }); rrect(ctx, 1390, 540, 100, 140, 4, '#9fd0ef', { w: 5 });
  guy(ctx, 'misaki', 300 + u * 150, 680, 0.7, { pose: walkPose(o.t * 7), face: { mouth: 'smirk' }, propFront: (c, h) => ticket(c, h.front[0] + 30, h.front[1] - 20, 0.25) }, o.t); });
// 16 本支店で受け取り
add((ctx, u, o) => { bankRoom(ctx); rrect(ctx, 640, 700, 640, 40, 8, '#6b4a2b', { w: 6 });
  guy(ctx, 'misaki', 420, 560, 0.85, { pose: 'sit', face: { eyes: 'shock', mouth: 'o' } }, o.t); guy(ctx, BANKER, 1500, 560, 0.85, { facing: -1, pose: 'hold', face: { mouth: 'smirk' } }, o.t);
  rrect(ctx, 300, 600, 260, 150, 30, '#3a6aa8', { w: 6 }); rrect(ctx, 1360, 600, 260, 150, 30, '#3a6aa8', { w: 6 });
  pop(ctx, u, o.b(0.3), 960, 140, c => sign(c, 0, 0, 760, 100, '高額当せん金 → みずほ銀行 本支店', { size: 50, fill: GOLD })); });
// 17 持ち物
add((ctx, u, o) => { dotsBg(ctx, '#fff8e6', '#ffeec4', u); pop(ctx, u, 0.05, W / 2, 140, c => title(c, '持っていくと スムーズ', 0, 0, { size: 86 }));
  [['当たりくじ', 420], ['本人確認書類', 960], ['受け取る口座', 1500]].forEach(([l, x], i) => pop(ctx, u, o.b(0.1) + i * 0.5, x, 560, c => { rrect(c, -230, -200, 460, 400, 26, '#ffffff', { w: 7 });
    if (i === 0) ticket(c, 0, -40, 0.8); if (i === 1) { rrect(c, -150, -120, 300, 180, 14, '#d6e6f7', { w: 5 }); circ(c, -80, -40, 40, '#f2c9a5', { w: 4 }); for (let k = 0; k < 3; k++) line(c, [0, -80 + k * 40], [110, -80 + k * 40], { w: 6, color: '#8aa0b8' }); } if (i === 2) passbook(c, 0, -40, 0.35, 0);
    text(c, l, 0, 140, { size: 52, color: INK, outline: null }); check(c, 170, -160, 0.8, prog(u, o.b(0.1) + i * 0.5 + 0.3, o.b(0.1) + i * 0.5 + 0.6)); })); });
// 18 非課税
add((ctx, u, o) => { dotsBg(ctx, '#eaf7ee', '#d6efdd', u); taxCard(ctx, 560, 440, '当せん金', '#2e8b57', easeBack(prog(u, 0, 0.4)) * 1.3, -0.04);
  stamp(ctx, 560, 470, '税金0円', prog(u, o.b(0.25), o.b(0.25) + 0.35), RED, 80);
  pop(ctx, u, o.b(0.6), 1400, 480, c => { text(c, '7億円が', 0, -60, { size: 80, color: INK, outline: '#ffffff', ow: 10 }); text(c, 'そのまま！', 0, 60, { size: 90, color: '#2e8b57', outline: '#ffffff', ow: 10 }); }); });
// 19 落とし穴2つ
add((ctx, u, o) => { flatBg(ctx, '#2a1630', '#4a1f3a'); for (const [x, d] of [[620, 0], [1300, 0.4]]) { const k = easeBack(prog(u, o.b(0.15) + d, o.b(0.15) + d + 0.4)); if (k > 0) { ell(ctx, x, 640, 260 * k, 80 * k, '#120810', 0, { stroke: '#ff4d6d', w: 6 }); text(ctx, '?', x, 560, { size: 160 * k, color: '#ff8fa3', outline: INK, ow: 12 }); } }
  pop(ctx, u, o.b(0.05), W / 2, 200, c => title(c, '落とし穴が 2つ', 0, 0, { size: 110, color: GOLD })); pop(ctx, u, o.b(0.75), W / 2, 900, c => text(c, '答えは このあとすぐ', 0, 0, { size: 70, color: '#fff' })); }, { zoom: false });
// 20 ニセ通知
add((ctx, u, o) => { trap(ctx, u, 1, 'ニセの当選通知'); mail(ctx, 700, 760, 1.0, prog(u, o.b(0.3), o.b(0.3) + 0.4)); phone(ctx, 1250, 760, 2.4, 0.1, '#ffd0d8'); });
// 21 みずほはメールしない
add((ctx, u, o) => { bankRoom(ctx); guy(ctx, BANKER, 560, 600, 0.9, { pose: 'point', face: { mouth: 'open', brows: 0.4 } }, o.t);
  mail(ctx, 1300, 500, 1.3, 1); bigNo(ctx, 1300, 500, 2.2, prog(u, o.b(0.5), o.b(0.5) + 0.4));
  pop(ctx, u, o.b(0.6), 1300, 860, c => { rrect(c, -460, -70, 920, 140, 26, '#ffffff', { w: 7 }); text(c, 'メールで連絡は 一切なし', 0, 2, { size: 60, color: RED, outline: null }); }); });
// 22 詐欺
add((ctx, u, o) => { flatBg(ctx, '#20263f', '#2c3560'); guy(ctx, SCAM, 1450, 620, 0.9, { facing: -1, pose: 'point', face: { eyes: 'sly', mouth: 'smirk' } }, o.t);
  pop(ctx, u, o.b(0.05), 1050, 230, c => bubble(c, 0, 0, 760, 130, 260, 120, '手数料を払えば受け取れます', 48));
  guy(ctx, 'misaki', 420, 640, 0.8, { pose: 'think', face: { eyes: 'sly', mouth: 'line' } }, o.t); stamp(ctx, 1050, 560, '詐欺！', prog(u, o.b(0.6), o.b(0.6) + 0.35), RED, 120); });
// 23 1か月後 両親に
add((ctx, u, o) => { aptRoom(ctx); tl(ctx, u, 3); badge(ctx, u, '1か月後', '#c0392b');
  guy(ctx, 'misaki', 560, 640, 0.85, { pose: 'hold', face: { mouth: 'open' }, propFront: (c, h) => giftBox(c, h.front[0] + 60, h.front[1] - 40, 0.5, '¥') }, o.t);
  guy(ctx, MOM, 1240, 660, 0.8, { facing: -1, pose: 'cheer', face: { eyes: 'closed', mouth: 'wide' } }, o.t); guy(ctx, DAD, 1520, 660, 0.8, { facing: -1, pose: 'stand', face: { mouth: 'open' } }, o.t);
  heart(ctx, 1380, 260 + Math.sin(u * 3) * 10, 2); });
// 24 贈与税
add((ctx, u, o) => { trap(ctx, u, 2, '贈与税'); pop(ctx, u, o.b(0.5), W / 2, 760, c => { rrect(c, -620, -110, 1240, 220, 30, '#ffffff', { w: 7 }); text(c, '1年に110万円をこえて あげると', 0, -36, { size: 58, color: INK, outline: null }); text(c, '税金がかかる', 0, 56, { size: 70, color: RED, outline: null }); }); });
// 25 あげた瞬間
add((ctx, u, o) => { dotsBg(ctx, '#fff0f0', '#ffd9d9', u); taxCard(ctx, 480, 460, 'くじ', '#2e8b57', 1.0, -0.04); stamp(ctx, 480, 500, '非課税', 1, '#2e8b57', 60);
  arrow(ctx, [760, 460], [1100, 460]); giftBox(ctx, 1400, 480, 1.0, '¥'); stamp(ctx, 1400, 640, '課税！', prog(u, o.b(0.5), o.b(0.5) + 0.35), RED, 90);
  pop(ctx, u, o.b(0.3), W / 2, 880, c => title(c, 'あげた瞬間 税金の対象に', 0, 0, { size: 80 })); });
// 26 専門家
add((ctx, u, o) => { bgOffice0(ctx, 0, 0, W, H); guy(ctx, 'misaki', 560, 640, 0.85, { pose: 'sit', face: { mouth: 'open' } }, o.t); guy(ctx, BANKER, 1360, 640, 0.85, { facing: -1, pose: 'point', face: { mouth: 'smirk' } }, o.t);
  rrect(ctx, 500, 680, 920, 40, 8, '#6b4a2b', { w: 6 }); step(ctx, u, o, 4, '使い道は専門家と', '#2e8b57'); });
// 27 1年後
add((ctx, u, o) => { flatBg(ctx, '#1a1426', '#2c1f3a'); tl(ctx, u, 4); badge(ctx, u, '1年後', '#6a2a5a');
  pop(ctx, u, o.b(0.3), W / 2, 480, c => { warn(c, 0, -60, 1.6); }); pop(ctx, u, o.b(0.6), W / 2, 760, c => title(c, 'まさかの落とし穴', 0, 0, { size: 110, color: '#ff8fa3' })); }, { zoom: false });
// 28 時効
add((ctx, u, o) => { flatBg(ctx, '#ffd9e4', '#ffb3c8'); const f = 1 - 0.7 * prog(u, o.b(0.6), o.b(0.6) + 0.8); ctx.save(); ctx.globalAlpha = f; ticket(ctx, 640, 460, 1.6, -0.05); ctx.restore();
  stamp(ctx, 640, 480, '時効', prog(u, o.b(0.6), o.b(0.6) + 0.35), RED, 130, -0.15);
  pop(ctx, u, o.b(0.15), 1400, 420, c => { rrect(c, -380, -150, 760, 300, 28, '#ffffff', { w: 7 }); text(c, '支払い開始から', 0, -60, { size: 58, color: INK, outline: null }); text(c, '1年で 受け取れない', 0, 50, { size: 68, color: RED, outline: null }); });
  guy(ctx, 'misaki', 1400, 900, 0.45, { facing: -1, pose: 'shock', face: { eyes: 'shock', mouth: 'wide', sweat: true } }, o.t); }, { zoom: false });
// 29 時効当せん金
add((ctx, u, o) => { flatBg(ctx, '#1c2340', '#2c3560'); for (let i = 0; i < 40; i++) { const x = 120 + (i % 10) * 180, y = 300 + Math.floor(i / 10) * 140, k = prog(u, 0.2 + i * 0.05, 0.4 + i * 0.05); if (k > 0) { ctx.save(); ctx.globalAlpha = 0.85; ticket(ctx, x, y, 0.32 * easeBack(k), (i % 3 - 1) * 0.1); ctx.restore(); } }
  pop(ctx, u, o.b(0.4), W / 2, 150, c => title(c, '毎年 ばく大な当せん金が時効に', 0, 0, { size: 80, color: GOLD })); }, { zoom: false });
// 30 確かめる
add((ctx, u, o) => { aptRoom(ctx); rrect(ctx, 1100, 520, 520, 300, 10, '#c98b5a', { w: 7 }); const k = prog(u, o.b(0.45), o.b(0.45) + 0.6); rrect(ctx, 1130, 540 + k * 120, 460, 120, 8, '#e0a870', { w: 6 }); circ(ctx, 1360, 600 + k * 120, 14, INK, { stroke: null });
  if (k > 0.5) { ticket(ctx, 1300, 600, 0.4, 0.2); ticket(ctx, 1420, 620, 0.4, -0.15); }
  guy(ctx, 'misaki', 640, 660, 0.85, { pose: k > 0.5 ? 'point' : 'think', face: { mouth: 'open' } }, o.t); step(ctx, u, o, 5, '買ったら必ず確かめる', '#c0392b'); });
// 31 まとめ1
const SUM = [['当日', '言わない・しまう'], ['1週間', '動かない'], ['1月8日', '銀行へ'], ['あげる前', '専門家へ'], ['1年以内', '受け取る']];
function summary(ctx, u, o, n0) { dotsBg(ctx, '#eaf6f4', '#d3ece8', u); pop(ctx, u, 0.05, W / 2, 110, c => title(c, 'まとめ', 0, 0, { size: 100, color: TEAL }));
  SUM.forEach(([a, b], i) => { const y = 260 + i * 150, on = i < n0 || (i < n0 + 3 && u > o.b((i - n0) * 0.3 + 0.05)); if (!on && i >= n0) return; rrect(ctx, 360, y - 60, 1200, 120, 24, '#ffffff', { w: 6 }); rrect(ctx, 360, y - 60, 330, 120, [24, 0, 0, 24], TEAL, { w: 6 }); text(ctx, a, 525, y + 2, { size: 54, color: '#fff', outline: null }); text(ctx, b, 1120, y + 2, { size: 60, color: INK, outline: null }); check(ctx, 1500, y, 0.8, 1); }); }
add((ctx, u, o) => summary(ctx, u, o, 0), { zoom: false });
// 32 まとめ2
add((ctx, u, o) => summary(ctx, u, o, 2), { zoom: false });
// 33 次回予告
add((ctx, u, o) => { flatBg(ctx, '#ffe9a8', '#ffd25a'); rays(ctx, W / 2, 540, '#ffffff', u, 20, 0.4);
  pop(ctx, u, 0.05, W / 2, 160, c => sign(c, 0, 0, 560, 110, '次回 今日16時', { size: 64, fill: RED, color: '#fff' }));
  envelope(ctx, 700, 560, 1.6 * easeBack(prog(u, 0.3, 0.7)), 'ボーナス', -0.06);
  pop(ctx, u, o.b(0.45), 1320, 520, c => { text(c, '冬のボーナスが', 0, -80, { size: 72, color: INK, outline: '#fff', ow: 10 }); text(c, '全員100万円！？', 0, 40, { size: 96, color: RED, outline: '#fff', ow: 12 }); });
  guy(ctx, 'takeru', 1650, 900, 0.5, { pose: 'cheer', face: { eyes: 'closed', mouth: 'wide' } }, o.t); }, { zoom: false });
// 34 question
add((ctx, u, o) => { dotsBg(ctx, '#fdf3dc', '#f8e4b8', u); guy(ctx, 'misaki', 960, 700, 0.95, { pose: 'think', face: { mouth: 'open' } }, o.t);
  [['家を買う', 420, 300], ['貯金', 1500, 300], ['旅行', 420, 640], ['親孝行', 1500, 640]].forEach(([l, x, y], i) => pop(ctx, u, o.b(0.3) + i * 0.25, x, y, c => { rrect(c, -190, -65, 380, 130, 60, '#ffffff', { w: 6 }); text(c, l, 0, 2, { size: 56, color: INK, outline: null }); }));
  pop(ctx, u, 0.05, W / 2, 110, c => title(c, 'あなたなら まず何をする？', 0, 0, { size: 84 })); });
// 35 comment
add((ctx, u, o) => { flatBg(ctx, TEAL, '#1f7a70'); confetti(ctx, u, 50, 3); guy(ctx, 'misaki', 960, 760, 1.0, { pose: 'wave', face: { eyes: 'closed', mouth: 'wide' } }, o.t);
  pop(ctx, u, 0.05, W / 2, 200, c => title(c, 'コメントで教えてね！', 0, 0, { size: 120 })); }, { zoom: false });

export const scenes = S;
