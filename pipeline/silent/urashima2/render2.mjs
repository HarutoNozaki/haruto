// 浦島太郎 後半（竜宮城〜おじいさん）1920x1080 シンプル図解アニメ風＋ナレーション
import fs from 'node:fs';
import { createCanvas, text, G, INK, TAU, clamp, lerp, prog, ease, easeOut, easeBack, shape, E, L, curve, arc, sparkle, puff, exclaim, note, sweat } from './toon.mjs';
import { person, turtle, POSE } from './eli.mjs';
import { beach } from './bg.mjs';
import { underwater, palaceOutside, palaceIn, feastTable, newVillage, bubbles } from './sea.mjs';
G.clean = true;
const W = 1920, H = 1080, FPS = 30, GROUND = 880;
const cv = createCanvas(W, H);
function cam(cx, cy, z, fn) { const c = G.ctx; c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy); G.camz = z; fn(); c.restore(); G.camz = 1; }
function speedLines(k, col = '#ffffff') { if (k <= 0) return; const c = G.ctx; c.save(); c.globalAlpha = 0.5 * k; for (let i = 0; i < 26; i++) { const a = i * TAU / 26 + 0.1; L([W / 2 + Math.cos(a) * 560, H / 2 + Math.sin(a) * 420], [W / 2 + Math.cos(a) * 1300, H / 2 + Math.sin(a) * 900], { w: 1.4, color: col }); } c.restore(); }
const qmark = (x, y, k, s = 1) => { if (k <= 0) return; const c = G.ctx; c.save(); c.translate(x, y); const sc = easeBack(clamp(k)) * s; c.scale(sc, sc); text(c, '?', 0, 0, { size: 90, color: '#5aa7ff', ow: 12 }); c.restore(); };
// かわいい魚（タイ・ヒラメ）
function kfish(x, y, s, f, col, o = {}) { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(o.rot ?? 0); c.scale(f * s, s); const sc0 = G.sc; G.sc = s; const flat = o.flat;
  const tw = Math.sin(G.t * 10 + x) * 0.25; c.save(); c.translate(-46, 0); c.rotate(tw); shape([[0, 0], [-34, -28], [-26, 0], [-34, 28]], col, { w: 0.9 }); c.restore();
  E(0, 0, 58, flat ? 24 : 36, col, { w: 1 }); if (!flat) { shape([[-20, -32], [6, -52], [22, -30]], col, { w: 0.8 }); } E(-8, 8, 18, 8, 'rgba(255,255,255,0.35)', { stroke: null, rot: 0.3 });
  arc(24, 0, flat ? 18 : 26, -1.1, 1.1, { w: 0.6 }); if (o.happy) arc(34, -8, 6, 1.1 * Math.PI, 1.9 * Math.PI, { w: 0.9 }); else E(34, -8, 4, 6, INK, { stroke: null });
  arc(42, 6, 6, 0.2 * Math.PI, 0.8 * Math.PI, { w: 0.8 }); c.save(); c.globalAlpha = 0.45; E(28, 8, 6, 3.5, '#ff8aa0', { stroke: null }); c.restore(); if (o.fan) { E(10, 22, 14, 8, col, { w: 0.7, rot: 0.6 + Math.sin(G.t * 12) * 0.5 }); }
  G.sc = sc0; c.restore(); }
// 玉手箱
function box(x, y, s = 1, lid = 0) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); const sc0 = G.sc; G.sc = s * sc0;
  shape([[-50, 0], [50, 0], [50, -52], [-50, -52]], '#2a2026', { w: 1 }); shape([[-50, -18], [50, -18], [50, -24], [-50, -24]], '#e2483d', { stroke: null }); L([-2, 0], [-2, -52], { w: 0.5, color: '#e2483d' });
  E(-24, -38, 8, 8, '#f6c945', { stroke: null }); E(24, -38, 8, 8, '#f6c945', { stroke: null });
  c.save(); c.translate(-50, -52); c.rotate(-lid * 1.6); shape([[0, 0], [104, 0], [104, -18], [0, -18]], '#2a2026', { w: 1 }); shape([[44, -18], [60, -18], [60, 0], [44, 0]], '#e2483d', { stroke: null }); E(52, -18, 12, 7, '#e2483d', { w: 0.6 }); c.restore();
  G.sc = sc0; c.restore(); }
