// もしもサンタクロースが本当にいたら — クイズ型, 33 scenes. 夜空の紺 + 赤/緑/金。
import * as L from './lib2.mjs';
const { W, H, INK, poly, line, circ, ell, rrect, text, clamp, lerp, ease, easeOut, easeBack, prog, guy, pop, bubble, thought, arrow, dotsBg, flatBg, hairShort, cap } = L;
function beat(o, f) { return o.line.start + f * (o.line.end - o.line.start) - (o.t - o.u); }
const S = [];
const add = (draw, extra = {}) => S.push({ draw: (ctx, u, o) => { o.u = u; o.b = f => beat(o, f); draw(ctx, u, o); }, ...extra });
const RED = '#d63a3a', GREEN = '#2f8f5b', GOLD = '#ffcf3f', NAVY = '#14213d', NAVY2 = '#22345e', SNOW = '#f4f8ff', BROWN = '#8a5a3c', BLUE = '#4f7cc9';

// ---------- characters ----------
const R0 = 66;
const santaHair = (ctx, fr, r) => {
  poly(ctx, [fr(-R0 * 0.35, R0 * 0.05), fr(R0 * 0.2, R0 * 0.3), fr(R0 * 0.95, R0 * 0.18), fr(R0 * 0.92, R0 * 0.75), fr(R0 * 0.45, R0 * 1.4), fr(-R0 * 0.15, R0 * 0.95)], SNOW);
  poly(ctx, [fr(-R0 * 1.0, -R0 * 0.35), fr(R0 * 0.95, -R0 * 0.45), fr(R0 * 0.2, -R0 * 1.25), fr(-R0 * 0.75, -R0 * 1.55)], RED);
  poly(ctx, [fr(-R0 * 1.08, -R0 * 0.18), fr(R0 * 1.02, -R0 * 0.28), fr(R0 * 1.0, -R0 * 0.58), fr(-R0 * 1.06, -R0 * 0.5)], SNOW);
  const p = fr(-R0 * 0.8, -R0 * 1.6); circ(ctx, p[0], p[1], r * 0.24, SNOW);
};
const SANTA = { top: RED, bottom: RED, hair: santaHair, collar: SNOW };
const KID1 = { top: '#ffb84a', bottom: '#4a6fa8', hair: hairShort('#3a2a1e') };
const KID2 = { top: '#9ad17a', bottom: '#c58ad6', hair: L.hairBob('#5a3a26') };
const OFFICER = { top: '#5b6b3a', bottom: '#4a5530', hair: cap('#5b6b3a'), collar: '#e8e2c8' };

