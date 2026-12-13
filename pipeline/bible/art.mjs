// 聖書アニメ用の映画風（シルエット＋光）描画ライブラリ。すべてコード描画のオリジナル。
import { createCanvas, GlobalFonts } from '../moshimo/flat.mjs';
GlobalFonts.registerFromPath(new URL('../fonts/ZenOldMincho-Black.ttf', import.meta.url).pathname, 'Mincho');
export { createCanvas };
export const W = 1920, H = 1080, TAU = Math.PI * 2;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
export const prog = (t, a, b) => clamp((t - a) / (b - a));
export const ease = t => { t = clamp(t); return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
export const easeOut = t => 1 - Math.pow(1 - clamp(t), 3);
export const hash = n => { const h = Math.sin(n * 127.1 + 311.7) * 43758.5453; return h - Math.floor(h); };
const n1 = x => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(i), hash(i + 1), u); };
export const fbm = x => n1(x) * 0.55 + n1(x * 2.3 + 7) * 0.3 + n1(x * 5.7 + 3) * 0.15;
export const S = { c: null, t: 0 };
const C = () => S.c;

export function poly(pts, fill, o = {}) { const c = C(); c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); if (o.open !== true) c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); } if (o.stroke) { c.lineWidth = o.w ?? 2; c.lineJoin = 'round'; c.strokeStyle = o.stroke; c.stroke(); } }
export function ell(x, y, rx, ry, fill, rot = 0) { const c = C(); c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); c.fillStyle = fill; c.fill(); }
export function line(a, b, col, w = 2) { const c = C(); c.beginPath(); c.moveTo(...a); c.lineTo(...b); c.lineCap = 'round'; c.lineWidth = w; c.strokeStyle = col; c.stroke(); }
export function rect(x, y, w, h, col) { const c = C(); c.fillStyle = col; c.fillRect(x, y, w, h); }
export function sky(stops, y0 = 0, y1 = H) { const c = C(), g = c.createLinearGradient(0, y0, 0, y1); stops.forEach(([p, col]) => g.addColorStop(p, col)); c.fillStyle = g; c.fillRect(-200, -200, W + 400, H + 400); }
export function glow(x, y, r, col, a = 1, add = true) { const c = C(); c.save(); if (add) c.globalCompositeOperation = 'lighter'; c.globalAlpha = clamp(a);
  const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); c.restore(); }
export function alpha(a, fn) { const c = C(); if (a <= 0) return; c.save(); c.globalAlpha *= clamp(a); fn(); c.restore(); }
export function cam(cx, cy, z, fn, rot = 0) { const c = C(); c.save(); c.translate(W / 2, H / 2); c.rotate(rot); c.scale(z, z); c.translate(-cx, -cy); fn(); c.restore(); }

// ---------- 雲（ぼかした塊をキャッシュ） ----------
const CL = new Map();
export function cloudTex(seed, w, h, col, n = 26, blur = 18) { const k = `${seed}|${w}|${h}|${col}|${n}|${blur}`; if (CL.has(k)) return CL.get(k);
  const cv = createCanvas(w, h), c = cv.getContext('2d'); c.filter = `blur(${blur}px)`; c.fillStyle = col;
  for (let i = 0; i < n; i++) { const x = hash(seed + i) * w, y = h * (0.38 + 0.24 * hash(seed + i * 3.1)), rx = w * (0.05 + 0.09 * hash(seed + i * 7.7)), ry = Math.min(rx * (0.35 + 0.3 * hash(seed + i * 1.3)), h * 0.17); for (const dx of [-w, 0, w]) { c.beginPath(); c.ellipse(x + dx, y, rx, ry, 0, 0, TAU); c.fill(); } }
  CL.set(k, cv); return cv; }
export function clouds(seed, y, h, col, a, speed, t, n = 26, blur = 18) { const tex = cloudTex(seed, 2400, h, col, n, blur), c = C(); const dx = ((t * speed) % 2400 + 2400) % 2400;
  c.save(); c.globalAlpha *= a; c.drawImage(tex, -dx - 240, y - h / 2); c.drawImage(tex, 2400 - dx - 240, y - h / 2); c.restore(); }