const rideP = { ...POSE.sit, legF: [1.25, 0.35], legB: [1.1, 0.25], armF: [1.0, 1.6], armB: [0.8, 1.4] };
function rider(tx, ty, ts, f, o = {}) { const ps = ts * 0.82; person(tx + f * 10 * ts, ty - 96 * ts + 6 * ps, o.sp ?? 'taro', { ...o, s: ps, f, shadow: false, pose: { ...rideP, ...(o.pose || {}) } }); }
function smoke(cx, cy, k, t) { const c = G.ctx; for (let i = 0; i < 26; i++) { const a = i * 2.39, rr = k * (60 + (i % 7) * 60) * 2.4, x = cx + Math.cos(a) * rr * 1.3, y = cy - k * 260 + Math.sin(a) * rr * 0.7 - (i % 5) * 30 * k;
  const r = (40 + (i % 4) * 30) * (0.3 + k * 1.6) + Math.sin(t * 3 + i) * 6; c.save(); c.globalAlpha = clamp(0.85 * (1.3 - k * 0.2)); E(x, y, r, r * 0.85, '#fbfbfb', { w: 0.8, stroke: '#cfd6dd' }); c.restore(); } }
const fadeTxt = (s, x, y, u, a, b, o = {}) => { const al = Math.min(prog(u, a, a + 0.4), 1 - prog(u, b - 0.4, b)); if (al > 0) { const c = G.ctx; c.save(); c.translate(x, y); const sc = lerp(0.7, 1, easeBack(prog(u, a, a + 0.4))); c.scale(sc, sc); text(c, s, 0, 0, { size: o.size ?? 120, color: o.color ?? '#ffd23f', ow: o.ow ?? 22, alpha: al }); c.restore(); } };
// ---------- scenes ----------
const SC = [
  [8.5, (u, t) => { // 0 カメの誘い → 背中に乗って海へ
    const jumpK = prog(u, 3.2, 3.9), onBack = u >= 3.9, goK = ease(prog(u, 5.0, 7.6));
    const tx = lerp(1330, 1250, goK), ty = lerp(GROUND + 20, 765, goK), ts = lerp(0.95, 0.5, goK);
    cam(lerp(1080, 1150, goK), lerp(700, 640, goK), lerp(1.35, 1.12, goK), () => { beach(t, { tod: 'morning', sun: [380, 150] }); const c = G.ctx;
      const bowK = u < 3 ? Math.max(0, Math.sin(u * 2.6)) * 0.6 : 0, sub = u > 7.4;
      if (sub) { c.save(); c.beginPath(); c.rect(-400, -400, W + 800, 745 + 400); c.clip(); }
      turtle(tx, ty + (sub ? (u - 7.4) * 40 : 0), { s: ts, f: -1, head: 1, bow: bowK, flap: goK > 0 ? Math.sin(u * 9) : 0, shadow: !sub && goK < 0.9, face: { eyes: 'happy', mouth: u < 3 && Math.sin(u * 14) > 0 ? 'grin' : 'smile', blush: true } });
      if (onBack) rider(tx, ty + (sub ? (u - 7.4) * 40 : 0), ts, -1, { face: { eyes: goK > 0.2 ? 'sparkle' : 'happy', mouth: goK > 0.2 ? 'open' : 'smile', brows: 'up', blush: true }, pose: goK > 0.1 ? { armF: [2.6, 2.9 + Math.sin(u * 10) * 0.3] } : {} });
      if (sub) c.restore();
      if (u > 7.3 && u < 8.2) { const k = prog(u, 7.3, 8.2); for (let i = 0; i < 8; i++) E(1250 + Math.cos(i * 0.8 - 0.3) * 120 * k, 745 - Math.sin(i * 0.8 + 0.3) * 90 * Math.sin(k * Math.PI), 9, 13, '#bfeaff', { w: 0.6 }); }
      if (!onBack) { const jy = jumpK > 0 ? Math.sin(jumpK * Math.PI) * 130 : 0, jx = lerp(900, 1330, ease(jumpK));
        person(jx, lerp(GROUND, GROUND - 118 * 0.95 + 40, ease(jumpK)) - jy, 'taro', { f: 1, pose: jumpK > 0 ? { armF: [2.6, 2.9], armB: [-2.5, -2.8], legF: [0.9, -0.5], legB: [-0.3, -1.0] } : u > 1.6 ? { armF: [2.4, 2.8], armB: [-0.3, -0.2] } : {},
          face: u > 1.6 ? { eyes: 'sparkle', mouth: 'laugh', brows: 'up', blush: true, open: 0.8 } : { eyes: 'wide', mouth: 'o', brows: 'up', look: [1, 0] }, exclaim: u > 1.5 && u < 3 ? prog(u, 1.5, 1.8) : 0 }); } }); }],
  [9.6, (u, t) => { // 1 海の中をゆく
    const tx = lerp(350, 1550, u / 9.6), ty = 560 + Math.sin(u * 1.6) * 25;
    cam(lerp(700, 1220, u / 9.6), 560, 1.12, () => { underwater(t);
      for (let k = 0; k < 4; k++) kfish(((2300 - (u + k * 1.3) * 260) % 2600) - 200, 300 + k * 110, 0.6, -1, ['#ffcc4d', '#7fd3ff', '#ff9fb8', '#b7f07a'][k]);
      turtle(tx, ty, { s: 0.85, f: 1, head: 1, flap: Math.sin(u * 5) * 1.4, shadow: false, face: { eyes: 'happy', mouth: 'smile' } });
      const look = Math.sin(u * 1.3);
      rider(tx, ty, 0.85, 1, { face: { eyes: 'sparkle', mouth: u > 1 && u < 3 ? 'o' : 'smile', brows: 'up', blush: true, look: [look, -0.3] }, tilt: look * 0.1, pose: { armF: [1.9 + Math.sin(u * 3) * 0.3, 2.3] } });
      if (u > 4.8) for (let k = 0; k < 9; k++) { const p = u - 4.8 - k * 0.12; if (p < 0) continue; const x = tx + 1100 - p * 420, y = 380 + (k % 3) * 120 + Math.floor(k / 3) * 30 + Math.sin(u * 4 + k) * 12; kfish(x, y, 0.55 + (k % 2) * 0.15, -1, ['#ff8a6a', '#f6c945', '#7fd3ff', '#c58ae0', '#ff9fb8'][k % 5], { happy: k % 2 === 0 }); }
      bubbles(t + 2, 8, [tx - 200, tx, 300, 650], 0.6); }); }],
  [7.0, (u, t) => { // 2 竜宮城が見える
    const z = lerp(1.9, 1.0, easeOut(prog(u, 0.2, 4.5))), cy = lerp(520, 560, easeOut(prog(u, 0.2, 4.5)));
    cam(960, cy, z, () => { palaceOutside(t, { x: 960, y: 930, s: 1.05 });
      const k = prog(u, 0, 7), tx = lerp(120, 560, k), ty = lerp(900, 760, k); turtle(tx, ty, { s: 0.55, f: 1, head: 1, flap: Math.sin(u * 6) * 1.4, shadow: false, face: { eyes: 'happy', mouth: 'smile' } });
      rider(tx, ty, 0.55, 1, { face: u > 2 ? { eyes: 'sparkle', mouth: 'laugh', brows: 'up', blush: true, open: 0.8 } : { eyes: 'wide', mouth: 'o', brows: 'up' }, exclaim: u > 2 && u < 4 ? prog(u, 2, 2.3) : 0, sparkles: u > 2.5 }); });
    speedLines(u > 2 ? 1 - prog(u, 2, 2.8) : 0, '#fff3a0'); }],
  [8.2, (u, t) => { // 3 乙姫のおでむかえ
    cam(lerp(900, 980, u / 8.2), 600, 1.18, () => { palaceIn(t);
      const wk = prog(u, 0, 2.2), x = lerp(150, 720, wk), walking = u < 2.2;
      turtle(lerp(-120, 420, wk), GROUND + 10, { s: 0.55, f: 1, head: 1, flap: walking ? Math.sin(u * 8) : 0, face: { eyes: 'happy', mouth: 'smile' } });
      const himeBow = u > 2.4 && u < 4.2 ? Math.sin((u - 2.4) / 1.8 * Math.PI) * 0.4 : 0, taroBow = u > 3.0 && u < 4.6 ? Math.sin((u - 3.0) / 1.6 * Math.PI) * 0.45 : 0;
      for (const [fx, fy, col, fl] of [[1500, 640, '#f07a6a', 1], [1620, 760, '#e2c48a', 1]]) kfish(fx + Math.sin(u * 2 + fx) * 10, fy + Math.sin(u * 3 + fy) * 12, 0.75, -1, col, { happy: true, flat: fl && col === '#e2c48a', fan: true });
      person(1150, GROUND, 'hime', { f: -1, lean: himeBow, face: { eyes: himeBow > 0.15 ? 'closed' : 'happy', mouth: 'smile', blush: true }, pose: { armF: [0.5, 1.2], armB: [-0.4, -1.1] }, sparkles: u > 4.5 });
      person(x, GROUND, 'taro', { f: 1, lean: taroBow, pose: walking ? POSE.walk(u * 8) : {}, face: u > 4.6 ? { eyes: 'happy', mouth: 'smile', blush: true } : walking ? { eyes: 'wide', mouth: 'o', brows: 'up', look: [1, -0.3] } : { eyes: 'sparkle', mouth: 'o', brows: 'up', blush: true }, exclaim: 0 }); }); }],
  [8.0, (u, t) => { // 4 ごちそうと踊り
    cam(960, 640, 1.12, () => { palaceIn(t);
      const eat = Math.sin(u * 3) > 0.3;
      person(470, GROUND, 'taro', { f: 1, pose: { ...POSE.sit, armF: eat ? [2.6, 3.4] : [1.4, 1.9], armB: [1.1, 1.7] }, face: { eyes: 'happy', mouth: eat ? 'grin' : 'laugh', blush: true, open: 0.6 + 0.4 * Math.abs(Math.sin(u * 8)) }, sparkles: true });
      feastTable(600, GROUND - 40, 0.9, t);
      person(1550, GROUND, 'hime', { f: -1, pose: { ...POSE.kneel, armF: [2.2 + Math.sin(u * 2) * 0.3, 2.6], armB: [-0.3, -0.5] }, face: { eyes: 'happy', mouth: 'smile', blush: true } });
      const dk = u * 4;
      kfish(980, 640 - Math.abs(Math.sin(dk)) * 70, 0.95, Math.sin(u * 1.2) > 0 ? 1 : -1, '#f07a6a', { happy: true, rot: Math.sin(dk) * 0.3, fan: true });
      kfish(1260, 700 - Math.abs(Math.sin(dk + 1.6)) * 70, 0.95, Math.sin(u * 1.2 + 1) > 0 ? -1 : 1, '#e2c48a', { happy: true, flat: true, rot: -Math.sin(dk) * 0.3, fan: true });
      for (let k = 0; k < 4; k++) { const ph = (u * 0.6 + k / 4) % 1; note(1120 + Math.sin(k * 2) * 160, 520 - ph * 220, ph, Math.sin(t * 3 + k) * 0.3); }
      for (let k = 0; k < 6; k++) { const a = t * 1.5 + k; G.ctx.save(); G.ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 5 + k); sparkle(1120 + Math.cos(a) * 260, 640 + Math.sin(a) * 120, 14); G.ctx.restore(); } }); }],
  [7.0, (u, t) => { // 5 三年後、村を思い出す
    const z = lerp(1.15, 1.45, ease(prog(u, 2.0, 5)));
    cam(lerp(960, 1080, ease(prog(u, 2, 5))), lerp(600, 560, ease(prog(u, 2, 5))), z, () => { palaceIn(t, { window: [1380, 430, 210], lanterns: [400, 900], pillars: [60, 1860] });
      const sad = u > 2.2; person(1000, GROUND, 'taro', { f: 1, tilt: sad ? 0.08 : 0, face: sad ? { eyes: 'tearful', mouth: 'frown', brows: 'worried', look: [1, -0.6] } : { eyes: 'normal', mouth: 'flat', look: [1, -0.6] }, pose: sad ? { armF: [0.6, 2.6], armB: [-0.2, -0.1] } : {} });
      const bk = prog(u, 2.4, 3.0); if (bk > 0) { const c = G.ctx, bx = 760, by = 380, R = 170 * easeBack(bk);
        for (const [k, rr] of [[0, 12], [1, 18], [2, 26]]) E(lerp(980, bx + 60, (k + 1) / 4), lerp(700, by + 150, (k + 1) / 4), rr * bk, rr * bk, '#ffffff', { w: 0.8 });
        c.save(); c.beginPath(); c.ellipse(bx, by, R * 1.35, R, 0, 0, TAU); c.fillStyle = '#ffffff'; c.fill(); c.clip(); c.translate(bx, by); c.scale(0.22 * bk, 0.22 * bk); c.translate(-1650, -640); beach(t, { tod: 'day', sun: [1500, 300] }); c.restore();
        c.beginPath(); c.ellipse(bx, by, R * 1.35, R, 0, 0, TAU); c.lineWidth = 5; c.strokeStyle = INK; c.stroke(); } });
    fadeTxt('3年後…', 260, 110, u, 0.3, 2.4, { size: 84, color: '#ffffff', ow: 16 }); }],
  [11.3, (u, t) => { // 6 玉手箱
    const close = u > 6.3, z = close ? lerp(1.8, 2.0, prog(u, 6.3, 11)) : 1.2;
    cam(close ? 1110 : 960, close ? 650 : 620, z, () => { palaceIn(t, { lanterns: [300, 960, 1620] });
      const give = ease(prog(u, 3.0, 4.6)), taken = u > 4.8;
      const taroBow = u > 0.3 && u < 2.0 ? Math.sin((u - 0.3) / 1.7 * Math.PI) * 0.4 : 0;
      person(760, GROUND, 'taro', { f: 1, lean: taroBow, face: taken ? { eyes: 'normal', mouth: 'o', brows: 'up' } : { eyes: 'normal', mouth: 'flat', brows: 'worried' }, pose: taken ? { armF: [1.3, 1.9], armB: [1.0, 1.7] } : {},
        propFront: taken ? h => box(h.front[0] + 20, h.front[1] + 30, 0.8) : undefined });
      const warn = u > 6.4;
      person(1160, GROUND, 'hime', { f: -1, face: warn ? { eyes: 'normal', mouth: Math.sin(u * 14) > 0 && u < 10.3 ? 'o' : 'flat', brows: 'worried', look: [1, 0] } : u > 0.5 ? { eyes: 'tearful', mouth: 'frown', brows: 'worried' } : { eyes: 'happy', mouth: 'smile' },
        pose: warn ? { armF: [2.7, 3.1], armB: [-0.2, -0.1] } : !taken ? { armF: [lerp(0.3, 1.5, give), lerp(0.2, 1.6, give)] } : {},
        propFront: !taken && give > 0 ? h => box(h.front[0] + 15, h.front[1] + 30, 0.8) : warn ? h => { L([h.front[0], h.front[1]], [h.front[0] + 2, h.front[1] - 34], { w: 1.4 }); } : undefined });
      if (warn) { const c = G.ctx; c.save(); c.globalAlpha = 0.6 * prog(u, 6.4, 7); for (let k = 0; k < 3; k++) L([1255 + k * 18, 620 - k * 22], [1290 + k * 22, 600 - k * 30], { w: 1.1, color: '#e2483d' }); c.restore(); } });
    if (close) { const c = G.ctx; c.save(); c.globalAlpha = 0.25 * prog(u, 6.3, 7); c.fillStyle = '#1a2040'; c.fillRect(0, 0, W, H); c.restore(); } }],
  [9.5, (u, t) => { // 7 村が変わっている
    const z = lerp(1.25, 1.35, u / 9.5);
    cam(1050, 640, z, () => { beach(t, { tod: 'day', sun: [1720, 120], village: 'new' }); newVillage(t);
      if (u < 2.0) { const k = prog(u, 0, 2); turtle(lerp(1000, 900, k), lerp(760, 720, k), { s: lerp(0.45, 0.35, k), f: -1, head: 1, lift: 1, shadow: false, flap: Math.sin(u * 10) * 1.4, face: { eyes: 'happy', mouth: 'smile' } }); }
      const look = u < 2.5 ? 1 : Math.sin((u - 2.5) * 2.4) > 0 ? 1 : -1, confused = u > 2.5;
      person(760, GROUND, 'taro', { f: look, face: confused ? { eyes: 'wide', mouth: 'wavy', brows: 'worried', sweat: true, look: [1, 0] } : { eyes: 'happy', mouth: 'smile' }, propFront: h => box(h.front[0] + 20, h.front[1] + 30, 0.7), pose: { armF: [1.3, 1.9] } });
      if (confused) { qmark(700, 560, prog(u, 2.6, 3.0)); qmark(840, 530, prog(u, 3.0, 3.4), 0.8); }
      const vk = prog(u, 4.0, 5.2), leave = ease(prog(u, 7.6, 9.4));
      [['vil1', 1260, -1], ['vil2', 1420, -1], ['vil3', 1340, -1]].forEach(([sp, x, f], i) => { const xx = lerp(x + 500, x, ease(vk)) + leave * (600 + i * 100);
        person(xx, GROUND - (i === 2 ? 30 : 0), sp, { f: leave > 0 ? 1 : f, seed: i, pose: (vk > 0 && vk < 1) || leave > 0 ? POSE.walk(u * 8 + i) : {}, face: { eyes: 'normal', mouth: u > 5.4 && u < 7.4 && i < 2 ? (Math.sin(u * 12 + i) > 0 ? 'o' : 'flat') : 'flat', brows: 'worried', look: [1, 0] } }); });
      if (u > 5.4 && u < 7.4) qmark(1350, 600, prog(u, 5.4, 5.8), 0.8); }); }],
  [6.6, (u, t) => { // 8 三百年
    cam(lerp(960, 900, u / 6.6), lerp(600, 680, u / 6.6), lerp(1.0, 1.35, ease(u / 6.6)), () => { beach(t, { tod: 'dusk', sun: [1500, 470], village: 'new', rock: [860, 900] }); newVillage(t);
      person(860, 825, 'taro', { f: 1, pose: { ...POSE.sit, armF: [1.2, 1.8], armB: [1.0, 1.6] }, face: { eyes: 'tearful', mouth: 'frown', brows: 'worried', tears: u > 2.5 ? 0.6 : 0 }, tilt: 0.1, propFront: h => box(h.front[0] + 10, h.front[1] + 26, 0.7) }); });
    const c = G.ctx; c.save(); c.globalAlpha = 0.3; c.fillStyle = '#3a2050'; c.fillRect(0, 0, W, H); c.restore();
    fadeTxt('300年', W / 2, 300, u, 1.5, 6.4, { size: 220, color: '#ffd23f', ow: 30 }); }],
  [15.6, (u, t) => { // 9 玉手箱を開ける → おじいさん
    const old = u > 8.6, lid = ease(prog(u, 4.0, 4.6)), sk = prog(u, 4.6, 7.0), clear = prog(u, 8.6, 10.6);
    const z = old ? lerp(1.9, 1.6, ease(prog(u, 10.6, 13))) : lerp(1.6, 2.0, ease(prog(u, 0, 4)));
    cam(900, 700, z, () => { beach(t, { tod: 'dusk', sun: [1500, 470], village: 'new', rock: [860, 900] }); newVillage(t);
      const hes = u > 1.5 && u < 3.8;
      if (!old) person(860, 825, 'taro', { f: 1, pose: { ...POSE.sit, armF: [1.2, 1.8], armB: [1.0, 1.6] }, face: hes ? { eyes: 'normal', mouth: 'wavy', brows: 'worried', look: [Math.sin(u * 3), 0.6], sweat: true } : u > 4.6 ? { eyes: 'wide', mouth: 'scream', brows: 'up' } : { eyes: 'normal', mouth: 'flat', look: [1, 0.8] },
        propFront: h => box(h.front[0] + 10, h.front[1] + 26, 0.7, lid) });
      else { const shock = u > 10.4, sh = shock ? Math.sin(u * 40) * 2 : 0;
        person(860 + sh, 825, 'old', { f: 1, lean: 0.12, pose: { ...POSE.sit, armF: shock && u > 12 ? [0.9, 2.2] : [1.2, 1.8], armB: shock && u > 12 ? [-1.0, -2.2] : [1.0, 1.6] }, face: shock ? { eyes: 'wide', mouth: 'scream', brows: 'up', sweat: true } : { eyes: 'closed', mouth: 'flat' }, exclaim: u > 11.6 ? prog(u, 11.6, 11.9) : 0,
          propFront: shock && u > 12 ? undefined : h => box(h.front[0] + 10, h.front[1] + 26, 0.7, 1) }); if (shock && u > 12) box(990, 812, 0.7, 0.55); }
      if (sk > 0 && clear < 1) { const c = G.ctx; c.save(); c.globalAlpha = 1 - clear; smoke(905, 800, sk + clear * 0.5, t); c.restore(); } });
    const c = G.ctx, wh = Math.min(prog(u, 6.0, 7.2), 1 - prog(u, 8.6, 10.2)); if (wh > 0) { c.fillStyle = `rgba(250,250,250,${wh})`; c.fillRect(0, 0, W, H); }
    if (u > 4.6 && u < 5.3) speedLines(1 - prog(u, 4.6, 5.3)); }],
  [5.4, (u, t) => { // 10 おしまい
    cam(1000, 620, lerp(1.25, 1.1, u / 5.4), () => { beach(t, { tod: 'dusk', sun: [1500, 470], village: 'new' }); newVillage(t);
      person(820, GROUND, 'old', { f: 1, lean: 0.22, face: { eyes: 'tired', mouth: 'frown', brows: 'worried', look: [1, -0.4] }, pose: { armF: [0.5, 0.6] }, propFront: h => L([h.front[0], h.front[1]], [h.front[0] + 18, 0], { w: 1.6, color: '#8a5a3c' }) });
      const hp = prog(u, 1.0, 1.6); if (hp > 0) { const c = G.ctx; c.save(); c.beginPath(); c.rect(-400, -400, W + 800, 742 + 400); c.clip(); turtle(560, lerp(800, 735, ease(hp)), { s: 0.4, f: -1, head: 1, lift: 1, shadow: false, face: { eyes: 'tearful', mouth: 'smile' } }); c.restore(); } });
    const c = G.ctx, al = prog(u, 0.6, 1.4); if (al > 0) { c.save(); c.translate(W / 2, 250); const sc = lerp(0.8, 1, easeBack(prog(u, 0.6, 1.4))); c.scale(sc, sc); text(c, 'おしまい', 0, 0, { size: 170, color: '#ffffff', ow: 26, outline: '#5a2b40', alpha: al }); c.restore(); }
    const e = prog(u, 4.4, 5.4); if (e > 0) { c.fillStyle = `rgba(0,0,0,${e})`; c.fillRect(0, 0, W, H); } }],
];
const NARR = JSON.parse(fs.readFileSync(new URL('./audio2/narr.json', import.meta.url)));
const ND = SC.map((s, i) => Math.max(s[0], ...NARR.filter(n => n.scene === i).map(n => n.off + n.dur + 0.5)));
const ST = []; { let s = 0; for (const d of ND) { ST.push(s); s += d; } ST.push(s); }
fs.writeFileSync(new URL('./audio2/timing.json', import.meta.url), JSON.stringify({ ND, ST }));
function caption(t) { const n = NARR.find(n => { const s = ST[n.scene] + n.off; return t >= s - 0.05 && t <= s + n.dur + 0.25; }); if (!n) return; const c = cv.getContext('2d');
  let s = n.text, rows = [s]; if (s.length > 22) { const m = s.length / 2; const cand = [...s].map((ch, k) => '、。…'.includes(ch) && k > 3 && k < s.length - 3 ? k + 1 : -1).filter(k => k > 0); const k = cand.length ? cand.reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a) : Math.ceil(m); rows = [s.slice(0, k), s.slice(k)]; }
  rows.forEach((r, k) => text(c, r, W / 2, H - 70 - (rows.length - 1 - k) * 68, { size: 54, color: '#ffffff', outline: '#2a2220', ow: 10 })); }
function frame(t) { let i = 0; while (i + 1 < SC.length && t >= ST[i + 1]) i++;
  G.ctx = cv.getContext('2d'); G.t = t; G.ctx.save(); SC[i][1](t - ST[i], t); G.ctx.restore(); const c = G.ctx;
  for (const b of [ST[1], ST[3], ST[5], ST[7]]) { const d = Math.abs(t - b); if (d < 0.3) { c.fillStyle = `rgba(0,0,0,${1 - d / 0.3})`; c.fillRect(0, 0, W, H); } }
  caption(t);
  if (t < 0.5) { c.fillStyle = `rgba(0,0,0,${1 - t / 0.5})`; c.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/p2-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'dur') console.log(ST.map(x => x.toFixed(2)).join(' '));
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(ST.at(-1) * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