// ---------- props ----------
function stamp(ctx, x, y, label, k, col = RED, size = 54, rot = -0.12) { if (k <= 0) return; if (k < 0.35) L.cue('stamp', 0.0001 + (globalThis.__U - k * 0.3)); const s = lerp(1.8, 1, easeOut(k)); ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.font = `700 ${size}px ZenMaru`; const w = ctx.measureText(label).width + 60; rrect(ctx, -w / 2, -size * 0.75, w, size * 1.5, 10, 'rgba(255,255,255,0.93)', { stroke: col, w: 7 }); text(ctx, label, 0, 2, { size, color: col, outline: null }); ctx.restore(); }
const rnd = i => { const r = Math.sin(i * 127.1 + 311.7) * 43758.5453; return r - Math.floor(r); };
function stars(ctx, u, n = 70) { for (let i = 0; i < n; i++) { const x = rnd(i) * W, y = rnd(i + 99) * 640, a = 0.4 + 0.6 * Math.abs(Math.sin(u * 1.5 + i)); ctx.globalAlpha = a; circ(ctx, x, y, 2 + (i % 3), '#fff8d0', { stroke: null }); } ctx.globalAlpha = 1; }
function snow(ctx, u, n = 70, alpha = 0.9) { ctx.save(); ctx.globalAlpha = alpha; for (let i = 0; i < n; i++) { const x = (rnd(i + 7) * W + Math.sin(u + i) * 30) % W, y = (rnd(i + 3) * H + u * (40 + (i % 5) * 15)) % (H + 20) - 10; circ(ctx, x, y, 3 + (i % 4), '#ffffff', { stroke: null }); } ctx.restore(); }
function night(ctx, u, { moon = true, top = NAVY, bot = NAVY2 } = {}) { flatBg(ctx, top, bot); stars(ctx, u); if (moon) { circ(ctx, 1640, 180, 90, '#fff3c4', { stroke: null }); circ(ctx, 1675, 160, 80, top, { stroke: null }); } }
function house(ctx, x, y, s = 1, col = '#e9d8c4', lit = true, roof = '#8b3a3a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, 70, -250, 46, 90, 4, '#9c6a50'); rrect(ctx, -120, -170, 240, 170, 4, col); poly(ctx, [[-150, -165], [0, -280], [150, -165]], roof); poly(ctx, [[-150, -165], [0, -280], [150, -165], [140, -150], [0, -262], [-140, -150]], SNOW, { w: 3 }); rrect(ctx, -90, -130, 70, 60, 4, lit ? '#ffe27a' : '#55607a', { w: 4 }); rrect(ctx, 30, -100, 60, 100, 4, BROWN); ctx.restore(); }
function town(ctx, u, base = 900, s = 0.8) { ctx.fillStyle = '#e8eef8'; ctx.fillRect(0, base, W, H - base); for (let i = 0; i < 8; i++) house(ctx, 120 + i * 245, base + 10, s * (0.85 + (i % 3) * 0.1), ['#e9d8c4', '#d7e3f0', '#f3e1b8', '#e6d3ea'][i % 4], (i + Math.floor(u * 2)) % 3 !== 0, [RED, GREEN, '#5a6aa0', '#8b3a3a'][i % 4]); }
function gift(ctx, x, y, s = 1, col = RED, rib = GOLD) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -40, -40, 80, 80, 6, col); rrect(ctx, -8, -40, 16, 80, 0, rib, { stroke: null }); rrect(ctx, -40, -8, 80, 16, 0, rib, { stroke: null }); rrect(ctx, -40, -40, 80, 80, 6, null); ell(ctx, -14, -48, 16, 10, rib, -0.4, { stroke: INK, w: 3 }); ell(ctx, 14, -48, 16, 10, rib, 0.4, { stroke: INK, w: 3 }); ctx.restore(); }
function sleigh(ctx, x, y, s = 1, load = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (load > 0) { const r = 70 + load * 60; circ(ctx, -30, -60 - r * 0.5, r, '#b48a5a'); line(ctx, [-30 - r * 0.3, -60 - r * 1.3], [-30 + r * 0.3, -60 - r * 1.3], { w: 6 }); for (let i = 0; i < Math.round(load * 4); i++) gift(ctx, -100 + i * 50, -60 - r * 1.1 - (i % 2) * 30, 0.6, [GREEN, BLUE, RED, GOLD][i % 4], i % 2 ? RED : GOLD); }
  poly(ctx, [[-170, -110], [110, -110], [150, -40], [130, 10], [-150, 10], [-190, -60]], RED); rrect(ctx, -140, -70, 230, 18, 6, GOLD, { stroke: null });
  line(ctx, [-130, 10], [-130, 40], { w: 7 }); line(ctx, [80, 10], [80, 40], { w: 7 }); ctx.beginPath(); ctx.moveTo(-200, 40); ctx.lineTo(160, 40); ctx.quadraticCurveTo(220, 40, 210, -10); ctx.lineWidth = 9; ctx.strokeStyle = GOLD; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
function reindeer(ctx, x, y, s = 1, u = 0, { strain = false, nose = false } = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const g = strain ? 0 : Math.sin(u * 10) * 0.35;
  for (const [lx, ph] of [[-50, 0], [-30, 1.5], [40, 3], [60, 4.5]]) { const a = strain ? (lx < 0 ? 0.5 : 0.6) : Math.sin(u * 10 + ph) * 0.4; line(ctx, [lx, 0], [lx + Math.sin(a) * 70, Math.cos(a) * 70], { w: 12, color: '#7a4a2a' }); }
  ell(ctx, 0, -10, 90, 45, '#a8703e', strain ? 0.15 : g * 0.1, { stroke: INK, w: 5 }); ell(ctx, -20, 5, 50, 22, '#e9d2b0', 0, { stroke: null });
  ctx.save(); ctx.translate(80, -40); ctx.rotate(strain ? 0.35 : -0.15); rrect(ctx, -12, -60, 30, 70, 12, '#a8703e', { w: 5 }); ell(ctx, 20, -70, 40, 26, '#a8703e', 0.2, { stroke: INK, w: 5 });
  circ(ctx, 18, -78, 5, INK, { stroke: null }); circ(ctx, 58, -64, nose ? 12 : 8, nose ? RED : INK, { stroke: null });
  for (const d of [-1, 1]) { line(ctx, [0 + d * 4, -90], [-10 + d * 14, -140], { w: 7, color: '#6b4428' }); line(ctx, [-5 + d * 9, -118], [-30 + d * 10, -130], { w: 6, color: '#6b4428' }); }
  if (strain) { const p = [-20, -100]; ctx.fillStyle = '#9cc9ee'; ctx.beginPath(); ctx.arc(p[0], p[1], 9, 0, 7); ctx.fill(); }
  ctx.restore(); ctx.restore(); }
function globe(ctx, x, y, r, u, nightK = 0) { ctx.save(); circ(ctx, x, y, r, '#4fa3e0', { w: 7 }); ctx.beginPath(); ctx.arc(x, y, r - 4, 0, 7); ctx.clip();
  const o = (u * 40) % (r * 4); for (const [dx, dy, rx, ry] of [[-0.4, -0.3, 0.35, 0.25], [0.3, -0.1, 0.3, 0.45], [-0.2, 0.45, 0.25, 0.2], [0.8, 0.5, 0.2, 0.15], [-1.2, 0.1, 0.3, 0.35]]) for (const k of [0, r * 4]) ell(ctx, x + dx * r + ((o + k) % (r * 4)) - r * 2 + r, y + dy * r, rx * r, ry * r, '#6cc070', 0, { stroke: null });
  if (nightK > 0) { ctx.fillStyle = 'rgba(10,20,50,0.55)'; ctx.fillRect(x - r + (1 - nightK) * 2 * r, y - r, 2 * r, 2 * r); }
  ctx.restore(); circ(ctx, x, y, r, null, { w: 7 }); }
function quizBg(ctx, u, col = '#1d6b47', dot = '#25805a') { dotsBg(ctx, col, dot, u); }
function qCard(ctx, num, q, k = 1, y = 230) { if (k <= 0) return; ctx.save(); ctx.translate(W / 2, y); ctx.scale(k, k);
  ctx.font = '700 70px ZenMaru'; const w = Math.max(1100, ctx.measureText(q).width + 120);
  rrect(ctx, -w / 2, -110, w, 220, 34, '#ffffff', { w: 8 }); rrect(ctx, -w / 2 + 30, -160, 300, 90, 22, RED, { w: 7 }); text(ctx, num, -w / 2 + 180, -114, { size: 58, color: '#fff', outline: null });
  text(ctx, q, 0, 14, { size: 70, color: INK, outline: null }); ctx.restore(); }
function choice(ctx, lbl, val, x, y, k, state = 0) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  const fill = state === 1 ? GOLD : state === -1 ? '#c9ced8' : '#ffffff'; rrect(ctx, -250, -100, 500, 200, 30, fill, { w: 7 });
  circ(ctx, -170, 0, 52, [RED, GREEN, BLUE][('ABC'.indexOf(lbl) + 3) % 3], { w: 6 }); text(ctx, lbl, -170, 3, { size: 64, color: '#fff', outline: null });
  ctx.font = '700 66px ZenMaru'; const tw = ctx.measureText(val).width; text(ctx, val, 50, 4, { size: Math.min(66, 66 * 300 / tw), color: state === -1 ? '#7a808c' : INK, outline: null });
  if (state === 1) { circ(ctx, 200, -90, 50, RED, { w: 6 }); text(ctx, '正解', 200, -88, { size: 34, color: '#fff', outline: null }); }
  ctx.restore(); }
