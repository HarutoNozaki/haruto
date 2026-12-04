// 浦島太郎 冒頭30秒（カートゥーン版・セリフなし）1920x1080
import fs from 'node:fs';
import { createCanvas, text, G, INK, TAU, clamp, lerp, prog, ease, easeOut, easeBack, shape, E, L, curve, arc, tube, sparkle, puff, exclaim, fish } from './toon.mjs';
import { person, turtle, POSE } from './eli.mjs';
import { beach as beach2 } from './bg.mjs';
G.clean = true;
const W = 1920, H = 1080, FPS = 30;
const cv = createCanvas(W, H), cv2 = createCanvas(W, H);
const GROUND = 880;
// ---------- background ----------
const SKY = { dawn: ['#ffc59a', '#ffe8c4'], day: ['#d6eef5', '#d6eef5'], morning: ['#a6e0f7', '#fff3d6'] };
function bird(x, y, s, t) { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); const w = Math.sin(t * 8) * 0.6;
  E(0, 0, 26, 10, '#e0a77a', { w: 0.9 }); E(24, -6, 10, 9, '#e0a77a', { w: 0.9 }); shape([[32, -6], [44, -3], [32, -1]], '#f0c23a', { w: 0.7 });
  shape([[-6, -4], [-30, -30 - w * 30], [6, -6]], '#d6966a', { w: 0.9 }); shape([[-22, -2], [-42, -8], [-24, 4]], '#d6966a', { w: 0.8 }); c.restore(); }
function cloud(x, y, s) { for (const [a, b, r] of [[0, 0, 60], [55, -22, 50], [105, 0, 45], [50, 12, 55]]) E(x + a * s, y + b * s, r * s, r * 0.7 * s, '#ffffff', { stroke: null }); }
function pine(x, y, sz) { tube([[x, y], [x + 14 * sz, y - 110 * sz], [x - 6 * sz, y - 210 * sz], [x + 10 * sz, y - 280 * sz]], 30 * sz, '#8a5a3c');
  for (const [a, b, w] of [[-70, -120, 110], [60, -175, 105], [-40, -240, 95], [20, -300, 80]]) { E(x + a * sz, y + b * sz, w * sz, 36 * sz, '#3f8f4f', { w: 1 }); for (let k = -2; k <= 2; k++) L([x + a * sz + k * 22 * sz, y + b * sz - 10 * sz], [x + a * sz + k * 22 * sz + 6, y + b * sz + 8 * sz], { w: 0.6, color: '#2f6e3b' }); } }
function hut(x, y) { shape([[x - 120, y], [x + 120, y], [x + 115, y - 135], [x - 115, y - 135]], '#c49563', { w: 1 }); for (let k = 0; k < 5; k++) L([x - 112, y - 25 - k * 25], [x + 112, y - 25 - k * 25], { w: 0.5, color: '#9a6f45' });
  shape([[x - 32, y], [x + 32, y], [x + 32, y - 95], [x - 32, y - 95]], '#6b4a2e', { w: 1 }); shape([[x - 175, y - 120], [x, y - 270], [x + 175, y - 120]], '#e0be72', { w: 1 });
  for (let k = -4; k <= 4; k++) L([x + k * 36, y - 128], [x + k * 17, y - 230], { w: 0.6, color: '#b89448' }); }