// ---------- 地形 ----------
export function ridge(baseY, amp, col, seed, sc = 0.004, x0 = -300, x1 = W + 300) { const pts = [[x0, H + 300]]; for (let x = x0; x <= x1; x += 16) pts.push([x, baseY - amp * fbm(x * sc + seed)]); pts.push([x1, H + 300]); poly(pts, col); }
export function peak(x, y, w, h, col, seed = 1) { h = Math.abs(h); const pts = [[x - w * 2.2, y + h * 1.2], [x - w * 2.2, y + 900]].reverse(); for (let k = 0; k <= 30; k++) { const u = k / 30, px = x - w + 2 * w * u; const base = 1 - Math.abs(u - 0.5) * 2; pts.push([px, y - h * Math.pow(base, 1.25) * (0.85 + 0.15 * fbm(u * 6 + seed))]); } pts.push([x + w * 2.2, y + h * 1.2], [x + w * 2.2, y + 900]); poly(pts, col); }

// ---------- 海 ----------
export function waves(t, level, layers, rough = 1, x0 = -300, x1 = W + 300) {
  layers.forEach(([col, foam], k) => { const y = level + k * 46 * rough, amp = (14 + 22 * rough) * (1 + k * 0.25), pts = [[x0, H + 400]];
    for (let x = x0; x <= x1; x += 14) pts.push([x, y + Math.sin(x * 0.006 + t * (1.1 + k * 0.2) + k * 1.7) * amp + Math.sin(x * 0.017 - t * (1.7 + k * 0.3) + k) * amp * 0.45 + (fbm(x * 0.01 + t * 0.4 + k) - 0.5) * amp * 0.8]);
    pts.push([x1, H + 400]); poly(pts, col);
    if (foam) { const c = C(); c.save(); c.globalAlpha *= 0.55; c.beginPath(); pts.slice(1, -1).forEach(([x, yy], i) => i ? c.lineTo(x, yy) : c.moveTo(x, yy)); c.lineWidth = 3 + rough * 2; c.strokeStyle = foam; c.stroke(); c.restore(); } }); }
export function waterY(x, t, level, rough = 1) { return level + Math.sin(x * 0.006 + t * 1.1) * (14 + 22 * rough) + Math.sin(x * 0.017 - t * 1.7) * (14 + 22 * rough) * 0.45; }

// ---------- 雨・稲妻 ----------
export function rain(t, n = 500, a = 0.35, ang = 0.18, len = 46, col = '#c8d6ea', speed = 1900) { const c = C(); c.save(); c.globalAlpha *= a; c.strokeStyle = col; c.lineWidth = 2; c.beginPath();
  for (let i = 0; i < n; i++) { const sp = speed * (0.75 + 0.5 * hash(i * 1.7)); const y = ((hash(i) * (H + 200) + t * sp) % (H + 200)) - 100, x = ((hash(i * 3.3) * (W + 400) + (y + 100) * ang) % (W + 400)) - 200; c.moveTo(x, y); c.lineTo(x - len * ang, y - len); }
  c.stroke(); c.restore(); }
export function bolt(seed, x0, y0, y1, k = 1, col = '#eaf2ff') { if (k <= 0) return; const c = C(); const seg = 14, pts = [[x0, y0]]; let x = x0;
  for (let i = 1; i <= seg; i++) { x += (hash(seed + i) - 0.5) * 90; pts.push([x, lerp(y0, y1, i / seg)]); }
  c.save(); c.globalAlpha *= k; c.globalCompositeOperation = 'lighter'; for (const [wd, al] of [[18, 0.15], [8, 0.35], [3, 1]]) { c.globalAlpha = k * al; c.beginPath(); pts.forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.lineWidth = wd; c.strokeStyle = col; c.lineJoin = 'round'; c.stroke(); }
  const br = pts[5]; c.globalAlpha = k * 0.6; c.beginPath(); c.moveTo(...br); let bx = br[0], by = br[1]; for (let i = 0; i < 5; i++) { bx += 30 + hash(seed + 40 + i) * 40; by += 50; c.lineTo(bx, by); } c.lineWidth = 2; c.stroke(); c.restore(); }