function choices3(ctx, u, o, vals, ans = -1, ts = null) { const xs = [400, 960, 1520]; vals.forEach((v, i) => { const k = ts ? easeBack(prog(u, ts[i], ts[i] + 0.3)) : 1; if (ts) L.cue('pop', ts[i]); choice(ctx, 'ABC'[i], v, xs[i], 640, k, ans < 0 ? 0 : (i === ans ? 1 : -1)); }); }
function host(ctx, o, x = 1720, y = 720, pose = 'point', face = { mouth: 'open' }) { guy(ctx, 'misaki', x, y, 0.62, { facing: -1, pose, face }, o.t); }
function bigNum(ctx, s, x, y, k, size = 150, col = GOLD) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = easeBack(clamp(k)); ctx.scale(sc, sc); text(ctx, s, 0, 0, { size, color: col, outline: INK, ow: 18 }); ctx.restore(); }
function speed(ctx, u, n = 26, col = 'rgba(255,255,255,0.5)') { for (let i = 0; i < n; i++) { const y = 80 + rnd(i + 5) * 760, x = ((rnd(i) * W - u * 2600) % (W + 400) + W + 400) % (W + 400) - 200; line(ctx, [x, y], [x + 160 + (i % 4) * 60, y], { w: 5, color: col }); } }
function shipBox(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly(ctx, [[-170, -30], [170, -30], [140, 30], [-150, 30]], '#3d4f6e'); for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) rrect(ctx, -140 + i * 42, -80 - j * 26, 40, 24, 2, [RED, GOLD, GREEN, BLUE][(i + j) % 4], { w: 2 }); rrect(ctx, 110, -110, 40, 80, 3, '#e8eef8', { w: 3 }); ctx.restore(); }
function phone(ctx, x, y, s = 1, ring = 0) { ctx.save(); ctx.translate(x + Math.sin(ring * 60) * 6 * (ring > 0), y); ctx.scale(s, s); rrect(ctx, -110, -40, 220, 110, 20, '#2b2a3a'); circ(ctx, 0, 15, 42, '#e8e2c8', { w: 4 }); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; circ(ctx, Math.cos(a) * 28, 15 + Math.sin(a) * 28, 6, '#2b2a3a', { stroke: null }); }
  rrect(ctx, -130, -90, 260, 50, 24, '#2b2a3a'); ctx.restore(); if (ring > 0) for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.arc(x, y - 40, 150 + k * 30, -2.4, -0.7); ctx.lineWidth = 6; ctx.strokeStyle = GOLD; ctx.stroke(); } }
function radar(ctx, x, y, r, u, blip = null) { circ(ctx, x, y, r, '#0e3b2a', { w: 8 }); for (const k of [0.33, 0.66]) circ(ctx, x, y, r * k, null, { stroke: '#3fdc8a', w: 3 }); line(ctx, [x - r, y], [x + r, y], { color: '#3fdc8a', w: 3 }); line(ctx, [x, y - r], [x, y + r], { color: '#3fdc8a', w: 3 });
  const a = u * 2.2; ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, r - 6, a - 0.6, a); ctx.closePath(); ctx.fillStyle = 'rgba(63,220,138,0.35)'; ctx.fill(); ctx.restore(); line(ctx, [x, y], [x + Math.cos(a) * (r - 6), y + Math.sin(a) * (r - 6)], { color: '#7dffb0', w: 4 });
  if (blip) { circ(ctx, blip[0], blip[1], 14 + Math.sin(u * 8) * 4, RED, { stroke: '#fff', w: 4 }); } }
function cookie(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(ctx, 0, 30, 110, 26, '#ffffff', 0, { stroke: INK, w: 4 }); circ(ctx, -30, 10, 40, '#d9a35a'); circ(ctx, 35, 5, 40, '#d9a35a'); for (const [a, b] of [[-40, 0], [-20, 20], [30, -5], [45, 18]]) circ(ctx, a, b, 6, '#6b4428', { stroke: null }); ctx.restore(); }
function cross(ctx, x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2); line(ctx, [x - r, y - r], [x - r + 2 * r * clamp(k * 2), y - r + 2 * r * clamp(k * 2)], { color: RED, w: 16 }); if (k > 0.5) line(ctx, [x + r, y - r], [x + r - 2 * r * clamp(k * 2 - 1), y - r + 2 * r * clamp(k * 2 - 1)], { color: RED, w: 16 }); ctx.restore(); }
function tag(ctx, s, x, y, col = RED, size = 54) { ctx.font = `700 ${size}px ZenMaru`; const w = ctx.measureText(s).width + 70; rrect(ctx, x - w / 2, y - size * 0.85, w, size * 1.7, 24, col, { w: 6 }); text(ctx, s, x, y + 2, { size, color: '#fff', outline: null }); }
function src(ctx, s, x, y) { text(ctx, s, x, y, { size: 28, color: '#ffffff', outline: INK, ow: 7 }); }

