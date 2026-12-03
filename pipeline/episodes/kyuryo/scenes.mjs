// All 47 scenes (one per narration line).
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

// ============ 1-4 intro ============
add((ctx, u, o) => { // 1
  street(ctx, u);
  const ppl = [['boss', 330], ['misakiCoat', 690], ['clerk', 1050], ['soccer', 1410], ['takeru', 1720]];
  ppl.forEach(([w, x], i) => { const k = easeBack(prog(u, 0.1 + i * 0.12, 0.45 + i * 0.12)); if (k <= 0) return; ctx.save(); ctx.translate(x, 900); ctx.scale(1, k); ctx.translate(-x, -900);
    guy(ctx, w, x, 720, 0.72, { pose: u > o.b(0.55) ? 'hold' : 'stand', facing: i % 2 ? -1 : 1, face: u > o.b(0.62) ? { eyes: 'shock', mouth: 'o' } : {} }, o.t); ctx.restore();
    const d = easeOut(prog(u, o.b(0.55) + i * 0.06, o.b(0.55) + i * 0.06 + 0.5)); if (d > 0) envelope(ctx, x + (i % 2 ? -50 : 50), lerp(-100, 640, d), 0.7, '30万円', Math.sin(u * 3 + i) * 0.1); });
  pop(ctx, u, o.b(0.0), W / 2, 150, c => title(c, 'もしも世界中の給料が', 0, 0, { size: 86, color: '#ffffff' }));
  pop(ctx, u, o.b(0.6), W / 2, 285, c => title(c, '同じになったら！？', 0, 0, { size: 104, color: '#ffde4a' }));
});
add((ctx, u, o) => { // 2
  dotsBg(ctx, '#fdf3dc', '#f8e4b8', u); const P = [[bgOffice, 'boss', '社長'], [bgHospital, 'misakiCoat', 'お医者さん'], [bgKonbini, 'clerk', 'コンビニ'], [bgStadium, 'soccer', 'サッカー選手']];
  P.forEach(([bg, who, lab], i) => { const x = 60 + i * 455, y = 150, w = 430, h = 600; const k = easeBack(prog(u, o.b(i * 0.2), o.b(i * 0.2) + 0.35));
    if (panel(ctx, x, y, w, h, bg, k)) { guy(ctx, who, x + w / 2, y + 330, 0.62, { pose: u > o.b(0.82) ? 'cheer' : 'wave', face: u > o.b(0.82) ? { eyes: 'closed', mouth: 'open' } : {} }, o.t); panelEnd(ctx, x, y, w, h); text(ctx, lab, x + w / 2, y - 55, { size: 54, alpha: clamp(k) }); }
    const d = easeOut(prog(u, o.b(0.78), o.b(0.78) + 0.45)); if (d > 0) envelope(ctx, x + w / 2, lerp(-80, y + h + 20, d), 0.9); });
  pop(ctx, u, o.b(0.86), W / 2, 470, c => title(c, 'みんな月30万円', 0, 0, { size: 120, color: '#ffde4a' }));
});
add((ctx, u, o) => { // 3
  dotsBg(ctx, '#fff2c9', '#ffe49a', u);
  const tA = Math.sin(u * 2) * 0.02; scale(ctx, W / 2, 330, tA, null, null, (c, x, y) => envelope(c, x, y - 40, 0.8), (c, x, y) => envelope(c, x, y - 40, 0.8));
  stage(ctx, o, [['takeru', 330, 620, 0.68, { pose: 'cheer', face: { eyes: 'closed', mouth: 'open' } }], ['clerk', 560, 640, 0.6, { pose: 'wave', face: { mouth: 'open' } }], ['woman', 1360, 640, 0.6, { facing: -1, pose: 'wave', face: { mouth: 'open' } }], ['elder', 1590, 620, 0.68, { facing: -1, pose: 'stand', face: { eyes: 'closed', mouth: 'open' } }]]);
  for (let i = 0; i < 6; i++) { const k = prog(u, 0.3 + i * 0.4, 2.3 + i * 0.4); if (k > 0 && k < 1) heart(ctx, 300 + i * 260, 520 - k * 300, 0.9, ['#f06a7a', '#ffb3c1'][i % 2]); }
  pop(ctx, u, o.b(0.15), W / 2, 110, c => title(c, '公平で優しい世界？', 0, 0, { size: 92, color: '#ffffff' }));
});
add((ctx, u, o) => { // 4
  dotsBg(ctx, '#2f3b5c', '#3a4870', u);
  pop(ctx, u, 0.05, W / 2, 280, c => text(c, '？', 0, 0, { size: 300, color: '#ffde4a', outline: INK, ow: 16, rot: Math.sin(u * 3) * 0.08 }));
  const steps = ['1日目', '1週間後', '1か月後', '10年後']; const k0 = o.b(0.42);
  const kk = ease(prog(u, k0, k0 + 1.2)); if (kk > 0) arrow(ctx, [200, 650], [lerp(200, 1740, kk), 650], { color: '#ffde4a', w: 18 });
  steps.forEach((s, i) => pop(ctx, u, k0 + 0.25 + i * 0.3, 330 + i * 430, 650, c => { circ(c, 0, 0, 30, '#ffffff', { w: 6 }); text(c, s, 0, -90, { size: 56, color: '#ffffff' }); }));
}, { flash: true });

