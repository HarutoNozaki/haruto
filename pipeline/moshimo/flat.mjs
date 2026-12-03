// Flat "explainer anime" style: clean outlines, flat fills, round white faces. Code-drawn.
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
const _local = new URL('../package.json', import.meta.url).pathname;
const _skill = '/root/.claude/skills/directing-stickman-videos/package.json';
const require = createRequire(existsSync(new URL('../node_modules/@napi-rs/canvas', import.meta.url).pathname) ? _local : _skill);
export const { createCanvas, GlobalFonts } = require('@napi-rs/canvas');
const FONT_DIR = process.env.FONT_DIR || new URL('./fonts', import.meta.url).pathname;
GlobalFonts.registerFromPath(`${FONT_DIR}/ZenMaruGothic-Bold.ttf`, 'ZenMaru');

export const W = 1080, H = 1920;
export const INK = '#2b2a29', LW = 4.5;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = t => { t = clamp(t); return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
export const easeOut = t => 1 - Math.pow(1 - clamp(t), 3);
export const easeBack = t => { t = clamp(t); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
export const prog = (t, a, b) => clamp((t - a) / (b - a));

export function poly(ctx, pts, fill, { stroke = INK, w = LW, close = true } = {}) {
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); if (close) ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.lineWidth = w; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.strokeStyle = stroke; ctx.stroke(); }
}
export function line(ctx, a, b, { color = INK, w = LW } = {}) { ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.strokeStyle = color; ctx.stroke(); }
export function circ(ctx, x, y, r, fill, { stroke = INK, w = LW } = {}) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (stroke) { ctx.lineWidth = w; ctx.strokeStyle = stroke; ctx.stroke(); } }
export function ell(ctx, x, y, rx, ry, fill, rot = 0, o = {}) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (o.stroke !== null && o.stroke !== undefined ? o.stroke : false) { ctx.lineWidth = o.w || LW; ctx.strokeStyle = o.stroke; ctx.stroke(); } }
export function rrect(ctx, x, y, w, h, r, fill, o = {}) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (o.stroke !== null) { ctx.lineWidth = o.w || LW; ctx.strokeStyle = o.stroke || INK; ctx.stroke(); } }
// thick outlined tube (sleeves, trouser legs)
export function tube(ctx, pts, w, color) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.lineWidth = w + LW * 2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p)); ctx.lineWidth = w; ctx.strokeStyle = color; ctx.stroke();
}
export function text(ctx, s, x, y, { size = 58, color = '#ffffff', outline = INK, ow = 10, align = 'center', alpha = 1, rot = 0 } = {}) {
  ctx.save(); ctx.globalAlpha = alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.font = `700 ${size}px ZenMaru`; ctx.textAlign = align; ctx.textBaseline = 'middle';
  if (outline) { ctx.lineWidth = ow; ctx.lineJoin = 'round'; ctx.strokeStyle = outline; ctx.strokeText(s, 0, 0); }
  ctx.fillStyle = color; ctx.fillText(s, 0, 0); ctx.restore();
}