// ============ 1-4 open ============
add((ctx, u, o) => { // 1 hook: overloaded sleigh at insane speed
  night(ctx, u); speed(ctx, u); town(ctx, u, 880, 0.7);
  const x = lerp(-300, 900, easeOut(prog(u, 0, 1.0))) + Math.sin(u * 30) * 4;
  for (let i = 0; i < 3; i++) reindeer(ctx, x + 330 + i * 0, 440 - i * 0, 0.7, u, { nose: i === 0 }); line(ctx, [x + 120, 420], [x + 300, 440], { w: 4, color: GOLD });
  sleigh(ctx, x, 470, 1.0, 1.6); guy(ctx, SANTA, x - 10, 300, 0.42, { pose: 'shock', face: { eyes: 'shock', mouth: 'wide', sweat: true } }, o.t);
  const n = Math.round(9000 * easeOut(prog(u, 0.4, 2.0)));
  pop(ctx, u, 0.4, 1460, 230, c => { rrect(c, -330, -110, 660, 220, 30, 'rgba(20,20,40,0.8)', { stroke: GOLD, w: 8 }); text(c, '1秒で', -190, -40, { size: 50, color: '#fff', outline: null }); text(c, `${n.toLocaleString()}軒`, 40, 30, { size: 110, color: GOLD, outline: null }); });
  stamp(ctx, 1460, 420, 'ありえない！？', prog(u, 2.0, 2.4), RED, 56, 0.06);
  pop(ctx, u, o.b(0.02), 230, 120, c => tag(c, 'もしも', 0, 0, RED, 60));
}, { zoom: false });
add((ctx, u, o) => { // 2 globe + gifts in one night
  night(ctx, u, { moon: false }); snow(ctx, u, 40, 0.6);
  globe(ctx, W / 2, 520, 300, u, 0.5);
  for (let i = 0; i < 10; i++) { const a = u * 0.9 + i / 10 * 6.28; const k = prog(u, 0.2 + i * 0.12, 0.5 + i * 0.12); if (k <= 0) continue; gift(ctx, W / 2 + Math.cos(a) * 420, 520 + Math.sin(a) * 340, 0.7 * easeBack(k), [RED, GREEN, BLUE, GOLD][i % 4], i % 2 ? GOLD : RED); }
  pop(ctx, u, o.b(0.1), W / 2, 110, c => tag(c, 'イブの一晩で 世界中に配達！', 0, 0, GREEN, 58));
});
add((ctx, u, o) => { // 3 quiz show set
  quizBg(ctx, u, '#a8302f', '#c23b39');
  for (let i = 0; i < 14; i++) { circ(ctx, 80 + i * 135, 70, 16, (Math.floor(u * 4) + i) % 2 ? GOLD : '#fff7d6', { w: 3 }); }
  rrect(ctx, 560, 200, 800, 150, 30, '#ffffff', { w: 8 }); text(ctx, 'サンタは本当にできる？', W / 2, 278, { size: 72, color: RED, outline: null });
  guy(ctx, 'misaki', 560, 650, 0.72, { pose: 'wave', face: { mouth: 'open' } }, o.t);
  guy(ctx, 'takeru', 1360, 650, 0.72, { facing: -1, pose: 'hold', face: { eyes: 'sly', mouth: 'smirk' }, propFront: (c, h) => { rrect(c, h.front[0] - 50, h.front[1] - 90, 100, 130, 12, '#4a5568', { w: 5 }); rrect(c, h.front[0] - 36, h.front[1] - 76, 72, 30, 4, '#bfe8c0', { w: 3 }); } }, o.t);
  pop(ctx, u, o.b(0.55), W / 2, 480, c => tag(c, 'クイズで計算！', 0, 0, GREEN, 66));
});
add((ctx, u, o) => { // 4 think together
  quizBg(ctx, u, '#203a66', '#2a4a80');
  guy(ctx, 'takeru', 640, 640, 0.75, { pose: 'think', face: { eyes: 'sly', mouth: 'line' } }, o.t);
  guy(ctx, 'misaki', 1280, 640, 0.75, { facing: -1, pose: 'think', face: { mouth: 'o' } }, o.t);
  pop(ctx, u, 0.2, 820, 230, c => { thought(c, 0, 0, 220, 150, -130, 170, '？', 90); });
  pop(ctx, u, 0.5, 1100, 230, c => { thought(c, 0, 0, 220, 150, 130, 170, '？', 90); });
  pop(ctx, u, o.b(0.4), W / 2, 880, c => tag(c, 'あなたも考えてね', 0, 0, RED, 56));
});
// ============ Q1 children ============
const Q1 = ['2億人', '20億人', '200億人'];
add((ctx, u, o) => { quizBg(ctx, u); qCard(ctx, '第1問', '世界の子ども(15歳未満)は何人？', easeBack(prog(u, 0.05, 0.4))); host(ctx, o, 1560, 680); for (let i = 0; i < 5; i++) guy(ctx, i % 2 ? KID2 : KID1, 220 + i * 190, 720, 0.45, { pose: i % 2 ? 'wave' : 'cheer', face: { mouth: 'open' }, facing: 1 }, o.t); });
add((ctx, u, o) => { quizBg(ctx, u); qCard(ctx, '第1問', '世界の子ども(15歳未満)は何人？'); choices3(ctx, u, o, Q1, -1, [o.b(0.0), o.b(0.33), o.b(0.68)]); });
add((ctx, u, o) => { quizBg(ctx, u); qCard(ctx, '第1問', '世界の子ども(15歳未満)は何人？'); const k = prog(u, o.b(0.05), o.b(0.15)); choices3(ctx, u, o, Q1, k > 0 ? 1 : -1);
  if (u > o.b(0.5)) { ctx.fillStyle = 'rgba(10,30,20,0.85)'; ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 4; i++) { const kk = easeBack(prog(u, o.b(0.55) + i * 0.1, o.b(0.55) + i * 0.1 + 0.3)); if (kk <= 0) continue; guy(ctx, i === 3 ? KID1 : { top: '#8a90a0', bottom: '#6a7080', hair: hairShort('#4a4a4a') }, 620 + i * 230, 560, 0.55 * kk, { pose: i === 3 ? 'cheer' : 'stand', face: { mouth: i === 3 ? 'wide' : 'line' } }, o.t); }
    pop(ctx, u, o.b(0.75), W / 2, 920, c => tag(c, '4人に1人が子ども', 0, 0, RED, 56)); }
  src(ctx, '国連「世界人口推計2024」', 1650, 1060 - 120); });