export function flash(k, col = '#dfe8ff') { if (k <= 0) return; const c = C(); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = clamp(k) * 0.55; c.fillStyle = col; c.fillRect(0, 0, W, H); c.restore(); }
export function godRays(x, y, k, col = 'rgba(255,236,180,0.5)', n = 7, spread = 0.9, len = 1300, t = 0) { if (k <= 0) return; const c = C(); c.save(); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (i / (n - 1) - 0.5) * spread + Math.sin(t * 0.3 + i) * 0.015, w = 0.035 + 0.03 * hash(i + 9); const g = c.createLinearGradient(x, y, x + Math.cos(a) * len, y + Math.sin(a) * len); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)');
    c.globalAlpha = k * (0.5 + 0.5 * hash(i * 2.1)); c.fillStyle = g; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a - w) * len, y + Math.sin(a - w) * len); c.lineTo(x + Math.cos(a + w) * len, y + Math.sin(a + w) * len); c.closePath(); c.fill(); }
  c.restore(); }
export function stars(n, a, t, yMax = 700) { const c = C(); c.save(); for (let i = 0; i < n; i++) { const x = hash(i * 5.1) * W, y = hash(i * 9.3) * yMax; c.globalAlpha = a * (0.4 + 0.6 * Math.abs(Math.sin(t * 1.3 + i))); c.fillStyle = '#ffffff'; c.fillRect(x, y, 2 + hash(i) * 1.5, 2 + hash(i) * 1.5); } c.restore(); }

// ---------- 方舟 ----------
export function ark(x, y, s, o = {}) { const c = C(); const k = o.build ?? 1, col = o.col ?? '#5b3a22', dk = o.dk ?? '#2a170c', lt = o.lt ?? '#8a5c34';
  c.save(); c.translate(x, y); c.rotate(o.rock ?? 0); c.scale(s * (o.f ?? 1), s);
  const L = 470, HB = 150, hull = [[-L, -HB], [L, -HB], [L - 40, 0], [-L + 40, 0]];
  if (k < 1) { // 骨組み → 板張り
    c.lineCap = 'round'; line([-L + 40, 0], [L - 40, 0], dk, 16); const nr = 19;
    for (let i = 0; i < nr; i++) { const u = i / (nr - 1), kk = prog(k, u * 0.45, u * 0.45 + 0.08); if (kk <= 0) continue; const xx = lerp(-L + 30, L - 30, u); line([xx, 0], [xx + (u - 0.5) * 30, -HB * kk], dk, 11); }
    const pk = prog(k, 0.5, 1); if (pk > 0) { c.save(); c.beginPath(); c.rect(-L - 50, -HB * pk, 2 * L + 100, HB * pk + 2); c.clip(); poly(hull, col); for (let r = 1; r < 6; r++) line([-L + 40 - r * 8 + 40, -r * 25], [L - 40 + r * 8 - 40, -r * 25], dk, 2); c.restore(); }
    if (o.scaffold) for (const xx of [-L - 30, L + 30]) { line([xx, 0], [xx, -HB - 40], '#3a2416', 6); line([xx - 40, -60], [xx + 40, -60], '#3a2416', 5); line([xx - 40, -120], [xx + 40, -120], '#3a2416', 5); }
    c.restore(); return; }
  poly(hull, col); for (let r = 1; r < 6; r++) line([-L + r * 8, -r * 25], [L - r * 8, -r * 25], dk, 2.2);
  c.save(); c.globalAlpha *= 0.35; poly([[-L, -HB], [L, -HB], [L - 8, -HB + 18], [-L + 8, -HB + 18]], lt); c.restore();
  poly([[-L + 60, -HB], [L - 60, -HB], [L - 60, -HB - 80], [-L + 60, -HB - 80]], col); poly([[-L + 30, -HB - 80], [L - 30, -HB - 80], [L - 110, -HB - 132], [-L + 110, -HB - 132]], dk);
  for (let i = 0; i < 16; i++) { const xx = -L + 100 + i * ((2 * L - 200) / 15); rect(xx - 9, -HB - 58, 18, 22, o.lit ? '#f0b04a' : dk); }
  if (o.lit) for (let i = 0; i < 16; i++) glow(-L + 100 + i * ((2 * L - 200) / 15), -HB - 47, 40, 'rgba(255,170,70,0.5)', o.lit);
  const dk2 = o.door ?? 0; // 0=開, 1=閉
  rect(-140, -112, 110, 100, '#140a05'); if (dk2 > 0) { c.save(); c.translate(-140, -12); c.scale(1, 1); poly([[0, 0], [110, 0], [110, -100 * dk2], [0, -100 * dk2]], col, { stroke: dk, w: 3 }); c.restore(); }
  if (o.ramp) { c.save(); c.globalAlpha *= o.ramp; poly([[-150, -12], [-20, -12], [140, 160], [-10, 160]], '#4a2e1a', { stroke: dk, w: 3 }); c.restore(); }
  if (o.rim) { c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = o.rim; line([-L, -HB], [L, -HB], '#9fb8e8', 4); line([-L + 30, -HB - 80], [-L + 110, -HB - 132], '#9fb8e8', 3); line([-L + 110, -HB - 132], [L - 110, -HB - 132], '#9fb8e8', 3); c.restore(); }
  c.restore(); }

