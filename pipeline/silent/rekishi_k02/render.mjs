// 歴史の教科書 高校版 第1話 旧石器文化 1920x1080（ずんだもん×春日部つむぎ）
import fs from 'node:fs';
import * as FX from '../../short/flashy.mjs';
import { createCanvas, text, G, INK, TAU, clamp, lerp, prog, ease, easeOut, easeBack, shape, E, L, curve, arc, sparkle, exclaim } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { board, savanna, monkey, fire, handAxe, rock, chip, worldMap, arrowPath, cave, iceLand, seaSection, naumann, deer, tent, soil, timeline, stamp2, polishedAxe, pot, wheat, sheep, eraBadge, term } from '../rekishi01/art.mjs';
G.clean = true;
const W = 1920, H = 1080, FPS = 30, GR = 900;
const cv = createCanvas(W, H);
function cam(cx, cy, z, fn, shake = 0) { const c = G.ctx; c.save(); c.translate(W / 2 + Math.sin(G.t * 53) * shake, H / 2 + Math.cos(G.t * 47) * shake); c.scale(z, z); c.translate(-cx, -cy); G.camz = z; fn(); c.restore(); G.camz = 1; }
const pop = (s, x, y, u, a, b = 1e9, o = {}) => { const al = Math.min(prog(u, a, a + 0.3), 1 - prog(u, b - 0.3, b)); if (al <= 0) return; const c = G.ctx; c.save(); c.translate(x, y); const sc = lerp(0.6, 1, easeBack(prog(u, a, a + 0.35))); c.scale(sc, sc); c.rotate(o.rot ?? 0);
  if (o.box) { const sz = o.size ?? 64, w = sz * [...s].length * 0.98 + 60; c.globalAlpha = al; shape([[-w / 2, -sz * 0.8], [w / 2, -sz * 0.8], [w / 2, sz * 0.8], [-w / 2, sz * 0.8]], o.box, { w: 1 }); c.globalAlpha = 1; }
  text(c, s, 0, 0, { size: o.size ?? 64, color: o.color ?? '#ffffff', ow: o.ow ?? 12, outline: o.outline, alpha: al }); c.restore(); };
const stamp = (s, x, y, u, a, o = {}) => { const k = prog(u, a, a + 0.25); if (k <= 0) return; const c = G.ctx; c.save(); c.translate(x, y); c.rotate(-0.18); const sc = lerp(2.2, 1, easeOut(k)); c.scale(sc, sc); c.globalAlpha = k;
  const sz = o.size ?? 110, w = sz * [...s].length * 1.0 + 70; c.lineWidth = 10; c.strokeStyle = o.col ?? '#e2483d'; c.strokeRect(-w / 2, -sz * 0.75, w, sz * 1.5); text(c, s, 0, 0, { size: sz, color: o.col ?? '#e2483d', ow: 0 }); c.restore(); };
const shakeAt = (u, list) => list.some(a => u > a && u < a + 0.35) ? 7 : 0;
const NARR = JSON.parse(fs.readFileSync(new URL('./audio/narr.json', import.meta.url)));
const off = (sc, k) => NARR.filter(n => n.scene === sc)[k]?.off ?? 99;
const pull = (u, x0, i) => POSE.walk(u * 5 + i, 0.8);
const card = (x, y, w, h, k, col = '#fffaf0') => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(easeBack(k), easeBack(k)); shape([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]], col, { w: 1 }); c.restore(); };
// ---------- scenes ----------
const spear = (h, len = 200) => { const [x, y] = h.front; L([x - 20, y + 60], [x + 20, y - len], { w: 1.2, color: '#6b4424' }); shape([[x + 20, y - len], [x + 34, y - len - 50], [x + 8, y - len - 46]], '#9a958a', { w: 0.8 }); };
// ---------- チョーク ----------
const CHALK = new Map();
function chalkImg(s, size, col) { const key = s + size + col; if (CHALK.has(key)) return CHALK.get(key);
  const pad = size * 0.3, cv2 = createCanvas(1, 1); let x = cv2.getContext('2d'); x.font = `${size}px Dela`; const ws = [...s].map(ch => x.measureText(ch).width), tw = ws.reduce((a, b) => a + b, 0);
  const oc = createCanvas(Math.ceil(tw + pad * 2), Math.ceil(size * 1.6)); x = oc.getContext('2d'); x.font = `${size}px Dela`; x.textBaseline = 'middle'; x.fillStyle = col;
  let cx = pad; for (let k = 0; k < 3; k++) { x.globalAlpha = k ? 0.35 : 1; x.fillText(s, pad + (k ? (k - 1.5) * 2 : 0), oc.height / 2 + (k ? (1.5 - k) * 2 : 0)); }
  x.globalAlpha = 1; x.globalCompositeOperation = 'destination-out'; let sd = 7; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < oc.width * oc.height / 55; k++) { x.globalAlpha = 0.3 + rnd() * 0.7; x.fillRect(rnd() * oc.width, rnd() * oc.height, 1 + rnd() * 2.5, 1 + rnd() * 1.5); }
  for (let k = 0; k < oc.height / 5; k++) { x.globalAlpha = 0.25; const yy = rnd() * oc.height; x.fillRect(0, yy, oc.width, 1); }
  const v = { oc, ws, pad, tw }; CHALK.set(key, v); return v; }