add((ctx, u, o) => { // 8 Japan vs world bars
  quizBg(ctx, u, '#203a66', '#2a4a80');
  const k = easeOut(prog(u, 0.2, 1.0));
  rrect(ctx, 260, 260, 1400 * k, 150, 16, GOLD, { w: 6 }); text(ctx, '世界 約20億人', 380, 230, { size: 52, color: '#fff', align: 'left', ow: 10 });
  const k2 = easeOut(prog(u, o.b(0.2), o.b(0.4))); rrect(ctx, 260, 560, Math.max(14, 1400 * 0.0068 * 1.6) * k2 + 1, 150, 6, RED, { w: 6 });
  if (k2 > 0) text(ctx, '日本 約1366万人', 380, 530, { size: 52, color: '#fff', align: 'left', ow: 10, alpha: k2 });
  pop(ctx, u, o.b(0.6), 900, 640, c => tag(c, 'ほんの少し…', 0, 0, RED, 56));
  src(ctx, '総務省「我が国のこどもの数」(2025年)', 1500, 860);
});
add((ctx, u, o) => { // 9 houses 10億
  night(ctx, u); snow(ctx, u, 40, 0.7);
  house(ctx, 420, 660, 1.1); guy(ctx, KID1, 330, 560, 0.3, { pose: 'cheer', face: { mouth: 'wide' } }, o.t); guy(ctx, KID2, 500, 560, 0.3, { pose: 'cheer', face: { mouth: 'wide' }, facing: -1 }, o.t);
  pop(ctx, u, o.b(0.15), 420, 300, c => tag(c, '1軒に子ども2人', 0, 0, GREEN, 46));
  for (let i = 0; i < 24; i++) { const k = prog(u, o.b(0.45) + i * 0.03, o.b(0.45) + i * 0.03 + 0.2); if (k <= 0) continue; house(ctx, 900 + (i % 8) * 120, 360 + Math.floor(i / 8) * 190, 0.35 * easeBack(k), ['#e9d8c4', '#d7e3f0', '#f3e1b8'][i % 3], true, [RED, GREEN, '#5a6aa0'][i % 3]); }
  bigNum(ctx, '約10億軒', 1380, 870, prog(u, o.b(0.7), o.b(0.85)), 110);
});
// ============ Q2 time ============
const Q2 = ['1晩の10時間', '24時間', '約31時間'];
add((ctx, u, o) => { quizBg(ctx, u, '#5a2d82', '#6a3a96'); qCard(ctx, '第2問', 'サンタが配達に使える時間は？', easeBack(prog(u, 0.05, 0.4))); host(ctx, o, 1560, 680);
  L.clock ? null : 0; circ(ctx, 520, 680, 150, '#ffffff', { w: 8 }); const a = u * 3; line(ctx, [520, 680], [520 + Math.cos(a) * 110, 680 + Math.sin(a) * 110], { w: 8 }); line(ctx, [520, 680], [520 + Math.cos(a / 12) * 70, 680 + Math.sin(a / 12) * 70], { w: 10 }); circ(ctx, 520, 680, 10, INK); });
add((ctx, u, o) => { quizBg(ctx, u, '#5a2d82', '#6a3a96'); qCard(ctx, '第2問', 'サンタが配達に使える時間は？'); choices3(ctx, u, o, Q2, -1, [o.b(0.0), o.b(0.38), o.b(0.66)]); });
add((ctx, u, o) => { quizBg(ctx, u, '#5a2d82', '#6a3a96'); qCard(ctx, '第2問', 'サンタが配達に使える時間は？'); choices3(ctx, u, o, Q2, u > 0.3 ? 2 : -1); stamp(ctx, 1520, 870, '24時間より長い！', prog(u, 0.6, 0.95), RED, 50, -0.05); });
add((ctx, u, o) => { // 13 time zones: night moves east → west
  flatBg(ctx, '#9fd6f5', '#d8f0fb');
  const x0 = 160, w = 1600, y0 = 250, h = 430; rrect(ctx, x0, y0, w, h, 20, '#7cc4ee', { w: 7 });
  for (const [dx, dy, rx, ry] of [[0.12, 0.35, 0.08, 0.2], [0.3, 0.6, 0.06, 0.25], [0.5, 0.3, 0.1, 0.18], [0.55, 0.65, 0.07, 0.2], [0.75, 0.35, 0.12, 0.2], [0.85, 0.75, 0.06, 0.1]]) ell(ctx, x0 + dx * w, y0 + dy * h, rx * w, ry * h, '#6cc070', 0, { stroke: INK, w: 3 });
  const p = prog(u, 0.3, Math.max(2, o.end - 0.5)); const nx = lerp(x0 + w, x0 - 500, p);
  ctx.save(); ctx.beginPath(); ctx.roundRect(x0, y0, w, h, 20); ctx.clip(); ctx.fillStyle = 'rgba(15,25,60,0.6)'; ctx.fillRect(nx, y0, 500, h); stars(ctx, u, 0); circ(ctx, nx + 250, y0 + 80, 36, '#fff3c4', { stroke: null }); ctx.restore();
  rrect(ctx, x0, y0, w, h, 20, null, { w: 7 });
  text(ctx, '東', x0 + w - 60, y0 + h + 60, { size: 56, color: RED, ow: 10 }); text(ctx, '西', x0 + 60, y0 + h + 60, { size: 56, color: BLUE, ow: 10 });
  arrow(ctx, [x0 + w - 200, y0 + h + 60], [x0 + 200, y0 + h + 60], { color: GOLD });
  pop(ctx, u, 0.2, W / 2, 150, c => tag(c, '時差で 夜が順番にやってくる', 0, 0, NAVY, 54));
});
add((ctx, u, o) => { // 14 chase the night → 31h
  night(ctx, u); speed(ctx, -u, 18);
  globe(ctx, 1300, 560, 260, u * 2, 0.5);
  sleigh(ctx, 520, 520, 0.8, 1); reindeer(ctx, 230, 480, 0.6, u, { nose: true }); line(ctx, [330, 460], [400, 480], { w: 4, color: GOLD }); guy(ctx, SANTA, 520, 380, 0.34, { pose: 'point', face: { mouth: 'open' }, facing: -1 }, o.t);
  pop(ctx, u, 0.2, 520, 170, c => tag(c, '← 夜を追いかけて西へ', 0, 0, BLUE, 50));
  const n = Math.min(31, Math.round(31 * easeOut(prog(u, o.b(0.55), o.b(0.9)))));
  if (u > o.b(0.5)) bigNum(ctx, `約${n}時間`, 1300, 560, prog(u, o.b(0.5), o.b(0.6)), 130);
  src(ctx, '※時差を使った計算（よく知られた試算）', 1450, 900);
});
// ============ Q3 speed ============
const Q3 = ['9軒', '900軒', '9000軒'];
add((ctx, u, o) => { quizBg(ctx, u, '#b0582a', '#c46632'); qCard(ctx, '第3問', '1秒で何軒まわる？', easeBack(prog(u, 0.05, 0.4)));
  ctx.save(); ctx.beginPath(); ctx.rect(0, 480, W, 450); ctx.clip(); for (let i = 0; i < 12; i++) house(ctx, ((i * 260 - u * 300) % 3120 + 3120) % 3120 - 200, 860, 0.6, ['#e9d8c4', '#d7e3f0', '#f3e1b8'][i % 3], true, [RED, GREEN, '#5a6aa0'][i % 3]); ctx.restore(); host(ctx, o, 1700, 640, 'think', { mouth: 'o' }); });
