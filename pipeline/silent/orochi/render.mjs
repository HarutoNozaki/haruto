// ヤマタノオロチは本当にいた？ 1920x1080（シンプル図解アニメ風・ナレーション）
import fs from 'node:fs';
import { createCanvas, text, G, INK, TAU, clamp, lerp, prog, ease, easeOut, easeBack, shape, E, L, curve, arc, sparkle, puff, exclaim, note, sweat } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { valley, rain, lightning, orochi, ohead, paper, iconOrochi, furnace, sword, chopsticks, comb, rice, vat, fence, minka, RIVERY, shrine, mirror, magatama, grassFire, pin } from './art.mjs';
G.clean = true;
const W = 1920, H = 1080, FPS = 30, GR = 880;
const cv = createCanvas(W, H);
function cam(cx, cy, z, fn, shake = 0) { const c = G.ctx; c.save(); c.translate(W / 2 + Math.sin(G.t * 53) * shake, H / 2 + Math.cos(G.t * 47) * shake); c.scale(z, z); c.translate(-cx, -cy); G.camz = z; fn(); c.restore(); G.camz = 1; }
function speedLines(k, col = '#ffffff') { if (k <= 0) return; const c = G.ctx; c.save(); c.globalAlpha = 0.5 * k; for (let i = 0; i < 26; i++) { const a = i * TAU / 26 + 0.1; L([W / 2 + Math.cos(a) * 560, H / 2 + Math.sin(a) * 420], [W / 2 + Math.cos(a) * 1300, H / 2 + Math.sin(a) * 900], { w: 1.4, color: col }); } c.restore(); }
const pop = (s, x, y, u, a, b = 1e9, o = {}) => { const al = Math.min(prog(u, a, a + 0.3), 1 - prog(u, b - 0.3, b)); if (al <= 0) return; const c = G.ctx; c.save(); c.translate(x, y); const sc = lerp(0.6, 1, easeBack(prog(u, a, a + 0.35))); c.scale(sc, sc); c.rotate(o.rot ?? 0);
  if (o.box) { c.font = `${o.size ?? 64}px sans-serif`; const w = (o.size ?? 64) * s.length * 0.95 + 60; c.globalAlpha = al; shape([[-w / 2, -(o.size ?? 64) * 0.8], [w / 2, -(o.size ?? 64) * 0.8], [w / 2, (o.size ?? 64) * 0.8], [-w / 2, (o.size ?? 64) * 0.8]], o.box, { w: 1 }); }
  text(c, s, 0, 0, { size: o.size ?? 64, color: o.color ?? '#ffffff', ow: o.ow ?? 12, outline: o.outline, alpha: al }); c.restore(); };