// ---------- person ----------
// x,y = hip. Angles in radians from straight down; positive = toward facing side.
export function person(ctx, o) {
  const f = o.facing ?? 1, s = o.scale ?? 1;
  const P = (x, y) => [o.x + x * f * s, o.y + y * s];
  const lean = o.lean ?? 0, T = 165, R = 66;
  const up = [Math.sin(lean), -Math.cos(lean)];
  const neck = [up[0] * T, up[1] * T];
  const tilt = lean + (o.tilt ?? 0);
  const hc = [neck[0] + Math.sin(tilt) * (R + 8), neck[1] - Math.cos(tilt) * (R + 8)];
  const sh = (side) => [up[0] * (T - 22) + Math.cos(lean) * 30 * side, up[1] * (T - 22) + Math.sin(lean) * 30 * side];
  const chain = (o0, a1, a2, l1, l2) => { const e = [o0[0] + Math.sin(a1) * l1, o0[1] + Math.cos(a1) * l1]; return [e, [e[0] + Math.sin(a2) * l2, e[1] + Math.cos(a2) * l2]]; };
  const top = o.top || '#7fa6d8', bottom = o.bottom || top;
  const arm = (k, side) => { const a = o[k]; const s0 = sh(side); const [e, h] = chain(s0, a[0], a[1], 78, 74); tube(ctx, [P(...s0), P(...e), P(...h)], 34 * s, top); circ(ctx, ...P(h[0], h[1] + 4), 17 * s, '#ffffff'); return P(h[0], h[1] + 4); };
  const leg = (k, side) => { const a = o[k]; const h0 = [side * 18 + up[0] * 0, 0]; const [kn, ft] = chain(h0, a[0], a[1], 100, 104); tube(ctx, [P(...h0), P(...kn), P(...ft)], 40 * s, bottom);
    ell(ctx, ...P(ft[0] + 14, ft[1] + 12), 30 * s, 14 * s, '#ffffff', 0, { stroke: INK }); if (o.slipper) ell(ctx, ...P(ft[0] + 16, ft[1] + 20), 34 * s, 9 * s, o.slipper, 0, { stroke: INK }); };
  // back limbs
  const hands = {};
  leg('legB', -1); hands.back = arm('armB', -1);
  leg('legF', 1);
  // torso
  const tw = 58, hw = 52; const n = [up[0] * (T - 8), up[1] * (T - 8)]; const c = Math.cos(lean), si = Math.sin(lean);
  const torso = [[n[0] - c * tw, n[1] - si * tw], [n[0] + c * tw, n[1] + si * tw], [hw, 18], [-hw, 18]].map(p => P(...p));
  ctx.save(); poly(ctx, torso, top); ctx.clip(); if (o.pattern) o.pattern(ctx, torso); ctx.restore(); poly(ctx, torso, null);
  if (o.collar) { poly(ctx, [P(n[0] - c * 26, n[1] - si * 26), P(n[0] * 0.7 + 4, n[1] * 0.7), P(n[0] + c * 26, n[1] + si * 26)], o.collar, { close: false }); }
  // head
  const [hx, hy] = P(...hc), r = R * s;
  const fr = (x, y) => { const cc = Math.cos(tilt), ss = Math.sin(tilt); return [hx + (x * cc - y * ss) * f * s, hy + (x * ss + y * cc) * s]; };
  const nose = o.nose ?? 0;
  if (nose > 2) { const b1 = fr(R * 0.8, R * 0.0), b2 = fr(R * 0.78, R * 0.3), tip = fr(R * 0.9 + nose, R * 0.12 - nose * 0.025); poly(ctx, [b1, tip, b2], '#ffffff'); }
  circ(ctx, hx, hy, r, '#ffffff');
  if (nose > 2) { poly(ctx, [fr(R * 0.7, R * 0.02), fr(R * 1.02, R * 0.03), fr(R * 1.0, R * 0.27), fr(R * 0.7, R * 0.28)], '#ffffff', { stroke: null }); }
  if (o.hair) o.hair(ctx, fr, r);
  const fc = o.face || {};
  const e1 = fr(R * 0.08, R * 0.0), e2 = fr(R * 0.48, R * 0.0);
  for (const [i, e] of [[0, e1], [1, e2]]) {
    if (fc.eyes === 'shock') { circ(ctx, e[0], e[1], 13 * s, '#ffffff', { w: 3.5 }); circ(ctx, e[0] + (i ? -4 : 5) * f, e[1] + 3, 4.5 * s, INK, { stroke: null }); }
    else if (fc.eyes === 'closed' || fc.blink) line(ctx, [e[0] - 7 * s, e[1] + 1], [e[0] + 7 * s, e[1] + 1], { w: 3.5 });
    else if (fc.eyes === 'sly') { ell(ctx, e[0], e[1] + 2, 5 * s, 4.5 * s, INK); line(ctx, [e[0] - 9 * s, e[1] - 4], [e[0] + 9 * s, e[1] - 3], { w: 3.5 }); }
    else ell(ctx, e[0], e[1], 5.5 * s, 7.5 * s, INK);
  }
  if (fc.brows) for (const [i, e] of [[0, e1], [1, e2]]) { const d = fc.brows * (i ? 1 : -1) * f; line(ctx, [e[0] - 10 * s, e[1] - 22 * s + d * 6], [e[0] + 10 * s, e[1] - 22 * s - d * 6], { w: 3.5 }); }
  const m = fr(R * 0.3, R * 0.42), mo = fc.mouth || 'line';
  if (mo === 'line') line(ctx, [m[0] - 8 * s, m[1]], [m[0] + 8 * s, m[1]], { w: 3.5 });
  if (mo === 'smirk') { ctx.beginPath(); ctx.moveTo(m[0] - 10 * s * f, m[1] + 2); ctx.quadraticCurveTo(m[0] + 4 * f, m[1] + 6, m[0] + 13 * s * f, m[1] - 6); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke(); }
  if (mo === 'open' || mo === 'wide' || mo === 'o') { const [rx, ry] = { open: [9, 7], wide: [15, 18], o: [7, 8] }[mo]; ell(ctx, m[0], m[1] + 2, rx * s, ry * s, '#5a2b2b', 0, { stroke: INK, w: 3 }); }
  if (fc.sweat) { const sp = fr(-R * 0.8, -R * 0.2); ctx.fillStyle = '#9cc9ee'; ctx.beginPath(); ctx.moveTo(sp[0], sp[1] - 16); ctx.quadraticCurveTo(sp[0] + 11, sp[1] + 8, sp[0], sp[1] + 10); ctx.quadraticCurveTo(sp[0] - 11, sp[1] + 8, sp[0], sp[1] - 16); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
  // front arm last
  if (o.prop) o.prop(ctx, hands);
  hands.front = arm('armF', 1);
  if (o.propFront) o.propFront(ctx, hands);
  return { head: [hx, hy], r, noseTip: fr(R * 0.9 + nose, R * 0.12 - nose * 0.025), hands, fr };
}
// messy black hair for the hero, 3/4 view
export function hairMessy(ctx, fr, r) {
  const R = 66; const pts = [fr(-R * 1.02, R * 0.25), fr(-R * 1.08, -R * 0.4), fr(-R * 0.75, -R * 0.95), fr(-R * 0.1, -R * 1.12), fr(R * 0.55, -R * 0.95), fr(R * 0.92, -R * 0.55),
    fr(R * 0.86, -R * 0.38), fr(R * 0.62, -R * 0.5), fr(R * 0.52, -R * 0.3), fr(R * 0.3, -R * 0.48), fr(R * 0.15, -R * 0.28), fr(-R * 0.08, -R * 0.46), fr(-R * 0.3, -R * 0.3), fr(-R * 0.5, -R * 0.4), fr(-R * 0.62, 0), fr(-R * 0.78, R * 0.3)];
  poly(ctx, pts, '#1f1d1c');
  poly(ctx, [fr(-R * 0.2, -R * 1.08), fr(-R * 0.05, -R * 1.35), fr(R * 0.1, -R * 1.05)], '#1f1d1c');
}