add((ctx, u, o) => { quizBg(ctx, u, '#b0582a', '#c46632'); qCard(ctx, '第3問', '1秒で何軒まわる？'); choices3(ctx, u, o, Q3, -1, [o.b(0.0), o.b(0.33), o.b(0.66)]); });
add((ctx, u, o) => { quizBg(ctx, u, '#b0582a', '#c46632'); qCard(ctx, '第3問', '1秒で何軒まわる？'); choices3(ctx, u, o, Q3, u > 0.3 ? 2 : -1);
  if (u > o.b(0.4)) { ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, 0, W, H); const n = Math.round(9000 * easeOut(prog(u, o.b(0.45), o.b(0.9)))); bigNum(ctx, `1秒に ${n.toLocaleString()}軒`, W / 2, 560, prog(u, o.b(0.4), o.b(0.5)), 150); }
  src(ctx, '20億人÷2人＝10億軒、10億軒÷(31時間×3600秒)≒9000', W / 2, 920); });
add((ctx, u, o) => { // 18 stopwatch 1/10000 sec
  quizBg(ctx, u, '#203a66', '#2a4a80');
  circ(ctx, 600, 560, 260, '#ffffff', { w: 10 }); rrect(ctx, 560, 260, 80, 50, 10, '#c9ced8', { w: 6 }); for (let i = 0; i < 60; i++) { const a = i / 60 * 6.28; line(ctx, [600 + Math.cos(a) * 230, 560 + Math.sin(a) * 230], [600 + Math.cos(a) * (i % 5 ? 220 : 200), 560 + Math.sin(a) * (i % 5 ? 220 : 200)], { w: i % 5 ? 3 : 6 }); }
  const a = u * 40; line(ctx, [600, 560], [600 + Math.cos(a) * 200, 560 + Math.sin(a) * 200], { w: 6, color: RED }); circ(ctx, 600, 560, 14, RED);
  pop(ctx, u, o.b(0.15), 1330, 380, c => tag(c, '1軒あたり', 0, 0, GREEN, 56));
  bigNum(ctx, '1万分の1秒', 1330, 600, prog(u, o.b(0.45), o.b(0.6)), 110);
  pop(ctx, u, o.b(0.8), 1330, 790, c => text(c, 'まばたき(約0.1秒)の 1000分の1', 0, 0, { size: 44, color: '#fff', ow: 10 }));
});
add((ctx, u, o) => { // 19 chimney/present/cookie all crossed
  night(ctx, u, { moon: false }); snow(ctx, u, 30, 0.6);
  const items = [[420, '煙突をおりる'], [960, 'プレゼントを置く'], [1500, 'クッキーを食べる']];
  items.forEach(([x, s], i) => { const t0 = o.b(0.05 + i * 0.25); pop(ctx, u, t0, x, 480, c => { rrect(c, -230, -230, 460, 400, 30, '#ffffff', { w: 7 });
    if (i === 0) { rrect(c, -60, -170, 120, 220, 6, '#9c6a50', { w: 6 }); guy(c, SANTA, 0, -60, 0.25, { pose: 'cheer', face: { eyes: 'shock', mouth: 'o' } }, o.t); }
    if (i === 1) gift(c, 0, -40, 1.6, GREEN, RED); if (i === 2) cookie(c, 0, -40, 1.3);
    text(c, s, 0, 120, { size: 40, color: INK, outline: null }); });
    cross(ctx, x, 440, 150, prog(u, o.b(0.85), o.b(1.0) + 0.3)); });
  pop(ctx, u, o.b(0.9), W / 2, 880, c => tag(c, 'ひまは まったくない！', 0, 0, RED, 56));
});
// ============ Q4 weight ============
const Q4 = ['2万トン', '200万トン', '2億トン'];
add((ctx, u, o) => { quizBg(ctx, u, '#1d6b6b', '#258080'); qCard(ctx, '第4問', 'プレゼント1つ1kgなら 荷物の合計は？', easeBack(prog(u, 0.05, 0.4))); sleigh(ctx, 760, 820, 0.9, 1.5 + Math.sin(u * 3) * 0.1); host(ctx, o, 1560, 680); });
add((ctx, u, o) => { quizBg(ctx, u, '#1d6b6b', '#258080'); qCard(ctx, '第4問', 'プレゼント1つ1kgなら 荷物の合計は？'); choices3(ctx, u, o, Q4, -1, [o.b(0.0), o.b(0.33), o.b(0.66)]); });
add((ctx, u, o) => { quizBg(ctx, u, '#1d6b6b', '#258080'); qCard(ctx, '第4問', 'プレゼント1つ1kgなら 荷物の合計は？'); choices3(ctx, u, o, Q4, u > 0.3 ? 1 : -1);
  if (u > o.b(0.4)) { ctx.fillStyle = 'rgba(0,0,0,0.5)'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 30; i++) { const k = prog(u, o.b(0.4) + i * 0.02, o.b(0.4) + i * 0.02 + 0.2); if (k > 0) gift(ctx, 560 + (i % 10) * 90 + (Math.floor(i / 10) % 2) * 45, 900 - Math.floor(i / 10) * 85 - (1 - easeOut(k)) * 300, 1, [RED, GREEN, BLUE, GOLD][i % 4], i % 2 ? GOLD : RED); }
    bigNum(ctx, '約200万トン', W / 2, 420, prog(u, o.b(0.5), o.b(0.65)), 150); } });