const zzz = (x, y, u) => { for (let k = 0; k < 3; k++) { const ph = (u * 0.6 + k / 3) % 1; G.ctx.save(); G.ctx.globalAlpha = 1 - ph; text(G.ctx, 'Z', x + ph * 60 + k * 10, y - ph * 90, { size: 34 + k * 8, color: '#ffffff', ow: 8 }); G.ctx.restore(); } };
const slash = (x, y, a, k) => { if (k <= 0 || k >= 1) return; const c = G.ctx; c.save(); c.translate(x, y); c.rotate(a); c.globalAlpha = 1 - k; c.beginPath(); c.ellipse(0, 0, 420 * easeOut(k * 2), 40, 0, 0, TAU); c.fillStyle = '#ffffff'; c.fill(); c.restore(); };
const swordP = (h, a = -2.6) => sword(h.front[0], h.front[1], a, 0.42);
const GX = [260, 460, 660, 860, 1060, 1260, 1460, 1660];
// ---------- scenes ----------
const SC = [
  [0, (u, t) => { // 0 つかみ：嵐の夜のオロチ
    cam(960, lerp(520, 560, u / 12), lerp(1.0, 1.12, u / 12), () => { valley(t, { tod: 'storm' }); orochi(820, 760, 0.95, { open: 1 }); }, u < 1.2 ? 6 : 0);
    rain(t); lightning(t + 2.9, 3.0);
    const al = Math.min(prog(u, 0.5, 1.1), 1 - prog(u, 10.6, 11.4)); if (al > 0) { const c = G.ctx; c.save(); c.translate(W / 2, 170); const sc = lerp(0.8, 1, easeBack(prog(u, 0.5, 1.1))); c.scale(sc, sc); text(c, 'ヤマタノオロチ', 0, 0, { size: 140, color: '#ff4d3d', ow: 26, outline: '#1a1010', alpha: al }); text(c, '本当にいた？', 0, 120, { size: 72, color: '#ffffff', ow: 14, alpha: al * prog(u, 7.5, 8.0) }); c.restore(); } }],
  [0, (u, t) => { // 1 スサノオ降臨
    const land = prog(u, 1.0, 3.2), y = lerp(-300, GR, easeOut(land)), landed = u > 3.2;
    cam(760, 620, 1.2, () => { valley(t, { tod: 'day' });
      if (!landed || u < 4.2) { const c = G.ctx, al = landed ? 1 - prog(u, 3.2, 4.2) : prog(u, 0.6, 1.2); c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = al * 0.5; c.fillStyle = '#fff3b0'; c.beginPath(); c.moveTo(640, -400); c.lineTo(880, -400); c.lineTo(960, GR + 20); c.lineTo(560, GR + 20); c.closePath(); c.fill(); c.restore(); }
      if (u > 3.1 && u < 3.9) for (let k = 0; k < 5; k++) puff(760 + (k - 2) * 60 * prog(u, 3.1, 3.9) * 2, GR - 10, 26, 1 - prog(u, 3.1, 3.9));
      person(760, y, 'susa', { f: 1, squash: u > 3.2 && u < 3.4 ? 0.88 : 1, pose: landed ? (u > 5 ? { armF: [0.6, 1.4] } : {}) : { armF: [2.4, 2.8], armB: [-2.4, -2.8], legF: [0.6, -0.4], legB: [-0.3, -0.5] },
        face: landed ? { eyes: 'normal', mouth: u > 5 ? 'smirk' : 'flat', brows: 'determined', look: [Math.sin(u * 1.5), 0] } : { eyes: 'closed', mouth: 'flat', brows: 'determined' }, propFront: h => swordP(h, landed ? 0.2 : -2.6) }); }); }],
  [0, (u, t) => { // 2 おはしが流れてくる（奥の川・手前の岸）
    cam(1060, 620, 1.45, () => { valley(t, { tod: 'day' }); const got = u > 3.6, by = RIVERY(900) + 72;
      const xs = lerp(1750, 1010, prog(u, 0, 3.6)); if (!got) chopsticks(xs, RIVERY(xs), 0.1 + Math.sin(u * 2) * 0.15);
      person(900, by, 'susa', { s: 0.9, f: 1, pose: got ? { armF: [2.2, 2.6] } : u > 2.6 ? { armF: [1.4, 1.2] } : {}, face: got ? { eyes: 'wide', mouth: 'o', brows: 'up', look: [1, -0.4] } : { eyes: 'normal', mouth: 'flat', look: [1, 0.6] }, exclaim: u > 2.0 && u < 3.6 ? prog(u, 2.0, 2.3) : 0,
        propFront: got ? h => chopsticks(h.front[0] + 20, h.front[1] - 10, -0.9) : h => swordP(h, 0.2) });
      if (u > 5.2) { const k = prog(u, 5.2, 5.6); G.ctx.save(); G.ctx.globalAlpha = k; for (let i = 0; i < 3; i++) L([1030 + i * 40, 520 - i * 22], [1058 + i * 40, 507 - i * 22], { w: 1.4, color: '#e2483d' }); G.ctx.restore(); } }); }],
  [0, (u, t) => { // 3 泣いている家族
    cam(lerp(1000, 960, u / 8), 640, 1.22, () => { valley(t, { tod: 'day', house: [1400, 800, 0.9] }); const cry = Math.sin(u * 9) * 0.04;
      person(1180, GR, 'ashi', { f: -1, lean: 0.12, tilt: cry, face: { eyes: 'squeeze', mouth: 'wavy', brows: 'worried', tears: 0.8 } });
      person(1560, GR, 'tena', { f: -1, lean: 0.1, tilt: -cry, face: { eyes: 'squeeze', mouth: 'wavy', brows: 'worried', tears: 0.8 }, pose: { armF: [2.6, 3.3] } });
      person(1370, GR, 'kushi', { f: -1, tilt: cry, face: { eyes: 'tearful', mouth: 'frown', brows: 'worried', tears: 0.7 }, pose: { armF: [2.4, 3.2], armB: [-2.4, -3.2] } });
      const wk = prog(u, 0, 3), sx = lerp(300, 820, wk); person(sx, GR, 'susa', { f: 1, pose: wk < 1 ? POSE.walk(u * 8) : {}, face: wk < 1 ? { eyes: 'normal', mouth: 'flat' } : { eyes: 'wide', mouth: 'o', brows: 'worried' }, exclaim: u > 3.4 && u < 6 ? prog(u, 3.4, 3.7) : 0, propFront: h => swordP(h, 0.2) }); }); }],
  [0, (u, t) => { // 4 おじいさんの話・8人の娘
    if (u < 6.9) cam(1120, 700, 1.9, () => { valley(t, { tod: 'day', house: [1400, 800, 0.9] }); const talk = Math.sin(u * 14) > 0 && u > 0.4 && u < 6.8;
      person(1180, GR, 'ashi', { f: -1, lean: 0.08, face: { eyes: 'tearful', mouth: talk ? 'open' : 'frown', brows: 'worried', open: 0.6 }, pose: { armF: [1.0 + Math.sin(u * 3) * 0.3, 2.0] } });
      person(920, GR, 'susa', { f: 1, face: { eyes: 'normal', mouth: 'flat', brows: 'worried' }, propFront: h => swordP(h, 0.2) }); });
    else { cam(960, 560, 1, () => { valley(t, { tod: 'day' }); G.ctx.save(); G.ctx.globalAlpha = 0.55; G.ctx.fillStyle = '#2a2040'; G.ctx.fillRect(-600, -600, W + 1200, H + 1200); G.ctx.restore();
      for (let i = 0; i < 8; i++) { const gone = i < 7 && u > 7.6 + i * 0.35, x = 300 + i * 190; G.ctx.save(); G.ctx.globalAlpha = gone ? 0.25 : 1; person(x, 720, 'kushi', { s: 0.8, f: 1, seed: i, face: i === 7 ? { eyes: 'tearful', mouth: 'frown', brows: 'worried', tears: u > 10 ? 0.6 : 0 } : { eyes: gone ? 'closed' : 'normal', mouth: 'flat' } }); G.ctx.restore(); }
      }); pop('残りひとり…', 1630, 300, u, 10.4, 99, { size: 70, color: '#ffd23f', ow: 14 }); } }],
  [0, (u, t) => { // 5 オロチの姿
    const z = u < 3.6 ? 3.2 : u < 7 ? 2.0 : lerp(1.5, 0.75, ease(prog(u, 7, 9.5))), cx = u < 3.6 ? 640 : u < 7 ? 820 : 960, cy = u < 3.6 ? 300 : u < 7 ? 590 : lerp(560, 520, prog(u, 7, 9.5));
    cam(cx, cy, z, () => { valley(t, { tod: 'night' }); orochi(820, 760, 0.95, { red: u > 3.6 && u < 7 }); if (u > 7) { G.ctx.save(); G.ctx.globalAlpha = 0.5 * prog(u, 8, 9); for (let k = 0; k < 8; k++) { const x = -200 + k * 330; shape([[x - 160, 900], [x, 600 + (k % 2) * 60], [x + 160, 900]], '#ffffff', { w: 1 }); } G.ctx.restore(); } });
    if (u < 3.6) { pop('ホオズキのように赤い目', 960, 140, u, 1.0, 3.6, { size: 64, color: '#ff6a5a', ow: 12 }); const c = G.ctx; c.save(); c.translate(1600, 400); c.scale(easeBack(prog(u, 1.3, 1.7)), easeBack(prog(u, 1.3, 1.7))); E(0, 0, 60, 66, '#ff5a3a', { w: 1 }); for (let k = -2; k <= 2; k++) curve([[k * 20, -60], [k * 26, 0], [k * 20, 62]], { w: 0.4, color: '#b8322c' }); shape([[-20, -70], [20, -70], [0, -100]], '#6f9a5a', { w: 0.7 }); c.restore(); }
    else if (u < 7) pop('体に木やコケ', 960, 140, u, 3.8, 7.0, { size: 64, color: '#a6e07a', ow: 12 });
    else pop('谷8つ・山8つ分の大きさ！', 960, 140, u, 8.4, 99, { size: 72, color: '#ffd23f', ow: 14 }); }],
  [0, (u, t) => { // 6 スサノオの決意・くし・お酒
    if (u < 2.7) cam(820, 640, 2.3, () => { valley(t, { tod: 'day', house: [1400, 800, 0.9] }); person(820, GR, 'susa', { f: 1, face: { eyes: 'normal', mouth: u > 0.4 && u < 2.4 && Math.sin(u * 14) > 0 ? 'open' : 'smirk', brows: 'determined' }, pose: { armF: [2.0, 3.0] }, propFront: h => swordP(h, -2.9), sparkles: u > 1.2 }); });
    else if (u < 7.0) cam(1000, 640, 1.5, () => { valley(t, { tod: 'day', house: [1400, 800, 0.9] }); const k = prog(u, 3.4, 4.2), fly = prog(u, 4.6, 5.6);
      if (k < 0.5) person(1150, GR, 'kushi', { f: -1, face: { eyes: 'closed', mouth: 'smile' }, sparkles: true });
      if (k > 0 && k < 1) for (let i = 0; i < 6; i++) puff(1150 + Math.cos(i) * 60 * k, GR - 120 + Math.sin(i * 2) * 60 * k, 40, 1 - k);
      G.hairpin = u > 5.6 ? 1 : 0; person(820, GR, 'susa', { f: 1, face: { eyes: u > 5.6 ? 'happy' : 'wide', mouth: 'smile', brows: 'up' }, propFront: h => swordP(h, 0.2) }); G.hairpin = 0;
      if (k >= 0.5 && fly < 1) comb(lerp(1150, 820 - 22, ease(fly)), lerp(GR - 150, GR - 194 - 64 * 0.82 - 60, ease(fly)) - Math.sin(fly * Math.PI) * 120, 1.2 - fly * 0.6, fly * 3); });
    else cam(1200, 700, 1.6, () => { valley(t, { tod: 'day', house: [1400, 800, 0.9] }); vat(1300, GR + 10, 1.2, 1, 1);
      person(1110, GR, 'ashi', { f: 1, pose: { armF: [1.6 + Math.sin(u * 6) * 0.4, 2.4] }, face: { eyes: 'normal', mouth: 'clench', brows: 'determined', sweat: true }, propFront: h => L([h.front[0], h.front[1]], [h.front[0] + 120, h.front[1] + 60], { w: 1.4, color: '#7a5233' }) });
      person(1500, GR, 'tena', { f: -1, pose: { armF: [1.6, 2.2] }, face: { eyes: 'normal', mouth: 'clench', brows: 'determined' } }); pop('強いお酒', 1300, 480, u, 7.6, 99, { size: 56, color: '#ffffff', ow: 10 }); }); }],
  [0, (u, t) => { // 7 8つの門とおけ
    cam(960, 620, 1.0, () => { valley(t, { tod: 'dawn' }); const n = Math.min(8, Math.floor(prog(u, 0.6, 5.0) * 8.99));
      fence(GX.slice(0, Math.max(1, n)), 760, n, 0, t); for (let i = 0; i < n; i++) vat(GX[i], 820, 0.62, 1, 1);
      person(1820, GR + 40, 'susa', { f: -1, face: { eyes: 'normal', mouth: 'smirk', brows: 'determined' }, propFront: h => swordP(h, 0.2), pose: u > 6 ? { armF: [2.4, 3.0] } : {} });
      if (u > 6.4) pop('準備OK！', 1700, 560, u, 6.4, 99, { size: 52, color: '#ffffff', ow: 10 }); });
    for (let i = 0; i < 8; i++) { const k = prog(u, 0.6 + i * 0.55, 0.9 + i * 0.55); } }],
  [0, (u, t) => { // 8 夜、オロチあらわる
    const rise = ease(prog(u, 0.3, 4.0)), sh = u < 4.5 ? 5 * (1 - prog(u, 3.5, 4.5)) : 0;
    cam(960, 560, 1.0, () => { valley(t, { tod: 'night' }); orochi(960, lerp(1100, 640, rise), 0.8, {}); fence(GX, 760, 8, 0, t); GX.forEach(x => vat(x, 820, 0.62, 1, 0));
      person(1840, GR + 40, 'susa', { f: -1, face: { eyes: 'wide', mouth: 'clench', brows: 'determined', sweat: u > 2 }, propFront: h => swordP(h, 0.2) }); }, sh);
    if (u > 2.4) pop('ズシン…ズシン…', 400, 160, u, 0.6, 3.6, { size: 60, color: '#ffffff', ow: 12 }); }],
  [0, (u, t) => { // 9 お酒を飲んで眠る
    const drink = prog(u, 0.5, 2.0), drunk = u > 5.0, sleep = u > 8.4;
    const tg = GX.map((x, i) => [lerp(x * 1.25 - 1200, (x - 960) / 0.8, ease(drink)), lerp(-470, 60 + (sleep ? 30 : 0) + (drunk && !sleep ? Math.sin(u * 4 + i) * 20 : 0), ease(drink))]);
    cam(960, lerp(560, 640, ease(prog(u, 2, 4))), lerp(1.0, 1.15, ease(prog(u, 2, 4))), () => { valley(t, { tod: 'night' }); orochi(960, 640, 0.8, { targets: drink > 0 ? tg.map(([x, y]) => [x, y - 80]) : null, drunk: drunk && !sleep, sleep }); fence(GX, 760, 8, 0, t); GX.forEach(x => vat(x, 820, 0.62, u < 4.5 ? 1 : 0, 0));
      if (u > 2 && u < 4.8) for (let i = 0; i < 8; i++) for (let k = 0; k < 2; k++) { const ph = (u * 1.5 + k * 0.5 + i * 0.13) % 1; E(GX[i] + Math.sin(i + k) * 20, 740 - ph * 60, 6, 6, 'rgba(255,255,255,0.7)', { w: 0.4 }); }
      if (sleep) GX.forEach((x, i) => i % 2 === 0 && zzz(x + 30, 560, u + i * 0.3)); });
    if (u > 2.2 && u < 4.8) pop('ごくごく', 960, 230, u, 2.2, 4.8, { size: 70, color: '#ffffff', ow: 12 }); if (drunk && !sleep) pop('ひっく！', 500 + Math.sin(u * 3) * 40, 260, u, 5.4, 8.4, { size: 60, color: '#ff9fb8', ow: 12 }); }],
  [0, (u, t) => { // 10 退治
    const jump = prog(u, 0.5, 1.4), x = lerp(1840, 960, ease(jump)), y = lerp(GR + 40, 520, ease(jump)) - Math.sin(jump * Math.PI) * 200, done = u > 5.0;
    cam(960, 600, lerp(1.0, 1.15, prog(u, 0, 5)), () => { valley(t, { tod: 'night' }); const tg = GX.map(gx => [(gx - 960) / 0.8, done ? 140 : 90]);
      orochi(960, 640 + (done ? 30 : 0), 0.8, { targets: tg.map(([a, b]) => [a, b - 80]), sleep: !done, dead: done }); fence(GX, 760, 8, 0, t); GX.forEach(gx => vat(gx, 820, 0.62, 0, 0));
      if (done) for (let k = 0; k < 8; k++) puff(500 + k * 130, 720 - (k % 2) * 40, 50, 1 - prog(u, 5.0, 6.5));
      if (jump < 1 || u < 5) { const sw = Math.floor(u * 3) % 2; person(u > 1.4 ? 960 + Math.sin(u * 7) * 300 : x, u > 1.4 ? 520 - Math.abs(Math.sin(u * 7)) * 60 : y, 'susa', { f: u > 1.4 ? (Math.cos(u * 7) > 0 ? 1 : -1) : -1, pose: { armF: sw ? [2.8, 3.0] : [0.8, 0.4], armB: [-1.4, -1.0], legF: [0.8, -0.4], legB: [-0.6, -0.8] }, face: { eyes: 'normal', mouth: 'clench', brows: 'angry' }, propFront: h => swordP(h, sw ? -2.8 : 1.2) }); }
      else person(1200, GR - 20, 'susa', { f: -1, face: { eyes: 'happy', mouth: 'grin', brows: 'determined' }, pose: { armF: [2.6, 3.0] }, propFront: h => swordP(h, -2.9), sparkles: true }); });
    for (let k = 0; k < 7; k++) slash(400 + k * 180, 480 + (k % 2) * 120, (k % 2 ? 0.5 : -0.5), prog(u, 1.4 + k * 0.45, 1.8 + k * 0.45)); }],
  [0, (u, t) => { // 11 しっぽから剣
    cam(960, 640, 1.6, () => { valley(t, { tod: 'night' }); const c = G.ctx;
      c.save(); c.lineCap = 'round'; c.beginPath(); c.moveTo(-200, 820); c.quadraticCurveTo(700, 700, 1400, 860); c.lineWidth = 130; c.strokeStyle = INK; c.stroke(); c.lineWidth = 120; c.strokeStyle = '#5f7f4c'; c.stroke(); c.lineWidth = 40; c.strokeStyle = '#d8c98a'; c.setLineDash([24, 20]); c.stroke(); c.restore();
      const hit = u > 1.0, out = prog(u, 6.8, 8.6), hold = u > 8.6;
      if (u < 6.8) person(780, 790, 'susa', { f: 1, pose: hit ? { armF: [0.9, 0.7] } : { armF: [2.8, 3.0] }, face: hit && u > 2.4 ? { eyes: 'wide', mouth: 'o', brows: 'up', look: [1, 0.5] } : { eyes: 'normal', mouth: 'clench', brows: 'angry' }, exclaim: u > 2.4 && u < 6 ? prog(u, 2.4, 2.7) : 0,
        propFront: h => sword(h.front[0], h.front[1], hit ? 1.25 : -2.8, 0.42, 0, u > 1.2) });
      else person(780, 790, 'susa', { f: 1, pose: hold ? { armF: [2.2, 2.7], armB: [-1.0, -0.8] } : { armF: [1.6, 1.6] }, face: hold ? { eyes: 'sparkle', mouth: 'laugh', brows: 'up', blush: true } : { eyes: 'wide', mouth: 'o', brows: 'up' }, sparkles: hold, propFront: hold ? h => sword(h.front[0], h.front[1], 0.25, 0.75, 1) : undefined });
      if (u > 6.8 && !hold) sword(lerp(1000, 900, ease(out)), lerp(760, 560, ease(out)), -0.5, 0.75, Math.min(1, out * 1.5)); });
    if (u > 1.0 && u < 1.6) { speedLines(1 - prog(u, 1.0, 1.6)); const c = G.ctx; c.save(); c.translate(1130, 520); for (let k = 0; k < 10; k++) { c.rotate(TAU / 10); L([30, 0], [30 + 90 * prog(u, 1.0, 1.3), 0], { w: 1.4, color: '#ffe05a' }); } c.restore(); }
    pop('カキン！', 1250, 330, u, 1.0, 2.6, { size: 110, color: '#ffe05a', ow: 18, rot: -0.12 }); pop('草薙の剣', 960, 170, u, 9.6, 99, { size: 96, color: '#ffd23f', ow: 18 }); }],
  [0, (u, t) => { // 12 草薙の剣の名前・熱田神宮
    if (u < 12.2) { cam(960, 700, 1.4, () => { valley(t, { tod: 'dawn', river: false }); const k = prog(u, 0.6, 2.4) * (1 - prog(u, 8, 10)), cut = prog(u, 4.2, 7.0);
        grassFire(t, k, cut); const sw = cut > 0 && cut < 1 ? Math.sin(u * 9) : 0;
        person(960, GR, 'yamato', { f: sw >= 0 ? 1 : -1, face: cut > 0 && cut < 1 ? { eyes: 'normal', mouth: 'clench', brows: 'angry' } : cut >= 1 ? { eyes: 'happy', mouth: 'smile', brows: 'up' } : { eyes: 'wide', mouth: 'o', brows: 'worried', sweat: true },
          pose: cut > 0 && cut < 1 ? { armF: [1.6 + sw * 0.6, 1.5 + sw * 0.6] } : {}, propFront: h => sword(h.front[0], h.front[1], cut > 0 && cut < 1 ? 1.57 + sw * 0.8 : 0.3, 0.42) }); });
      if (u > 4.2 && u < 7) for (let k = 0; k < 4; k++) slash(960, 760, k * 0.8, prog(u, 4.2 + k * 0.6, 4.7 + k * 0.6));
      pop('ヤマトタケル', 960, 160, u, 0.6, 4.0, { size: 80, color: '#ffffff', ow: 14 }); pop('天叢雲剣 → 草薙の剣', 960, 160, u, 7.4, 12.2, { size: 80, color: '#ffd23f', ow: 14 }); }
    else { const v = u - 12.2; cam(lerp(900, 980, v / 14), 640, 1.05, () => { valley(t, { tod: 'day', river: false }); shrine(1180, 860, 1.0, t); });
      pop('熱田神宮（愛知県名古屋市）', 960, 150, v, 0.5, 6.0, { size: 70, color: '#ffffff', ow: 14 });
      const pk = prog(v, 6.2, 6.8); if (pk > 0) { const c = G.ctx; c.save(); c.globalAlpha = pk; c.fillStyle = 'rgba(30,25,40,0.55)'; c.fillRect(0, 0, W, H); c.restore(); c.save(); c.translate(W / 2, 470); c.scale(easeBack(pk), easeBack(pk));
        shape([[-620, -300], [620, -300], [620, 300], [-620, 300]], '#efe3c4', { w: 1.2 }); text(c, '三種の神器', 0, -220, { size: 72, color: '#b8322c', ow: 0 });
        mirror(-380, -20, 1.6); magatama(0, -40, 1.3); sword(380, 90, 0, 0.55, 0.4); for (const [x, l] of [[-380, '鏡'], [0, '勾玉'], [380, '剣']]) text(c, l, x, 170, { size: 50, color: '#2a2220', ow: 0 });
        if (v > 8.5) { text(c, '?', 470, -40, { size: 130, color: '#5aa7ff', ow: 12, alpha: prog(v, 8.5, 8.9) }); } c.restore(); }
      pop('実物はだれも見られない！', 960, 830, v, 9.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#e2483d' }); } }],
  [0, (u, t) => { // 12 結婚・ハッピーエンド
    cam(1050, 640, 1.3, () => { valley(t, { tod: 'dawn', house: [1500, 800, 0.9] });
      G.hairpin = 0; person(900, GR, 'susa', { f: 1, face: { eyes: 'happy', mouth: 'smile', blush: true } }); person(1100, GR, 'kushi', { f: -1, face: { eyes: 'happy', mouth: 'smile', blush: true }, sparkles: true });
      person(1320, GR, 'ashi', { f: -1, face: { eyes: 'happy', mouth: 'laugh', open: 0.8 }, pose: { armF: [2.6, 2.9 + Math.sin(u * 9) * 0.3] } }); person(1700, GR, 'tena', { f: -1, face: { eyes: 'happy', mouth: 'smile', tears: 0.4 } }); minka(1950, 800, 0.6);
      for (let k = 0; k < 6; k++) { const cx2 = ((k * 380 + t * 25) % 2600) - 300; for (const [a2, b2, r] of [[0, 0, 70], [60, -26, 56], [118, 0, 52]]) E(cx2 + a2, 120 + (k % 2) * 60 + b2, r, r * 0.65, 'rgba(255,255,255,0.9)', { stroke: null }); }
      for (let k = 0; k < 5; k++) { const ph = (u * 0.4 + k / 5) % 1, x = 1000 + Math.sin(k * 2.3) * 140; G.ctx.save(); G.ctx.globalAlpha = 1 - ph; text(G.ctx, '♥', x, 600 - ph * 200, { size: 46, color: '#ff6a8a', ow: 6 }); G.ctx.restore(); } });
    pop('日本で最初の和歌', 960, 330, u, 15.3, 99, { size: 90, color: '#ffffff', ow: 0, box: '#b8322c' }); }],
  [0, (u, t) => { // 13 では本当にいた？
    cam(960, 540, lerp(1.05, 1, u / 6), () => { paper(t); iconOrochi(960, 640, 1.4, t); for (let k = 0; k < 3; k++) pop('?', 520 + k * 440, 330 - (k % 2) * 60, u, 1.0 + k * 0.3, 99, { size: 150, color: '#5aa7ff', ow: 16 }); });
    pop('本当にいたの？', 960, 170, u, 0.4, 99, { size: 110, color: '#b8322c', ow: 0, box: null });
    const bk = prog(u, 6.0, 6.6); if (bk > 0) { const c = G.ctx; c.save(); c.globalAlpha = bk; c.fillStyle = 'rgba(239,227,196,0.92)'; c.fillRect(0, 260, W, 640); c.restore();
      [[620, '古事記', '712年'], [1300, '日本書紀', '720年']].forEach(([x, a2, b2], i) => { const k = prog(u, 6.0 + i * 0.5, 6.5 + i * 0.5); if (k <= 0) return; c.save(); c.translate(x, 600); c.scale(easeBack(k), easeBack(k));
        shape([[-130, -190], [130, -190], [130, 190], [-130, 190]], i ? '#3d5f8f' : '#8a4a3a', { w: 1.2 }); shape([[-130, -190], [-100, -190], [-100, 190], [-130, 190]], 'rgba(0,0,0,0.25)', { stroke: null });
        shape([[-60, -150], [60, -150], [60, 80], [-60, 80]], '#efe3c4', { w: 0.8 }); text(c, a2, 0, -40, { size: a2.length > 3 ? 44 : 54, color: '#2a2220', ow: 0 }); text(c, b2, 0, 140, { size: 52, color: '#ffffff', ow: 0 }); c.restore(); });
      pop('約1300年前', 960, 870 - 30, u, 7.4, 99, { size: 64, color: '#b8322c', ow: 0 }); } }],
  [0, (u, t) => { // 14 説① 暴れ川
    paper(t, '説① 正体は「暴れ川」'); iconOrochi(560, 680, lerp(1, 0.9, prog(u, 2, 3)), t); pop('→', 960, 600, u, 2.0, 99, { size: 160, color: '#b8322c', ow: 0 });
    const c = G.ctx, k = prog(u, 2.6, 4.2); if (k > 0) { c.save(); c.globalAlpha = k; c.translate(1400, 620); c.lineCap = 'round'; c.beginPath(); c.moveTo(-260, 180); c.bezierCurveTo(-60, 40, -200, -60, 0, -120); c.bezierCurveTo(160, -170, 120, -220, 240, -260); c.lineWidth = 70; c.strokeStyle = INK; c.stroke(); c.lineWidth = 60; c.strokeStyle = '#5bb0dc'; c.stroke();
      for (let i = 0; i < 6; i++) { const a = -2.6 + i * 0.4; c.beginPath(); c.moveTo(-40 + i * 40, -100 - i * 20); c.lineTo(-40 + i * 40 + Math.cos(a) * 140, -100 - i * 20 + Math.sin(a) * 140); c.lineWidth = 30; c.strokeStyle = INK; c.stroke(); c.lineWidth = 22; c.strokeStyle = '#5bb0dc'; c.stroke(); } c.restore(); text(c, '暴れ川', 1720, 760, { size: 64, color: '#2a4c78', ow: 0, alpha: k }); } }],
  [0, (u, t) => { // 15 斐伊川の地図と洪水
    paper(t, '出雲の斐伊川'); const c = G.ctx; const ov = prog(u, 10.6, 12.0), fl = prog(u, 5.0, 9.0);
    rice(300, 560, 400, 240, t, 1); rice(1250, 640, 380, 220, t, 1); for (const [x, y, s] of [[1600, 420, 0.5], [420, 380, 0.45]]) minka(x, y, s);
    const trunk = [[1700, 160], [1380, 330], [1000, 460], [820, 650], [960, 860], [900, 1040]];
    const branches = [[1380, 330, 1500, 220], [1380, 330, 1250, 200], [1000, 460, 1120, 320], [1000, 460, 860, 330], [820, 650, 640, 520], [820, 650, 600, 700], [960, 860, 1150, 820], [960, 860, 760, 900]];
    const drawR = (w) => { c.save(); c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(...trunk[0]); for (let i = 1; i < trunk.length; i++) c.lineTo(...trunk[i]); for (const [a, b, x, y] of branches) { c.moveTo(a, b); c.lineTo(x, y); } c.lineWidth = w + 8; c.strokeStyle = INK; c.stroke(); c.lineWidth = w; c.strokeStyle = '#5bb0dc'; c.stroke(); c.restore(); };
    const grow = prog(u, 0.4, 3.0); c.save(); c.beginPath(); c.rect(0, 0, W, 160 + grow * 1000); c.clip(); drawR(40 + fl * 60 * (0.6 + 0.4 * Math.sin(u * 3) ** 2)); c.restore();
    if (fl > 0) { c.save(); c.globalAlpha = 0.45 * fl; for (const [x, y] of [[500, 680], [1440, 750]]) E(x, y, 260 * fl, 140 * fl, '#5bb0dc', { stroke: null }); c.restore(); pop('洪水！', 520, 480, u, 5.6, 10.4, { size: 70, color: '#2a4c78', ow: 0 }); }
    if (ov > 0) { c.save(); c.globalAlpha = 0.85 * ov; branches.forEach(([a, b, x, y], i) => { c.save(); c.translate(x, y); if (x < a) c.scale(-1, 1); ohead(0, 0, Math.atan2(y - b, Math.abs(x - a)), 0.7, {}); c.restore(); }); c.restore(); }
    text(c, '斐伊川', 1500, 120 + 60, { size: 50, color: '#2a4c78', ow: 0, alpha: grow }); }],
  [0, (u, t) => { // 16 クシナダヒメ＝稲田
    paper(t, 'クシナダヒメ ＝ 奇稲田姫'); rice(160, 520, 1000, 400, t, 1); person(1460, 900, 'kushi', { f: -1, s: 1.2, face: { eyes: 'happy', mouth: 'smile', blush: true }, sparkles: true });
    pop('稲田 ＝ 田んぼ', 660, 330, u, 4.2, 99, { size: 90, color: '#2f6e2f', ow: 0, box: null });
    if (u > 9.6) { const k = ease(prog(u, 9.6, 11)); const c = G.ctx; c.save(); c.translate(lerp(1900, 1250, k), 400); c.scale(0.5, 0.5); c.restore(); person(lerp(2100, 1700, k), 900, 'susa', { f: -1, s: 1.2, face: { eyes: 'happy', mouth: 'smile', brows: 'determined' }, pose: { armF: [2.0, 2.6] } }); } }],
  [0, (u, t) => { // 17 説② 鉄
    paper(t, '説② 正体は「鉄」'); const c = G.ctx; furnace(1180, 900, 1.2, t);
    for (let k = 0; k < 5; k++) { const x = 260 + k * 70, y = 760 + (k % 2) * 30; shape([[x - 160, y + 140], [x, y - 160 + k * 30], [x + 160, y + 140]], ['#6f9a7a', '#5e8a6c'][k % 2], { w: 0.8 }); }
    for (let k = 0; k < 40; k++) E(620 + (k * 37) % 200, 860 + (k * 13) % 40, 6, 4, '#2a2a30', { stroke: null }); text(c, '砂鉄', 720, 800, { size: 48, color: '#2a2220', ow: 0 });
    person(1580, 900, 'ashi', { f: -1, pose: { armF: [1.6 + Math.sin(u * 5) * 0.5, 2.2] }, face: { eyes: 'normal', mouth: 'clench', brows: 'determined', sweat: true } });
    pop('たたら製鉄', 1180, 300, u, 6.0, 99, { size: 84, color: '#b8322c', ow: 0 }); }],
  [0, (u, t) => { // 18 くらべてみると
    paper(t, 'くらべてみると…'); const c = G.ctx; const rows = [[0.4, '赤い目', '炎'], [4.4, '血でただれたお腹', '赤くにごった川'], [8.5, 'しっぽの剣', '鉄の剣']];
    rows.forEach(([a, l, r], i) => { const y = 330 + i * 240, k = prog(u, a, a + 0.5); if (k <= 0) return; c.save(); c.globalAlpha = k;
      if (i === 0) { c.save(); c.translate(420, y); ohead(0, 0, 0, 1.2, {}); c.restore(); furnace(1490, y + 40, 0.4, t); }
      if (i === 1) { E(420, y, 140, 50, '#b5483a', { w: 1 }); c.save(); c.lineCap = 'round'; c.beginPath(); c.moveTo(1340, y + 20); c.bezierCurveTo(1420, y - 60, 1540, y + 60, 1640, y - 20); c.lineWidth = 46; c.strokeStyle = INK; c.stroke(); c.lineWidth = 38; c.strokeStyle = '#b5584a'; c.stroke(); c.restore(); }
      if (i === 2) { sword(420, y + 90, -1.57, 0.55, 0.3); sword(1490, y + 90, -1.57, 0.55, 0); }
      text(c, l, 420, y + 100, { size: 44, color: '#2a2220', ow: 0 }); text(c, r, 1490, y + 100, { size: 44, color: '#2a2220', ow: 0 }); text(c, '＝', 960, y, { size: 110, color: '#b8322c', ow: 0 }); c.restore(); }); }],
  [0, (u, t) => { // 20 ゆかりの地
    paper(t, '出雲のゆかりの地'); const c = G.ctx;
    shape([[300, 820], [420, 380], [800, 300], [1250, 330], [1620, 420], [1680, 760], [1400, 900], [800, 920]], '#cfe0b0', { w: 1, smooth: true });
    c.save(); c.lineCap = 'round'; c.beginPath(); c.moveTo(1560, 860); c.bezierCurveTo(1300, 700, 1200, 620, 980, 560); c.bezierCurveTo(800, 500, 640, 420, 520, 360); c.lineWidth = 30; c.strokeStyle = INK; c.stroke(); c.lineWidth = 22; c.strokeStyle = '#5bb0dc'; c.stroke(); c.restore();
    text(c, '斐伊川', 700, 330, { size: 44, color: '#2a4c78', ow: 0 }); text(c, '島根県 雲南市あたり', 1420, 230, { size: 46, color: '#2a2220', ow: 0 });
    const k1 = prog(u, 2.6, 3.2), k2 = prog(u, 6.8, 7.4);
    if (k1 > 0) { c.save(); c.globalAlpha = k1; E(1260, 730, 90, 40, '#2a6fa0', { w: 1 }); for (let i = 0; i < 3; i++) arc(1260, 730, 20 + i * 22 + (t * 20 % 22), Math.PI * 1.1, Math.PI * 1.9, { w: 0.5, color: '#bfe4ff' }); c.restore(); } pin(1180, 600, '天が淵', k1);
    if (k2 > 0) { c.save(); c.globalAlpha = k2; for (let i = 0; i < 8; i++) { const x = 640 + (i % 4) * 46, y = 740 + Math.floor(i / 4) * 40; shape([[x, y - 70], [x + 22, y], [x - 22, y]], '#2f6e45', { w: 0.6 }); } c.restore(); } pin(830, 560, '八本杉', k2);
    pop('オロチのすみか？', 1290, 820, u, 3.4, 99, { size: 40, color: '#2a4c78', ow: 0 }); pop('8つの頭を埋めた？', 720, 860, u, 7.6, 99, { size: 40, color: '#2f6e2f', ow: 0 }); }],
  [0, (u, t) => { // 19 まとめ
    cam(960, 600, lerp(1.0, 1.08, u / 10), () => { valley(t, { tod: 'dawn', house: [1500, 800, 0.8] }); const c = G.ctx; c.save(); c.globalAlpha = 0.28 * prog(u, 1, 3); orochi(900, 520, 0.9, {}); c.restore();
      person(700, GR, 'susa', { f: 1, face: { eyes: 'happy', mouth: 'smile' } }); person(880, GR, 'kushi', { f: -1, face: { eyes: 'happy', mouth: 'smile', blush: true } }); });
    pop('川と鉄の歴史', 960, 170, u, 4.0, 99, { size: 100, color: '#ffffff', ow: 18, outline: '#2a4c78' }); }],
  [0, (u, t) => { // 20 コメント誘導
    cam(960, 540, 1, () => { paper(t); iconOrochi(560, 640, 1.1, t); });
    pop('オロチの正体は？', 1260, 380, u, 0.3, 99, { size: 90, color: '#b8322c', ow: 0 }); pop('① 暴れ川　② 鉄　③ 本当にいた', 1260, 560, u, 1.2, 99, { size: 56, color: '#2a2220', ow: 0 });
    pop('コメントで教えてね！', 1260, 760, u, 3.0, 99, { size: 80, color: '#ffffff', ow: 0, box: '#e2483d' });
    const e = prog(u, (G.dur ?? 8) - 1.0, G.dur ?? 8); if (e > 0) { G.ctx.fillStyle = `rgba(0,0,0,${e})`; G.ctx.fillRect(0, 0, W, H); } }],
];
const NARR = JSON.parse(fs.readFileSync(new URL('./audio/narr.json', import.meta.url)));
const MIN = [12.5, 10.3, 9.3, 8, 13.2, 11.9, 11.5, 9.7, 6.4, 12, 8.4, 17.1, 26, 12, 13, 8.3, 16.3, 15.4, 10.6, 15.6, 12.5, 10.4, 8.5];
const ND = SC.map((s, i) => Math.max(MIN[i], ...NARR.filter(n => n.scene === i).map(n => n.off + n.dur + 0.6)));
const ST = []; { let s = 0; for (const d of ND) { ST.push(s); s += d; } ST.push(s); }
fs.writeFileSync(new URL('./audio/timing.json', import.meta.url), JSON.stringify({ ND, ST }));
function chunks(s, M = 27) { const sent = s.match(/[^。！？]+[。！？」]*|[^。！？]+$/g) || [s]; const out = []; let cur = '';
  const pushPieces = (x) => { if (x.length <= M) return [x]; const parts = x.match(/[^、…]+[、…]*/g) || [x]; const r = []; let c2 = ''; for (const p2 of parts) { if ((c2 + p2).length > M && c2) { r.push(c2); c2 = ''; } c2 += p2; } if (c2) r.push(c2); return r; };
  for (const x of sent.flatMap(pushPieces)) { if ((cur + x).length > M && cur) { out.push(cur); cur = ''; } cur += x; } if (cur) out.push(cur); return out; }
function caption(t) { const n = NARR.find(n => { const s = ST[n.scene] + n.off; return t >= s - 0.05 && t <= s + n.dur + 0.25; }); if (!n) return; const c = cv.getContext('2d');
  const ch = chunks(n.text), tot = ch.reduce((a2, x) => a2 + x.length, 0); let acc = 0, s = ch[0]; const p = (t - ST[n.scene] - n.off) / n.dur * tot; for (const x of ch) { if (p >= acc) s = x; acc += x.length; }
  let rows = [s]; if (s.length > 30) { const m = s.length / 2; const cand = [...s].map((ch2, k) => '、。…？！'.includes(ch2) && k > 3 && k < s.length - 3 ? k + 1 : -1).filter(k => k > 0); const k = cand.length ? cand.reduce((a2, b2) => Math.abs(b2 - m) < Math.abs(a2 - m) ? b2 : a2) : Math.ceil(m); if (Math.abs(k - m) < m * 0.6) rows = [s.slice(0, k), s.slice(k)]; else rows = [s.slice(0, Math.ceil(m)), s.slice(Math.ceil(m))]; }
  rows.forEach((r, k) => text(c, r, W / 2, H - 62 - (rows.length - 1 - k) * 66, { size: 54, color: '#ffffff', outline: '#2a2220', ow: 10 })); }
function frame(t) { let i = 0; while (i + 1 < SC.length && t >= ST[i + 1]) i++;
  G.ctx = cv.getContext('2d'); G.t = t; G.dur = ND[i]; G.hairpin = 0; G.ctx.save(); SC[i][1](t - ST[i], t); G.ctx.restore(); const c = G.ctx;
  for (const b of [ST[8], ST[12], ST[13], ST[14], ST[21]]) { const d = Math.abs(t - b); if (d < 0.3) { c.fillStyle = `rgba(0,0,0,${1 - d / 0.3})`; c.fillRect(0, 0, W, H); } }
  caption(t); if (t < 0.4) { c.fillStyle = `rgba(0,0,0,${1 - t / 0.4})`; c.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'dur') console.log(ST.map(x => x.toFixed(1)).join(' '));
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(ST.at(-1) * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