function tuft(x, y, s = 1) { for (const a of [-0.5, -0.15, 0.2, 0.5]) curve([[x, y], [x + Math.sin(a) * 14 * s, y - 14 * s], [x + Math.sin(a) * 24 * s, y - 26 * s]], { w: 0.8, color: '#5c9a46' }); }
function beach(t, o = {}) { return beach2(t, o);
  const c = G.ctx, sk = SKY[o.tod || 'day']; let g = c.createLinearGradient(0, 0, 0, 560); g.addColorStop(0, sk[0]); g.addColorStop(1, sk[1]); c.fillStyle = g; c.fillRect(-400, -400, W + 800, 960);
  if (o.sun) E(o.sun[0], o.sun[1], 70, 70, o.tod === 'dawn' ? '#ffdf7a' : '#fff4a8', { stroke: null });
  for (const [cx, cy, sp, s] of [[260, 130, 8, 1], [1050, 90, 5, 0.8], [1640, 180, 7, 1.1]]) cloud(((cx + t * sp) % (W + 500)) - 200, cy, s);
  g = c.createLinearGradient(0, 520, 0, 740); g.addColorStop(0, '#5aaee0'); g.addColorStop(1, '#7fcbe8'); c.fillStyle = g; c.fillRect(-400, 520, W + 800, 240);
  L([-400, 522], [W + 400, 522], { w: 0.8, color: '#2a6fb0' });
  for (let r = 0; r < 4; r++) for (let k = 0; k < 10; k++) { const xx = ((k * 250 + r * 125 + t * (18 + r * 9)) % (W + 400)) - 200, yy = 555 + r * 42; arc(xx, yy, 20 + r * 3, 1.1 * Math.PI, 1.9 * Math.PI, { w: 0.8, color: 'rgba(255,255,255,0.85)' }); }
  c.fillStyle = '#f1dca8'; c.beginPath(); c.moveTo(-400, H + 400); for (let x = -400; x <= W + 400; x += 40) c.lineTo(x, 745 + Math.sin(x / 95 + t * 1.5) * 10); c.lineTo(W + 400, H + 400); c.closePath(); c.fill();
  c.beginPath(); for (let x = -400; x <= W + 400; x += 40) { const yy = 742 + Math.sin(x / 95 + t * 1.5) * 10; x > -400 ? c.lineTo(x, yy) : c.moveTo(x, yy); } c.lineWidth = 14; c.strokeStyle = 'rgba(255,255,255,0.95)'; c.stroke(); c.lineWidth = 3; c.strokeStyle = '#7bbfd8'; c.stroke();
  for (const [x, y] of [[420, 980], [1400, 1020], [980, 1050], [1760, 930], [160, 900], [700, 820]]) E(x, y, 15, 8, '#e6c78e', { w: 0.6, stroke: '#c9a66a' });
  for (const [x, y, s] of [[90, 960, 1.2], [340, 1040, 1], [1180, 1000, 0.9], [1850, 1030, 1.2], [610, 930, 0.8], [1560, 950, 0.9]]) tuft(x, y, s);
  if (o.hut !== false) hut(1600, 780);
  pine(230, 810, 0.8);
  if (o.rock) { const [rx, ry] = o.rock; shape([[rx - 150, ry + 10], [rx - 130, ry - 60], [rx - 40, ry - 95], [rx + 80, ry - 80], [rx + 150, ry - 20], [rx + 160, ry + 10]], '#9b9b9b', { smooth: false, w: 1 }); L([rx - 60, ry - 70], [rx - 20, ry - 30], { w: 0.6, color: '#777' }); }
}
// ---------- camera ----------
function cam(cx, cy, z, fn) { const c = G.ctx; c.save(); c.translate(W / 2, H / 2); c.scale(z, z); c.translate(-cx, -cy); G.camz = z; fn(); c.restore(); G.camz = 1; }
function speedLines(k) { if (k <= 0) return; const c = G.ctx; c.save(); c.globalAlpha = 0.5 * k; for (let i = 0; i < 26; i++) { const a = i * TAU / 26 + 0.1; L([W / 2 + Math.cos(a) * 560, H / 2 + Math.sin(a) * 420], [W / 2 + Math.cos(a) * 1300, H / 2 + Math.sin(a) * 900], { w: 1.4, color: '#ffffff' }); } c.restore(); }
function title(u, a, b) { const al = Math.min(prog(u, 0.4, 1.0), 1 - prog(u, 3.3, 3.9)); if (al <= 0) return; const c = G.ctx, sc = lerp(0.8, 1, easeBack(prog(u, 0.4, 1.0)));
  c.save(); c.translate(W / 2, 230); c.scale(sc, sc); text(c, a, 0, 0, { size: 160, color: '#ffd23f', ow: 28, alpha: al }); text(c, b, 0, 125, { size: 64, color: '#ffffff', ow: 14, alpha: al }); c.restore(); }