// ============ 5-9 day one ============
add((ctx, u, o) => { // 5
  street(ctx, u); confetti(ctx, u, 50, 3);
  stage(ctx, o, [['man', 260, 700, 0.66, { pose: 'cheer', face: { eyes: 'closed', mouth: 'open' } }], ['woman', 1640, 700, 0.66, { facing: -1, pose: 'cheer', face: { eyes: 'closed', mouth: 'open' } }], ['clerk', 480, 730, 0.6, { pose: 'wave', face: { mouth: 'open' } }], ['elder', 1440, 730, 0.6, { facing: -1, pose: 'wave', face: { mouth: 'open' } }]]);
  pop(ctx, u, 0.1, W / 2, 400, c => { c.rotate(-0.04); rrect(c, -380, -250, 760, 500, 6, '#fbf8ef', { w: 6 }); text(c, '号外', -250, -170, { size: 64, color: '#e0493b', outline: null }); line(c, [-340, -110], [340, -110], { w: 5 });
    text(c, '全員の給料', 0, -30, { size: 92, color: INK, outline: null }); text(c, '月30万円に！', 0, 90, { size: 92, color: '#e0493b', outline: null }); for (let i = 0; i < 3; i++) line(c, [-300, 170 + i * 26], [300 - i * 80, 170 + i * 26], { w: 6, color: '#c9c3b5' }); }, 0.45);
  const sun = easeOut(prog(u, 0, 1.5)); circ(ctx, 1700, lerp(330, 130, sun), 60, '#ffd45e', { stroke: null });
});
add((ctx, u, o) => { // 6
  room(ctx, { wall: '#f6f0e4', rug: [880, 860, 700, '#e9b872'], plant: [1480, 760] }); windowPane(ctx, 1150, 240, 300, 300); bookshelf(ctx, 380, 300, 280, 380); clock(ctx, 820, 260, u); rrect(ctx, 720, 330, 200, 140, 6, '#ffffff'); rrect(ctx, 732, 342, 176, 116, 2, '#f6c4c4', { w: 3 }); text(ctx, 'GAME', 820, 400, { size: 40, color: '#e0493b', outline: null });
  const shock = u > o.b(0.72);
  const z = shock ? lerp(1, 1.25, easeOut(prog(u, o.b(0.72), o.b(0.72) + 0.3))) : 1;
  ctx.save(); L.camera(ctx, z, 900, 560);
  const r = guy(ctx, 'takeru', 800, 640, 0.86, { pose: shock ? 'shock' : 'hold', face: shock ? { eyes: 'shock', mouth: 'wide', brows: -0.8 } : { eyes: 'dot', mouth: 'line' }, tilt: u > o.b(0.62) && !shock ? Math.sin(u * 30) * 0.12 : 0,
    propFront: (c, hands) => { const [hx, hy] = hands.front; c.save(); c.translate(hx + 20, hy - 30); c.rotate(-0.2); rrect(c, -60, -80, 120, 160, 8, '#4f7cc9'); rrect(c, -46, -60, 92, 30, 3, '#ffffff', { stroke: null }); text(c, '通帳', 0, -44, { size: 26, color: INK, outline: null }); c.restore(); } }, o.t);
  ctx.restore();
  if (u > o.b(0.45)) pop(ctx, u, o.b(0.45), 1360, 330, c => { rrect(c, -230, -110, 460, 220, 16, '#ffffff', { w: 6 }); text(c, '今月のお給料', 0, -50, { size: 40, color: INK, outline: null }); text(c, '300,000円', 0, 30, { size: 84, color: '#e0493b', outline: null }); });
  if (shock) { pop(ctx, u, o.b(0.74), 520, 220, c => title(c, '二度見！', 0, 0, { size: 96, color: '#ffde4a' })); for (let i = 0; i < 6; i++) { const a = -2.6 + i * 0.25; line(ctx, [880 + Math.cos(a) * 280, 420 + Math.sin(a) * 280], [880 + Math.cos(a) * 340, 420 + Math.sin(a) * 340], { w: 8 }); } }
});
add((ctx, u, o) => { // 7
  sky(ctx, u, '#8fd0f2', '#e6f6fd', 600); clouds(ctx, u, [90, 160, 70]);
  const shops = [['ゲーム', '#4f7cc9'], ['くつ', '#f08a3c'], ['焼肉', '#e0493b'], ['服', '#c58ad6'], ['カフェ', '#4cae5a']];
  shops.forEach(([n, c], i) => { const x = i * 390 - 20, k = easeBack(prog(u, o.b(i * 0.13), o.b(i * 0.13) + 0.35)); ctx.save(); ctx.translate(x + 185, 700); ctx.scale(1, Math.max(0.001, i < 3 ? k : 1)); ctx.translate(-(x + 185), -700);
    rrect(ctx, x, 230, 370, 470, 4, '#fff7e8'); for (let s = 0; s < 6; s++) poly(ctx, [[x + s * 62, 330], [x + s * 62 + 62, 330], [x + s * 62 + 62, 370], [x + s * 62 + 31, 395], [x + s * 62, 370]], s % 2 ? '#ffffff' : c, { w: 4 });
    sign(ctx, x + 185, 280, 260, 70, n, { size: 46, color: c }); rrect(ctx, x + 40, 430, 290, 200, 4, '#bfe3f6'); ctx.restore(); });
  flatRect(ctx, 0, 700, W, 380, '#e6dccb'); line(ctx, [0, 700], [W, 700]);
  confetti(ctx, u, 40, 7);
  const wx = lerp(-150, 980, prog(u, 0, o.end));
  walkers(ctx, o, [['man', 1500 - u * 40, 690, 0.62, -1, 0], ['woman', 1780 - u * 50, 700, 0.62, -1, 1], ['elder', 200 + u * 30, 700, 0.6, 1, 2]], { face: { eyes: 'closed', mouth: 'open' } });
  guy(ctx, 'takeru', wx, 700, 0.72, { pose: walkPose(o.t * 7), face: { eyes: 'closed', mouth: 'open' }, propFront: (c, h) => { const [hx, hy] = h.front; rrect(c, hx - 40, hy, 80, 90, 6, '#ffd23f'); rrect(c, hx - 10, hy + 6, 70, 80, 6, '#f06a7a'); } }, o.t);
  pop(ctx, u, o.b(0.62), W / 2, 120, c => title(c, 'まるでお祭り！', 0, 0, { size: 96, color: '#ffde4a' }));
});
add((ctx, u, o) => { // 8
  flatBg(ctx, '#56627e', '#3a4460'); ctx.save(); ctx.globalAlpha = 0.55; skyline(ctx, 820, { night: true, scale: 0.9, shops: false }); ctx.restore(); flatRect(ctx, 0, 820, W, 260, '#3a4258'); for (let i = 0; i < 9; i++) ell(ctx, 200 + i * 200, 900 + (i % 2) * 60, 70 - (i % 3) * 10, 10, 'rgba(160,180,220,0.35)'); line(ctx, [0, 820], [W, 820]);
  for (let i = 0; i < 12; i++) { const y = ((u * 300 + i * 97) % 1100) - 50; line(ctx, [100 + i * 160, y], [90 + i * 160, y + 40], { color: '#9fb2d6', w: 4 }); }
  stage(ctx, o, [['boss', 700, 650, 0.78, { pose: 'slump', face: { eyes: 'dot', mouth: 'line', brows: 0.8, sweat: true } }], ['soccer', 1220, 650, 0.78, { facing: -1, pose: 'slump', face: { eyes: 'dot', mouth: 'line', brows: 0.8 } }]]);
  const k = ease(prog(u, o.b(0.3), o.b(0.3) + 0.8)); if (k > 0) arrow(ctx, [W / 2, 170], [W / 2, lerp(170, 520, k)], { color: '#6fa8dc', w: 30, head: 70 });
  pop(ctx, u, o.b(0.45), W / 2, 110, c => title(c, '給料が下がった人も', 0, 0, { size: 80, color: '#ffffff' }));
});
add((ctx, u, o) => { // 9
  room(ctx, { wall: '#e3f1ee', side: '#d5e6e2', floor: '#bfc9c6', floorLine: '#a3aeab', plant: [1520, 760], picture: [960, 300, '#cfe7f5'] }); rrect(ctx, 700, 190, 150, 200, 4, '#ffffff'); for (let i = 0; i < 4; i++) line(ctx, [720, 230 + i * 36], [830, 230 + i * 36], { color: '#9fb2c6', w: 4 }); circ(ctx, 775, 210, 8, '#e0493b', { w: 3 }); bookshelf(ctx, 1240, 240, 260, 380); windowPane(ctx, 420, 230, 260, 260);
  const froze = u > o.b(0.62);
  guy(ctx, 'misakiCoat', 870, 560, 0.86, { pose: 'hold', face: froze ? { eyes: 'shock', mouth: 'o', brows: -0.6, sweat: true } : { mouth: 'line' }, propFront: (c, h) => { const [hx, hy] = h.front; c.save(); c.translate(hx, hy - 50); c.rotate(-0.1); rrect(c, -55, -70, 110, 140, 4, '#ffffff'); for (let i = 0; i < 4; i++) line(c, [-35, -40 + i * 25], [35, -40 + i * 25], { w: 3, color: '#9a9a9a' }); c.restore(); } }, froze ? 0 : o.t);
  rrect(ctx, 560, 640, 640, 200, 6, '#b88a5a'); rrect(ctx, 540, 620, 680, 30, 6, '#c99a6a');
  pop(ctx, u, o.b(0.35), 1440, 300, c => { rrect(c, -260, -150, 520, 300, 16, '#ffffff', { w: 6 }); text(c, '給与明細', 0, -100, { size: 40, color: INK, outline: null });
    text(c, '1,000,000円', 0, -20, { size: 64, color: '#9a9a9a', outline: null }); if (u > o.b(0.55)) { line(c, [-200, -20], [200, -20], { w: 8, color: '#e0493b' }); text(c, '300,000円', 0, 85, { size: 80, color: '#e0493b', outline: null }); } });
  if (froze) { pop(ctx, u, o.b(0.66), 520, 160, c => title(c, 'カチーン…', 0, 0, { size: 90, color: '#bfe3f6' })); ctx.fillStyle = 'rgba(190,225,250,0.18)'; ctx.fillRect(0, 0, W, H); }
});

// ============ 10-16 one week later ============
add((ctx, u, o) => { // 10
  street(ctx, u); ctx.fillStyle = 'rgba(80,90,120,0.25)'; ctx.fillRect(0, 0, W, H);
  stage(ctx, o, [['man', 330, 720, 0.66, { pose: 'think', face: { mouth: 'line', brows: 0.5 } }], ['woman', 1600, 720, 0.66, { facing: -1, pose: 'think', face: { mouth: 'line', brows: 0.5 } }], ['clerk', 560, 740, 0.6, { pose: 'stand', face: { eyes: 'sly' } }]]);
  const flip = prog(u, 0.1, 0.6); calendar(ctx, W / 2, 380, flip < 0.5 ? '1日目' : '1週間後', 1.5 - 0.3 * Math.abs(Math.sin(flip * Math.PI)));
  for (let i = 0; i < 3; i++) pop(ctx, u, o.b(0.55) + i * 0.25, [330, 560, 1600][i], [300, 340, 300][i], c => text(c, '？', 0, 0, { size: 110, color: '#ffde4a', outline: INK, ow: 12 }));
});
const doors = (ctx, u, o) => { flatBg(ctx, '#f6eedd', '#efe2c8'); flatRect(ctx, 0, 600, W, 220, '#e6d6b8'); line(ctx, [0, 600], [W, 600], { w: 5 }); for (let x = 40; x < W; x += 160) rrect(ctx, x, 625, 110, 170, 4, null, { w: 2.5, stroke: '#c9b48a' });
  flatRect(ctx, 0, 820, W, 260, '#c99a6a'); for (let i = -12; i < 14; i++) line(ctx, [W / 2 + i * 90, 820], [W / 2 + i * 220, H], { color: '#a8754a', w: 3 }); for (const y of [870, 950, 1050]) line(ctx, [0, y], [W, y], { color: '#a8754a', w: 2 }); poly(ctx, [[0, 806], [W, 806], [W, 820], [0, 820]], '#ffffff', { w: 3 }); line(ctx, [0, 820], [W, 820]);
  for (const x of [130, 960, 1800]) { rrect(ctx, x - 60, 40, 120, 20, 6, '#ffffff'); const g = ctx.createRadialGradient(x, 60, 5, x, 60, 220); g.addColorStop(0, 'rgba(255,245,200,0.5)'); g.addColorStop(1, 'rgba(255,245,200,0)'); ctx.fillStyle = g; ctx.fillRect(x - 220, 60, 440, 300); }
  for (const x of [80, 1840]) { rrect(ctx, x - 36, 740, 72, 80, 10, '#d9774a'); for (const a of [-0.7, 0, 0.7]) { ctx.save(); ctx.translate(x, 740); ctx.rotate(a); ell(ctx, 0, -60, 20, 60, '#5fae5a', 0, { stroke: INK }); ctx.restore(); } }
  rrect(ctx, 760, 180, 400, 260, 8, '#ffffff'); rrect(ctx, 780, 200, 360, 50, 4, '#4f7cc9', { stroke: null }); text(ctx, '求人', 960, 226, { size: 36, color: '#ffffff', outline: null }); for (let i = 0; i < 4; i++) line(ctx, [800, 290 + i * 38], [1120 - (i % 2) * 80, 290 + i * 38], { color: '#c9ced8', w: 6 });
  door(ctx, 260, 330, 360, 490, '#5d6475', 'きつい仕事', { labCol: '#555' }); door(ctx, 1300, 330, 360, 490, '#ffd23f', '楽な仕事', { labCol: '#e0493b', open: 0.3 + Math.sin(u * 2) * 0.05 });
  for (let i = 0; i < 4; i++) sparkle(ctx, 1260 + (i % 2) * 440, 300 + (i >> 1) * 300 + Math.sin(u * 4 + i) * 12, 0.8 + 0.2 * Math.sin(u * 5 + i));
  for (let i = 0; i < 3; i++) { const x = 300 + i * 140; poly(ctx, [[x, 200], [x + 30, 140], [x + 15, 140], [x + 40, 90]], null, { close: false, w: 6, stroke: '#5d6475' }); } };
