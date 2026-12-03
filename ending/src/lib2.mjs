// Flat explainer style helpers for 1920x1080 (code-drawn, original characters).
import fs from 'node:fs';
export * from './flat.mjs';
import { INK, LW, poly, line, circ, ell, rrect, text, person, hairMessy, clamp, lerp, ease, easeOut, easeBack, prog } from './flat.mjs';
export const W = 1920, H = 1080;

// ---------- timeline (real VOICEVOX timing if present, else estimate) ----------
const lf = new URL('./audio/lines.txt', import.meta.url);
const lines = (fs.existsSync(lf) ? fs.readFileSync(lf, 'utf8') : '').split('\n').filter(Boolean);
function chunks(s) {
  const parts = s.match(/[^、。？！]+[、。？！」]*|[、。？！」]+/g) || [s];
  const out = []; let cur = '';
  for (const p of parts) { if (cur && (cur + p).length > 24) { out.push(cur); cur = p; } else cur += p; }
  if (cur) out.push(cur); return out;
}
let TL;
const tf = new URL('./audio/timeline.json', import.meta.url);
if (fs.existsSync(tf)) TL = JSON.parse(fs.readFileSync(tf, 'utf8'));
else {
  let t = 0.5; const L = [];
  for (const s of lines) { const d = s.replace(/[、。「」？！…]/g, '').length / 7.0 + (s.match(/[、。]/g) || []).length * 0.25; L.push({ text: s, start: t, end: t + d }); t += d + 0.45; }
  TL = { duration: t + 1.5, lines: L, estimated: true };
}
for (const l of TL.lines) if (!l.caps) { // proportional chunk timing
  const cs = chunks(l.text), tot = cs.reduce((a, c) => a + c.length, 0); let t = l.start;
  l.caps = cs.map(c => { const d = (l.end - l.start) * c.length / tot; const o = { s: t, e: t + d, text: c.replace(/[、]$/, '') }; t += d; return o; });
}
export { TL, chunks };
export const LS = TL.lines.map((l, i) => i === 0 ? 0 : (TL.lines[i - 1].end + l.start) / 2); // scene cut times
export const lineAt = t => { let i = 0; while (i + 1 < LS.length && t >= LS[i + 1]) i++; return i; };

// ---------- caption ----------
export function caption(ctx, t) {
  let cap = null; for (const l of TL.lines) for (const c of l.caps) if (t >= c.s - 0.08 && t < c.e + 0.25) cap = c;
  if (cap) text(ctx, cap.text, W / 2, 1012, { size: 56, color: '#ffffff', outline: INK, ow: 11 });
}

// ---------- extra hair / accessories ----------
const R = 66;
export const hairBob = (col = '#6b3e26') => (ctx, fr) => {
  poly(ctx, [fr(-R * 1.1, R * 0.75), fr(-R * 1.15, -R * 0.4), fr(-R * 0.75, -R * 1.0), fr(0, -R * 1.15), fr(R * 0.7, -R * 0.95), fr(R * 1.02, -R * 0.45),
    fr(R * 0.9, -R * 0.3), fr(R * 0.3, -R * 0.55), fr(-R * 0.3, -R * 0.35), fr(-R * 0.55, R * 0.1), fr(-R * 0.62, R * 0.75)], col);
};
export const hairShort = (col = '#1f1d1c') => (ctx, fr) => {
  poly(ctx, [fr(-R * 0.98, R * 0.15), fr(-R * 1.05, -R * 0.45), fr(-R * 0.6, -R * 1.0), fr(R * 0.1, -R * 1.1), fr(R * 0.75, -R * 0.85), fr(R * 0.98, -R * 0.4),
    fr(R * 0.9, -R * 0.35), fr(R * 0.2, -R * 0.5), fr(-R * 0.45, -R * 0.3), fr(-R * 0.6, R * 0.15)], col);
};
export const hairBald = (ctx, fr) => { poly(ctx, [fr(-R * 0.98, R * 0.2), fr(-R * 1.02, -R * 0.15), fr(-R * 0.72, -R * 0.2), fr(-R * 0.7, R * 0.25)], '#8a8580'); };
export const glasses = (ctx, fr) => { const a = fr(R * 0.08, 0), b = fr(R * 0.48, 0); circ(ctx, ...a, 19, null, { w: 4 }); circ(ctx, ...b, 19, null, { w: 4 }); line(ctx, [a[0] + 19, a[1]], [b[0] - 19, b[1]], { w: 4 }); };
export const cap = (col) => (ctx, fr) => { poly(ctx, [fr(-R * 1.0, -R * 0.25), fr(-R * 0.85, -R * 0.85), fr(0, -R * 1.12), fr(R * 0.8, -R * 0.8), fr(R * 0.95, -R * 0.3)], col); poly(ctx, [fr(R * 0.5, -R * 0.35), fr(R * 1.45, -R * 0.3), fr(R * 1.4, -R * 0.15), fr(R * 0.5, -R * 0.2)], col); };
export const helmet = (ctx, fr) => { poly(ctx, [fr(-R * 1.08, -R * 0.15), fr(-R * 0.9, -R * 0.85), fr(0, -R * 1.18), fr(R * 0.9, -R * 0.85), fr(R * 1.1, -R * 0.15)], '#f3c63f'); line(ctx, fr(-R * 1.25, -R * 0.15), fr(R * 1.25, -R * 0.15), { w: 9 }); };
export const combine = (...fs) => (ctx, fr, r) => fs.forEach(f => f && f(ctx, fr, r));

