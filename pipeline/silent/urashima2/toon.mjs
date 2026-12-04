// カートゥーン風キャラ（太い線・肌色の顔・大きな表情）。コード描画のオリジナル。
import { createCanvas, text } from '../../moshimo/flat.mjs';
export { createCanvas, text };
export const INK = '#2a2220', TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, prog = (t, a, b) => clamp((t - a) / (b - a));
export const ease = t => { t = clamp(t); return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }, easeOut = t => 1 - Math.pow(1 - clamp(t), 3);
export const easeBack = t => { t = clamp(t); const c1 = 1.9, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
export const G = { ctx: null, sc: 1, camz: 1, t: 0, clean: false };
const lw = (k = 1) => (G.clean ? 4.6 : 3.6) * k * Math.pow(G.camz, 0.45) / (G.sc * G.camz);
const jit = (x, y, k) => { const b = Math.floor(G.t * 8); const h = Math.sin(x * 12.9898 + y * 78.233 + b * 37.7 + k * 3.1) * 43758.5453; return (h - Math.floor(h)) - 0.5; };
function wob(pts, close) { if (G.clean) return pts; const amp = 2.2 / (G.sc * G.camz), out = []; const n = pts.length, m = close ? n : n - 1;
  for (let i = 0; i < m; i++) { const a = pts[i], b = pts[(i + 1) % n], d = Math.hypot(b[0] - a[0], b[1] - a[1]), steps = Math.max(1, Math.min(12, Math.round(d * G.sc * G.camz / 18)));
    for (let k = 0; k < steps; k++) { const u = k / steps, x = a[0] + (b[0] - a[0]) * u, y = a[1] + (b[1] - a[1]) * u; out.push([x + jit(x, y, 1) * amp, y + jit(x, y, 2) * amp]); } }
  if (!close) out.push(pts[n - 1]); return out; }
function pathPts(pts, close, smooth) { const c = G.ctx; c.beginPath(); if (!smooth) pts = wob(pts, close); const n = pts.length;
  if (!smooth) { pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); if (close) c.closePath(); return; }
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  if (close) { const m = mid(pts[n - 1], pts[0]); c.moveTo(m[0], m[1]); for (let i = 0; i < n; i++) { const p = pts[i], m2 = mid(p, pts[(i + 1) % n]); c.quadraticCurveTo(p[0], p[1], m2[0], m2[1]); } c.closePath(); }
  else { c.moveTo(...pts[0]); for (let i = 1; i < n - 1; i++) { const m2 = mid(pts[i], pts[i + 1]); c.quadraticCurveTo(pts[i][0], pts[i][1], m2[0], m2[1]); } c.lineTo(...pts[n - 1]); } }
function fs(fill, o) { const c = G.ctx; if (fill) { c.fillStyle = fill; c.fill(); } if (o.stroke !== null) { c.lineWidth = lw(o.w ?? 1); c.lineJoin = 'round'; c.lineCap = 'round'; c.strokeStyle = o.stroke ?? INK; c.stroke(); } }
export function shape(pts, fill, o = {}) { pathPts(pts, o.close ?? true, o.smooth ?? false); fs(fill, o); }
export function E(x, y, rx, ry, fill, o = {}) { const c = G.ctx; rx = Math.abs(rx); ry = Math.abs(ry); const scr = Math.max(rx, ry) * G.sc * G.camz;
  if (scr < 14 || G.clean) { c.beginPath(); c.ellipse(x, y, rx, ry, o.rot ?? 0, o.a0 ?? 0, o.a1 ?? TAU); if (o.a0 !== undefined && fill) c.closePath(); fs(fill, o); return; }
  const a0 = o.a0 ?? 0, a1 = o.a1 ?? TAU, full = o.a0 === undefined, n = Math.min(64, Math.max(16, Math.round(scr / 5))), r = o.rot ?? 0, amp = 1.6 / (G.sc * G.camz), pts = [];
  for (let i = 0; i <= n; i++) { if (full && i === n) break; const a = a0 + (a1 - a0) * i / n, ex = Math.cos(a) * rx, ey = Math.sin(a) * ry; const px = x + ex * Math.cos(r) - ey * Math.sin(r), py = y + ex * Math.sin(r) + ey * Math.cos(r); pts.push([px + jit(px, py, 3) * amp, py + jit(px, py, 4) * amp]); }
  c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); if (full || fill) c.closePath(); fs(fill, o); }