add((ctx, u, o) => { // 11
  doors(ctx, u, o);
  const go = prog(u, o.b(0.7), o.end); const x = lerp(960, 1300, ease(go));
  guy(ctx, 'takeru', x, 665, 0.8, go > 0 ? { pose: walkPose(o.t * 7), face: { eyes: 'closed', mouth: 'open' } } : { pose: 'think', face: { eyes: 'sly', mouth: 'line' } }, o.t);
  if (go <= 0) pop(ctx, u, o.b(0.15), 1150, 180, c => thought(c, 0, 0, 380, 170, -120, 160, '同じ給料なら…', 44));
}, { flash: false });
add((ctx, u, o) => { // 12
  doors(ctx, u, o);
  const n = Math.floor(lerp(2, 8.99, prog(u, 0, o.end * 0.8))); const ws = ['man', 'woman', 'clerk', 'elder', 'soccer', 'boss', 'farmer', 'driver', 'nurse', 'worker', 'man'];
  for (let i = n - 1; i >= 0; i--) { const tx = 1230 - i * 80, slide = easeOut(prog(u, i * 0.35, i * 0.35 + 0.6)); guy(ctx, ws[i], lerp(tx - 400, tx, slide), 715 + (i % 2) * 14, 0.58, { pose: slide < 1 ? walkPose(o.t * 7 + i) : 'stand', face: { mouth: 'open' } }, o.t); }
  // tumbleweed at the hard door
  const tw = ((u * 160) % 600); ctx.save(); ctx.translate(200 + tw, 790); ctx.rotate(u * 4); circ(ctx, 0, 0, 30, null, { w: 4, stroke: '#a8754a' }); line(ctx, [-20, -20], [20, 20], { w: 3, stroke: '#a8754a', color: '#a8754a' }); ctx.restore();
  pop(ctx, u, o.b(0.55), W / 2, 110, c => title(c, 'どんどん増える！', 0, 0, { size: 88 }));
}, { flash: false });
add((ctx, u, o) => { // 13
  dotsBg(ctx, '#e7f3fb', '#d4eaf7', u);
  rrect(ctx, 360, 90, 1200, 760, 30, '#2b2a29'); rrect(ctx, 390, 120, 1140, 700, 14, '#ffffff', { stroke: null }); flatRect(ctx, 390, 120, 1140, 80, '#4f7cc9'); text(ctx, '求人サイト', 960, 162, { size: 46, color: '#ffffff', outline: null });
  const jobs = [['座ってできる仕事', o.b(0.1)], ['残業なし', o.b(0.42)]];
  jobs.forEach(([j, t0], i) => { const y = 300 + i * 220; pop(ctx, u, t0, 960, y, c => { rrect(c, -500, -90, 1000, 180, 16, '#f6f9fc', { w: 5 }); text(c, j, -150, -20, { size: 58, color: INK, outline: null });
    const n = Math.floor(Math.pow(clamp((u - t0) / 2.5), 2) * (i ? 12873 : 9562)); text(c, '応募 ' + n.toLocaleString() + '人', -150, 50, { size: 44, color: '#e0493b', outline: null }); rrect(c, 280, -50, 180, 100, 50, '#f08a3c'); text(c, '応募', 370, 2, { size: 44, color: '#ffffff', outline: null }); }); });
  stamp(ctx, 1380, 760, '殺到！', prog(u, o.b(0.82), o.b(0.82) + 0.3), '#e0493b', 80);
});
add((ctx, u, o) => { // 14
  dotsBg(ctx, '#fdf3dc', '#f8e4b8', u);
  const P = [['夜勤の病院', (c, x, y, w, h) => bgHospital(c, x, y, w, h, true)], ['真夏の工事現場', (c, x, y, w, h) => { flatRect(c, x, y, w, h, '#ffd27a'); circ(c, x + w - 80, y + 80, 50, '#ff9b3d', { stroke: null }); flatRect(c, x, y + h * 0.7, w, h * 0.3, '#c99a62'); for (let i = 0; i < 4; i++) rrect(c, x + 40 + i * 50, y + 150 + i * 6, 40, h * 0.55, 2, null, { w: 4, stroke: '#7a5232' }); line(c, [x + 60, y + 100], [x + w - 120, y + 100], { w: 10, color: '#e0a030' }); }],
    ['ゴミの回収', (c, x, y, w, h) => { flatRect(c, x, y, w, h, '#cfe7f5'); flatRect(c, x, y + h * 0.72, w, h * 0.28, '#9a9fb0'); rrect(c, x + 30, y + 250, 260, 170, 14, '#4cae5a'); rrect(c, x + 290, y + 300, 110, 120, 10, '#ffffff'); circ(c, x + 100, y + 430, 34, '#3b3a39'); circ(c, x + 330, y + 430, 34, '#3b3a39'); }],
    ['介護の現場', (c, x, y, w, h) => { flatRect(c, x, y, w, h, '#fbe8ef'); windowPane(c, x + 60, y + 60, 160, 160); flatRect(c, x, y + h * 0.72, w, h * 0.28, '#d8b48e'); circ(c, x + 300, y + 410, 46, null, { w: 7 }); rrect(c, x + 260, y + 290, 90, 90, 6, '#6fa8dc'); }]];
  P.forEach(([lab, bg], i) => { const x = 60 + i * 455, y = 150, w = 430, h = 600; const t0 = o.b(i * 0.16); const k = easeBack(prog(u, t0, t0 + 0.35));
    if (panel(ctx, x, y, w, h, bg, k)) { const lv = prog(u, t0 + 0.6, t0 + 2.6); if (lv < 1) guy(ctx, ['nurse', 'worker', 'driver', 'nurse'][i], x + w / 2 + lv * 340, y + 320, 0.55, { facing: 1, pose: walkPose(o.t * 7), face: { mouth: 'line', brows: 0.5 } }, o.t);
      sign(ctx, x + 120, y + 520, 180, 70, '募集中', { size: 40, color: '#e0493b', rot: -0.08 }); panelEnd(ctx, x, y, w, h); text(ctx, lab, x + w / 2, y - 55, { size: 48, alpha: clamp(k) }); } });
  pop(ctx, u, o.b(0.8), W / 2, 470, c => title(c, '人がいない…', 0, 0, { size: 110, color: '#bfe3f6' }));
});
add((ctx, u, o) => { // 15
  dotsBg(ctx, '#fdf3dc', '#f8e4b8', u);
  if (panel(ctx, 80, 130, 760, 620, (c, x, y, w, h) => { flatRect(c, x, y, w, h, '#cfe8e2'); ell(c, x + w / 2, y + 60, 150, 50, '#ffffff', 0, { stroke: INK }); }, easeBack(prog(u, o.b(0.15), o.b(0.15) + 0.35)))) {
    guy(ctx, 'misaki', 460, 440, 0.7, { pose: 'hold', face: { mouth: 'line', brows: 0.7, sweat: true } }, o.t); rrect(ctx, 150, 500, 620, 60, 8, '#ffffff'); poly(ctx, [[160, 560], [760, 560], [730, 690], [190, 690]], '#8fc3b8'); rrect(ctx, 440, 690, 40, 70, 4, '#6a9a90'); panelEnd(ctx, 80, 130, 760, 620); text(ctx, '10時間の手術', 460, 80, { size: 52 }); }
  if (panel(ctx, 1080, 130, 760, 620, (c, x, y, w, h) => { flatRect(c, x, y, w, h, '#fff4dc'); windowPane(c, x + 80, y + 80, 200, 180); }, easeBack(prog(u, o.b(0.45), o.b(0.45) + 0.35)))) {
    rrect(ctx, 1180, 525, 170, 26, 6, '#7f9fd0'); rrect(ctx, 1195, 551, 20, 200, 4, '#5d6475'); rrect(ctx, 1315, 551, 20, 200, 4, '#5d6475'); guy(ctx, 'misaki', 1270, 515, 0.7, { pose: 'sit', face: { eyes: 'closed', mouth: 'open' } }, o.t); rrect(ctx, 1440, 520, 380, 240, 6, '#b88a5a'); sign(ctx, 1630, 590, 160, 60, '受付', { size: 36 }); panelEnd(ctx, 1080, 130, 760, 620); text(ctx, '受付に座るだけ', 1460, 80, { size: 52 }); }
  pop(ctx, u, o.b(0.75), W / 2, 440, c => text(c, '＝', 0, 0, { size: 180, color: '#ffde4a', outline: INK, ow: 14 }));
  if (u > o.b(0.78)) { envelope(ctx, 460, 820, 0.9); envelope(ctx, 1460, 820, 0.9); }
});
add((ctx, u, o) => { // 16
  room(ctx, { wall: '#f4ecdc', floor: '#b07a4a', rug: [960, 880, 760, '#7fa6d8'] }); sign(ctx, 960, 210, 300, 70, '図書館', { size: 44, fill: '#fff7e0' }); bookshelf(ctx, 360, 180, 420, 560); bookshelf(ctx, 1140, 180, 420, 560);
  const bx = 900 + Math.sin(u * 2) * 8;
  guy(ctx, { ...CAST.misaki, top: '#f2c46a', bottom: '#5b6d8a' }, 960, 560, 0.86, { pose: 'hold', face: { eyes: 'closed', mouth: 'open' }, propFront: (c, h) => { const [hx, hy] = h.front; rrect(c, hx - 30, hy - 60, 60, 80, 4, '#86b07a'); } }, o.t);
  pop(ctx, u, 0.3, 1400, 160, c => { bubble(c, 0, 0, 560, 200, -260, 200, '図書館で\n本の整理でも…', 46); });
  for (let i = 0; i < 3; i++) { const k = (u * 0.6 + i / 3) % 1; text(ctx, '♪', 760 + i * 60, 360 - k * 160, { size: 56, color: '#f08a3c', alpha: 1 - k }); }
});