// ---------- cast (original characters) ----------
export const CAST = {
  takeru: { top: '#f08a3c', bottom: '#3d5a8a', hair: hairMessy, collar: '#ffffff' },
  misaki: { top: '#5fb8a6', bottom: '#5fb8a6', hair: hairBob('#5a3a26'), collar: '#ffffff' },
  misakiCoat: { top: '#ffffff', bottom: '#5fb8a6', hair: hairBob('#5a3a26'), collar: '#5fb8a6' },
  boss: { top: '#33456e', bottom: '#33456e', hair: combine(hairBald, glasses), collar: '#ffffff', tie: '#d24b3c' },
  clerk: { top: '#4cae5a', bottom: '#3a3f4a', hair: cap('#4cae5a'), collar: '#ffffff' },
  soccer: { top: '#d9443a', bottom: '#ffffff', hair: hairShort('#3a2a1e'), collar: '#ffffff' },
  worker: { top: '#f08a3c', bottom: '#4a5a72', hair: helmet, collar: '#f3c63f' },
  nurse: { top: '#f2a7b8', bottom: '#f2a7b8', hair: hairShort('#3a2a1e'), collar: '#ffffff' },
  man: { top: '#7fa6d8', bottom: '#4a4f5c', hair: hairShort('#2a2522') },
  woman: { top: '#c58ad6', bottom: '#4a4f5c', hair: hairBob('#2a2522') },
  elder: { top: '#b39a7a', bottom: '#6a5f55', hair: hairBald },
  farmer: { top: '#7fae5a', bottom: '#6b5640', hair: cap('#e9d27a') },
  driver: { top: '#4f7cc9', bottom: '#3a3f4a', hair: cap('#4f7cc9') },
};
const tieDraw = (col) => (ctx, hands, r) => {};
export const POSE = {
  stand: { legF: [0.06, 0], legB: [-0.06, 0], armF: [0.18, 0.1], armB: [-0.18, -0.1] },
  wave: { legF: [0.06, 0], legB: [-0.06, 0], armF: [2.6, 3.3], armB: [-0.18, -0.1] },
  cheer: { legF: [0.15, 0], legB: [-0.15, 0], armF: [2.7, 2.9], armB: [-2.7, -2.9] },
  point: { legF: [0.06, 0], legB: [-0.06, 0], armF: [1.5, 1.6], armB: [-0.18, -0.1] },
  hold: { legF: [0.06, 0], legB: [-0.06, 0], armF: [0.7, 2.0], armB: [-0.5, 1.6] },
  shock: { legF: [0.2, 0], legB: [-0.2, 0], armF: [1.2, 2.6], armB: [-1.2, -2.6] },
  slump: { legF: [0.05, 0], legB: [-0.05, 0], armF: [0.05, 0], armB: [-0.05, 0] },
  think: { legF: [0.06, 0], legB: [-0.06, 0], armF: [0.9, 2.9], armB: [-0.3, 1.3] },
  sit: { legF: [1.5, 0.05], legB: [1.45, 0.1], armF: [0.5, 1.3], armB: [-0.3, 1.2] },
};
export function walkPose(p, amp = 0.45) {
  const s = Math.sin(p), s2 = Math.sin(p + Math.PI);
  return { legF: [amp * s, amp * s - 0.5 * Math.max(0, Math.sin(p + 1.9))], legB: [amp * s2, amp * s2 - 0.5 * Math.max(0, Math.sin(p + Math.PI + 1.9))], armF: [-0.5 * s, -0.5 * s + 0.3], armB: [-0.5 * s2, -0.5 * s2 + 0.3] };
}
// who: CAST key or object; pose: POSE key or object; extra overrides
export function guy(ctx, who, x, y, sc, o = {}, t = 0) {
  const c = typeof who === 'string' ? CAST[who] : who;
  const p = typeof o.pose === 'string' ? POSE[o.pose] : (o.pose || POSE.stand);
  const breath = Math.sin(t * 2.2 + x) * 0.012;
  const blink = ((t + x * 0.013) % 3.1) < 0.11;
  const face = { ...(o.face || {}) }; if (face.blink === undefined && !face.eyes) face.blink = blink;
  ell(ctx, x, y + 214 * sc + 18 * sc, 80 * sc, 12 * sc, 'rgba(40,30,20,0.13)');
  const tieFn = c.tie ? (ctx2, hands) => {} : null;
  const r = person(ctx, { x, y, scale: sc, facing: o.facing ?? 1, lean: (o.lean ?? 0) + breath, tilt: o.tilt ?? 0, top: c.top, bottom: c.bottom, collar: c.collar, hair: o.hair || c.hair,
    pattern: o.pattern || (c.tie ? (ctx2, pts) => { const mx = (pts[0][0] + pts[1][0]) / 2, my = pts[0][1]; poly(ctx2, [[mx - 9 * sc, my + 6], [mx + 9 * sc, my + 6], [mx + 12 * sc, my + 110 * sc], [mx, my + 130 * sc], [mx - 12 * sc, my + 110 * sc]], c.tie); } : null),
    ...p, ...(o.limbs || {}), face, slipper: o.shoe || '#4a3a30', prop: o.prop, propFront: o.propFront });
  return r;
}