function chalkWrite(c, s, cx, cy, size, col, k) { if (k <= 0) return null; const { oc, ws, pad, tw } = chalkImg(s, size, col), n = ws.length, x0 = cx - tw / 2 - pad, y0 = cy - oc.height / 2;
  const f = k * n, ci = Math.min(n - 1, Math.floor(f)), pk = k >= 1 ? 1 : f - ci; let xl = pad; for (let q = 0; q < ci; q++) xl += ws[q]; const xr = xl + ws[ci] * pk;
  c.save(); c.translate(0, 0); c.rotate(-0.015); c.beginPath(); c.rect(x0, y0, xl, oc.height); c.rect(x0 + xl, y0, xr - xl, oc.height); c.clip(); c.globalAlpha = 0.96; c.drawImage(oc, x0, y0); c.restore();
  return k >= 1 ? null : [x0 + xr, cy - size * 0.35 + size * 0.7 * (0.5 + 0.5 * Math.sin(pk * Math.PI * 4))]; }
function chalkHand(c, x, y, u, col = '#f4f1ea') { c.save(); c.translate(x, y); c.rotate(-0.6 + Math.sin(u * 30) * 0.05);
  c.fillStyle = 'rgba(0,0,0,0.28)'; c.beginPath(); c.roundRect(4, 10, 30, 150, 10); c.fill();
  c.fillStyle = col; c.strokeStyle = '#2a2220'; c.lineWidth = 3; c.beginPath(); c.roundRect(-15, 0, 30, 150, 10); c.fill(); c.stroke();
  c.fillStyle = 'rgba(0,0,0,0.12)'; c.fillRect(-12, 8, 6, 136); c.restore(); }
function chalkDust(c, u, a, b, tip) { if (u < a) return; c.save(); for (let k = 0; k < 40; k++) { const t0 = a + (k / 40) * (b - a); if (u < t0) break; const age = u - t0; if (age > 0.9) continue;
  const n = ((k * 9301 + 49297) % 233280) / 233280, x = 420 + n * 1080 + Math.sin(k) * 30 * age, y = 330 + (k % 3) * 120 + age * 220; c.globalAlpha = (1 - age / 0.9) * 0.6; c.fillStyle = '#ffffff'; c.fillRect(x, y, 4, 4); } c.restore(); }
const ANIM = [['mam', 0], ['deer', 1], ['nau', 2], ['deer2', 3]];
const SKULL = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-70, 10], [-80, -60], [-50, -110], [0, -125], [50, -110], [80, -60], [70, 10], [40, 30], [40, 60], [-40, 60], [-40, 30]], '#f4efe2', { w: 1.2, smooth: true });
  E(-30, -30, 22, 26, '#4a3a2a', { w: 0.8 }); E(30, -30, 22, 26, '#4a3a2a', { w: 0.8 }); shape([[0, -5], [-9, 15], [9, 15]], '#4a3a2a', { w: 0.6 }); for (let k = -2; k <= 2; k++) L([k * 12, 40], [k * 12, 58], { w: 0.6 }); c.restore(); };
const knife = (x, y, s, rot = 0) => { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); shape([[-20, 110], [10, 110], [30, 0], [22, -90], [0, -120], [-18, -40]], '#8d8a80', { w: 1.2 }); L([0, -120], [-14, 100], { w: 0.6, color: '#5a574f' }); for (const yy of [-60, -10, 40]) L([-12, yy], [12, yy + 14], { w: 0.5, color: '#6a675f' }); c.restore(); };
const point = (x, y, s, rot = 0) => { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); shape([[0, -140], [40, -40], [30, 60], [0, 120], [-30, 60], [-40, -40]], '#9a8f7a', { w: 1.2 }); for (let k = -3; k <= 3; k++) L([0, k * 30], [k % 2 ? 26 : -26, k * 30 - 12], { w: 0.5, color: '#6a6050' }); c.restore(); };
const micro = (x, y, s, rot = 0) => { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(rot); c.scale(s, s); shape([[-260, -18], [200, -24], [230, 0], [200, 24], [-260, 18]], '#e8dcc2', { w: 1.2 }); L([-150, -16], [-150, 16], { w: 0.5 });
  for (let k = 0; k < 6; k++) { const xx = -110 + k * 52; shape([[xx, -22], [xx + 44, -22], [xx + 40, -58], [xx + 4, -60]], '#7a8a9a', { w: 0.9 }); } c.restore(); };
const MAP = { tairiku: [[-50, -50], [1500, -50], [1480, 90], [1380, 160], [1240, 230], [1050, 300], [860, 360], [760, 420], [720, 480], [680, 600], [640, 700], [580, 730], [520, 680], [480, 560], [380, 520], [-50, 560]],
  sakhalin: [[1515, -50], [1580, -50], [1600, 120], [1580, 230], [1545, 270], [1515, 200], [1505, 100]], hokkaido: [[1480, 300], [1580, 290], [1690, 330], [1660, 410], [1570, 440], [1500, 425], [1465, 360]],
  honshu: [[1470, 500], [1530, 510], [1510, 620], [1440, 710], [1300, 790], [1100, 830], [960, 845], [905, 810], [1000, 770], [1200, 730], [1360, 650], [1430, 570]],
  shikoku: [[1050, 870], [1150, 860], [1180, 900], [1080, 920]], kyushu: [[860, 850], [920, 860], [945, 950], [905, 1010], [845, 970], [830, 890]] };