// ============ 17-23 one month later ============
const shelfScene = (ctx, u, frac) => { room(ctx, { wall: '#fffaf0', floor: '#dcdcdc', floorLine: '#c4c4c4' }); for (let i = 0; i < 4; i++) { rrect(ctx, 360 + i * 300, 640, 220, 50, 6, '#ffffff'); text(ctx, ['セール', '野菜', 'パン', 'お弁当'][i], 470 + i * 300, 666, { size: 30, color: '#e0493b', outline: null }); } flatRect(ctx, 330, 150, 1260, 40, '#4cae5a');
  for (let r = 0; r < 3; r++) { rrect(ctx, 420, 330 + r * 130, 1080, 16, 2, '#b9b9b9'); for (let c = 0; c < 14; c++) { if ((c * 7 + r * 5) % 14 >= 14 * frac) continue; rrect(ctx, 440 + c * 75, 260 + r * 130, 56, 70, 4, ['#f2a65a', '#8fc27a', '#e88f8f', '#6fa8dc', '#ffd966'][(c + r) % 5], { w: 3 }); } } };
add((ctx, u, o) => { // 17
  const frac = lerp(1, 0.15, ease(prog(u, o.b(0.4), o.end)));
  shelfScene(ctx, u, frac);
  guy(ctx, 'woman', 600, 640, 0.75, { pose: 'think', face: { eyes: 'shock', mouth: 'o' } }, o.t); guy(ctx, 'elder', 1320, 640, 0.75, { facing: -1, pose: 'stand', face: { mouth: 'line', brows: 0.6 } }, o.t);
  calendar(ctx, 220, 280, '1か月後', lerp(1.6, 1, easeOut(prog(u, 0, 0.5))));
  pop(ctx, u, o.b(0.6), 1640, 260, c => title(c, '品切れ', 0, 0, { size: 80, color: '#e0493b' }));
});
add((ctx, u, o) => { // 18
  dotsBg(ctx, '#fdf3dc', '#f8e4b8', u);
  const P = [['野菜を育てる', 'farmer', (c, x, y, w, h) => { flatRect(c, x, y, w, h, '#a9dbf2'); flatRect(c, x, y + h * 0.55, w, h * 0.45, '#8bc06a'); for (let i = 0; i < 6; i++) ell(c, x + 50 + i * 70, y + h * 0.75, 26, 16, '#4cae5a', 0, { stroke: INK }); }],
    ['トラックで運ぶ', 'driver', (c, x, y, w, h) => { flatRect(c, x, y, w, h, '#cfe7f5'); flatRect(c, x, y + h * 0.75, w, h * 0.25, '#8a8f9c'); rrect(c, x + 20, y + 260, 300, 170, 6, '#ffffff'); rrect(c, x + 320, y + 300, 110, 130, 10, '#4f7cc9'); circ(c, x + 100, y + 440, 32, '#3b3a39'); circ(c, x + 360, y + 440, 32, '#3b3a39'); }],
    ['工場で作る', 'worker', (c, x, y, w, h) => { flatRect(c, x, y, w, h, '#e3e6ee'); rrect(c, x + 20, y + 380, w - 40, 40, 6, '#5d6475'); for (let i = 0; i < 5; i++) box(c, x + 70 + i * 80, y + 350, 0.6); }]];
  P.forEach(([lab, who, bg], i) => { const x = 80 + i * 600, y = 150, w = 560, h = 600, t0 = o.b(i * 0.15), k = easeBack(prog(u, t0, t0 + 0.35));
    if (panel(ctx, x, y, w, h, bg, k)) { guy(ctx, who, x + w / 2 - 60, y + 330, 0.62, { pose: 'slump', face: { mouth: 'line', brows: 0.7, sweat: true } }, o.t); panelEnd(ctx, x, y, w, h); text(ctx, lab, x + w / 2, y - 55, { size: 52, alpha: clamp(k) }); }
    stamp(ctx, x + w / 2 + 60, y + 470, '人手不足', prog(u, o.b(0.6) + i * 0.2, o.b(0.6) + i * 0.2 + 0.3), '#e0493b', 52); });
});
add((ctx, u, o) => { // 19
  dotsBg(ctx, '#eef4fb', '#dde9f6', u);
  const n = Math.round(lerp(12, 3, ease(prog(u, 0.2, o.end * 0.8))));
  for (let i = 0; i < n; i++) box(ctx, 560 + (i % 4) * 120, 760 - Math.floor(i / 4) * 90, 1.1);
  guy(ctx, 'worker', 1300, 560, 0.8, { facing: -1, pose: 'slump', face: { mouth: 'line', brows: 0.7 } }, o.t);
  { const ka = ease(prog(u, 0.6, 1.6)); if (ka > 0.05) arrow(ctx, [1080, 250], [1080, lerp(250, 560, ka)], { color: '#6fa8dc', w: 30, head: 70 }); }
  pop(ctx, u, 0.4, 720, 200, c => title(c, 'モノが減る', 0, 0, { size: 96, color: '#ffffff' }));
});
add((ctx, u, o) => { // 20
  dotsBg(ctx, '#fff6d6', '#ffecaa', u);
  const ppl = ['takeru', 'woman', 'clerk', 'elder', 'man']; ppl.forEach((w, i) => { guy(ctx, w, 320 + i * 320, 620, 0.66, { facing: i < 2 ? 1 : -1, pose: 'hold', face: { eyes: 'closed', mouth: 'open' } }, o.t); pop(ctx, u, o.b(0.3) + i * 0.12, 320 + i * 320 + (i < 2 ? 60 : -60), 520, c => envelope(c, 0, 0, 0.85)); });
  for (let i = 0; i < 10; i++) { const k = (u * 0.4 + i / 10) % 1; bill(ctx, 100 + i * 190, lerp(-40, 1000, k), u + i, 0.8); }
  pop(ctx, u, o.b(0.5), W / 2, 150, c => title(c, 'お金はある', 0, 0, { size: 100 }));
});
add((ctx, u, o) => { // 21
  dotsBg(ctx, '#fff2c9', '#ffe08a', u); rrect(ctx, 760, 520, 400, 30, 4, '#b88a5a'); bento(ctx, 960, 450, 0.7);
  const ppl = [['man', 450, 1], ['woman', 620, 1], ['takeru', 1300, -1], ['elder', 1470, -1]];
  ppl.forEach(([w, x, f], i) => guy(ctx, w, x + Math.sin(u * 8 + i) * 8, 640, 0.7, { facing: f, pose: 'point', face: { eyes: 'shock', mouth: 'wide' } }, o.t));
  const k = prog(u, o.b(0.55), o.end); const price = Math.round(lerp(300, 800, ease(k)) / 10) * 10;
  priceTag(ctx, 960, 200 - k * 30, price + '円', 1.2 + k * 0.4, Math.sin(u * 6) * 0.05);
  if (k > 0) arrow(ctx, [1250, 330], [1250, lerp(330, 140, ease(k))], { color: '#e0493b', w: 22, head: 50 });
  pop(ctx, u, o.b(0.2), 330, 160, c => title(c, '奪い合い！', 0, 0, { size: 80 }));
});
add((ctx, u, o) => { // 22
  dotsBg(ctx, '#ffe7d6', '#ffd6bc', u);
  bento(ctx, 620, 560, 1.3);
  const steps = [[o.b(0.0), '300円'], [o.b(0.28), '500円'], [o.b(0.45), '800円']]; let cur = steps[0]; for (const s of steps) if (u >= s[0]) cur = s;
  const kk = easeBack(prog(u, cur[0], cur[0] + 0.3)); priceTag(ctx, 1220, 360, cur[1], 1.3 + 0.3 * kk * (steps.indexOf(cur) / 2), 0.1, steps.indexOf(cur) === 2 ? '#ff8a6a' : '#ffde4a');
  // mini chart
  const cx = 1100, cy = 820; line(ctx, [cx, cy], [cx + 500, cy], { w: 5 }); line(ctx, [cx, cy], [cx, cy - 220], { w: 5 });
  const g = prog(u, o.b(0.1), o.b(0.6)); const pts = []; for (let i = 0; i <= 20 * g; i++) { const f = i / 20; pts.push([cx + f * 480, cy - 20 - Math.pow(f, 1.8) * 190]); } if (pts.length > 1) poly(ctx, pts, null, { close: false, w: 10, stroke: '#e0493b' });
  pop(ctx, u, o.b(0.75), 960, 150, c => title(c, 'インフレ', 0, 0, { size: 130, color: '#ff8a6a' }));
});
add((ctx, u, o) => { // 23
  room(ctx, { wall: '#ece6f2', side: '#ddd5e6', floor: '#a88fb8', floorLine: '#8f78a0', plant: [480, 760], picture: [700, 330] }); windowPane(ctx, 1200, 240, 280, 260);
  const k = ease(prog(u, o.b(0.35), o.end));
  guy(ctx, 'takeru', 860, 580, 0.86, { pose: 'hold', face: { mouth: 'line', brows: 0.8, sweat: k > 0.5 } }, o.t);
  ctx.save(); ctx.globalAlpha = 1 - k * 0.6; envelope(ctx, 1080, 520, lerp(1.5, 0.6, k), '30万円', 0.1); ctx.restore();
  for (let i = 0; i < 3; i++) { const p = (u * 0.8 + i / 3) % 1; if (k > 0) bill(ctx, 1120 + p * 500, 480 - p * 300 + Math.sin(p * 9) * 30, p * 5, 0.6); }
  pop(ctx, u, o.b(0.6), 560, 180, c => title(c, '価値が下がった…', 0, 0, { size: 80, color: '#bfe3f6' }));
});