// ---------- props ----------
export function envelope(ctx, x, y, s = 1, label = '30万円', rot = 0, alpha = 1) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  rrect(ctx, -70, -46, 140, 92, 8, '#fff4d6'); poly(ctx, [[-70, -44], [0, 4], [70, -44]], null, { close: false });
  text(ctx, label, 0, 18, { size: 30, color: '#c0392b', outline: null }); ctx.restore();
}
export function sign(ctx, x, y, w, h, label, { fill = '#ffffff', color = INK, size = 44, rot = 0, s = 1 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -w / 2, -h / 2, w, h, 14, fill); text(ctx, label, 0, 2, { size, color, outline: null }); ctx.restore();
}
export const CUES = { pop: new Set(), stamp: new Set() };
export function cue(kind, tLocal) { if (globalThis.__BASE !== undefined) CUES[kind].add(+(globalThis.__BASE + tLocal).toFixed(2)); }
export function pop(ctx, t, t0, x, y, fn, dur = 0.35) { const k = easeBack(prog(t, t0, t0 + dur)); if (k <= 0) return; cue('pop', t0); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); fn(ctx); ctx.restore(); }
export function bubble(ctx, x, y, w, h, tx, ty, label, size = 44) {
  rrect(ctx, x - w / 2, y - h / 2, w, h, h / 2.4, '#ffffff'); poly(ctx, [[x - 30, y + h / 2 - 6], [tx, ty], [x + 30, y + h / 2 - 6]], '#ffffff');
  ctx.fillStyle = '#ffffff'; ctx.fillRect(x - 34, y + h / 2 - 16, 68, 14);
  if (label) { const ls = label.split('\n'); ls.forEach((l, i) => text(ctx, l, x, y + (i - (ls.length - 1) / 2) * size * 1.2, { size, color: INK, outline: null })); }
}
export function thought(ctx, x, y, w, h, tx, ty, label, size = 40) {
  ell(ctx, x, y, w / 2, h / 2, '#ffffff', 0, { stroke: INK });
  circ(ctx, lerp(x, tx, 0.55), lerp(y + h / 2, ty, 0.45), 14, '#ffffff'); circ(ctx, lerp(x, tx, 0.85), lerp(y + h / 2, ty, 0.85), 8, '#ffffff');
  if (label) { const ls = label.split('\n'); ls.forEach((l, i) => text(ctx, l, x, y + (i - (ls.length - 1) / 2) * size * 1.2, { size, color: INK, outline: null })); }
}
export function arrow(ctx, a, b, { color = '#d24b3c', w = 16, head = 34 } = {}) {
  const an = Math.atan2(b[1] - a[1], b[0] - a[0]); const bb = [b[0] - Math.cos(an) * head * 0.7, b[1] - Math.sin(an) * head * 0.7];
  line(ctx, a, bb, { color: INK, w: w + LW * 2 }); line(ctx, a, bb, { color, w });
  poly(ctx, [b, [b[0] - Math.cos(an - 0.5) * head, b[1] - Math.sin(an - 0.5) * head], [b[0] - Math.cos(an + 0.5) * head, b[1] - Math.sin(an + 0.5) * head]], color);
}
export function title(ctx, s, x, y, { size = 84, color = '#ffde4a', alpha = 1, rot = -0.03 } = {}) { text(ctx, s, x, y, { size, color, outline: INK, ow: 14, alpha, rot }); }
export function calendar(ctx, x, y, label, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(ctx, -150, -120, 300, 260, 16, '#ffffff'); rrect(ctx, -150, -120, 300, 70, [16, 16, 0, 0], '#d24b3c');
  for (const dx of [-80, 80]) { rrect(ctx, dx - 8, -140, 16, 44, 8, '#8a8580'); }
  text(ctx, label, 0, 50, { size: 64, color: INK, outline: null }); ctx.restore();
}
export function priceTag(ctx, x, y, label, s = 1, rot = 0.08, fill = '#ffde4a') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); poly(ctx, [[-110, -46], [90, -46], [130, 0], [90, 46], [-110, 46]], fill); circ(ctx, 92, 0, 9, '#ffffff');
  text(ctx, label, -12, 2, { size: 46, color: INK, outline: null }); ctx.restore();
}
export function coins(ctx, x, y, n) { for (let i = 0; i < n; i++) { ell(ctx, x, y - i * 14, 46, 16, '#f3c63f', 0, { stroke: INK }); } }
export function bill(ctx, x, y, rot = 0, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rrect(ctx, -60, -30, 120, 60, 6, '#a8d5a0'); circ(ctx, 0, 0, 16, '#e2f2dc'); ctx.restore(); }