// ---------- 人（ローブのシルエット） ----------
export function fig(x, y, s, o = {}) { const c = C(), f = o.f ?? 1, col = o.col ?? '#0d0b10', t = S.t, ph = o.walk ?? null;
  const draw = (cc, dx = 0) => { c.save(); c.translate(x + dx, y); c.scale(s * f, s); const kn = o.kneel ? 1 : 0, sh = -150 + kn * 55, hem = o.kneel ? -10 : 0;
    const sway = ph !== null ? Math.sin(ph) * 6 : 0, hw = o.child ? 26 : 34;
    if (ph !== null) { for (const sg of [-1, 1]) { const a = Math.sin(ph) * 0.35 * sg; line([sg * 10, -30], [sg * 10 + Math.sin(a) * 34, -30 + Math.cos(a) * 32], cc, 12); } }
    poly([[-hw - 6 + sway, hem - (ph !== null ? 26 : 0)], [hw + 10 + sway, hem - (ph !== null ? 26 : 0)], [hw - 6, sh + 30], [16, sh], [-18, sh], [-hw + 2, sh + 34]], cc);
    if (o.kneel) poly([[-40, -10], [40, -10], [44, 0], [-44, 0]], cc);
    const shx = 6, shy = sh + 14, armUp = o.armUp ?? 0, ham = o.hammer ? Math.sin(t * 9) : null;
    const arm = (base, len, ang) => { const ex = base[0] + Math.sin(ang) * len, ey = base[1] + Math.cos(ang) * len; line(base, [ex, ey], cc, 13); return [ex, ey]; };
    const aF = ham !== null ? 2.2 + ham * 0.9 : lerp(o.armF ?? 0.35, 2.9, armUp), aB = lerp(o.armB ?? -0.2, -2.9, armUp);
    arm([shx - 14, shy], 70, aB); const hand = arm([shx + 12, shy], 70, aF);
    if (ham !== null) { line(hand, [hand[0] + Math.cos(aF) * 30, hand[1] - Math.sin(aF) * 30 + 10], cc, 6); rect(hand[0] + Math.cos(aF) * 30 - 12, hand[1] - Math.sin(aF) * 30, 24, 16, cc); }
    if (o.staff) line([30, shy + 40], [44, 0], cc, 7), line([30, shy + 40], [24, sh - 50], cc, 7);
    const hx = 4, hy = sh - 22, r = o.child ? 18 : 22; ell(hx, hy, r, r * 1.08, cc);
    if (o.beard) poly([[hx - 4, hy + 6], [hx + r + 2, hy + 4], [hx + r - 6, hy + 34], [hx + 4, hy + 46]], cc);
    if (o.veil) poly([[hx - r - 4, hy - 8], [hx - 6, hy - r - 8], [hx + r - 2, hy - r + 2], [hx - r * 0.2, hy + 10], [hx - r - 14, hy + 60]], cc);
    else poly([[hx - r - 3, hy + 6], [hx - r, hy - r * 0.7], [hx + 6, hy - r - 6], [hx + r + 2, hy - r * 0.3], [hx + r - 4, hy - 2], [hx - r * 0.3, hy - 6], [hx - r - 10, hy + 40]], cc);
    if (o.cup) { line([shx + 12, shy], [shx + 60, shy - 20], cc, 12); poly([[shx + 58, shy - 46], [shx + 76, shy - 46], [shx + 72, shy - 22], [shx + 62, shy - 22]], cc); }
    c.restore(); };
  if (o.rim) { c.save(); c.globalAlpha *= o.rimA ?? 0.9; draw(o.rim, -(o.rimDx ?? 3) * f); c.restore(); }
  draw(col); }