// ============ 24-30 countries ============
add((ctx, u, o) => { // 24
  worldMap(ctx, {}, u);
  pin(ctx, ...CITY.tokyo, '東京', prog(u, o.b(0.45), o.b(0.45) + 0.4)); pin(ctx, ...CITY.ny, 'ニューヨーク', prog(u, o.b(0.5), o.b(0.5) + 0.4));
  pin(ctx, ...CITY.sea, null, prog(u, o.b(0.6), o.b(0.6) + 0.4), '#4cae5a'); pin(ctx, ...CITY.afr, null, prog(u, o.b(0.65), o.b(0.65) + 0.4), '#4cae5a'); pin(ctx, ...CITY.sam, null, prog(u, o.b(0.7), o.b(0.7) + 0.4), '#4cae5a');
  pop(ctx, u, o.b(0.75), 1250, 860, c => { rrect(c, -330, -70, 660, 140, 20, '#ffffff', { w: 6 }); circ(c, -260, 0, 20, '#e0493b'); text(c, '物価が高い', -110, 0, { size: 42, color: INK, outline: null }); circ(c, 50, 0, 20, '#4cae5a'); text(c, '物価が安い', 190, 0, { size: 42, color: INK, outline: null }); });
  pop(ctx, u, o.b(0.1), W / 2, 70, c => title(c, '国によって物価がちがう', 0, 0, { size: 76, color: '#ffffff' }));
});
add((ctx, u, o) => { // 25
  street(ctx, u, { night: true, horizon: 600 }); rrect(ctx, 260, 330, 620, 500, 8, '#c9b9a0'); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) rrect(ctx, 300 + c * 190, 370 + r * 140, 150, 100, 4, '#ffe08a');
  guy(ctx, 'takeru', 1150, 600, 0.8, { pose: 'hold', face: { eyes: 'shock', mouth: 'o', sweat: true } }, o.t);
  const k = prog(u, o.b(0.5), o.end); envelope(ctx, 1250, 520, 1.1 - k * 0.6, k > 0.6 ? '0.5万円' : '30万円');
  for (let i = 0; i < 5; i++) { const p = clamp(k * 2 - i * 0.2); if (p > 0 && p < 1) bill(ctx, lerp(1250, 1620, p), 520 - Math.sin(p * Math.PI) * 220, p * 6, 0.7); }
  pop(ctx, u, o.b(0.45), 1650, 430, c => { rrect(c, -150, -100, 300, 200, 16, '#ffffff', { w: 6 }); text(c, '家賃', 0, -30, { size: 56, color: INK, outline: null }); text(c, '25万円', 0, 45, { size: 50, color: '#e0493b', outline: null }); });
  pop(ctx, u, o.b(0.1), 570, 230, c => title(c, '東京', 0, 0, { size: 90, color: '#ffffff' }));
});
add((ctx, u, o) => { // 26
  sky(ctx, u, '#5cc3f0', '#c8f0ff', 520); flatRect(ctx, 0, 520, W, 120, '#3ab0d8'); for (let i = 0; i < 8; i++) line(ctx, [i * 260 + (u * 40) % 260, 560], [i * 260 + 80 + (u * 40) % 260, 560], { color: '#ffffff', w: 4 }); flatRect(ctx, 0, 640, W, 440, '#f4dca0'); line(ctx, [0, 640], [W, 640]);
  circ(ctx, 1650, 150, 70, '#ffd45e', { stroke: null }); cloud(ctx, 200 + (u * 15) % 400, 120, 0.9); cloud(ctx, 700, 210, 0.6); poly(ctx, [[60, 530], [300, 430], [520, 530]], '#7fbf8a', { w: 4 }); poly(ctx, [[380, 530], [560, 470], [760, 530]], '#5fae7a', { w: 4 });
  { const bx = 820 + Math.sin(u * 0.7) * 30; poly(ctx, [[bx - 60, 560], [bx + 60, 560], [bx + 40, 585], [bx - 40, 585]], '#ffffff'); line(ctx, [bx, 560], [bx, 480], { w: 4 }); poly(ctx, [[bx + 4, 485], [bx + 50, 550], [bx + 4, 550]], '#e0493b', { w: 3 }); }
  for (let i = 0; i < 12; i++) ell(ctx, 100 + i * 160, 700 + (i % 3) * 110, 10, 5, '#e2c48a', 0, { stroke: null }); poly(ctx, [[1700, 900], [1820, 880], [1840, 905]], '#ff9b8a', { w: 3 });
  line(ctx, [300, 900], [300, 640], { w: 6 }); poly(ctx, [[160, 690], [300, 600], [440, 690]], '#ffd23f'); poly(ctx, [[230, 690], [300, 600], [370, 690]], '#ffffff', { w: 3 });
  palm(ctx, 180, 760, 1.2); palm(ctx, 1760, 720, 1);
  rrect(ctx, 1050, 240, 560, 380, 6, '#ffffff'); poly(ctx, [[1020, 250], [1330, 110], [1640, 250]], '#e0493b'); rrect(ctx, 1100, 320, 140, 110, 4, '#bfe3f6'); rrect(ctx, 1420, 320, 140, 110, 4, '#bfe3f6'); rrect(ctx, 1280, 420, 110, 200, 4, '#a8754a');
  poly(ctx, [[480, 860], [820, 760], [840, 790], [500, 900]], '#4f7cc9'); // deck chair
  guy(ctx, 'man', 640, 700, 0.75, { pose: 'sit', lean: -0.5, face: { eyes: 'closed', mouth: 'open' }, propFront: (c, h) => { const [hx, hy] = h.front; rrect(c, hx - 16, hy - 50, 32, 50, 4, '#ff9b3d'); line(c, [hx + 6, hy - 50], [hx + 16, hy - 80], { w: 4 }); } }, o.t);
  guy(ctx, 'woman', 950, 680, 0.66, { facing: -1, pose: 'hold', face: { mouth: 'open' }, propFront: (c, h) => { const [hx, hy] = h.front; ell(c, hx, hy - 10, 60, 14, '#ffffff', 0, { stroke: INK }); } }, o.t);
  pop(ctx, u, o.b(0.55), 520, 200, c => title(c, '30万円でお金持ち！', 0, 0, { size: 84 }));
});
add((ctx, u, o) => { // 27
  dotsBg(ctx, '#2f3b5c', '#3a4870', u);
  guy(ctx, 'takeru', 960, 560, 0.9, { pose: 'think', face: { eyes: 'sly', mouth: 'smirk' } }, o.t);
  pop(ctx, u, 0.15, W / 2, 140, c => title(c, 'すると…？', 0, 0, { size: 120, color: '#ffffff' }));
  for (let i = 0; i < 2; i++) pop(ctx, u, 0.5 + i * 0.25, [700, 1220][i], [330, 300][i], c => text(c, '？', 0, 0, { size: 120, color: '#ffde4a', outline: INK, ow: 12 }));
});
add((ctx, u, o) => { // 28
  worldMap(ctx, {}, u);
  const routes = [[CITY.tokyo, CITY.sea], [CITY.ny, CITY.sam], [CITY.london, CITY.afr], [CITY.tokyo, CITY.ind], [CITY.ny, CITY.afr]];
  routes.forEach(([a, b], i) => { const k = ease(prog(u, 0.2 + i * 0.35, 1.8 + i * 0.35)); if (k <= 0) return; const pa = MP(...a), pb = MP(...b); const p = arc(ctx, pa, pb, k, 140); const p2 = arc(ctx, pa, pb, Math.max(0, k - 0.02), 140); plane(ctx, p[0], p[1], Math.atan2(p[1] - p2[1], p[0] - p2[0]) || 0, 0.8); });
  pop(ctx, u, o.b(0.45), W / 2, 75, c => title(c, '人の大移動', 0, 0, { size: 96 }));
}, { flash: true });
add((ctx, u, o) => { // 29
  flatBg(ctx, '#e9eef5'); { const g = ctx.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#8fd0f2'); g.addColorStop(1, '#e6f6fd'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 760); } cloud(ctx, 1350 + (u * 20) % 300, 140, 0.9); plane(ctx, 300 + u * 60, 450 - u * 12, -0.2, 1.6); flatRect(ctx, 0, 600, W, 160, '#a0a6b0'); for (let i = 0; i <= 8; i++) rrect(ctx, i * 240 - 10, 0, 20, 760, 2, '#5d6475'); rrect(ctx, 0, 0, W, 40, 0, '#5d6475'); flatRect(ctx, 0, 760, W, 320, '#d4d8e0'); for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) rrect(ctx, c * 170 - (r % 2) * 85, 770 + r * 80, 170, 80, 0, null, { w: 2, stroke: '#b4bac6' }); line(ctx, [0, 760], [W, 760]);
  rrect(ctx, 200, 90, 900, 240, 10, '#2b2a29'); text(ctx, '出発  DEPARTURES', 650, 140, { size: 40, color: '#ffde4a', outline: null }); for (let i = 0; i < 3; i++) text(ctx, ['南の国 ✈ 満席', '南の国 ✈ 満席', '南の国 ✈ 満席'][i], 650, 200 + i * 45, { size: 36, color: '#ffffff', outline: null });
  const ws = ['man', 'woman', 'clerk', 'elder', 'soccer', 'boss', 'nurse', 'takeru', 'farmer'];
  ws.forEach((w, i) => { const x = 1500 - i * 150 + ((u * 25) % 150); guy(ctx, w, x, 650, 0.58, { facing: 1, pose: walkPose(o.t * 5 + i, 0.25), face: { mouth: 'line' }, propFront: (c, h) => { const [hx, hy] = h.front; rrect(c, hx - 30, hy, 60, 80, 8, ['#e0493b', '#4f7cc9', '#ffd23f'][i % 3]); } }, o.t); });
  pop(ctx, u, o.b(0.5), 1500, 260, c => { rrect(c, -260, -170, 520, 340, 16, '#ffffff', { w: 6 }); text(c, '引っ越し先の家賃', 0, -120, { size: 40, color: INK, outline: null }); const k = clamp((u - o.b(0.5)) / 2); for (let i = 0; i < 4; i++) { const hh = 30 + i * 40 * (0.3 + k); rrect(c, -180 + i * 100, 130 - hh, 70, hh, 4, i === 3 ? '#e0493b' : '#ffb18a'); } });
});
add((ctx, u, o) => { // 30
  const k = ease(prog(u, 0.3, o.end * 0.8)); const mix = (a, b) => { const pa = a.match(/\w\w/g).map(h => parseInt(h, 16)), pb = b.match(/\w\w/g).map(h => parseInt(h, 16)); return '#' + pa.map((v, i) => Math.round(lerp(v, pb[i], k)).toString(16).padStart(2, '0')).join(''); };
  const hi = mix('ef7a6a', 'f5c26a'), lo = mix('7fcf8a', 'f5c26a'); worldMap(ctx, { na: hi, uk: hi, jp: hi, au: hi, nz: hi, gl: hi, sa: lo, af: lo, bor: lo, mad: lo, eura: mix('f2a86a', 'f5c26a') }, u);
  pop(ctx, u, o.b(0.55), W / 2, 75, c => title(c, '物価がならされていく', 0, 0, { size: 84 }));
});

// ============ 31-36 ten years ============
add((ctx, u, o) => { // 31
  street(ctx, u, { night: true }); ctx.fillStyle = 'rgba(40,40,60,0.35)'; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = 0.9; cloud(ctx, ((i * 520 + u * 30) % 2300) - 200, 150 + (i % 2) * 60, 1.6); ctx.restore(); }
  ctx.fillStyle = 'rgba(90,95,120,0.55)'; ctx.fillRect(0, 0, W, 330);
  if (Math.floor(u * 2) % 5 === 0 && u > 1) poly(ctx, [[1200, 120], [1150, 260], [1200, 260], [1140, 420], [1260, 220], [1210, 220], [1260, 120]], '#ffde4a', { w: 4 });
  calendar(ctx, W / 2, 500, '10年後', lerp(1.8, 1.3, easeOut(prog(u, 0, 0.5))));
}, { flash: true });
add((ctx, u, o) => { // 32
  room(ctx, { wall: '#f2efe6', plant: [1500, 760], picture: [500, 330] }); windowPane(ctx, 1220, 230, 260, 260, { night: true }); ctx.fillStyle = 'rgba(30,40,80,0.18)'; ctx.fillRect(0, 0, W, H); { const g = ctx.createRadialGradient(800, 620, 20, 800, 620, 420); g.addColorStop(0, 'rgba(255,240,180,0.45)'); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.fillRect(380, 200, 840, 840); } clock(ctx, 820, 250, u);
  desk(ctx, 520, 680, 560); const st = 4 + Math.floor(prog(u, 0, o.b(0.4)) * 8); for (let i = 0; i < st; i++) rrect(ctx, 560 + (i % 2) * 6, 650 - i * 26, 170, 26, 3, ['#6f8fc6', '#d9a54a', '#86b07a', '#c86b5a'][i % 4], { w: 3 });
  guy(ctx, 'takeru', 900, 560, 0.82, { pose: 'think', face: { eyes: 'closed', mouth: 'line', brows: 0.6, sweat: true } }, o.t);
  const icons = [['医者', 'misakiCoat'], ['パイロット', { ...CAST.driver, top: '#2f3f66', hair: L.cap('#2f3f66') }], ['エンジニア', 'worker'], ['職人', 'farmer']];
  const cx = [1250, 1530, 1250, 1530], cy = [560, 560, 860, 860];
  icons.forEach(([lab, who], i) => { const k = easeBack(prog(u, o.b(0.42 + i * 0.12), o.b(0.42 + i * 0.12) + 0.35)); if (k <= 0) return; ctx.save(); ctx.translate(cx[i], cy[i] - 120); ctx.scale(k, k); circ(ctx, 0, 0, 120, '#ffffff', { w: 6 }); ctx.beginPath(); ctx.arc(0, 0, 116, 0, 7); ctx.clip(); guy(ctx, who, 0, 150, 0.6, { pose: 'stand' }, o.t); ctx.restore(); if (k > 0.5) text(ctx, lab, cx[i], cy[i] + 30, { size: 40 }); });
  pop(ctx, u, o.b(0.05), 500, 140, c => title(c, '何年も勉強が必要', 0, 0, { size: 76 }));
});
add((ctx, u, o) => { // 33
  dotsBg(ctx, '#eef4fb', '#dde9f6', u);
  const ox = 360, oy = 840; line(ctx, [ox, oy], [ox + 1200, oy], { w: 6 }); line(ctx, [ox, oy], [ox, oy - 640], { w: 6 });
  const k = ease(prog(u, 0.3, o.end * 0.85));
  for (let i = 0; i < 5; i++) { const hh = (i + 1) * 110 * clamp(k * 5 - i); if (hh > 0) rrect(ctx, ox + 60 + i * 220, oy - hh, 130, hh, 4, '#6fa8dc'); }
  const g = clamp(k * 1.2); poly(ctx, [[ox + 30, oy - 140], [ox + 30 + 1120 * g, oy - 140]], null, { close: false, w: 12, stroke: '#e0493b' });
  text(ctx, '努力', ox + 1260, oy - 560, { size: 56, color: '#6fa8dc' }); text(ctx, '給料', ox + 1260, oy - 140, { size: 56, color: '#e0493b' });
  envelope(ctx, ox + 30 + 1120 * g, oy - 200, 0.7);
  pop(ctx, u, o.b(0.55), W / 2, 110, c => title(c, '努力しても同じ？', 0, 0, { size: 86 }));
});
add((ctx, u, o) => { // 34
  room(ctx, { wall: '#f6f0e4', rug: [860, 900, 760, '#e9b872'], picture: [420, 330], plant: [1520, 760] }); windowPane(ctx, 1200, 240, 280, 260);
  rrect(ctx, 540, 600, 640, 140, 30, '#7f9fd0'); rrect(ctx, 520, 520, 80, 220, 30, '#7f9fd0'); rrect(ctx, 1120, 520, 80, 220, 30, '#7f9fd0'); // sofa
  guy(ctx, 'takeru', 860, 450, 0.82, { pose: 'sit', lean: -0.25, face: { eyes: 'closed', mouth: 'smirk' } }, o.t);
  const k = prog(u, 0.3, 1.4); if (k < 1) { ctx.save(); ctx.translate(lerp(980, 1500, k), 400 - Math.sin(k * Math.PI) * 300); ctx.rotate(k * 9); rrect(ctx, -50, -35, 100, 70, 4, '#c86b5a'); ctx.restore(); } else rrect(ctx, 1450, 860, 100, 40, 4, '#c86b5a');
  pop(ctx, u, 0.4, 560, 210, c => thought(c, 0, 0, 640, 220, 160, 220, 'わざわざ難しい\n勉強しなくても…', 44));
});
add((ctx, u, o) => { // 35
  bgHospital(ctx, 0, 0, W, H); flatRect(ctx, 0, 0, W, 60, '#ffffff');
  rrect(ctx, 200, 508, 900, 36, 6, '#5fb8a6'); rrect(ctx, 230, 544, 24, 190, 4, '#4a9a8a'); rrect(ctx, 1050, 544, 24, 190, 4, '#4a9a8a'); // bench
  ['elder', 'woman', 'man', 'elder', 'clerk'].forEach((w, i) => guy(ctx, w, 280 + i * 180, 500, 0.56, { pose: 'sit', face: { mouth: 'line', brows: 0.6, sweat: i % 2 === 0 } }, o.t));
  desk(ctx, 1260, 640, 460); rrect(ctx, 1400, 520, 180, 120, 6, '#ffffff');
  stamp(ctx, 1490, 400, '医師不足', prog(u, o.b(0.6), o.b(0.6) + 0.3), '#e0493b', 64);
  pop(ctx, u, o.b(0.3), 620, 220, c => { rrect(c, -260, -70, 520, 140, 14, '#ffffff', { w: 6 }); text(c, '待ち時間 8時間', 0, 2, { size: 52, color: '#e0493b', outline: null }); });
});
add((ctx, u, o) => { // 36
  flatBg(ctx, '#46506e', '#353d58'); for (let r = 0; r < 12; r++) for (let c = 0; c < 20; c++) rrect(ctx, c * 100, r * 60, 100, 60, 0, null, { w: 2, stroke: 'rgba(255,255,255,0.08)' }); for (const sx of [260, 1260]) { rrect(ctx, sx, 230, 400, 20, 3, '#8a8f9c'); for (let i = 0; i < 6; i++) rrect(ctx, sx + 20 + i * 62, 170, 40, 60, 4, 'rgba(200,220,240,0.5)', { w: 3 }); } rrect(ctx, 0, 640, W, 440, 0, '#2c3248', { stroke: null }); rrect(ctx, 160, 600, 1600, 40, 6, '#8a8f9c');
  for (let i = 0; i < 4; i++) { const x = 360 + i * 380; poly(ctx, [[x - 40, 460], [x + 40, 460], [x + 40, 520], [x + 90, 600], [x - 90, 600], [x - 40, 520]], '#cfe7f5'); flatRect(ctx, x - 70, 570, 140, 28, ['#7fbf5a', '#c58ad6', '#6fa8dc', '#ffb18a'][i]); }
  ctx.save(); ctx.globalAlpha = 0.6; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(1700, 0, 80 + i * 40, Math.PI * 0.5, Math.PI); ctx.lineWidth = 3; ctx.strokeStyle = '#c9ced8'; ctx.stroke(); } ctx.restore();
  // dim lightbulb
  line(ctx, [960, 0], [960, 140], { w: 4 }); circ(ctx, 960, 200, 60, '#8a8f9c'); rrect(ctx, 935, 250, 50, 40, 6, '#5d6475');
  const k = prog(u, o.b(0.2), o.b(0.2) + 0.3); stamp(ctx, 520, 820, '新しい薬', k, '#9a9fb0', 54, -0.05); stamp(ctx, 1400, 820, '新しい技術', prog(u, o.b(0.4), o.b(0.4) + 0.3), '#9a9fb0', 54, 0.05);
  for (const [x, t0] of [[520, 0.55], [1400, 0.62]]) { const kk = prog(u, o.b(t0), o.b(t0) + 0.25); if (kk > 0) { line(ctx, [x - 160, 740], [lerp(x - 160, x + 160, kk), lerp(740, 900, kk)], { color: '#e0493b', w: 16 }); line(ctx, [x + 160, 740], [lerp(x + 160, x - 160, kk), lerp(740, 900, kk)], { color: '#e0493b', w: 16 }); } }
});