add((ctx, u, o) => { // 23 container ships
  flatBg(ctx, '#bfe4f6', '#e8f6fc'); ctx.fillStyle = '#3f8fd0'; ctx.fillRect(0, 640, W, 440); for (let i = 0; i < 6; i++) line(ctx, [((i * 380 + u * 60) % 2200) - 200, 700 + i * 50], [((i * 380 + u * 60) % 2200) - 80, 700 + i * 50], { color: '#cfe8ff', w: 5 });
  for (let i = 0; i < 10; i++) { const k = easeBack(prog(u, 0.2 + i * 0.12, 0.5 + i * 0.12)); if (k <= 0) continue; shipBox(ctx, 200 + (i % 5) * 380, 720 + Math.floor(i / 5) * 170 + Math.sin(u * 2 + i) * 5, 0.95 * k); }
  pop(ctx, u, 0.2, W / 2, 200, c => tag(c, '大きなコンテナ船 約10隻ぶん', 0, 0, NAVY, 60));
  pop(ctx, u, o.b(0.6), W / 2, 380, c => text(c, '※1隻 約20万トンとして計算', 0, 0, { size: 40, color: '#fff', ow: 10 }));
});
add((ctx, u, o) => { // 24 reindeer can't pull
  night(ctx, u); snow(ctx, u, 40, 0.7); ctx.fillStyle = '#e8eef8'; ctx.fillRect(0, 820, W, 260);
  for (let i = 0; i < 9; i++) reindeer(ctx, 1050 + (i % 3) * 230, 620 + Math.floor(i / 3) * 90, 0.55, u, { strain: true, nose: i === 0 });
  line(ctx, [700, 700], [1000, 680], { w: 5, color: GOLD });
  sleigh(ctx, 470, 800, 1.1, 2.6); guy(ctx, SANTA, 520, 560, 0.3, { pose: 'shock', face: { eyes: 'shock', mouth: 'wide', sweat: true } }, o.t);
  pop(ctx, u, 0.25, 1280, 300, c => tag(c, 'トナカイ9頭', 0, 0, BROWN, 56));
  stamp(ctx, W / 2, 160, 'むりがある…', prog(u, o.b(0.6), o.b(0.8)), RED, 70, -0.05);
});
// ============ Final: tracking ============
add((ctx, u, o) => { quizBg(ctx, u, '#a8302f', '#c23b39'); qCard(ctx, '最終問題', '本当にサンタを追いかける組織がある？', easeBack(prog(u, 0.05, 0.4)));
  pop(ctx, u, o.b(0.6), 640, 660, c => { circ(c, 0, 0, 170, '#ffffff', { w: 8 }); circ(c, 0, 0, 110, null, { stroke: RED, w: 26 }); });
  pop(ctx, u, o.b(0.8), 1280, 660, c => { circ(c, 0, 0, 170, '#ffffff', { w: 8 }); line(c, [-90, -90], [90, 90], { color: BLUE, w: 28 }); line(c, [90, -90], [-90, 90], { color: BLUE, w: 28 }); }); });
add((ctx, u, o) => { quizBg(ctx, u, '#a8302f', '#c23b39'); qCard(ctx, '最終問題', '本当にサンタを追いかける組織がある？');
  const k = u > 0.25; ctx.save(); ctx.globalAlpha = k ? 0.35 : 1; circ(ctx, 1280, 660, 170, '#ffffff', { w: 8 }); line(ctx, [1190, 570], [1370, 750], { color: BLUE, w: 28 }); line(ctx, [1370, 570], [1190, 750], { color: BLUE, w: 28 }); ctx.restore();
  const s = k ? 1 + 0.08 * Math.sin(u * 8) : 1; ctx.save(); ctx.translate(640, 660); ctx.scale(s, s); circ(ctx, 0, 0, 170, k ? GOLD : '#ffffff', { w: 8 }); circ(ctx, 0, 0, 110, null, { stroke: RED, w: 26 }); ctx.restore();
  stamp(ctx, 640, 900, '正解！', prog(u, 0.3, 0.6), RED, 64, -0.08); }, { zoom: false });