// ---------- props ----------
const rod = (h, ang = -2.4, len = 330) => { L(h.back, [h.back[0] + Math.sin(ang) * len, h.back[1] + Math.cos(ang) * len], { w: 1.6, color: '#8a5a3c' }); };
const stick = (h, a, len = 120) => L(h.front, [h.front[0] + Math.sin(a) * len, h.front[1] + Math.cos(a) * len], { w: 1.6, color: '#8a5a3c' });
const KIDS = ['kid1', 'kid2', 'kid3'];
// ---------- scenes ----------
const SC = [
  [4, (u, t) => cam(960, lerp(560, 520, u / 4), 1.02, () => { beach(t, { tod: 'dawn', sun: [960, lerp(640, 470, easeOut(prog(u, 0, 3.5)))] }); bird(lerp(300, 1300, u / 4), 250, 1, t); bird(lerp(180, 1150, u / 4), 320, 0.75, t + 0.4); title(u, '浦島太郎', 'Urashima Taro'); })],
  [4.5, (u, t) => cam(820, 620, 1.25, () => { beach(t, { sun: [1720, 120] }); const k = prog(u, 0, 3.3), x = lerp(-120, 640, k), mv = u < 3.3;
    const stop = u > 3.5; person(x, GROUND, 'taro', { pose: mv ? POSE.walk(u * 8) : {}, basket: 1, notes: mv, face: stop ? { eyes: 'normal', mouth: 'o', brows: 'up', look: [1, 0] } : { eyes: 'happy', mouth: 'whistle', blush: true }, tilt: stop ? -0.06 : Math.sin(u * 4) * 0.05,
      propBack: h => rod(h), exclaim: 0 }); })],
  [6, (u, t) => { // 8.5–14.5
    if (u < 2.1) cam(1200, 640, 1.3, () => { beach(t, { sun: [1720, 120] }); turtle(1250, GROUND + 10, { s: 0.9, f: -1, head: 0, shake: true });
      [[1020, 1, 0], [1480, -1, 1], [1360, -1, 2]].forEach(([x, f, i]) => { const pk = Math.sin(u * 9 + i * 2); person(x, GROUND - (i === 2 ? 40 : 0), KIDS[i], { f, seed: i, pose: { armF: [1.1 + pk * 0.25, 1.3 + pk * 0.25], bob: Math.abs(Math.sin(u * 9 + i)) * 4 }, face: { eyes: 'mean', mouth: i === 1 ? 'grin' : 'smirk', brows: 'angry', look: [0.6, 0.6] }, propFront: h => stick(h, 1.75 + pk * 0.2) }); });
      person(560, GROUND, 'taro', { basket: 1, face: { mouth: 'flat', look: [1, 0] }, propBack: h => rod(h) }); });
    else if (u < 4.0) { const z = lerp(2.6, 2.9, prog(u, 2.1, 4)); cam(1080, 740, z, () => { beach(t, { sun: [1720, 120] }); turtle(1250, GROUND + 10, { s: 0.9, f: -1, head: 0.75, shake: true, face: { eyes: 'tearful', brows: 'worried', mouth: 'wavy', tears: Math.min(1, (u - 2.1) * 1.5) } });
      const pk = Math.sin(u * 9); L([lerp(900, 960, (pk + 1) / 2), 640], [1170, 760], { w: 1.6, color: '#8a5a3c' }); L([1420, 600 + pk * 20], [1320, 780], { w: 1.6, color: '#8a5a3c' }); }); }
    else { const pop = prog(u, 4.15, 4.45), z = lerp(2.4, 2.7, easeOut(prog(u, 4.15, 4.6))); cam(600, 620, z * 0.95, () => { beach(t, { sun: [1720, 120] }); const mad = u > 5.0;
      person(560, GROUND, 'taro', { basket: 1, exclaim: u > 4.15 ? pop : 0, face: mad ? { eyes: 'normal', mouth: 'clench', brows: 'determined', look: [1, 0.1] } : { eyes: 'wide', mouth: 'open', brows: 'up', sweat: true, look: [1, 0.2] }, tilt: mad ? 0.05 : -0.05, propBack: h => rod(h) }); });
      speedLines(1 - prog(u, 4.15, 4.8)); }
  }],
  [6.5, (u, t) => { // 14.5–21
    if (u < 1.8) cam(1120, 620, 1.2, () => { beach(t, { sun: [1720, 120] }); turtle(1250, GROUND + 10, { s: 0.9, f: -1, head: 0.3, face: { eyes: 'tearful', brows: 'worried', mouth: 'wavy' } });
      const k = easeOut(prog(u, 0, 0.9)), x = lerp(500, 1180, k), arrive = u > 0.9;
      [[1020, 1, 0], [1480, -1, 1], [1360, -1, 2]].forEach(([x0, f, i]) => person(x0 + (arrive ? -f * 25 : 0), GROUND - (i === 2 ? 40 : 0), KIDS[i], { f, seed: i, lean: arrive ? -0.18 : 0, pose: arrive ? { armF: [2.4, 2.7], armB: [-2.2, -2.5] } : { armF: [1.2, 1.4] }, face: arrive ? { eyes: 'wide', mouth: 'open', brows: 'up', sweat: true } : { eyes: 'mean', mouth: 'smirk', brows: 'angry' }, propFront: arrive ? undefined : h => stick(h, 1.75) }));
      person(x, GROUND, 'taro', { pose: arrive ? { armF: [2.0, 2.0], armB: [-2.0, -2.0] } : POSE.run(u * 14), basket: 1, face: { eyes: 'normal', mouth: 'clench', brows: 'determined' }, squash: arrive && u < 1.1 ? 0.92 : 1 });
      if (!arrive) for (let k2 = 0; k2 < 4; k2++) puff(x - 80 - k2 * 50, GROUND - 10 - k2 * 6, 22 - k2 * 4, 0.8 - k2 * 0.2); });
    else if (u < 3.8) cam(1150, 700, 1.7, () => { beach(t, { sun: [1720, 120] }); turtle(1250, GROUND + 10, { s: 0.9, f: -1, head: 0.5, face: { eyes: 'tearful', brows: 'worried', mouth: 'wavy', look: [-1, 0] } });
      const off = easeBack(prog(u, 2.0, 2.4)), happy = u > 2.5;
      [[995, 1, 0], [1455, -1, 1], [1335, -1, 2]].forEach(([x0, f, i]) => person(x0, GROUND - (i === 2 ? 40 : 0), KIDS[i], { f, seed: i, sparkles: happy, pose: happy ? { armF: [2.6, 2.9], bob: Math.abs(Math.sin(u * 10 + i)) * 8 } : {}, face: happy ? { eyes: 'sparkle', mouth: 'grin', brows: 'up', blush: true } : { eyes: 'wide', mouth: 'o', brows: 'up' } }));
      person(1180, GROUND, 'taro', { basket: u < 2.0 ? 1 : -1, face: { eyes: u > 2.2 ? 'happy' : 'normal', mouth: 'smile', brows: 'normal' }, pose: u > 1.9 ? { armF: [lerp(0.4, 1.45, off), 1.55], armB: [lerp(-0.4, -1.45, off), -1.55] } : {},
        propFront: u > 1.9 ? h => fish(h.front[0] + 30, h.front[1] - 10, 0.55, 1, '#a9c3d6') : undefined, propBack: u > 1.9 ? h => fish(h.back[0] - 30, h.back[1] - 10, 0.55, -1, '#c5b0d8') : undefined }); });
    else cam(1150, 600, 1.15, () => { beach(t, { sun: [1720, 120] }); turtle(1250, GROUND + 10, { s: 0.9, f: -1, head: 0.8, face: { eyes: 'normal', brows: 'up', mouth: 'smile', look: [1, 0] } });
      const bow = u > 3.8 && u < 4.5 ? Math.sin((u - 3.8) / 0.7 * Math.PI) * 0.45 : 0, run = ease(prog(u, 4.6, 6.5));
      KIDS.forEach((k, i) => { const x0 = [1000, 1460, 1340][i], rx = run > 0 ? x0 + run * (900 + i * 150) : x0;
        person(rx, GROUND - (i === 2 ? 40 : 0), k, { f: run > 0 ? 1 : (i ? -1 : 1), seed: i, lean: bow, pose: run > 0 ? { ...POSE.run(u * 13 + i), armB: [-2.6, -2.9 + Math.sin(u * 12) * 0.3] } : {}, face: { eyes: 'happy', mouth: 'laugh', blush: true, open: 0.7 + 0.3 * Math.sin(u * 20 + i) },
          propFront: h => fish(h.front[0] + 25, h.front[1], 0.45, 1, ['#a9c3d6', '#c5b0d8', '#a9c3d6'][i]) }); });
      person(1180, GROUND, 'taro', { face: { eyes: 'happy', mouth: 'smile', blush: true }, pose: u > 4.7 ? { armF: [2.6, 2.9 + Math.sin(u * 10) * 0.35] } : {} }); });
  }],
  [4.5, (u, t) => { // 21–25.5
    if (u < 2.2) cam(1150, 760, 2.0, () => { beach(t, { sun: [1720, 120] }); const happy = u > 1.0;
      person(1000, GROUND, 'taro', { pose: { ...POSE.kneel, armF: [1.35 + Math.sin(u * 7) * 0.12, 2.2 + Math.sin(u * 7) * 0.25] }, face: { eyes: happy ? 'happy' : 'normal', mouth: 'smile', brows: 'worried', blush: happy } });
      turtle(1290, GROUND + 10, { s: 0.9, f: -1, head: lerp(0.4, 1, easeOut(prog(u, 0.2, 0.9))), sparkles: u > 1.3, face: happy ? { eyes: 'happy', mouth: 'grin', blush: true, tears: 0.5 } : { eyes: 'tearful', brows: 'worried', mouth: 'wavy', look: [-1, -0.5] } }); });
    else cam(1150, 600, 1.12, () => { beach(t, { sun: [1720, 120] }); const k = ease(prog(u, 2.2, 3.6)), tx = lerp(1290, 1250, k), ty = lerp(GROUND + 10, 760, k), ts = lerp(0.9, 0.55, k);
      const c = G.ctx; if (u < 3.6) turtle(tx, ty, { s: ts, f: 1, head: 1, face: { eyes: 'happy', mouth: 'smile' }, flap: Math.sin(u * 9) });
      else { c.save(); c.beginPath(); c.rect(-400, -400, W + 800, 742 + 400); c.clip(); turtle(1260, 760, { s: 0.55, f: -1, head: 1, lift: 1, shadow: false, flap: Math.sin(u * 12) * 1.8, face: { eyes: 'happy', mouth: 'grin', blush: true } }); c.restore(); }
      if (u > 3.4 && u < 4.0) for (let i = 0; i < 6; i++) E(1250 + Math.cos(i) * 60 * prog(u, 3.4, 4), 740 - Math.abs(Math.sin(i * 2)) * 60 * Math.sin(prog(u, 3.4, 4) * Math.PI), 9, 12, '#bfeaff', { w: 0.6 });
      person(900, GROUND, 'taro', { face: { eyes: 'happy', mouth: 'smile', blush: true }, pose: u > 3.3 ? { armF: [2.6, 2.9 + Math.sin(u * 10) * 0.4] } : {} }); });
  }],
  [4.5, (u, t) => { // 25.5–30 next morning
    const pop = u > 1.7, jumpK = prog(u, 1.75, 2.35), jump = jumpK > 0 && jumpK < 1 ? Math.sin(jumpK * Math.PI) * 90 : 0, z = u > 1.75 && u < 2.3 ? 1.55 : u > 3.4 ? lerp(1.5, 2.3, easeOut(prog(u, 3.4, 3.9))) : 1.4, cy = u > 3.4 ? lerp(700, 610, easeOut(prog(u, 3.4, 3.9))) : 700, cx = u > 3.4 ? lerp(1100, 980, easeOut(prog(u, 3.4, 3.9))) : 1100;
    cam(cx, cy, z, () => { beach(t, { tod: 'morning', sun: [380, 150], rock: [860, 860] }); const c = G.ctx;
      if (u > 0.9 && u < 1.8) for (let i = 0; i < 5; i++) { const ph = (u * 2 + i * 0.2) % 1; E(1320 + Math.sin(i * 3) * 30, 735 - ph * 30, 8, 8, 'rgba(255,255,255,0.6)', { w: 0.5, stroke: '#ffffff' }); }
      if (pop) { const k = easeOut(prog(u, 1.7, 2.3)); c.save(); c.beginPath(); c.rect(-400, -400, W + 800, lerp(742 + 400, 2000, k)); c.clip();
        const bowK = u > 2.6 && u < 3.3 ? Math.sin((u - 2.6) / 0.7 * Math.PI) : 0;
        turtle(1330, lerp(780, GROUND + 20, k), { s: 0.95, f: -1, head: 1, bow: bowK, flap: u > 3.3 ? Math.sin(u * 8) * 1.2 : 0, face: { eyes: bowK > 0.4 ? 'closed' : 'happy', mouth: 'smile', blush: true }, shadow: k > 0.8 }); c.restore();
        if (u < 2.3) for (let i = 0; i < 9; i++) { const kk = prog(u, 1.7, 2.3); E(1330 + Math.cos(i * 0.7 - 0.3) * 180 * kk, 760 - Math.sin(i * 0.7 + 0.3) * 140 * Math.sin(kk * Math.PI), 11, 15, '#bfeaff', { w: 0.6 }); } }
      const sitting = u < 1.75, happy = u > 3.4;
      person(sitting ? 860 : 900, (sitting ? 770 : GROUND) - jump, 'taro', { basket: 1, pose: sitting ? { ...POSE.sit, armF: [1.3, 1.9], armB: [1.1, 1.7] } : happy ? { armF: [0.5, 1.9 + Math.sin(u * 14) * 0.3], armB: [-2.6, -2.9], bob: Math.abs(Math.sin(u * 10)) * 10 } : { armF: [2.0, 1.4], armB: [-2.3, -2.6] },
        face: sitting ? { eyes: 'tired', mouth: u < 0.9 ? 'open' : 'smile', open: 0.8, look: [1, -0.3] } : happy ? { eyes: 'sparkle', mouth: 'laugh', brows: 'up', blush: true, open: 0.8 + 0.2 * Math.sin(u * 18) } : { eyes: 'wide', mouth: 'scream', brows: 'up', sweat: true },
        exclaim: u > 1.75 ? prog(u, 1.75, 2.0) * (u < 3.3 ? 1 : 0) : 0, sparkles: happy, squash: u > 2.3 && u < 2.45 ? 0.9 : 1,
        propBack: sitting ? h => { L(h.back, [h.back[0] + 330, h.back[1] - 210], { w: 1.6, color: '#8a5a3c' }); L([h.back[0] + 330, h.back[1] - 210], [1300 - 860, 742 - 770], { w: 0.5, color: '#555' }); } : undefined }); });
    if (u > 1.75 && u < 2.1) speedLines(1 - prog(u, 1.75, 2.1));
    const e = prog(u, 4.0, 4.5); if (e > 0) { G.ctx.fillStyle = `rgba(0,0,0,${e})`; G.ctx.fillRect(0, 0, W, H); }
  }],
];
const NARR = JSON.parse(fs.readFileSync(new URL('./audio/narr.json', import.meta.url)));
const OLD = SC.map(s => s[0]), MODE = ['stretch', 'hold', 'delay', 'hold', 'hold', 'delay'], EXTRA = [0, 0, 2.0, 0, 0, 0];
const ND = OLD.map((d, i) => Math.max(d + EXTRA[i], ...NARR.filter(n => n.scene === i).map(n => n.off + n.dur + 0.5)));
const ST = []; { let s = 0; for (const d of ND) { ST.push(s); s += d; } ST.push(s); }
const mapU = (i, u) => MODE[i] === 'stretch' ? u * OLD[i] / ND[i] : MODE[i] === 'delay' ? Math.max(0, u - (ND[i] - OLD[i])) : u;
fs.writeFileSync(new URL('./audio/timing.json', import.meta.url), JSON.stringify({ OLD, ND, MODE, ST }));
const X = 0.4;
function draw(i, u, t, canvas) { G.ctx = canvas.getContext('2d'); G.t = t; G.ctx.save(); SC[i][1](mapU(i, u), t); G.ctx.restore(); }
function caption(t) { const n = NARR.find(n => { const s = ST[n.scene] + n.off; return t >= s - 0.05 && t <= s + n.dur + 0.25; }); if (!n) return; const c = cv.getContext('2d');
  let s = n.text, rows = [s]; if (s.length > 22) { const m = s.length / 2; const cand = [...s].map((ch, k) => '、。…'.includes(ch) && k > 3 && k < s.length - 3 ? k + 1 : -1).filter(k => k > 0); const k = cand.length ? cand.reduce((a, b) => Math.abs(b - m) < Math.abs(a - m) ? b : a) : Math.ceil(m); rows = [s.slice(0, k), s.slice(k)]; }
  rows.forEach((r, k) => text(c, r, W / 2, H - 70 - (rows.length - 1 - k) * 68, { size: 54, color: '#ffffff', outline: '#2a2220', ow: 10 })); }
function frame(t) { let i = 0; while (i + 1 < SC.length && t >= ST[i + 1]) i++;
  draw(i, t - ST[i], t, cv); const c = cv.getContext('2d');
  { const d = Math.abs(t - ST[5]); if (d < 0.35) { c.fillStyle = `rgba(0,0,0,${1 - d / 0.35})`; c.fillRect(0, 0, W, H); } }
  caption(t);
  if (t < 0.4) { c.fillStyle = `rgba(0,0,0,${1 - t / 0.4})`; c.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/e-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'dur') console.log(ST.at(-1));
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(ST.at(-1) * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