// ============ 37-41 reality ============
add((ctx, u, o) => { // 37
  dotsBg(ctx, '#f6e6c4', '#ecd6a8', u);
  pop(ctx, u, 0.1, W / 2, 470, c => { rrect(c, -520, -260, 1040, 520, 20, '#a8754a'); rrect(c, -490, -235, 490, 470, 6, '#fbf4e2'); rrect(c, 0, -235, 490, 470, 6, '#fbf4e2'); for (let i = 0; i < 6; i++) { line(c, [-440, -150 + i * 60], [-60, -150 + i * 60], { w: 5, color: '#c9b48a' }); line(c, [60, -150 + i * 60], [440, -150 + i * 60], { w: 5, color: '#c9b48a' }); } });
  pop(ctx, u, 0.5, W / 2, 140, c => title(c, '実は…現実の話', 0, 0, { size: 110 }));
}, { flash: true });
add((ctx, u, o) => { // 38
  // sepia: snowy factory
  flatBg(ctx, '#d9cbb0', '#e9dfcc'); for (let i = 0; i < 40; i++) { const x = (i * 211) % W, y = ((u * 60 + i * 97) % H); circ(ctx, x, y, 5, '#ffffff', { stroke: null }); }
  for (let i = 0; i < 3; i++) { rrect(ctx, 300 + i * 120, 150, 60, 280, 2, '#8a7a62'); for (let j = 0; j < 3; j++) circ(ctx, 330 + i * 120 + Math.sin(u + j) * 20, 120 - j * 50 - (u * 20) % 50, 30 + j * 8, '#c9bca5', { stroke: null }); }
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 8; i++) { const h = 180 + (i * 53) % 120; flatRect(ctx, 1100 + i * 110, 780 - h, 100, h, '#b8a88e'); } ctx.restore(); for (let i = 0; i < 6; i++) rrect(ctx, 1150 + i * 130, 760, 60, 24, 10, '#ffffff', { w: 3 });
  rrect(ctx, 200, 400, 900, 380, 4, '#a8987e'); for (let i = 0; i < 10; i++) line(ctx, [200, 440 + i * 34], [1100, 440 + i * 34], { color: 'rgba(90,75,55,0.25)', w: 2 }); rrect(ctx, 560, 640, 180, 140, 4, '#7a6a52'); line(ctx, [650, 640], [650, 780], { w: 3 }); poly(ctx, [[200, 400], [350, 320], [500, 400], [650, 320], [800, 400], [950, 320], [1100, 400]], '#8a7a62'); for (let i = 0; i < 5; i++) rrect(ctx, 260 + i * 170, 520, 100, 120, 3, '#d9cbb0');
  flatRect(ctx, 0, 780, W, 300, '#efe8da'); line(ctx, [0, 780], [W, 780]);
  ['man', 'worker', 'man'].forEach((w, i) => guy(ctx, { ...CAST[w], top: ['#8a7a62', '#a8987e', '#7a6a52'][i], bottom: '#6a5f55' }, 1260 + i * 200, 640, 0.66, { facing: -1, pose: 'slump', face: { eyes: 'closed', mouth: 'line', brows: 0.6 } }, o.t));
  pop(ctx, u, o.b(0.05), 1500, 140, c => title(c, '旧ソ連', 0, 0, { size: 100, color: '#ffffff' }));
  pop(ctx, u, o.b(0.6), 1500, 300, c => thought(c, 0, 0, 440, 150, -140, 170, 'やる気が出ない…', 42));
});
add((ctx, u, o) => { // 39
  dotsBg(ctx, '#eef6e8', '#dcedd2', u);
  for (let i = 0; i < 4; i++) { const k = easeBack(prog(u, o.b(0.2) + i * 0.3, o.b(0.2) + i * 0.3 + 0.4)); const hh = (i + 1) * 105 * k; if (hh > 0) { rrect(ctx, 500 + i * 260, 860 - hh, 200, hh, 6, ['#a9d88a', '#7fcf8a', '#5fb45a', '#3f9a4a'][i]); } }
  ['farmer', 'worker', 'misakiCoat', 'boss'].forEach((w, i) => { const k = prog(u, o.b(0.2) + i * 0.3 + 0.3, o.b(0.2) + i * 0.3 + 0.6); if (k > 0) guy(ctx, w, 600 + i * 260, 860 - (i + 1) * 105 - 105, 0.45, { pose: 'wave', face: { mouth: 'open' } }, o.t); });
  pop(ctx, u, o.b(0.0), 330, 260, c => { rrect(c, -220, -110, 440, 220, 16, '#ffffff', { w: 6 }); text(c, '技術・成果で', 0, -35, { size: 46, color: INK, outline: null }); text(c, '差をつける', 0, 40, { size: 56, color: '#e0493b', outline: null }); });
});
add((ctx, u, o) => { // 40
  sky(ctx, u, '#a9dcf5', '#f0faff', 520); clouds(ctx, u, [90, 150, 60]); flatRect(ctx, 0, 520, W, 560, '#c9e29a'); for (let i = 0; i < 8; i++) poly(ctx, [[0, 560 + i * 70], [W, 540 + i * 70]], null, { close: false, w: 4, stroke: '#a9c97a' });
  poly(ctx, [[0, 520], [300, 400], [620, 520]], '#a9d88a', { w: 4 }); poly(ctx, [[500, 520], [900, 360], [1300, 520]], '#9bcf7c', { w: 4 }); for (let r = 0; r < 5; r++) for (let c = 0; c < 22; c++) ell(ctx, c * 90 + (r % 2) * 45, 700 + r * 70, 20, 12, '#5fae5a', 0, { stroke: INK, w: 3 }); for (let i = 0; i < 20; i++) { rrect(ctx, i * 100, 600, 10, 60, 2, '#b88a5a', { w: 3 }); } line(ctx, [0, 615], [W, 615], { w: 4, color: '#8a5a3c' }); line(ctx, [0, 640], [W, 640], { w: 4, color: '#8a5a3c' }); tree(ctx, 1080, 560, 0.8); tree(ctx, 1830, 560, 0.9);
  rrect(ctx, 1150, 280, 560, 300, 6, '#f6e3c0'); poly(ctx, [[1120, 290], [1430, 170], [1740, 290]], '#c86b5a'); rrect(ctx, 1380, 440, 100, 140, 4, '#a8754a'); sign(ctx, 1430, 360, 300, 66, 'みんなの食堂', { size: 38 });
  ['farmer', 'farmer', 'woman', 'man'].forEach((w, i) => guy(ctx, w, 240 + i * 210, 610 + (i % 2) * 30, 0.6, { facing: 1, pose: i % 2 ? 'hold' : 'stand', face: { mouth: 'line' } }, o.t));
  pop(ctx, u, o.b(0.05), 620, 140, c => title(c, 'キブツ（共同農場）', 0, 0, { size: 80, color: '#ffffff' }));
  pop(ctx, u, o.b(0.45), 1430, 760, c => { rrect(c, -300, -80, 600, 160, 16, '#ffffff', { w: 6 }); text(c, 'みんな同じ収入', 0, 0, { size: 56, color: INK, outline: null }); if (u > o.b(0.75)) { line(c, [-260, 0], [260, 0], { w: 10, color: '#e0493b' }); } });
  stamp(ctx, 1600, 650, '見直し', prog(u, o.b(0.78), o.b(0.78) + 0.3), '#e0493b', 60, 0.12);
});
add((ctx, u, o) => { // 41
  dotsBg(ctx, '#eef0f6', '#dfe3ee', u);
  const jam = u > o.b(0.5); const rot = jam ? Math.sin(u * 40) * 0.02 : u * 0.8;
  gear(ctx, 760, 480, 180, rot, '#6fa8dc'); gear(ctx, 1110, 430, 130, -rot * 1.4, '#ffb18a'); gear(ctx, 1080, 700, 100, rot * 1.8, '#a9d88a');
  if (jam) { stamp(ctx, 960, 480, 'ギシギシ…', prog(u, o.b(0.5), o.b(0.5) + 0.3), '#5d6475', 60); }
  pop(ctx, u, o.b(0.6), W / 2, 110, c => title(c, 'うまく回すのは難しい', 0, 0, { size: 80 }));
});