export function L(a, b, o = {}) { const c = G.ctx; c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineWidth = lw(o.w ?? 1); c.lineCap = 'round'; c.strokeStyle = o.color ?? INK; c.stroke(); }
export function curve(pts, o = {}) { pathPts(pts, false, true); const c = G.ctx; c.lineWidth = lw(o.w ?? 1); c.lineCap = 'round'; c.lineJoin = 'round'; c.strokeStyle = o.color ?? INK; c.stroke(); }
export function arc(x, y, r, a0, a1, o = {}) { const c = G.ctx; c.beginPath(); c.arc(x, y, r, a0, a1); if (o.fill) { c.closePath(); c.fillStyle = o.fill; c.fill(); } c.lineWidth = lw(o.w ?? 1); c.lineCap = 'round'; c.strokeStyle = o.color ?? INK; c.stroke(); }
export function tube(pts, w, color) { const c = G.ctx; c.lineCap = 'round'; c.lineJoin = 'round';
  c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.lineWidth = w + lw(2); c.strokeStyle = INK; c.stroke();
  c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.lineWidth = w; c.strokeStyle = color; c.stroke(); }
// ---------- emotes (drawn un-mirrored) ----------
export function exclaim(x, y, k, col = '#ff4d3d') { if (k <= 0) return; const c = G.ctx; c.save(); c.translate(x, y); const s = easeBack(k) * 0.7; c.scale(s, s);
  shape([[-14, -70], [14, -70], [7, -8], [-7, -8]], col, { w: 1.2 }); E(0, 12, 11, 11, col, { w: 1.2 }); c.restore(); }
export function note(x, y, k, rot = 0) { if (k <= 0) return; const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); c.globalAlpha = Math.min(1, k * 3) * (1 - Math.max(0, k - 0.7) / 0.3);
  E(0, 0, 13, 10, INK, { rot: -0.4, stroke: null }); L([11, -3], [11, -48], { w: 1 }); curve([[11, -48], [26, -40], [24, -24]], { w: 1 }); c.restore(); }