// ---------- 動物（シルエット） ----------
export function beast(type, x, y, s, o = {}) { const c = C(), f = o.f ?? 1, col = o.col ?? '#0d0b10', ph = o.ph ?? 0;
  c.save(); c.translate(x, y); c.scale(s * f, s);
  const legs = (xs, top, len, w) => xs.forEach((lx, i) => { const a = Math.sin(ph + i * 1.6) * 0.3; line([lx, top], [lx + Math.sin(a) * len, top + Math.cos(a) * len], col, w); });
  const P = (pts) => poly(pts, col);
  if (type === 'elephant') { legs([-60, -30, 30, 60], -70, 70, 26); ell(0, -110, 100, 64, col); ell(92, -130, 44, 46, col); ell(70, -132, 34, 44, col); line([128, -120], [150 + Math.sin(ph) * 6, -40], col, 18); line([-100, -110], [-114, -60], col, 5); }
  else if (type === 'giraffe') { legs([-34, -14, 22, 40], -140, 140, 9); ell(0, -160, 66, 34, col); P([[30, -180], [54, -186], [100, -330], [84, -336]]); ell(102, -338, 26, 13, col, -0.3); line([96, -350], [94, -368], col, 4); line([-60, -160], [-74, -110], col, 3); }
  else if (type === 'camel') { legs([-40, -20, 24, 44], -110, 110, 10); ell(0, -130, 70, 32, col); ell(-14, -168, 28, 26, col); P([[52, -140], [70, -150], [100, -200], [86, -206]]); ell(104, -206, 22, 12, col); }
  else if (type === 'lion') { legs([-50, -30, 30, 50], -60, 60, 13); ell(0, -80, 72, 32, col); ell(70, -104, 44, 42, col); ell(92, -96, 26, 20, col); const cc = C(); cc.beginPath(); cc.moveTo(-70, -84); cc.quadraticCurveTo(-120, -110 + Math.sin(ph) * 10, -110, -60); cc.lineWidth = 5; cc.strokeStyle = col; cc.stroke(); ell(-110, -58, 8, 10, col); }
  else if (type === 'horse') { legs([-46, -28, 30, 46], -84, 84, 10); ell(0, -104, 68, 30, col); P([[44, -120], [66, -130], [96, -184], [80, -192]]); ell(100, -184, 28, 14, col, 0.5); P([[-64, -112], [-96, -70], [-90, -66], [-60, -100]]); }
  else if (type === 'sheep') { legs([-26, -10, 12, 26], -34, 34, 8); ell(0, -50, 44, 28, col); ell(44, -58, 16, 14, col); }
  else if (type === 'deer') { legs([-36, -20, 22, 36], -70, 72, 8); ell(0, -86, 54, 24, col); P([[36, -100], [52, -106], [72, -150], [60, -156]]); ell(74, -152, 20, 11, col, 0.4); line([66, -162], [56, -200], col, 3); line([60, -186], [44, -196], col, 3); line([72, -162], [82, -200], col, 3); }
  else if (type === 'bear') { legs([-40, -20, 24, 40], -54, 54, 18); ell(0, -80, 70, 42, col); ell(62, -96, 30, 28, col); ell(84, -92, 16, 12, col); ell(54, -122, 9, 9, col); }
  c.restore(); }