// ---------- backgrounds ----------
export function flatBg(ctx, c1, c2) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2 || c1); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); }
// rich "explainer" backdrop: slowly turning sunburst + vignette + soft dots + bokeh
export function dotsBg(ctx, base, dot, t = 0) {
  ctx.fillStyle = base; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.translate(W / 2, H * 0.45); ctx.rotate(t * 0.04); ctx.fillStyle = dot; ctx.globalAlpha = 0.55;
  for (let i = 0; i < 24; i += 2) { const a0 = i / 24 * Math.PI * 2, a1 = (i + 1) / 24 * Math.PI * 2; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a0) * 2400, Math.sin(a0) * 2400); ctx.lineTo(Math.cos(a1) * 2400, Math.sin(a1) * 2400); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  const rg = ctx.createRadialGradient(W / 2, H * 0.45, 100, W / 2, H * 0.45, 1150); rg.addColorStop(0, 'rgba(255,255,255,0.55)'); rg.addColorStop(0.55, 'rgba(255,255,255,0)'); rg.addColorStop(1, 'rgba(40,30,20,0.22)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) { const x = (i * 263 + t * (8 + i * 2)) % (W + 200) - 100, y = 140 + (i * 157) % 760; ctx.beginPath(); ctx.arc(x, y, 30 + (i * 23) % 50, 0, 7); ctx.fill(); } ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.22; ctx.fillStyle = '#ffffff'; const o = (t * 10) % 48; for (let y = -48; y < H + 48; y += 48) for (let x = -48; x < W + 48; x += 48) { ctx.beginPath(); ctx.arc(x + o + ((y / 48) % 2) * 24, y + o, 4, 0, 7); ctx.fill(); } ctx.restore();
}
export function sky(ctx, t, top = '#8fd0f2', bot = '#e6f6fd', horizon = 760) {
  const g = ctx.createLinearGradient(0, 0, 0, horizon); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(0, 0, W, horizon);
}
export function cloud(ctx, x, y, s = 1, col = '#ffffff') { ctx.save(); for (const [c, oy] of [['rgba(120,160,200,0.25)', 10], [col, 0]]) { ctx.fillStyle = c; for (const [dx, dy, r] of [[0, 0, 50], [55, -22, 60], [115, 0, 48], [55, 16, 50]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + (dy + oy) * s, r * s, 0, 7); ctx.fill(); } } ctx.restore(); }
export function clouds(ctx, t, ys = [140, 260, 110]) { [[200, ys[0], 1], [900, ys[1], 0.8], [1500, ys[2], 1.1]].forEach(([x0, y, s], i) => cloud(ctx, ((x0 + t * (14 + i * 4)) % 2200) - 200, y, s)); }
const BLD = ['#f2c6a0', '#cfe0ea', '#f6e3a8', '#d7cfe8', '#c9e2cf', '#f0d0c8', '#dfe6ee', '#f5d7b5', '#c7d6ef'];
const AWN = ['#e0493b', '#4cae5a', '#4f7cc9', '#f08a3c', '#c58ad6'];
export function tree(ctx, x, y, s = 1) { rrect(ctx, x - 9 * s, y - 120 * s, 18 * s, 120 * s, 4, '#8a5a3c'); for (const [dx, dy, r, c] of [[-38, -150, 52, '#5fa85a'], [38, -150, 52, '#5fa85a'], [0, -195, 62, '#6cbb63'], [-10, -150, 48, '#7cc970']]) circ(ctx, x + dx * s, y + dy * s, r * s, c, { w: 4 }); circ(ctx, x - 14 * s, y - 210 * s, 14 * s, '#a6dd92', { stroke: null }); }
export function lampPost(ctx, x, y, h = 420, night = false) { rrect(ctx, x - 8, y - h, 16, h, 4, '#4a5568'); rrect(ctx, x - 18, y - 16, 36, 16, 3, '#4a5568'); poly(ctx, [[x - 30, y - h], [x + 30, y - h], [x + 20, y - h - 40], [x - 20, y - h - 40]], '#4a5568'); circ(ctx, x, y - h + 8, 14, night ? '#fff2b0' : '#fff7d6', { w: 4 });
  if (night) { const g = ctx.createRadialGradient(x, y - h, 10, x, y - h, 160); g.addColorStop(0, 'rgba(255,240,170,0.5)'); g.addColorStop(1, 'rgba(255,240,170,0)'); ctx.fillStyle = g; ctx.fillRect(x - 160, y - h - 160, 320, 320); } }