// ============ 42-47 wrap-up ============
add((ctx, u, o) => { // 42
  dotsBg(ctx, '#fdf3dc', '#f8e6bd', u);
  const tilt = lerp(0, 0.35, ease(prog(u, 0.4, 1.4)));
  scale(ctx, W / 2, 330, tilt, null, null, (c, x, y) => coins(c, x, y - 20, 2), (c, x, y) => coins(c, x, y - 20, 12));
  pop(ctx, u, 0.1, W / 2, 110, c => title(c, 'でも…', 0, 0, { size: 110, color: '#ffffff' }));
  pop(ctx, u, o.b(0.5), 330, 500, c => text(c, '今の差は\n全部正しい？'.split('\n')[0], 0, -40, { size: 60 }));
  pop(ctx, u, o.b(0.5), 330, 560, c => text(c, '全部正しい？', 0, 40, { size: 60, color: '#ffde4a' }));
});
add((ctx, u, o) => { // 43
  dotsBg(ctx, '#fdf3dc', '#f8e4b8', u);
  if (panel(ctx, 80, 130, 760, 640, (c, x, y, w, h) => { flatRect(c, x, y, w, h, '#fbe8ef'); flatRect(c, x, y + h * 0.75, w, h * 0.25, '#d8b48e'); circ(c, x + 520, y + 470, 50, null, { w: 7 }); rrect(c, x + 470, y + 340, 100, 100, 6, '#6fa8dc'); }, easeBack(prog(u, o.b(0.0), o.b(0.0) + 0.35)))) {
    guy(ctx, 'nurse', 300, 460, 0.7, { pose: 'slump', face: { mouth: 'line', brows: 0.7, sweat: true } }, o.t); coins(ctx, 300, 750, 1); panelEnd(ctx, 80, 130, 760, 640); text(ctx, '大切なのに給料が低い', 460, 80, { size: 50 }); }
  if (panel(ctx, 1080, 130, 760, 640, (c, x, y, w, h) => { flatRect(c, x, y, w, h, '#e3e6ee'); flatRect(c, x, y + h * 0.75, w, h * 0.25, '#9a9fb0'); }, easeBack(prog(u, o.b(0.5), o.b(0.5) + 0.35)))) {
    coins(ctx, 1700, 720, 18); coins(ctx, 1620, 730, 12); guy(ctx, 'boss', 1520, 470, 0.62, { facing: -1, pose: 'stand', face: { eyes: 'sly', mouth: 'smirk' } }, o.t); guy(ctx, 'man', 1230, 470, 0.62, { pose: 'slump', face: { mouth: 'line', brows: 0.8, sweat: true } }, o.t); coins(ctx, 1230, 740, 1); panelEnd(ctx, 1080, 130, 760, 640); text(ctx, '差が大きすぎて苦しい', 1460, 80, { size: 50 }); }
});
add((ctx, u, o) => { // 44
  const g = ctx.createLinearGradient(0, 0, 0, 700); g.addColorStop(0, '#f6a35a'); g.addColorStop(1, '#ffe0a0'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, 700);
  circ(ctx, W / 2, 640, 150, '#ffcf5a', { stroke: null }); skyline(ctx, 700, { scale: 0.7 }); ctx.fillStyle = 'rgba(240,120,60,0.25)'; ctx.fillRect(0, 0, W, 700); flatRect(ctx, 0, 700, W, 380, '#d9a070'); line(ctx, [0, 700], [W, 700]);
  stage(ctx, o, [['worker', 560, 560, 0.72, { pose: 'stand', face: { eyes: 'closed', mouth: 'open' } }], ['nurse', 820, 560, 0.72, { pose: 'stand', face: { eyes: 'closed', mouth: 'open' } }],
    ['takeru', 1200, 560, 0.72, { facing: -1, pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }], ['woman', 1440, 560, 0.72, { facing: -1, pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }]]);
  for (let i = 0; i < 5; i++) { const k = (u * 0.35 + i / 5) % 1; heart(ctx, 700 + i * 100 + Math.sin(u * 2 + i) * 30, 400 - k * 300, 0.8, '#f06a7a'); }
  pop(ctx, u, o.b(0.45), 1330, 270, c => bubble(c, 0, 0, 420, 140, -100, 150, 'ありがとう！', 54));
  pop(ctx, u, o.b(0.7), W / 2, 110, c => title(c, '給料の差 ＝ お礼？', 0, 0, { size: 96, color: '#ffffff' }));
});
add((ctx, u, o) => { // 45
  dotsBg(ctx, '#eef6e8', '#dcedd2', u);
  const tilt = lerp(0.35, 0.12, ease(prog(u, 0.5, 1.8)));
  scale(ctx, W / 2, 330, tilt, null, null, (c, x, y) => coins(c, x, y - 20, 3), (c, x, y) => coins(c, x, y - 20, 6));
  pop(ctx, u, o.b(0.05), W / 2, 110, c => title(c, '差をゼロに？', 0, 0, { size: 86, color: '#ffffff' }));
  pop(ctx, u, o.b(0.55), W / 2, 850, c => { rrect(c, -360, -80, 720, 160, 20, '#ffffff', { w: 7 }); text(c, '納得できる差 ✓', 0, 0, { size: 64, color: '#3f9a4a', outline: null }); });
});
add((ctx, u, o) => { // 46
  dotsBg(ctx, '#fff2c9', '#ffe49a', u);
  guy(ctx, 'takeru', 960, 530, 0.9, { pose: 'point', face: { eyes: 'dot', mouth: 'open' } }, o.t);
  const jobs = [['医者', 'misakiCoat'], ['工事', 'worker'], ['コンビニ', 'clerk'], ['サッカー', 'soccer'], ['農家', 'farmer'], ['介護', 'nurse']];
  jobs.forEach(([lab, who], i) => { const x = [330, 330, 330, 1590, 1590, 1590][i], y = [230, 500, 770, 230, 500, 770][i]; const k = easeBack(prog(u, o.b(0.3) + i * 0.12, o.b(0.3) + i * 0.12 + 0.35)); if (k <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(k, k); circ(ctx, 0, 0, 105, '#ffffff', { w: 6 }); ctx.beginPath(); ctx.arc(0, 0, 101, 0, 7); ctx.clip(); guy(ctx, who, 0, 140, 0.55, { pose: 'stand' }, o.t); ctx.restore(); text(ctx, lab, x + (x < 960 ? 170 : -170), y, { size: 46 }); });
  pop(ctx, u, o.b(0.0), W / 2, 90, c => title(c, 'あなたなら、どの仕事を選ぶ？', 0, 0, { size: 78 }));
});
add((ctx, u, o) => { // 47
  street(ctx, u); confetti(ctx, u, 30, 9);
  stage(ctx, o, [['takeru', 760, 700, 0.8, { pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }], ['misaki', 1160, 700, 0.8, { facing: -1, pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }]]);
  pop(ctx, u, 0.2, W / 2, 250, c => { rrect(c, -480, -110, 960, 220, 40, '#ffffff', { w: 7 }); poly(c, [[-40, 100], [-80, 170], [40, 104]], '#ffffff'); c.fillStyle = '#ffffff'; c.fillRect(-60, 96, 110, 14); text(c, 'コメントで教えてね！', 0, 2, { size: 72, color: INK, outline: null }); });
}, { zoom: false });

export const scenes = S;