export function bird(x, y, s, ph, col = '#0d0b10', f = 1, body = true) { const c = C(); c.save(); c.translate(x, y); c.scale(s * f, s); const a = Math.sin(ph) * 0.9;
  c.beginPath(); c.moveTo(-60, -Math.sin(a) * 40); c.quadraticCurveTo(-28, -10 - a * 30, 0, 0); c.quadraticCurveTo(28, -10 - a * 30, 60, -Math.sin(a) * 40); c.quadraticCurveTo(28, 2 - a * 18, 0, 10); c.quadraticCurveTo(-28, 2 - a * 18, -60, -Math.sin(a) * 40); c.fillStyle = col; c.fill();
  if (body) { ell(0, 6, 22, 9, col); ell(22, 2, 9, 8, col); poly([[29, 2], [40, 5], [29, 8]], col); poly([[-20, 6], [-40, -2], [-40, 16]], col); } c.restore(); }

// ---------- 町・木・祭壇・虹 ----------
export function city(baseY, col, seed, lit = 0, t = 0, sx = 1) { const c = C(); let x = -100; const blocks = [];
  while (x < W + 100) { const w = (60 + hash(seed + x) * 120) * sx, h = (60 + hash(seed + x * 1.3) * 160) * sx; blocks.push([x, w, h]); x += w * 0.9; }
  ridge(baseY + 20, 20, col, seed, 0.003);
  for (const [bx, w, h] of blocks) { rect(bx, baseY - h, w, h + 60, col); if (hash(bx) > 0.7) poly([[bx + w * 0.2, baseY - h], [bx + w * 0.5, baseY - h - 40 * sx], [bx + w * 0.8, baseY - h]], col); }
  const zx = W * 0.62; for (let k = 0; k < 4; k++) rect(zx - (200 - k * 40) * sx, baseY - (k + 1) * 70 * sx - 120, (400 - k * 80) * sx, 72 * sx, col);
  if (lit > 0) for (let i = 0; i < 70; i++) { const b = blocks[Math.floor(hash(seed + i * 2.2) * blocks.length)]; const wx = b[0] + 10 + hash(i * 4.4) * (b[1] - 20), wy = baseY - 20 - hash(i * 6.6) * (b[2] - 30); c.save(); c.globalAlpha = lit * (0.6 + 0.4 * Math.sin(t * 2 + i)); rect(wx, wy, 8, 10, '#f3a64a'); c.restore(); } }
export function tree(x, y, s, col, t = 0) { const c = C(); c.save(); c.translate(x, y); c.scale(s, s); poly([[-12, 0], [-8, -120], [-30, -170], [-4, -140], [10, -200], [12, -130], [36, -160], [14, -110], [12, 0]], col);
  for (let i = 0; i < 9; i++) ell(Math.cos(i * 0.7) * 70 + Math.sin(t * 0.6 + i) * 2, -200 + Math.sin(i * 1.3) * 40, 60, 40, col); c.restore(); }