export function skyline(ctx, base = 760, { night = false, scale = 1, shops = true } = {}) {
  // far layer
  ctx.save(); ctx.globalAlpha = night ? 0.9 : 0.75;
  for (let i = 0; i < 16; i++) { const h = (380 + ((i * 97) % 220)) * scale, x = i * 125 - 30; ctx.fillStyle = night ? '#2a3354' : '#b9d3e8'; ctx.fillRect(x, base - h, 110, h); if (i % 3 === 0) { ctx.fillRect(x + 50, base - h - 50, 6, 50); } if (night) { ctx.fillStyle = '#ffe08a'; for (let r = 0; r < h / 40 - 1; r++) for (let c = 0; c < 4; c++) if ((r * 7 + c * 3 + i) % 5 === 0) ctx.fillRect(x + 12 + c * 24, base - h + 16 + r * 40, 10, 14); } }
  ctx.restore();
  // near layer
  for (let i = 0; i < 12; i++) { const h = [300, 420, 260, 380, 340, 460, 280, 400, 320, 440, 300, 360][i] * scale, x = i * 170 - 20, w = 150, col = night ? '#3d4766' : BLD[i % 9];
    rrect(ctx, x, base - h, w, h + 4, 4, col);
    ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(x + w - 26, base - h + 3, 23, h);  // side shade
    rrect(ctx, x - 6, base - h - 14, w + 12, 18, 3, night ? '#2f3858' : '#ffffff'); // roof cap
    if (i % 3 === 1) { rrect(ctx, x + 20, base - h - 60, 46, 46, 4, night ? '#4a5378' : '#d9dde3'); line(ctx, [x + 110, base - h - 14], [x + 110, base - h - 80], { w: 4 }); circ(ctx, x + 110, base - h - 84, 6, '#e0493b', { w: 3 }); }
    if (i % 3 === 2) { poly(ctx, [[x + 10, base - h - 14], [x + w / 2, base - h - 70], [x + w - 10, base - h - 14]], night ? '#4a5378' : '#e9a07a'); }
    const top = shops ? base - 120 : base;
    for (let r = 0; r < Math.floor((h - (shops ? 120 : 0)) / 70) - 1; r++) for (let c = 0; c < 3; c++) { const lit = (r * 3 + c + i) % 3; rrect(ctx, x + 18 + c * 42, base - h + 26 + r * 70, 26, 34, 3, night ? (lit ? '#ffe08a' : '#2b3350') : (lit ? '#bfe3f6' : '#9fcbe6'), { w: 3 }); if (!night) line(ctx, [x + 21 + c * 42, base - h + 30 + r * 70], [x + 30 + c * 42, base - h + 50 + r * 70], { color: '#ffffff', w: 3 }); }
    if (shops) { const ac = AWN[i % 5]; rrect(ctx, x + 10, base - 110, w - 20, 110, 2, night ? '#ffe9a8' : '#e9f6fd'); for (let s = 0; s < 5; s++) poly(ctx, [[x + 2 + s * (w - 4) / 5, base - 128], [x + 2 + (s + 1) * (w - 4) / 5, base - 128], [x + 2 + (s + 1) * (w - 4) / 5, base - 104], [x + 2 + (s + 0.5) * (w - 4) / 5, base - 94], [x + 2 + s * (w - 4) / 5, base - 104]], s % 2 ? '#ffffff' : ac, { w: 3 });
      rrect(ctx, x + w / 2 - 14, base - 70, 28, 70, 2, night ? '#c99a5a' : '#a8754a', { w: 3 }); }
  }
}
export function ground(ctx, y = 760, col = '#e6dccb', line2 = '#cdbfa8') {
  ctx.fillStyle = '#b9b2a6'; ctx.fillRect(0, y, W, 16); line(ctx, [0, y], [W, y]); line(ctx, [0, y + 16], [W, y + 16], { w: 3 });  // curb
  const g = ctx.createLinearGradient(0, y + 16, 0, H); g.addColorStop(0, col); g.addColorStop(1, line2); ctx.fillStyle = g; ctx.fillRect(0, y + 16, W, H - y - 16);
  // perspective tiles
  const vx = W / 2; let yy = y + 16, step = 22; let row = 0;
  while (yy < H) { line(ctx, [0, yy], [W, yy], { color: 'rgba(120,100,80,0.35)', w: 3 }); const n = 10 + row * 2; for (let k = -n; k <= n; k++) { const x0 = vx + k * (80 + row * 26) + (row % 2) * (40 + row * 13); line(ctx, [x0, yy], [x0, yy + step], { color: 'rgba(120,100,80,0.3)', w: 2 }); } yy += step; step *= 1.32; row++; }
}
export function poleWires(ctx, night = false) { for (const x of [70, 1850]) { rrect(ctx, x - 12, 60, 24, 640, 4, night ? '#5d6475' : '#8a8f9c'); rrect(ctx, x - 60, 110, 120, 14, 3, night ? '#5d6475' : '#8a8f9c'); rrect(ctx, x - 45, 160, 90, 12, 3, night ? '#5d6475' : '#8a8f9c'); }
  for (const [y0, sag] of [[112, 60], [118, 75], [162, 55]]) { ctx.beginPath(); ctx.moveTo(70, y0); ctx.quadraticCurveTo(W / 2, y0 + sag * 2, 1850, y0); ctx.lineWidth = 3; ctx.strokeStyle = '#3a3f4a'; ctx.stroke(); } }