export function sweat(x, y, s = 1) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[0, -18], [11, 4], [0, 12], [-11, 4]], '#9fd8ff', { smooth: true, w: 0.8 }); E(-3, 2, 3, 4, '#fff', { stroke: null }); c.restore(); }
export function sparkle(x, y, r, col = '#ffe14d') { shape([[x, y - r], [x + r * 0.25, y - r * 0.25], [x + r, y], [x + r * 0.25, y + r * 0.25], [x, y + r], [x - r * 0.25, y + r * 0.25], [x - r, y], [x - r * 0.25, y - r * 0.25]], col, { w: 0.7 }); }
export function puff(x, y, r, a = 1) { const c = G.ctx; c.save(); c.globalAlpha = a; E(x, y, r, r * 0.8, '#fff8e8', { w: 0.8 }); c.restore(); }
// ---------- face ----------
function face(hr, fc, blink) {
  const c = G.ctx, ex = [0.16 * hr, 0.6 * hr], ey = -0.02 * hr, lx = (fc.look?.[0] ?? 0.3) * hr * 0.07, ly = (fc.look?.[1] ?? 0) * hr * 0.07;
  const eyes = blink && !['happy', 'closed'].includes(fc.eyes) ? 'closed' : (fc.eyes || 'normal');
  ex.forEach((x, i) => { const k = i ? 0.86 : 1, rx = 0.13 * hr * k, ry = 0.16 * hr * k;
    if (eyes === 'happy') { arc(x, ey + 0.06 * hr, rx * 1.05, 1.1 * Math.PI, 1.9 * Math.PI, { w: 1.3 }); return; }
    if (eyes === 'closed') { arc(x, ey - 0.02 * hr, rx, 0.15 * Math.PI, 0.85 * Math.PI, { w: 1.3 }); return; }
    if (eyes === 'squeeze') { L([x - rx, ey - ry * 0.5 + (i ? 0 : 0)], [x + rx * 0.6, ey], { w: 1.3 }); L([x + rx * 0.6, ey], [x - rx, ey + ry * 0.5], { w: 1.3 }); return; }
    const big = eyes === 'wide' ? 1.25 : eyes === 'sparkle' || eyes === 'tearful' ? 1.12 : 1;
    E(x, ey, rx * big, ry * big, '#ffffff', { w: 1 });
    const pr = eyes === 'wide' ? 0.055 * hr : eyes === 'sparkle' || eyes === 'tearful' ? 0.1 * hr : 0.075 * hr;
    E(x + lx, ey + ly + (eyes === 'sad' ? 0.04 * hr : 0), pr * k, pr * 1.15 * k, eyes === 'sparkle' ? '#3a2a5a' : INK, { stroke: null });
    E(x + lx + pr * 0.35, ey + ly - pr * 0.45, pr * 0.38, pr * 0.38, '#fff', { stroke: null });
    if (eyes === 'sparkle') { sparkle(x + lx - pr * 0.3, ey + ly + pr * 0.4, pr * 0.5, '#ffffff'); }
    if (eyes === 'tearful') { E(x + lx - pr * 0.4, ey + ly + pr * 0.4, pr * 0.22, pr * 0.22, '#fff', { stroke: null }); c.save(); c.globalAlpha = 0.55; E(x, ey + ry * 0.75, rx * 1.1, ry * 0.35, '#8fd3ff', { stroke: null, a0: 0, a1: Math.PI }); c.restore(); }
    if (eyes === 'sad' || eyes === 'tired') { const d = eyes === 'tired' ? 0.25 : 0; shape([[x - rx * 1.25, ey - ry * (1.25 - d * 2)], [x + rx * 1.25, ey - ry * (1.25 - d * 2)], [x + rx * 1.25, ey - ry * (0.25 - d * 2)], [x - rx * 1.25, ey - ry * (0.2 - d * 2) + (eyes === 'sad' ? (i ? -ry * 0.4 : ry * 0.25) : 0)]], fc.skin, { stroke: null }); L([x - rx * 1.1, ey - ry * (0.25 - d * 2) + (eyes === 'sad' ? (i ? -ry * 0.35 : ry * 0.2) : 0)], [x + rx * 1.1, ey - ry * (0.25 - d * 2) + (eyes === 'sad' ? (i ? ry * 0.2 : -ry * 0.35) : 0)], { w: 1.1 }); }
    if (eyes === 'mean') { shape([[x - rx * 1.3, ey - ry * 1.3], [x + rx * 1.3, ey - ry * 1.3], [x + rx * 1.3, ey - ry * 0.1], [x - rx * 1.3, ey - ry * 0.45]], fc.skin, { stroke: null }); L([x - rx * 1.1, ey - ry * 0.42], [x + rx * 1.1, ey - ry * 0.12], { w: 1.2 }); }
  });
  // brows
  const b = fc.brows || 'normal', by = -0.3 * hr - (b === 'up' ? 0.1 * hr : 0);
  ex.forEach((x, i) => { const s = i ? 1 : -1; let a = 0, dy = 0;
    if (b === 'worried') a = s * 0.35; if (b === 'angry') a = -s * 0.4; if (b === 'up') dy = -0.03 * hr; if (b === 'determined') a = -s * 0.22;
    const w = 0.15 * hr; L([x - w * Math.cos(a), by + dy - w * Math.sin(a)], [x + w * Math.cos(a), by + dy + w * Math.sin(a)], { w: 1.8 }); });
  // mouth
  const mx = 0.5 * hr, my = 0.47 * hr, m = fc.mouth || 'smile', op = fc.open ?? 1;
  if (m === 'smile') arc(mx, my - 0.12 * hr, 0.16 * hr, 0.18 * Math.PI, 0.82 * Math.PI, { w: 1.2 });
  if (m === 'flat') L([mx - 0.1 * hr, my], [mx + 0.1 * hr, my], { w: 1.2 });
  if (m === 'frown') arc(mx, my + 0.13 * hr, 0.14 * hr, 1.2 * Math.PI, 1.8 * Math.PI, { w: 1.2 });
  if (m === 'wavy') curve([[mx - 0.16 * hr, my], [mx - 0.08 * hr, my - 0.05 * hr], [mx, my + 0.03 * hr], [mx + 0.08 * hr, my - 0.05 * hr], [mx + 0.16 * hr, my + 0.02 * hr]], { w: 1.2 });
  if (m === 'o') E(mx, my, 0.065 * hr, 0.08 * hr * op, '#7a2b2b', { w: 1.1 });
  if (m === 'whistle') E(mx + 0.06 * hr, my - 0.02 * hr, 0.05 * hr, 0.05 * hr, '#7a2b2b', { w: 1.1 });
  if (m === 'open' || m === 'scream') { const ry = (m === 'scream' ? 0.17 : 0.11) * hr * op; E(mx, my + ry * 0.3, 0.12 * hr, ry, '#7a2b2b', { w: 1.1 }); E(mx, my + ry * 0.85, 0.07 * hr, ry * 0.4, '#ff8c8c', { stroke: null }); }
  if (m === 'grin' || m === 'laugh') { const ry = (m === 'laugh' ? 0.2 : 0.13) * hr * op; c.save(); c.beginPath(); c.moveTo(mx - 0.2 * hr, my - 0.05 * hr); c.lineTo(mx + 0.2 * hr, my - 0.08 * hr); c.quadraticCurveTo(mx + 0.12 * hr, my + ry * 1.6, mx - 0.03 * hr, my + ry * 1.3); c.quadraticCurveTo(mx - 0.18 * hr, my + ry, mx - 0.2 * hr, my - 0.05 * hr); c.closePath(); c.fillStyle = '#7a2b2b'; c.fill(); c.save(); c.clip();
    c.fillStyle = '#fff'; c.fillRect(mx - 0.25 * hr, my - 0.12 * hr, 0.5 * hr, 0.1 * hr); E(mx, my + ry * 1.25, 0.1 * hr, 0.07 * hr, '#ff8c8c', { stroke: null }); c.restore(); c.lineWidth = lw(1.1); c.strokeStyle = INK; c.lineJoin = 'round'; c.stroke(); c.restore(); }
  if (m === 'smirk') { curve([[mx - 0.15 * hr, my - 0.02 * hr], [mx + 0.02 * hr, my + 0.06 * hr], [mx + 0.18 * hr, my - 0.08 * hr]], { w: 1.2 }); }
  if (m === 'clench') { E(mx, my, 0.14 * hr, 0.06 * hr, '#fff', { w: 1.1 }); L([mx - 0.12 * hr, my], [mx + 0.12 * hr, my], { w: 0.6 }); }
  if (fc.blush) ex.forEach((x, i) => { c.save(); c.globalAlpha = 0.55; E(x - (i ? 0 : 0.04 * hr), 0.24 * hr, 0.1 * hr, 0.055 * hr, '#ff8aa0', { stroke: null }); c.restore(); });
  if (fc.tears) { const tt = G.t; ex.forEach((x, i) => { c.save(); c.globalAlpha = 0.85; const len = 0.55 * hr * fc.tears; c.beginPath(); c.moveTo(x - 0.06 * hr, ey + 0.12 * hr);
    for (let k = 0; k <= 6; k++) c.lineTo(x - 0.06 * hr + Math.sin(tt * 18 + k + i) * 0.02 * hr, ey + 0.12 * hr + len * k / 6); c.lineTo(x + 0.06 * hr, ey + 0.12 * hr + len); c.lineTo(x + 0.06 * hr, ey + 0.12 * hr); c.closePath(); c.fillStyle = '#8fd3ff'; c.fill(); c.lineWidth = lw(0.6); c.strokeStyle = '#4a8fc0'; c.stroke(); c.restore();
      for (let d = 0; d < 2; d++) { const ph = (tt * 2.2 + d * 0.5 + i * 0.25) % 1; E(x + (i ? 1 : -1) * 0.25 * hr * ph, ey + 0.12 * hr + len + ph * 0.3 * hr, 0.035 * hr, 0.05 * hr, '#8fd3ff', { w: 0.5 }); } }); }
  if (fc.gloom) { c.save(); c.globalAlpha = 0.6; for (let k = 0; k < 5; k++) L([-0.3 * hr + k * 0.2 * hr, -0.95 * hr], [-0.3 * hr + k * 0.2 * hr, -0.55 * hr], { w: 0.9, color: '#5a6ad0' }); c.restore(); }
}
// ---------- hair styles (head-local, forward = +x) ----------
const H = (hr, pts) => pts.map(([x, y]) => [x * hr, y * hr]);
export const HAIR = {
  taro: { back: (hr) => { E(-0.12 * hr, -1.08 * hr, 0.22 * hr, 0.16 * hr, '#231c1a'); L([-0.12 * hr, -0.98 * hr], [-0.12 * hr, -0.92 * hr], { w: 3, color: '#f5f5f5' }); },
    front: (hr, t) => { shape(H(hr, [[-0.98, 0.3], [-1.04, -0.35], [-0.75, -0.85], [-0.15, -1.04], [0.5, -0.94], [0.9, -0.58], [0.96, -0.28], [0.74, -0.4], [0.66, -0.16], [0.46, -0.36], [0.3, -0.12], [0.1, -0.34], [-0.1, -0.14], [-0.32, -0.3], [-0.42, 0.05], [-0.62, 0.36]]), '#231c1a', { w: 1 });
      for (const [a, b] of [[-0.7, -0.6], [-0.4, -0.75], [-0.1, -0.8], [0.25, -0.75]]) curve(H(hr, [[a, b - 0.2], [a + 0.12, b], [a + 0.1, b + 0.15]]), { w: 0.6, color: '#555' });
      curve(H(hr, [[-0.97, -0.42], [-0.2, -0.66], [0.55, -0.66], [0.97, -0.5]]), { w: 6.5, color: INK }); curve(H(hr, [[-0.97, -0.42], [-0.2, -0.66], [0.55, -0.66], [0.97, -0.5]]), { w: 4.6, color: '#f2f2f2' });
      const sw = Math.sin(t * 7) * 0.12; shape(H(hr, [[-0.95, -0.45], [-1.45, -0.55 + sw], [-1.38, -0.32 + sw], [-0.95, -0.36]]), '#f2f2f2', { w: 0.9 }); shape(H(hr, [[-0.95, -0.4], [-1.32, -0.15 - sw], [-1.22, 0.0 - sw], [-0.92, -0.3]]), '#f2f2f2', { w: 0.9 }); } },
  bowl: { front: (hr) => shape(H(hr, [[-1.0, 0.32], [-1.04, -0.4], [-0.7, -0.92], [0, -1.08], [0.7, -0.88], [1.02, -0.3], [0.98, -0.2], [-0.35, -0.24], [-0.5, 0.32]]), '#6b3d22', { w: 1 }) },
  spiky: { front: (hr) => shape(H(hr, [[-0.95, 0.25], [-1.1, -0.3], [-0.95, -0.55], [-0.95, -0.85], [-0.6, -0.85], [-0.4, -1.15], [-0.15, -0.95], [0.15, -1.18], [0.3, -0.92], [0.65, -1.0], [0.68, -0.72], [0.98, -0.6], [0.9, -0.32], [0.55, -0.3], [0.25, -0.42], [-0.1, -0.3], [-0.35, -0.4], [-0.45, 0.0], [-0.6, 0.3]]), '#2b2b33', { w: 1 }) },
  buns: { back: (hr) => { E(-0.55 * hr, -0.95 * hr, 0.3 * hr, 0.28 * hr, '#3a2418'); E(0.35 * hr, -1.05 * hr, 0.3 * hr, 0.28 * hr, '#3a2418'); },
    front: (hr) => { shape(H(hr, [[-0.98, 0.45], [-1.04, -0.4], [-0.7, -0.92], [0, -1.06], [0.7, -0.88], [1.0, -0.35], [0.8, -0.3], [0.6, -0.45], [0.35, -0.25], [0.05, -0.45], [-0.3, -0.3], [-0.45, 0.1], [-0.6, 0.45]]), '#3a2418', { w: 1 }); E(-0.1 * hr, -0.95 * hr, 0.1 * hr, 0.08 * hr, '#ff6b8b', { w: 0.8 }); } },
};
// ---------- person ----------
// x,y = feet on ground. spec: skin, top, obi, hr, sh(shoulder y), leg, arm1, arm2, hair, sandal
export const SPEC = {
  taro: { skin: '#f6cfa4', top: '#3f6a9e', top2: '#2e5180', obi: '#8a5a2b', hr: 46, sh: -300, hem: -120, leg: 145, arm1: 82, arm2: 74, hair: 'taro', sandal: '#7a4a2a', bw: 44 },
  kid1: { skin: '#f8d4ae', top: '#d9a441', top2: '#b0832a', obi: '#7a4a2a', hr: 40, sh: -185, hem: -70, leg: 88, arm1: 52, arm2: 46, hair: 'bowl', sandal: '#7a4a2a', bw: 30 },
  kid2: { skin: '#f2c595', top: '#6f9a5a', top2: '#557a44', obi: '#6b3d2b', hr: 39, sh: -180, hem: -68, leg: 85, arm1: 50, arm2: 45, hair: 'spiky', sandal: '#7a4a2a', bw: 30 },
  kid3: { skin: '#fbd9b9', top: '#e58aa8', top2: '#c36a88', obi: '#f0d27a', hr: 39, sh: -172, hem: -64, leg: 80, arm1: 48, arm2: 43, hair: 'buns', sandal: '#7a4a2a', bw: 28 },
};
export const POSE = {
  stand: { armF: [0.15, 0.05], armB: [-0.15, -0.05], legF: [0.06, 0.06], legB: [-0.06, -0.06] },
  walk: (p, a = 1) => { const s = Math.sin(p) * a; return { legF: [0.5 * s, 0.5 * s - Math.max(0, -s) * 0.6], legB: [-0.5 * s, -0.5 * s - Math.max(0, s) * 0.6], armF: [-0.45 * s, -0.45 * s + 0.4], armB: [0.45 * s, 0.45 * s + 0.4], bob: Math.abs(Math.cos(p)) * 6 * a }; },
  run: (p) => { const s = Math.sin(p); return { legF: [0.9 * s, 0.9 * s - Math.max(0, -s) * 1.2], legB: [-0.9 * s, -0.9 * s - Math.max(0, s) * 1.2], armF: [-0.9 * s, -0.9 * s + 1.4], armB: [0.9 * s, 0.9 * s + 1.4], bob: Math.abs(Math.cos(p)) * 14, lean: 0.22 }; },
  sit: { legF: [1.45, 0.15], legB: [1.35, 0.05], drop: 135 },
  kneel: { legF: [1.1, -1.57], legB: [0.5, -1.57], drop: 100 },
};
export function person(x, y, sp, o = {}) {
  const c = G.ctx, s = o.s ?? 1, f = o.f ?? 1, p = { ...POSE.stand, ...(o.pose || {}) }, t = G.t;
  const S = typeof sp === 'string' ? SPEC[sp] : sp, hr = S.hr;
  c.save(); c.translate(x, y - (p.bob ?? 0) * s); c.scale(f * s, s * (o.squash ?? 1)); c.rotate(p.lean ?? o.lean ?? 0); const sc0 = G.sc; G.sc = s;
  if (o.shadow !== false) { c.save(); c.rotate(-(p.lean ?? 0)); c.globalAlpha = 0.18; E(0, 4, S.bw * 1.4, 9, '#000', { stroke: null }); c.restore(); }
  const drop = (p.drop ?? 0), hipY = -S.leg + drop, l1 = S.leg * 0.52, l2 = S.leg * 0.52;
  c.translate(0, drop * 0); 
  const leg = (a, hx) => { const k = [hx + Math.sin(a[0]) * l1, hipY + Math.cos(a[0]) * l1], ft = [k[0] + Math.sin(a[1]) * l2, k[1] + Math.cos(a[1]) * l2];
    tube([[hx, hipY], k, ft], S.leg * 0.15, S.skin); E(ft[0] + 9, ft[1] + 2, S.leg * 0.15, S.leg * 0.065, S.sandal, { w: 0.9 }); };
  const shY = S.sh + drop, arm = (a, sx, front) => { const e = [sx + Math.sin(a[0]) * S.arm1, shY + 14 + Math.cos(a[0]) * S.arm1], h = [e[0] + Math.sin(a[1]) * S.arm2, e[1] + Math.cos(a[1]) * S.arm2];
    tube([e, h], S.arm1 * 0.2, S.skin); tube([[sx, shY + 14], e], S.arm1 * 0.42, front ? S.top : S.top2); E(h[0], h[1], S.arm1 * 0.14, S.arm1 * 0.16, S.skin, { w: 0.9 }); E(h[0] + S.arm1 * 0.1, h[1] - S.arm1 * 0.06, S.arm1 * 0.05, S.arm1 * 0.08, S.skin, { w: 0.7 }); return h; };
  const hands = {};
  hands.back = arm(p.armB, -S.bw * 0.3, false);
  if (o.propBack) o.propBack(hands);
  leg(p.legB, -S.bw * 0.22); leg(p.legF, S.bw * 0.2);
  // body (kimono)
  const top = shY, hem = Math.min(S.hem + drop, hipY + S.leg * 0.25), bw = S.bw;
  shape([[-bw * 0.95, top + 4], [bw * 0.95, top + 4], [bw * 1.12, hem], [-bw * 1.1, hem]], S.top, { w: 1 });
  shape([[-bw * 0.3, top], [bw * 0.12, top + (hem - top) * 0.38], [bw * 0.62, top]], '#ffffff', { w: 0.9, close: false });
  L([bw * 0.12, top + (hem - top) * 0.38], [bw * 0.5, hem], { w: 0.8 });
  const oy = top + (hem - top) * 0.5; shape([[-bw * 1.0, oy - 12 * (S.hr / 74)], [bw * 1.04, oy - 12 * (S.hr / 74)], [bw * 1.06, oy + 10 * (S.hr / 74)], [-bw * 1.03, oy + 10 * (S.hr / 74)]], S.obi, { w: 0.9 });
  for (const fx of [-0.5, 0.0, 0.55]) curve([[bw * fx, oy + 14], [bw * (fx + 0.05), (oy + hem) / 2], [bw * (fx + 0.1), hem - 6]], { w: 0.55, color: '#1d3557' });
  if (o.basket) { const bx = -bw * 0.9, by = oy + 10; shape([[bx - 30, by], [bx + 28, by], [bx + 22, by + 52], [bx - 24, by + 52]], '#c9a15b', { w: 0.9 }); for (let k = 0; k < 3; k++) L([bx - 26 + k * 2, by + 14 + k * 13], [bx + 24 - k * 2, by + 14 + k * 13], { w: 0.5, color: '#8a6a32' });
    if (o.basket > 0) shape([[bx - 4, by], [bx - 16, by - 26], [bx + 6, by - 30], [bx + 4, by]], '#9fb7c9', { w: 0.8 }); }
  tube([[4, top + 6], [6, top - 14]], S.hr * 0.42, S.skin);
  // head
  c.save(); c.translate(0, top); c.rotate(o.tilt ?? 0); const hcx = 6, hcy = -hr * 0.88;
  c.translate(hcx, hcy); const hs = HAIR[S.hair];
  if (hs.back) hs.back(hr, t);
  shape([[-0.95 * hr, -0.1 * hr], [-0.85 * hr, -0.7 * hr], [-0.3 * hr, -1.02 * hr], [0.4 * hr, -0.95 * hr], [0.88 * hr, -0.5 * hr], [0.95 * hr, 0.1 * hr], [0.8 * hr, 0.62 * hr], [0.4 * hr, 0.98 * hr], [-0.1 * hr, 1.0 * hr], [-0.6 * hr, 0.75 * hr], [-0.9 * hr, 0.35 * hr]], S.skin, { smooth: true, w: 1.05 });
  E(-0.38 * hr, 0.12 * hr, 0.15 * hr, 0.2 * hr, S.skin, { w: 0.95 }); arc(-0.38 * hr, 0.12 * hr, 0.07 * hr, -1.2, 1.2, { w: 0.6 });
  const fc = { skin: S.skin, ...(o.face || {}) }; const blink = o.blink ?? (((t + (o.seed ?? 0)) % 3.3) < 0.11);
  face(hr, fc, blink);
  E(0.95 * hr, 0.16 * hr, 0.21 * hr, 0.17 * hr, S.skin, { w: 0.95, a0: -2.0, a1: 2.3 }); arc(0.95 * hr, 0.24 * hr, 0.06 * hr, 0.2, 1.6, { w: 0.6 });
  hs.front(hr, t);
  if (o.face?.sweat) { c.save(); c.scale(1, 1); sweat(-0.75 * hr, -0.45 * hr, hr / 74); sweat(-0.95 * hr, -0.1 * hr, 0.7 * hr / 74); c.restore(); }
  if (o.face?.vein) { const v = 0.12 * hr; for (const a of [0.4, 1.97, 3.54, 5.11]) curve([[0.55 * hr + Math.cos(a) * v, -0.72 * hr + Math.sin(a) * v], [0.55 * hr + Math.cos(a + 0.6) * v * 0.3, -0.72 * hr + Math.sin(a + 0.6) * v * 0.3], [0.55 * hr + Math.cos(a + 1.2) * v, -0.72 * hr + Math.sin(a + 1.2) * v]], { w: 1.3, color: '#e0303a' }); }
  if (o.exclaim) { c.save(); c.scale(f, 1); exclaim(0.0 * hr * f, -1.55 * hr, o.exclaim); c.restore(); }
  if (o.notes) { c.save(); c.scale(f, 1); for (let k = 0; k < 3; k++) { const ph = ((t * 0.7 + k / 3) % 1); note(f * (0.9 * hr + ph * 60), -0.9 * hr - ph * 110, ph, Math.sin(t * 3 + k) * 0.3); } c.restore(); }
  if (o.sparkles) { for (let k = 0; k < 4; k++) { const a = t * 2 + k * 1.57; c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 6 + k); sparkle(Math.cos(a) * hr * 1.4, Math.sin(a) * hr * 1.1 - 0.3 * hr, 14 + 6 * Math.sin(t * 5 + k)); c.restore(); } }
  const head = c.getTransform(); c.restore();
  hands.front = arm(p.armF, S.bw * 0.45, true);
  if (o.propFront) o.propFront(hands);
  G.sc = sc0; c.restore(); return { hands, head };
}
// ---------- turtle ----------
export function turtle(x, y, o = {}) {
  const c = G.ctx, s = o.s ?? 1, f = o.f ?? 1, t = G.t, fc = o.face || {};
  c.save(); c.translate(x + (o.shake ? Math.sin(t * 60) * 3 : 0), y); c.scale(f * s, s); const sc0 = G.sc; G.sc = s;
  if (o.shadow !== false) { c.save(); c.globalAlpha = 0.18; E(0, 4, 150, 14, '#000', { stroke: null }); c.restore(); }
  const fl = o.flap ?? 0, GR = '#8fb86a', GR2 = '#5a7a3c', SH = '#7a8f4a';
  E(-112, -10, 46, 18, GR, { w: 0.9, rot: -0.35 + fl * 0.3 }); E(-60, -4, 34, 16, GR, { w: 0.9 });
  const ext = o.head ?? 1, hx = 120 + 75 * ext, hy = -62 - (o.lift ?? 0) * 40 + (o.bow ?? 0) * 55;
  if (ext > 0.05) { tube([[95, -48], [lerp(100, hx - 30, 1), hy + 14]], 38, GR); }
  // shell
  c.beginPath(); c.moveTo(-132, -14); c.bezierCurveTo(-128, -170, 128, -170, 132, -14); c.closePath(); c.fillStyle = SH; c.fill(); c.save(); c.clip();
  for (const [a, b, rx] of [[0, -95, 44], [-72, -60, 36], [72, -60, 36], [-38, -30, 30], [38, -30, 30], [-112, -26, 26], [112, -26, 26], [0, -30, 26]]) { c.beginPath(); for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + Math.PI / 6; const px = a + Math.cos(an) * rx, py = b + Math.sin(an) * rx * 0.75; k ? c.lineTo(px, py) : c.moveTo(px, py); } c.closePath(); c.fillStyle = '#a3a35c'; c.fill(); c.lineWidth = lw(0.8); c.strokeStyle = GR2; c.stroke(); }
  c.restore(); c.beginPath(); c.moveTo(-132, -14); c.bezierCurveTo(-128, -170, 128, -170, 132, -14); c.closePath(); c.lineWidth = lw(1.05); c.strokeStyle = INK; c.stroke();
  shape([[-140, -24], [140, -24], [134, -4], [-134, -4]], '#f1dd8a', { w: 0.95 });
  if (o.patting) { }
  E(88, -6, 48, 18, GR, { w: 0.9, rot: 0.25 - fl * 0.45 });
  if (ext > 0.05) {
    c.save(); c.translate(hx, hy); c.rotate((o.headRot ?? 0));
    E(0, 0, 50, 44, GR, { w: 1.05 });
    const eyes = fc.eyes || 'normal', bl = ((t + 1.3) % 3.6) < 0.11 && !['happy', 'closed'].includes(eyes);
    for (const [ex, k] of [[2, 1], [30, 0.85]]) { const rx = 11 * k, ry = 14 * k;
      if (eyes === 'happy') { arc(ex, -6, rx, 1.1 * Math.PI, 1.9 * Math.PI, { w: 1.3 }); continue; }
      if (bl || eyes === 'closed') { arc(ex, -10, rx, 0.15 * Math.PI, 0.85 * Math.PI, { w: 1.3 }); continue; }
      const big = eyes === 'tearful' || eyes === 'scared' ? 1.2 : 1; E(ex, -10, rx * big, ry * big, '#fff', { w: 1 }); const pr = eyes === 'scared' ? 5 : eyes === 'tearful' ? 9 : 7;
      E(ex + 3 + (fc.look?.[0] ?? 0) * 4, -8 + (fc.look?.[1] ?? 0) * 4, pr * k, pr * 1.15 * k, INK, { stroke: null }); E(ex + 5, -12, pr * 0.4, pr * 0.4, '#fff', { stroke: null });
      if (eyes === 'tearful') { c.save(); c.globalAlpha = 0.55; E(ex, -2, rx * 1.1, ry * 0.4, '#8fd3ff', { stroke: null, a0: 0, a1: Math.PI }); c.restore(); } }
    const b = fc.brows; if (b) for (const [ex, sd] of [[2, -1], [30, 1]]) { const a = b === 'worried' ? sd * 0.4 : b === 'up' ? 0 : -sd * 0.3; L([ex - 11 * Math.cos(a), -36 - 11 * Math.sin(a)], [ex + 11 * Math.cos(a), -36 + 11 * Math.sin(a)], { w: 1.7 }); }
    const m = fc.mouth || 'smile';
    if (m === 'smile') arc(24, 10, 14, 0.15 * Math.PI, 0.85 * Math.PI, { w: 1.2 });
    if (m === 'grin') { E(24, 16, 14, 10, '#7a2b2b', { w: 1.1, a0: 0, a1: Math.PI }); }
    if (m === 'wavy') curve([[8, 20], [15, 15], [22, 21], [29, 15], [36, 20]], { w: 1.2 });
    if (m === 'cry') { E(24, 20, 12, 10, '#7a2b2b', { w: 1.1 }); }
    if (fc.blush) { c.save(); c.globalAlpha = 0.55; E(-4, 12, 9, 5, '#ff8aa0', { stroke: null }); E(38, 12, 8, 5, '#ff8aa0', { stroke: null }); c.restore(); }
    if (fc.tears) for (const ex of [2, 30]) { c.save(); c.globalAlpha = 0.85; const len = 40 * fc.tears; c.beginPath(); c.moveTo(ex - 5, 0); c.lineTo(ex - 5 + Math.sin(t * 20) * 1.5, len); c.lineTo(ex + 5, len); c.lineTo(ex + 5, 0); c.closePath(); c.fillStyle = '#8fd3ff'; c.fill(); c.lineWidth = lw(0.6); c.strokeStyle = '#4a8fc0'; c.stroke(); c.restore();
      const ph = (t * 2.5 + ex) % 1; E(ex + (ex > 10 ? 1 : -1) * 20 * ph, len + ph * 25, 3, 4.5, '#8fd3ff', { w: 0.5 }); }
    if (fc.sweat) sweat(-40, -40, 0.8);
    if (o.sparkles) for (let k = 0; k < 3; k++) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 6 + k); sparkle(-50 + k * 50, -70 - (k % 2) * 20, 12); c.restore(); }
    c.restore();
  } else { // hiding: eyes peeking from shell
    for (const ex of [118, 132]) { E(ex, -40, 6, 8, '#fff', { w: 0.8 }); E(ex + 1, -39, 3, 4, INK, { stroke: null }); }
  }
  if (o.shake) { c.save(); c.globalAlpha = 0.7; for (let k = 0; k < 3; k++) curve([[-150 - k * 12, -120 + k * 30], [-160 - k * 12, -105 + k * 30], [-150 - k * 12, -90 + k * 30]], { w: 1 }); c.restore(); }
  G.sc = sc0; c.restore(); return { head: [x + hx * f * s, y + hy * s] };
}
export function fish(x, y, s = 1, f = 1, col = '#9fb7c9', rot = 0) { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); c.scale(f * s, s); const sc0 = G.sc; G.sc = s * sc0;
  shape([[-48, 0], [-78, -24], [-72, 0], [-78, 24]], col, { w: 0.9 }); E(0, 0, 52, 26, col, { w: 1 }); arc(18, 0, 24, -1.1, 1.1, { w: 0.6 }); E(32, -6, 7, 7, '#fff', { w: 0.7 }); E(34, -6, 3.5, 3.5, INK, { stroke: null }); G.sc = sc0; c.restore(); }