add((ctx, u, o) => { // 27 1955 wrong number
  flatBg(ctx, '#f3e6c8', '#e9d8b0');
  pop(ctx, u, 0.1, 200, 120, c => tag(c, '1955年 アメリカ', 0, 0, BROWN, 50));
  ctx.save(); ctx.translate(380, 520); ctx.rotate(-0.05); rrect(ctx, -230, -260, 460, 520, 8, '#fffaf0', { w: 6 }); text(ctx, '子ども向けの広告', 0, -200, { size: 40, color: INK, outline: null }); guy(ctx, SANTA, 0, -30, 0.38, { pose: 'wave', face: { mouth: 'open' } }, o.t); rrect(ctx, -190, 120, 380, 90, 10, '#ffe27a', { w: 5 }); text(ctx, '☎ 電話してね', 0, 166, { size: 44, color: RED, outline: null }); ctx.restore();
  const k = prog(u, o.b(0.35), o.b(0.6)); if (k > 0) { ctx.save(); ctx.setLineDash([24, 18]); ctx.beginPath(); ctx.moveTo(620, 640); ctx.quadraticCurveTo(960, 300 - 0, lerp(620, 1280, k), lerp(640, 560, k)); ctx.lineWidth = 10; ctx.strokeStyle = RED; ctx.stroke(); ctx.restore(); }
  rrect(ctx, 1240, 360, 500, 440, 8, '#c9cede', { w: 6 }); for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) rrect(ctx, 1290 + j * 115, 420 + i * 110, 70, 60, 4, '#8fb8e8', { w: 3 });
  ctx.save(); ctx.translate(1490, 340); ell(ctx, 0, 0, 90, 40, '#ffffff', -0.3, { stroke: INK, w: 6 }); line(ctx, [0, 0], [0, 40], { w: 8 }); ctx.restore();
  pop(ctx, u, o.b(0.7), 1490, 880, c => tag(c, '防空の司令部', 0, 0, NAVY, 52));
  stamp(ctx, 960, 200, 'まちがい電話！', prog(u, o.b(0.6), o.b(0.8)), RED, 56, 0.05);
});
add((ctx, u, o) => { // 28 officer tells kids
  flatBg(ctx, '#e2e8f0', '#cdd6e3'); rrect(ctx, 200, 640, 900, 30, 6, BROWN);
  phone(ctx, 900, 600, 0.9, 0);
  guy(ctx, OFFICER, 560, 560, 0.72, { pose: 'hold', face: { eyes: 'closed', mouth: 'open' }, propFront: (c, h) => { rrect(c, h.front[0] - 20, h.front[1] - 70, 40, 110, 16, '#2b2a3a'); } }, o.t);
  pop(ctx, u, o.b(0.25), 760, 210, c => bubble(c, 0, 0, 560, 150, -150, 140, 'サンタは今ここだよ！', 52));
  guy(ctx, KID1, 1400, 660, 0.55, { facing: -1, pose: 'cheer', face: { eyes: 'closed', mouth: 'wide' } }, o.t); guy(ctx, KID2, 1650, 660, 0.55, { facing: -1, pose: 'cheer', face: { eyes: 'closed', mouth: 'wide' } }, o.t);
  if (u > o.b(0.6)) for (let i = 0; i < 4; i++) { const x = 1300 + i * 130, y = 260 - ((u * 80 + i * 40) % 100); text(ctx, '♪', x, y, { size: 60, color: GOLD, ow: 8 }); }
});
add((ctx, u, o) => { // 29 still today: radar
  night(ctx, u); snow(ctx, u, 30, 0.5);
  const bx = 640 + Math.cos(u * 0.6) * 140, by = 520 + Math.sin(u * 0.6) * 100;
  radar(ctx, 640, 540, 300, u, [bx, by]);
  pop(ctx, u, o.b(0.1), 1370, 330, c => tag(c, '今も毎年', 0, 0, GREEN, 60));
  pop(ctx, u, o.b(0.5), 1370, 520, c => { rrect(c, -340, -90, 680, 180, 28, '#ffffff', { w: 7 }); text(c, 'サンタの現在地を発表', 0, 4, { size: 58, color: RED, outline: null }); });
  src(ctx, '北米航空宇宙防衛司令部「NORAD Tracks Santa」', 1370, 700);
});
// ============ wrap ============
add((ctx, u, o) => { // 30 recap: impossible
  quizBg(ctx, u, '#203a66', '#2a4a80');
  const it = [['1秒に9000軒', RED], ['荷物 200万トン', GREEN], ['トナカイ9頭', BROWN]];
  it.forEach(([s, c], j) => { pop(ctx, u, 0.15 + j * 0.35, 380 + j * 580, 440, cc => { rrect(cc, -250, -110, 500, 220, 30, '#ffffff', { w: 7 }); text(cc, s, 0, 4, { size: 54, color: c, outline: null }); }); });
  stamp(ctx, W / 2, 760, '計算では むりだらけ', prog(u, o.b(0.55), o.b(0.8)), RED, 66, -0.04);
});
add((ctx, u, o) => { // 31 still everyone waits
  night(ctx, u, { moon: false }); circ(ctx, 1380, 300, 190, '#fff3c4', { stroke: null }); snow(ctx, u, 60, 0.8);
  const x = lerp(1700, 1000, prog(u, 0, o.end)); ctx.save(); ctx.globalAlpha = 0.95; ctx.translate(x, 300); ctx.scale(0.45, 0.45); ctx.fillStyle = '#0d1630'; sleigh(ctx, 0, 0, 1, 0.8); reindeer(ctx, -360, -40, 1, u); reindeer(ctx, -600, -40, 1, u); ctx.restore();
  town(ctx, u, 820, 0.8);
  guy(ctx, KID2, 420, 760, 0.4, { pose: 'point', face: { mouth: 'open' }, facing: 1, tilt: -0.2 }, o.t);
  pop(ctx, u, o.b(0.4), 600, 170, c => tag(c, 'それでも みんな待っている', 0, 0, RED, 56));
}, { zoom: false });
add((ctx, u, o) => { // 32 how would you do it?
  quizBg(ctx, u, '#a8302f', '#c23b39');
  guy(ctx, { ...SANTA }, W / 2, 620, 0.75, { pose: 'think', face: { eyes: 'sly', mouth: 'o' } }, o.t);
  pop(ctx, u, o.b(0.05), W / 2, 150, c => tag(c, 'あなたがサンタなら？', 0, 0, GREEN, 64));
  [['分身の術？', 420, 420], ['ワープ？', 1500, 400], ['仲間を集める？', 480, 800], ['時間を止める？', 1450, 790]].forEach(([s, x, y], i) => pop(ctx, u, o.b(0.35 + i * 0.12), x, y, c => { rrect(c, -230, -65, 460, 130, 30, '#ffffff', { w: 6 }); text(c, s, 0, 3, { size: 50, color: INK, outline: null }); }));
});
add((ctx, u, o) => { // 33 CTA
  night(ctx, u); snow(ctx, u, 70, 0.9); town(ctx, u, 900, 0.6);
  guy(ctx, 'takeru', 760, 640, 0.72, { pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }, o.t); guy(ctx, 'misaki', 1160, 640, 0.72, { facing: -1, pose: 'wave', face: { eyes: 'closed', mouth: 'open' } }, o.t);
  pop(ctx, u, 0.1, W / 2, 200, c => { rrect(c, -480, -110, 960, 220, 40, '#ffffff', { w: 7 }); text(c, 'コメントで教えてね！', 0, 2, { size: 80, color: RED, outline: null }); });
}, { zoom: false });

export const scenes = S;