function islands(lowK) { const c = G.ctx; c.fillStyle = '#7fc4e6'; c.fillRect(-800, -800, W + 1600, 2000);
  for (const pass of [0, 1]) for (const p of Object.values(MAP)) { c.beginPath(); p.forEach(([x, y], k) => k ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath();
    if (pass === 0) { if (lowK > 0) { c.lineJoin = 'round'; c.lineWidth = 52 * lowK; c.strokeStyle = '#d9c48a'; c.stroke(); } } else { c.fillStyle = '#a6c96a'; c.fill(); c.lineWidth = 3; c.strokeStyle = '#4a5a3a'; c.stroke(); } } }
const SC = [
  [(u, t) => { // 0 つかみ：黒板にチョーク → 氷河時代の日本へ → 問い
    const c = G.ctx, L1 = off(0, 3), TA = 8.1;
    const band = (s, x, y, col, a, from, size = 58) => { const k = easeOut(prog(u, a, a + 0.3)); if (k <= 0) return; const w = size * [...s].length + 80, xx = lerp(from, x, k); c.save(); c.translate(xx, y); c.rotate(-0.03); shape([[-w / 2 - 20, -size * 0.85], [w / 2, -size * 0.85], [w / 2 + 20, size * 0.85], [-w / 2, size * 0.85]], col, { w: 1.2 }); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
    const card = (s, x, y, col, a, size = 66) => { const k = prog(u, a, a + 0.18); if (k <= 0) return; const w = size * [...s].length * 0.98 + 90, sc = lerp(1.5, 1, easeOut(k)); c.save(); c.translate(x, y); c.rotate(-0.025); c.scale(sc, sc); c.globalAlpha = Math.min(1, k * 3);
      c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(-w / 2 + 10, -size * 0.85 + 12, w, size * 1.7); shape([[-w / 2, -size * 0.85], [w / 2, -size * 0.85], [w / 2, size * 0.85], [-w / 2, size * 0.85]], col, { w: 1.2 });
      E(-w / 2 + 34, -size * 0.85 + 4, 16, 16, '#e2302a', { w: 0.8 }); E(w / 2 - 34, -size * 0.85 + 4, 16, 16, '#e2302a', { w: 0.8 }); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
    if (u < TA) { board(t); let tip = null;
      const r1 = chalkWrite(c, 'アニメでわかる', W / 2, 300, 112, '#ffe14d', prog(u, 0.2, 1.0)); if (r1) tip = [...r1, '#ffe14d'];
      const r2 = chalkWrite(c, '歴史の教科書', W / 2, 500, 236, '#ffffff', prog(u, 1.1, 2.7)); if (r2) tip = [...r2, '#f4f1ea'];
      const ku = prog(u, 2.7, 2.95); if (ku > 0) { c.save(); c.globalAlpha = 0.85; c.lineCap = 'round'; c.strokeStyle = '#ffe14d'; c.lineWidth = 12; for (const [dy, dx] of [[0, 0], [26, 40]]) { c.beginPath(); c.moveTo(W / 2 - 720 + dx, 650 + dy); c.lineTo(lerp(W / 2 - 720 + dx, W / 2 + 720 - dx, ku), 650 + dy - 8 * ku); c.stroke(); } c.restore(); if (ku < 1) tip = [lerp(W / 2 - 720, W / 2 + 720, ku), 650, '#ffe14d']; }
      card('高校教科書版！', 610, 840, '#1f3a8a', 3.0); card('旧石器時代 Part1', 1300, 840, '#a8322c', 6.0);
      const r3 = chalkWrite(c, '第1話', 330, 170, 104, '#ff8fb0', prog(u, 4.9, 5.5)); if (r3) tip = [...r3, '#ff8fb0']; if (u > 5.5) { c.save(); c.globalAlpha = 0.85 * prog(u, 5.5, 5.7); c.strokeStyle = '#ff8fb0'; c.lineWidth = 8; c.beginPath(); c.ellipse(330, 170, 175, 78, -0.04, 0, TAU); c.stroke(); c.restore(); }
      chalkDust(c, u, 0.2, 5.5, tip); if (tip) chalkHand(c, tip[0], tip[1], u, tip[2]);
      const fl = prog(u, TA - 0.25, TA); if (fl > 0) { c.fillStyle = `rgba(255,255,255,${fl})`; c.fillRect(0, 0, W, H); } return; }
    const v = u - TA, z = lerp(1.25, 1.0, easeOut(prog(v, 0, 1.2))); const sh = v > 1.2 && v < 1.5 ? 12 : 0;
    cam(960, 560, z, () => { iceLand(t); const x = -200 + v * 120; naumann(x + 1100, 960, 1.0, t); naumann(x + 1500, 980, 0.8, t + 1, 1, '#6a4a2e');
      [0, 1, 2].forEach(i => person(x + 600 - i * 190, 990, ['shinjin', 'shinjin2', 'shinjin'][i], { s: 1.0, f: 1, seed: i, pose: POSE.walk(u * 5 + i, 0.6), face: { eyes: 'normal', brows: 'determined', mouth: 'smile' }, propFront: h => spear(h) })); }, sh);
    if (v < 0.4) { c.save(); c.fillStyle = `rgba(255,255,255,${1 - v / 0.4})`; c.fillRect(0, 0, W, H); c.restore(); }
    const kq = prog(v, 1.2, 1.42); if (kq > 0) { c.save(); c.globalAlpha = 0.85; FX.speedLines(c, W / 2, 330, W, H, { n: 80, col: 'rgba(255,255,255,0.35)', r0: 0.32 }); c.restore();
      c.save(); c.translate(W / 2, 330); const s = lerp(2.6, 1, easeOut(kq)) * (1 + 0.025 * Math.sin(u * 7)); c.scale(s, s); c.globalAlpha = Math.min(1, kq * 2); FX.big(c, '日本列島に人はいつ来た？', 0, 0, 130, FX.WHITE, { rot: -0.03, font: 'Dela' }); c.restore(); }
    band('高校教科書版！', 290, 90, '#1f3a8a', 0.3, -400, 44); band('第1話', 625, 90, '#c2185b', 0.38, -500, 44); band('旧石器時代 Part1', 1040, 90, '#a8322c', 0.45, -600, 44);
  }],
  [(u, t) => { // 1 今回の流れ
    board(t, '第1話の流れ'); const c = G.ctx;
    [[300, '人類の進化', 0.4], [760, '更新世の\n日本列島', 1.6], [1220, '化石人骨', 3.4], [1650, '旧石器文化', 5.4]].forEach(([x, l, a], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 560, 380, 440, k, '#fffaf0'); if (k < 1) return;
      if (i === 0) person(x, 700, 'kyujin', { s: 0.8, face: { eyes: 'happy', mouth: 'smile' } }); if (i === 1) naumann(x, 700, 0.55, t); if (i === 2) SKULL(x, 620, 0.9); if (i === 3) handAxe(x, 600, 0.9, 0.3);
      l.split('\n').forEach((s, k2, A) => text(c, s, x, 400 - (A.length - 1) * 30 + k2 * 60, { size: 52, color: '#2a2220', ow: 0 })); if (i < 3) text(c, '▶', x + 225, 560, { size: 50, color: '#f6d24a', ow: 0 }); }); }],
  [(u, t) => { // 2 猿人・原人・旧人・新人
    board(t, '人類の進化'); const c = G.ctx, L1 = off(2, 1), L2 = off(2, 2), L3 = off(2, 3);
    const D = [[300, '猿人', 'えんじん', 'enjin', 0.25, '約700万年前', L1 + 0.3], [760, '原人', 'げんじん', 'genjin', 0.1, '約200万年前', L1 + 3.0], [1220, '旧人', 'きゅうじん', 'kyujin', 0.05, 'ネアンデルタール人など', L1 + 5.6], [1680, '新人', 'しんじん', 'shinjin', 0, '約20万年前', L2 + 0.3]];
    D.forEach(([x, k1, y1, sp, lean, yr, ya], i) => { const k = prog(u, 1.2 + i * 1.4, 1.6 + i * 1.4); if (k <= 0) return; card(x, 610, 400, 500, k, '#fffaf0'); if (k < 1) return;
      const hi = (i < 3 && u > ya && u < (D[i + 1]?.[6] ?? 99)) || (i === 3 && u > ya); if (hi) { c.save(); c.lineWidth = 10; c.strokeStyle = '#f6d24a'; c.strokeRect(x - 200, 360, 400, 500); c.restore(); }
      person(x, 780, sp, { s: 0.9, f: 1, seed: i, lean, face: { eyes: hi ? 'happy' : 'normal', mouth: 'smile' } }); term(c, k1, y1, x, 300, 1, 70);
      if (u > ya) text(c, yr, x, 830, { size: yr.length > 8 ? 30 : 42, color: '#b8322c', ow: 0 }); });
    if (u > L2) pop('ホモ・サピエンス', 1680, 930, u, L2 + 3.0, 99, { size: 50, color: '#ffffff', ow: 0, box: '#3f7a4a' });
    if (u > L3) pop('4つの段階！', 760, 940, u, L3 + 0.2, 99, { size: 66, color: '#3f9a3a', ow: 12, outline: '#ffffff' }); }],
  [(u, t) => { // 3 更新世（氷河時代）→ 完新世
    board(t, '地質学の時代区分'); const c = G.ctx, L1 = off(3, 1), L2 = off(3, 2); const x0 = 220, xm = 1480, x1 = 1720, y = 560;
    const k = prog(u, 0.6, 2.0); c.save(); c.globalAlpha = 0.95; shape([[x0, y - 70], [lerp(x0, xm, k), y - 70], [lerp(x0, xm, k), y + 70], [x0, y + 70]], '#6aa0d8', { w: 1 }); c.restore();
    if (k >= 1) { for (let q = 0; q < 8; q++) text(c, '❄', 300 + q * 150, y, { size: 44, color: '#ffffff', ow: 0 }); term(c, '更新世', 'こうしんせい', 850, 330, prog(u, 2.4, 2.8), 90); }
    if (u > 5.6) pop('＝ 氷河時代', 850, 760, u, 5.6, 99, { size: 70, color: '#ffffff', ow: 0, box: '#1f4a7a' });
    if (u > L1) { const kk = prog(u, L1, L1 + 3); c.save(); c.lineWidth = 8; c.strokeStyle = '#ffe14d'; c.beginPath(); for (let x = x0; x <= lerp(x0, xm, kk); x += 6) { const yy = y + Math.sin((x - x0) / 55) * 50; x === x0 ? c.moveTo(x, yy) : c.lineTo(x, yy); } c.stroke(); c.restore();
      if (u < L2) { pop('氷期（寒い）', 560, 860, u, L1 + 0.6, 99, { size: 52, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('間氷期（あたたかい）', 1160, 860, u, L1 + 2.0, 99, { size: 52, color: '#ffffff', ow: 0, box: '#c06a2a' }); } }
    if (u > L2) { const k2 = prog(u, L2 + 1.0, L2 + 1.6); shape([[xm, y - 70], [lerp(xm, x1, k2), y - 70], [lerp(xm, x1, k2), y + 70], [xm, y + 70]], '#7ab85a', { w: 1 }); L([xm, y - 110], [xm, y + 110], { w: 2, color: '#ffffff' });
      pop('約1万年前', xm, 860, u, L2 + 0.4, 99, { size: 56, color: '#ffffff', ow: 0, box: '#b8322c' }); term(c, '完新世', 'かんしんせい', 1600, 330, prog(u, L2 + 3.2, L2 + 3.6), 80, '#2f7a3a'); } }],
  [(u, t) => { // 4 海面が下がる → 陸つづき
    const c = G.ctx, L1 = off(4, 1), L2 = off(4, 2); const lk = ease(prog(u, 1.0, 3.2)); c.save(); c.translate(0, -90); islands(lk);
    pop('氷期 → 海面が下がる', 900, 200, u, 0.5, L1, { size: 64, color: '#ffffff', ow: 0, box: '#1f4a7a' });
    if (u > L1) { pop('大陸', 400, 240, u, L1 + 0.1, 99, { size: 56, color: '#2a2220', ow: 0 }); pop('サハリン', 1720, 140, u, L1 + 1.0, 99, { size: 46, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('北海道', 1790, 380, u, L1 + 0.6, 99, { size: 46, color: '#ffffff', ow: 0, box: '#3d5f8f' });
      const kb = prog(u, L1 + 1.6, L1 + 2.4); if (kb > 0) { c.save(); c.globalAlpha = 0.6 + 0.4 * Math.sin(t * 6); E(1525, 270, 70 * kb, 70 * kb, null, { w: 1.6, color: '#e2302a' }); E(1495, 120, 60 * kb, 90 * kb, null, { w: 1.6, color: '#e2302a' }); c.restore(); }
      if (u > L1 + 2.0) pop('陸つづき！', 1200, 240, u, L1 + 2.2, 99, { size: 80, color: '#ffd23f', ow: 16, outline: '#2a1a10' });
      pop('朝鮮半島', 470, 820, u, L1 + 4.6, 99, { size: 46, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('九州', 1010, 940, u, L1 + 5.4, 99, { size: 46, color: '#ffffff', ow: 0, box: '#3d5f8f' });
      if (u > L1 + 6.6) { arrowPath([[650, 760], [820, 900]], prog(u, L1 + 6.6, L1 + 7.4), '#e2302a'); pop('せまい海', 760, 700, u, L1 + 7.0, 99, { size: 52, color: '#e2302a', ow: 10, outline: '#ffffff' }); } }
    if (u > L2) pop('すごく近い！', 1300, 560, u, L2 + 0.2, 99, { size: 80, color: '#3f9a3a', ow: 14, outline: '#ffffff' }); c.restore(); }],
  [(u, t) => { // 5 大型動物がやってくる → 人も
    const c = G.ctx, L1 = off(5, 1); cam(960, 540, 1.0, () => { iceLand(t); const x = lerp(-500, 400, prog(u, 0, 14));
      naumann(x + 300, 960, 0.95, t, 1, '#6a4a2e'); deer(x + 760, 960, 0.95, t + 1); naumann(x + 1180, 970, 0.9, t + 2); deer(x + 1560, 980, 0.85, t + 3);
      if (u > L1) [0, 1].forEach(i => person(lerp(-300, 300, prog(u, L1, L1 + 4)) - i * 200 + x * 0.2, 990, 'shinjin' + (i ? '2' : ''), { s: 1.0, f: 1, seed: i, pose: POSE.run(u * 10 + i), face: { eyes: 'mean', brows: 'determined', mouth: 'open' }, propFront: h => spear(h) })); });
    pop('北から', 520, 150, u, 1.0, 99, { size: 56, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('マンモス', 420, 280, u, 2.0, 99, { size: 52, color: '#ffffff', ow: 0, box: '#6a4a2e' }); pop('ヘラジカ', 760, 280, u, 2.8, 99, { size: 52, color: '#ffffff', ow: 0, box: '#8a5a32' });
    pop('南から', 1320, 150, u, 3.8, 99, { size: 56, color: '#ffffff', ow: 0, box: '#c06a2a' }); pop('ナウマンゾウ', 1240, 280, u, 4.6, 99, { size: 52, color: '#ffffff', ow: 0, box: '#5a5a6a' }); pop('オオツノジカ', 1640, 280, u, 5.6, 99, { size: 52, color: '#ffffff', ow: 0, box: '#8a5a32' });
    if (u > L1) pop('人びとも追ってきた！', 960, 460, u, L1 + 0.6, 99, { size: 72, color: '#ffd23f', ow: 14, outline: '#2a1a10' }); }],
  [(u, t) => { // 6 化石人骨
    board(t, '更新世の化石人骨'); const c = G.ctx, L1 = off(6, 1), L2 = off(6, 2);
    [[400, '浜北人', 'はまきたじん', '静岡県', 3.0], [960, '港川人', 'みなとがわじん', '沖縄県', 5.2], [1520, '山下町第一洞人', 'やましたちょうだいいちどうじん', '沖縄県', 7.4]].forEach(([x, k1, y1, pl, a]) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 560, 480, 460, k, '#fffaf0'); if (k < 1) return;
      SKULL(x, 560, 1.1); term(c, k1, y1, x, 260, 1, k1.length > 4 ? 56 : 76); text(c, pl, x, 740, { size: 50, color: '#2a2220', ow: 0 }); if (u > L2 && pl === '沖縄県') { c.save(); c.lineWidth = 8; c.strokeStyle = '#e2302a'; c.strokeRect(x - 240, 330, 480, 460); c.restore(); } });
    if (u > L1) stamp('新人段階', 1600, 170, u, L1 + 0.4, { size: 80 }); }],
  [(u, t) => { // 7 岩宿遺跡・関東ローム層
    const c = G.ctx, L1 = off(7, 1), L2 = off(7, 2), L3 = off(7, 3);
    if (u < L1) { board(t); const q = easeBack(prog(u, 0.3, 0.8)); c.save(); c.translate(960, 460); c.scale(q, q); text(c, '？', 0, 0, { size: 400, color: '#f6d24a', ow: 0 }); c.restore();
      pop('日本に旧石器時代の文化はなかった', 960, 760, u, 0.8, 99, { size: 64, color: '#ffffff', ow: 0 }); pop('…と考えられていた', 960, 860, u, 2.6, 99, { size: 56, color: '#dfe8e0', ow: 0 }); return; }
    const v = u - L1;
    cam(960, 540, 1.0, () => { const g = c.createLinearGradient(0, 0, 0, 500); g.addColorStop(0, '#9fd6ef'); g.addColorStop(1, '#eef7e8'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2000);
      soil(-100, 420, 2200, 700, u < L2 ? prog(v, 3.2, 3.8) : 0, t); for (let k = 0; k < 20; k++) shape([[k * 110 - 40, 424], [k * 110 - 10, 380 - (k % 3) * 14], [k * 110 + 20, 424]], '#4f8a5e', { w: 0.6 });
      if (u < L2) person(lerp(300, 1050, ease(prog(v, 0, 3.0))), 400, 'aizawa', { s: 1.0, f: 1, pose: v < 3.0 ? POSE.walk(u * 5, 0.6) : { armF: [2.0, 2.2] }, face: v > 3.2 ? { eyes: 'wide', mouth: 'o', brows: 'up' } : { eyes: 'normal', mouth: 'smile' }, exclaim: prog(v, 3.2, 3.5) });
      else { person(500, 400, 'sci', { s: 0.95, f: 1, face: { eyes: 'happy', mouth: 'smile', glasses: true }, pose: { armF: [2.2, 2.6] } }); person(760, 400, 'aizawa', { s: 0.95, f: 1, seed: 1, face: { eyes: 'happy', mouth: 'smile' } }); person(1450, 400, 'man', { s: 0.95, f: -1, seed: 2, face: { eyes: 'happy', mouth: 'smile' }, pose: { armF: [1.6, 1.4] } }); handAxe(1100, 620, 0.9, 0.3, 0.5 + 0.5 * Math.sin(t * 5)); } });
    if (u < L2) { pop('群馬県・岩宿', 480, 120, u, L1 + 0.6, 99, { size: 72, color: '#ffffff', ow: 0, box: '#b8322c' }); pop('相沢忠洋', 1400, 260, u, L1 + 2.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#5a6a4a' });
      term(c, '関東ローム層', 'かんとうロームそう', 560, 820, prog(v, 5.0, 5.4), 76); if (v > 7.4) pop('更新世の火山灰の地層', 1340, 900, u, L1 + 7.6, 99, { size: 54, color: '#ffffff', ow: 0, box: '#8a3a1e' }); }
    else { pop('1949年 発掘調査', 960, 120, u, L2 + 0.3, 99, { size: 72, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('更新世の地層から 打製石器！', 600, 560, u, L2 + 3.6, 99, { size: 58, color: '#ffffff', ow: 0, box: '#b8322c' });
      term(c, '岩宿遺跡', 'いわじゅくいせき（群馬県）', 1400, 860, prog(u, L2 + 8.6, L2 + 9.0), 90); if (u > L3) pop('答えは地層の中！', 600, 860, u, L3 + 0.3, 99, { size: 64, color: '#ffd23f', ow: 14, outline: '#2a1a10' }); } }],
  [(u, t) => { // 8 打製石器の種類 → 細石器
    const c = G.ctx, L1 = off(8, 1), L2 = off(8, 2), L3 = off(8, 3);
    if (u < L2) { board(t, '旧石器時代の打製石器'); const it = [[380, '石斧', 'せきふ', 3.6], [960, 'ナイフ形石器', 'ないふがたせっき', 5.0], [1540, '尖頭器', 'せんとうき', 7.0]];
      it.forEach(([x, k1, y1, a], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 520, 440, 440, k, '#fffaf0'); if (k < 1) return;
        if (i === 0) handAxe(x, 520, 1.3, 0.3); if (i === 1) knife(x, 520, 1.3, 0.3); if (i === 2) { point(x, 480, 1.0, 0.2); if (u > L1 + 4.0) { L([x + 40, 610], [x - 30, 780], { w: 2.2, color: '#6b4424' }); } }
        term(c, k1, y1, x, 860, 1, k1.length > 4 ? 60 : 76); });
      if (u > L1) { pop('切る・さす', 960, 230, u, L1 + 0.6, 99, { size: 52, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('やりの先に', 1540, 230, u, L1 + 4.0, 99, { size: 52, color: '#ffffff', ow: 0, box: '#b8322c' }); } return; }
    board(t, '旧石器時代の終わりごろ'); card(960, 520, 1200, 440, prog(u, L2 + 0.2, L2 + 0.6), '#fffaf0'); if (u > L2 + 0.6) { micro(960, 560, 1.7 * easeBack(prog(u, L2 + 0.6, L2 + 1.1)), -0.05);
      if (u > L2 + 4.6) { pop('小さな石の刃', 760, 380, u, L2 + 4.6, 99, { size: 50, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('木や骨の柄', 1240, 700, u, L2 + 5.8, 99, { size: 50, color: '#ffffff', ow: 0, box: '#8a5a32' }); } }
    term(c, '細石器', 'さいせっき', 1560, 850, prog(u, L2 + 2.6, L2 + 3.0), 90);
    if (u > L3) pop('かしこい！', 380, 860, u, L3 + 0.2, 99, { size: 80, color: '#3f9a3a', ow: 14, outline: '#ffffff' }); }],
  [(u, t) => { // 9 くらし
    const c = G.ctx, L1 = off(9, 1), L2 = off(9, 2);
    if (u < L2) { cam(960, 540, 1.0, () => { iceLand(t, { snow: false }); tent(1500, 960, 1.3); fire(1180, 980, 0.6, t); const go = u > L1 ? prog(u, L1 + 2, L1 + 7) * 1600 : 0;
        person(500 - go, 980, 'shinjin', { s: 1.1, f: go > 0 ? -1 : 1, pose: go > 0 ? POSE.walk(u * 5, 0.6) : { armF: [2.2, 2.6] }, face: { eyes: 'happy', mouth: 'smile' }, propFront: h => spear(h, 170) });
        person(760 - go, 980, 'shinjin2', { s: 1.05, f: go > 0 ? -1 : 1, seed: 2, basket: 1, pose: go > 0 ? POSE.walk(u * 5 + 1, 0.6) : {}, face: { eyes: 'normal', mouth: 'smile' } }); });
      term(c, '狩猟', 'しゅりょう', 520, 200, prog(u, 0.8, 1.2), 76); term(c, '植物性食料の採集', 'しょくぶつせいしょくりょうのさいしゅう', 1220, 200, prog(u, 2.0, 2.4), 60, '#2f7a3a');
      if (u > L1) { pop('移動生活', 960, 420, u, L1 + 1.2, 99, { size: 66, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('テント式の小屋', 1500, 600, u, L1 + 4.6, 99, { size: 50, color: '#ffffff', ow: 0, box: '#8a5a32' }); pop('洞穴', 400, 600, u, L1 + 6.4, 99, { size: 50, color: '#ffffff', ow: 0, box: '#5a5a6a' }); } return; }
    board(t, '集団のようす'); for (let g2 = 0; g2 < 3; g2++) { const cx = 400 + g2 * 560, k = prog(u, L2 + 0.4 + g2 * 0.5, L2 + 0.8 + g2 * 0.5); if (k <= 0) continue; c.save(); c.globalAlpha = 0.25; E(cx, 640, 240 * easeBack(k), 170 * easeBack(k), '#ffffff', { stroke: null }); c.restore();
      for (let q = 0; q < 10; q++) person(cx - 180 + (q % 5) * 90, 600 + Math.floor(q / 5) * 120, q % 2 ? 'shinjin2' : 'shinjin', { s: 0.42 * easeBack(k), seed: q + g2 * 10, face: { eyes: 'happy', mouth: 'smile' } }); }
    pop('10人前後の小さな集団', 960, 260, u, L2 + 0.8, 99, { size: 66, color: '#ffffff', ow: 0, box: '#b8322c' }); if (u > L2 + 4.0) { arrowPath([[560, 880], [960, 920], [1360, 880]], prog(u, L2 + 4.0, L2 + 5.0), '#f6d24a'); pop('まとまってつながる', 960, 980, u, L2 + 4.6, 99, { size: 50, color: '#ffffff', ow: 0, box: '#3d5f8f' }); } }],
  [(u, t) => { // 10 まとめ
    board(t, 'まとめ'); const c = G.ctx; timeline(u - 0.3, [[0.06, '更新世', '氷河時代', '#6aa0d8'], [0.29, '大陸から', '大型動物と人', '#f0b85a'], [0.52, '化石人骨', '浜北人・港川人', '#f08a5a'], [0.75, '打製石器', 'ナイフ形石器など', '#8ad06a'], [0.96, '岩宿遺跡', '1949年', '#c08af0']], Math.min(4, Math.floor(prog(u, 0.6, 14.0) * 5))); }],
  [(u, t) => { // 11 登録・いいね＋更新時間＋次回
    const L0 = off(11, 1), L1 = off(11, 2); board(t); const c = G.ctx;
    if (u > L0 && u < L1) { const k = prog(u, L0, L0 + 0.3) * (1 - prog(u, L1 - 0.3, L1)); c.save(); c.globalAlpha = k; c.fillStyle = 'rgba(20,40,30,0.92)'; c.fillRect(160, 560, W - 320, 400); c.restore();
      pop('中学・高校の歴史の教科書にそって', 960, 630, u, L0 + 0.2, L1, { size: 62, color: '#ffffff', ow: 0 }); pop('毎日アニメで解説中！', 960, 730, u, L0 + 1.4, L1, { size: 72, color: '#ffe14d', ow: 0 });
      [['歴史が好きな人に', 520, '#2f8a4a'], ['学び直しに', 960, '#1f3a8a'], ['テスト勉強にも！', 1400, '#c2185b']].forEach(([s, x, col], i) => pop(s, x, 870, u, L0 + 4.4 + i * 0.9, L1, { size: 50, color: '#ffffff', ow: 0, box: col })); }
    pop('見てくれてありがとう！', 960, 200, u, 0.2, 99, { size: 90, color: '#f6d24a', ow: 0 });
    { const k = prog(u, 1.2, 1.6); if (k > 0) { c.save(); c.translate(700, 420); c.scale(easeBack(k), easeBack(k)); shape([[-230, -70], [230, -70], [230, 70], [-230, 70]], '#e2302a', { w: 1.2 }); text(c, 'チャンネル登録', 0, 0, { size: 58, color: '#ffffff', ow: 0 }); c.restore(); } }
    { const k = prog(u, 2.6, 3.0); if (k > 0) { c.save(); c.translate(1260, 420); c.scale(easeBack(k), easeBack(k)); shape([[-170, -70], [170, -70], [170, 70], [-170, 70]], '#ffffff', { w: 1.2 }); text(c, 'いいね！', 0, 0, { size: 58, color: '#2a2220', ow: 0 }); c.restore(); }
      const tap = prog(u, 3.4, 3.8); if (tap > 0 && tap < 1) { c.save(); c.globalAlpha = 1 - tap; E(1260, 420, 200 * tap + 40, 200 * tap + 40, null, { w: 1.4, color: '#f6d24a' }); c.restore(); } }
    if (u > L1) { pop('毎日更新 中学版12時・高校版17時', 960, 640, u, L1 + 0.2, 99, { size: 68, color: '#ffffff', ow: 0, box: '#2f5a46' }); pop('次回 縄文文化', 960, 820, u, L1 + 2.4, 99, { size: 70, color: '#2a2220', ow: 0, box: '#f6d24a' }); }
    const e = prog(u, G.dur - 1.0, G.dur); if (e > 0) { c.fillStyle = `rgba(0,0,0,${e})`; c.fillRect(0, 0, W, H); } }],
];
const MIN = [14, 9, 26, 20, 18, 14, 18, 33, 29, 22, 16, 17];
const ERA = ['', '', '人類の進化', '更新世（氷河時代）', '更新世の氷期', '更新世（氷河時代）', '更新世', '岩宿遺跡（群馬県）', '旧石器時代', '旧石器時代', '', ''];
const ND = SC.map((s, i) => Math.max(MIN[i], ...NARR.filter(n => n.scene === i).map(n => n.off + n.dur + 0.6)));
const ST = []; { let s = 0; for (const d of ND) { ST.push(s); s += d; } ST.push(s); }
fs.writeFileSync(new URL('./audio/timing.json', import.meta.url), JSON.stringify({ ND, ST }));
const SPK = { 3: ['ずんだもん', '#3f9a3a'], 8: ['つむぎ', '#d9952a'] };
function chunks(s, M = 27) { const sent = s.match(/[^。！？]+[。！？」]*|[^。！？]+$/g) || [s]; const out = []; let cur = '';
  const pushPieces = (x) => { if (x.length <= M) return [x]; const parts = x.match(/[^、…]+[、…]*/g) || [x]; const r = []; let c2 = ''; for (const p2 of parts) { if ((c2 + p2).length > M && c2) { r.push(c2); c2 = ''; } c2 += p2; } if (c2) r.push(c2); return r; };
  for (const x of sent.flatMap(pushPieces)) { if ((cur + x).length > M && cur) { out.push(cur); cur = ''; } cur += x; } if (cur) out.push(cur); return out; }
function caption(t) { const n = NARR.find(n => { if (n.scene === 0 && n.off < 5) return false; const s = ST[n.scene] + n.off; return t >= s - 0.05 && t <= s + n.dur + 0.25; }); if (!n) return; const c = cv.getContext('2d');
  const ch = chunks(n.text), tot = ch.reduce((a2, x) => a2 + x.length, 0); let acc = 0, s = ch[0]; const p = (t - ST[n.scene] - n.off) / n.dur * tot; for (const x of ch) { if (p >= acc) s = x; acc += x.length; }
  let rows = [s]; if (s.length > 30) { const m = s.length / 2; const cand = [...s].map((ch2, k) => '、。…？！'.includes(ch2) && k > 3 && k < s.length - 3 ? k + 1 : -1).filter(k => k > 0); const k = cand.length ? cand.reduce((a2, b2) => Math.abs(b2 - m) < Math.abs(a2 - m) ? b2 : a2) : Math.ceil(m); rows = Math.abs(k - m) < m * 0.6 ? [s.slice(0, k), s.slice(k)] : [s.slice(0, Math.ceil(m)), s.slice(Math.ceil(m))]; }
  const [nm, col] = SPK[n.spk] || ['', '#2a2220'];
  rows.forEach((r, k) => text(c, r, W / 2, H - 62 - (rows.length - 1 - k) * 66, { size: 54, color: '#ffffff', outline: col, ow: 10 }));
  const ty = H - 62 - (rows.length - 1) * 66 - 62, tw = nm.length * 34 + 40; G.ctx = c; c.save(); c.globalAlpha = 0.95; shape([[120, ty - 26], [120 + tw, ty - 26], [120 + tw, ty + 26], [120, ty + 26]], col, { w: 0.8 }); c.restore(); text(c, nm, 120 + tw / 2, ty, { size: 34, color: '#ffffff', ow: 0 }); }
function frame(t) { let i = 0; while (i + 1 < SC.length && t >= ST[i + 1]) i++;
  G.ctx = cv.getContext('2d'); G.t = t; G.dur = ND[i]; G.hairpin = 0; G.ctx.save(); SC[i][0](t - ST[i], t); G.ctx.restore(); const c = G.ctx;
  for (const b of ST.slice(1, -1)) { const d = Math.abs(t - b); if (d < 0.3) { c.fillStyle = `rgba(0,0,0,${1 - d / 0.3})`; c.fillRect(0, 0, W, H); } }
  G.ctx = c; eraBadge(c, ERA[i]); if (!process.env.NOCAP) caption(t); if (t < 0.4) { c.fillStyle = `rgba(0,0,0,${1 - t / 0.4})`; c.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'dur') console.log(ST.map(x => x.toFixed(1)).join(' '));
else if (a[2] === 'frames') { const END = a[3] ? +a[3] : ST.at(-1); for (let k = 0; k < Math.round(END * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let off2 = 0; while (off2 < b.length) { try { off2 += fs.writeSync(1, b, off2, b.length - off2); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