export function tent(x, y, s, col) { poly([[x - 120 * s, y], [x - 10 * s, y - 140 * s], [x + 130 * s, y], ], col); line([x - 10 * s, y - 140 * s], [x - 10 * s, y - 175 * s], col, 6 * s); }
export function altar(x, y, s, col, fire = 0, t = 0) { for (let r = 0; r < 4; r++) for (let k = 0; k < 4 - r; k++) ell(x + (k - (3 - r) / 2) * 52 * s, y - 20 * s - r * 34 * s, 30 * s, 20 * s, col);
  if (fire > 0) { const c = C(); for (let i = 0; i < 7; i++) { const fx = x + (i - 3) * 12 * s, fh = (60 + 30 * Math.sin(t * 9 + i * 2)) * s * fire; c.save(); c.globalCompositeOperation = 'lighter'; poly([[fx - 14 * s, y - 150 * s], [fx + Math.sin(t * 7 + i) * 8 * s, y - 150 * s - fh], [fx + 14 * s, y - 150 * s]], i % 2 ? 'rgba(255,170,60,0.8)' : 'rgba(255,220,120,0.7)'); c.restore(); }
    glow(x, y - 170 * s, 220 * s, 'rgba(255,150,60,0.6)', fire); } }
export function smoke(x, y, k, t) { const c = C(); for (let i = 0; i < 18; i++) { const age = ((t * 0.25 + i / 18) % 1), yy = y - age * 700, xx = x + Math.sin(age * 5 + i) * 40 + age * 120; c.save(); c.globalAlpha = k * 0.22 * (1 - age); c.filter = 'blur(10px)'; ell(xx, yy, 40 + age * 120, 30 + age * 80, '#cfc6bb'); c.restore(); } }
export function rainbow(cx, cy, r, k, a = 0.55) { if (k <= 0) return; const c = C(); const cols = ['#e2483d', '#f08a3a', '#f3d24a', '#5ab85a', '#4a8ad8', '#3a4ab0', '#8a4ab8']; c.save(); c.globalCompositeOperation = 'lighter';
  c.beginPath(); c.rect(0, 0, W, cy); c.clip(); const end = Math.PI + Math.PI * k; cols.forEach((col, i) => { c.beginPath(); c.arc(cx, cy, r - i * 22, Math.PI, end); c.lineWidth = 24; c.strokeStyle = col; c.globalAlpha = a; c.filter = 'blur(6px)'; c.stroke(); }); c.restore(); }
export function leaf(x, y, s, rot = 0) { const c = C(); c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(20, -14, 46, 0); c.quadraticCurveTo(20, 14, 0, 0); c.fillStyle = '#7fb04a'; c.fill(); line([0, 0], [46, 0], '#4a7a2a', 1.5); c.restore(); }

// ---------- 仕上げ（レターボックス・ビネット・粒子） ----------
let GRAIN = null;
export function finish(t, bar = 120) { const c = C();
  const v = c.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 1.05); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  if (!GRAIN) { GRAIN = createCanvas(256, 256); const g = GRAIN.getContext('2d'), id = g.createImageData(256, 256); for (let i = 0; i < 256 * 256; i++) { const n = Math.floor(hash(i * 0.731) * 255); id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = n; id.data[i * 4 + 3] = 18; } g.putImageData(id, 0, 0); }
  const ox = Math.floor(hash(Math.floor(t * 24)) * 256), oy = Math.floor(hash(Math.floor(t * 24) + 0.5) * 256); c.save(); c.translate(-ox, -oy); c.fillStyle = c.createPattern(GRAIN, 'repeat'); c.fillRect(0, 0, W + 256, H + 256); c.restore();
  rect(0, 0, W, bar, '#000'); rect(0, H - bar, W, bar, '#000'); }
export function mtext(s, x, y, size, col = '#f3ead2', o = {}) { const c = C(); c.save(); c.globalAlpha *= o.a ?? 1; c.font = `${size}px Mincho`; c.textAlign = o.align ?? 'center'; c.textBaseline = 'middle';
  if (o.spacing) c.letterSpacing = `${o.spacing}px`; if (o.shadow !== false) { c.shadowColor = 'rgba(0,0,0,0.85)'; c.shadowBlur = o.blur ?? 12; } c.fillStyle = col; c.fillText(s, x, y); c.restore(); }