// one-point perspective room for 16:9 with wainscot, baseboard, ceiling light and plank floor
export function room(ctx, { wall = '#f6f0e4', side = '#ede5d6', ceil = '#e9e2d4', floor = '#c88f5c', floorLine = '#9c6a40', BW = [330, 150, 1590, 700], plant = false, rug = null, picture = null } = {}) {
  const [l, tp, r, b] = BW; const by = H + 40;
  poly(ctx, [[0, 0], [W, 0], [r, tp], [l, tp]], ceil); poly(ctx, [[0, 0], [l, tp], [l, b], [0, by]], side); poly(ctx, [[W, 0], [r, tp], [r, b], [W, by]], side);
  // side wall shading
  for (const [x0, x1] of [[0, l], [W, r]]) { const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, 'rgba(60,40,20,0.12)'); g.addColorStop(1, 'rgba(60,40,20,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x0, 0); ctx.lineTo(x1, tp); ctx.lineTo(x1, b); ctx.lineTo(x0, by); ctx.closePath(); ctx.fill(); }
  poly(ctx, [[l, tp], [r, tp], [r, b], [l, b]], wall);
  // wainscot + chair rail
  const ws = 0.24, wy = b - ws * (b - tp), wf = by - ws * by;
  ctx.save(); ctx.globalAlpha = 0.5; poly(ctx, [[l, wy], [r, wy], [r, b], [l, b]], shade(wall, -14), { stroke: null }); poly(ctx, [[0, wf], [l, wy], [l, b], [0, by]], shade(side, -14), { stroke: null }); poly(ctx, [[W, wf], [r, wy], [r, b], [W, by]], shade(side, -14), { stroke: null }); ctx.restore();
  for (let x = l + 60; x < r - 40; x += 120) rrect(ctx, x, wy + 18, 84, b - wy - 46, 4, null, { w: 2.5, stroke: shade(wall, -40) });
  line(ctx, [l, wy], [r, wy], { w: 5 }); line(ctx, [0, wf], [l, wy], { w: 5 }); line(ctx, [W, wf], [r, wy], { w: 5 });
  // floor
  poly(ctx, [[l, b], [r, b], [W, by], [0, by]], floor);
  ctx.save(); ctx.beginPath(); ctx.moveTo(l, b); ctx.lineTo(r, b); ctx.lineTo(W, by); ctx.lineTo(0, by); ctx.closePath(); ctx.clip();
  const vx = (l + r) / 2, fx = (x, y) => vx + (x - vx) * (1 + 1.4 * (y - b) / (by + 200 - b));
  for (let x = l - 400; x <= r + 400; x += 90) line(ctx, [x, b], [fx(x, by + 200), by + 200], { color: floorLine, w: 3 });
  let yy = b, st = 34, row = 0; while (yy < by) { const ny = yy + st; for (let x = l - 400 + (row % 3) * 30; x <= r + 400; x += 270) { const xa = fx(x, ny); line(ctx, [fx(x, yy) + (xa - fx(x, yy)) * 0, yy], [fx(x + 90, yy), yy], { color: floorLine, w: 2 }); } yy = ny; st *= 1.28; row++; }
  const fg = ctx.createLinearGradient(0, b, 0, by); fg.addColorStop(0, 'rgba(0,0,0,0.12)'); fg.addColorStop(0.25, 'rgba(0,0,0,0)'); fg.addColorStop(1, 'rgba(0,0,0,0.12)'); ctx.fillStyle = fg; ctx.fillRect(0, b, W, by - b);
  ctx.restore();
  // baseboard
  poly(ctx, [[l, b - 16], [r, b - 16], [r, b], [l, b]], '#ffffff', { w: 3 }); poly(ctx, [[0, by - 40], [l, b - 16], [l, b], [0, by]], '#ffffff', { w: 3 }); poly(ctx, [[W, by - 40], [r, b - 16], [r, b], [W, by]], '#ffffff', { w: 3 });
  line(ctx, [l, b], [r, b], { w: LW }); line(ctx, [l, tp], [l, b]); line(ctx, [r, tp], [r, b]); line(ctx, [l, tp], [r, tp]);
  // ceiling light
  ell(ctx, W / 2, tp / 2 + 10, 150, 22, '#ffffff', 0, { stroke: INK }); ell(ctx, W / 2, tp / 2 + 4, 120, 12, '#fff7d6', 0, { stroke: null });
  if (rug) { poly(ctx, [[rug[0] - rug[2] / 2 + 40, rug[1] - 50], [rug[0] + rug[2] / 2 - 40, rug[1] - 50], [rug[0] + rug[2] / 2, rug[1] + 50], [rug[0] - rug[2] / 2, rug[1] + 50]], rug[3] || '#e9b872', { w: 4 }); poly(ctx, [[rug[0] - rug[2] / 2 + 70, rug[1] - 30], [rug[0] + rug[2] / 2 - 70, rug[1] - 30], [rug[0] + rug[2] / 2 - 35, rug[1] + 30], [rug[0] - rug[2] / 2 + 35, rug[1] + 30]], null, { w: 3, stroke: '#ffffff' }); }
  if (picture) { const [px, py, pc] = picture; rrect(ctx, px - 80, py - 60, 160, 120, 4, '#b88a5a'); rrect(ctx, px - 66, py - 46, 132, 92, 2, pc || '#a9daf5', { w: 3 }); poly(ctx, [[px - 66, py + 46], [px - 20, py - 6], [px + 10, py + 24], [px + 34, py + 4], [px + 66, py + 46]], '#6cbb63', { w: 3 }); circ(ctx, px + 36, py - 22, 12, '#ffd45e', { w: 3 }); }
  if (plant) { const [px, py] = plant; rrect(ctx, px - 40, py - 80, 80, 80, 10, '#d9774a'); for (const [a, c] of [[-0.9, '#4c9a52'], [-0.4, '#5fae5a'], [0, '#6cbb63'], [0.4, '#5fae5a'], [0.9, '#4c9a52']]) { ctx.save(); ctx.translate(px, py - 80); ctx.rotate(a); ell(ctx, 0, -70, 22, 70, c, 0, { stroke: INK }); line(ctx, [0, -10], [0, -120], { color: '#3a7a40', w: 3 }); ctx.restore(); } }
  return BW;
}
export function shade(hex, d) { const v = hex.match(/\w\w/g).map(h => Math.max(0, Math.min(255, parseInt(h, 16) + d))); return '#' + v.map(n => n.toString(16).padStart(2, '0')).join(''); }
export function windowPane(ctx, x, y, w, h, { snow = false, night = false, t = 0 } = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip(); flatRect(ctx, x, y, w, h, night ? '#2b3a66' : '#a9daf5');
  if (!night) circ(ctx, x + w * 0.72, y + h * 0.28, 28, '#ffd45e', { stroke: null }); else circ(ctx, x + w * 0.72, y + h * 0.28, 22, '#fff2b0', { stroke: null });
  if (!night) { ctx.fillStyle = '#ffffff'; for (const [dx, dy, r] of [[0.2, 0.3, 22], [0.32, 0.26, 28], [0.44, 0.3, 20]]) { ctx.beginPath(); ctx.arc(x + w * dx, y + h * dy, r, 0, 7); ctx.fill(); } }
  ctx.fillStyle = night ? '#1c2544' : '#8fb5d3'; for (let i = 0; i < 6; i++) { const bh = h * (0.18 + ((i * 37) % 30) / 100); ctx.fillRect(x + i * w / 6, y + h - bh, w / 6 - 4, bh); }
  if (night) { ctx.fillStyle = '#ffe08a'; for (let i = 0; i < 10; i++) ctx.fillRect(x + 8 + (i * 47) % (w - 16), y + h - 12 - (i * 19) % (h * 0.15), 5, 6); }
  ctx.restore(); rrect(ctx, x, y, w, h, 2, null, { w: 10, stroke: '#ffffff' }); rrect(ctx, x, y, w, h, 2, null);
  line(ctx, [x + w / 2, y], [x + w / 2, y + h], { color: '#ffffff', w: 9 }); rrect(ctx, x - 14, y + h, w + 28, 16, 3, '#ffffff');
  const cc = night ? '#6a7fb8' : '#f2b880'; poly(ctx, [[x - 40, y - 24], [x + 22, y - 24], [x + 14, y + h + 30], [x - 46, y + h + 30]], cc); poly(ctx, [[x + w - 22, y - 24], [x + w + 40, y - 24], [x + w + 46, y + h + 30], [x + w - 14, y + h + 30]], cc); rrect(ctx, x - 60, y - 34, w + 120, 14, 7, '#b88a5a');
}
export function flatRect(ctx, x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); }
export function clock(ctx, x, y, t, r = 50, night = false) { circ(ctx, x, y, r, '#ffffff'); circ(ctx, x, y, r - 10, null, { w: 2.5 }); line(ctx, [x, y], [x - r * 0.35, y + r * 0.2], { w: 5 }); line(ctx, [x, y], [x, y - r * 0.6], { w: 4 }); }
export function bookshelf(ctx, x, y, w, h) {
  rrect(ctx, x, y, w, h, 4, '#a8754a'); const rows = Math.floor(h / 120);
  for (let r = 0; r < rows; r++) { const yy = y + 14 + r * 120; rrect(ctx, x + 12, yy, w - 24, 100, 2, '#7a5232', { stroke: null });
    let bx = x + 16; let k = r * 7; while (bx < x + w - 40) { const bw = 20 + (k * 13) % 16, bh = 70 + (k * 7) % 26; rrect(ctx, bx, yy + 100 - bh, bw, bh, 2, ['#6f8fc6', '#d9a54a', '#86b07a', '#c86b5a', '#8a7fc0', '#5fb8a6'][k % 6], { w: 3 }); bx += bw + 3; k++; } }
}
export function desk(ctx, x, y, w) { rrect(ctx, x, y, w, 26, 4, '#b88a5a'); rrect(ctx, x + 14, y + 26, 20, 140, 3, '#9c6a40'); rrect(ctx, x + w - 34, y + 26, 20, 140, 3, '#9c6a40'); }
export function camera(ctx, z, cx = W / 2, cy = H / 2) { ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy); }
