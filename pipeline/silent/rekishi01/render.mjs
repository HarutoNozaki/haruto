// 歴史の教科書 第1話 人類の出現と旧石器時代 1920x1080（ずんだもん×春日部つむぎ）
import fs from 'node:fs';
import * as FX from '../../short/flashy.mjs';
import { createCanvas, text, G, INK, TAU, clamp, lerp, prog, ease, easeOut, easeBack, shape, E, L, curve, arc, sparkle, exclaim } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { board, savanna, monkey, fire, handAxe, rock, chip, worldMap, arrowPath, cave, iceLand, seaSection, naumann, deer, tent, soil, timeline, stamp2, polishedAxe, pot, wheat, sheep, eraBadge, term } from './art.mjs';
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
const MARCH = [['monkey'], ['enjin', 0.28], ['genjin', 0.12], ['shinjin', 0.03], ['man', 0]];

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
const SC = [
  [(u, t) => { // 0 つかみ：黒板にチョークで書いていく → 進化の行進 → 問い
    const c = G.ctx, L1 = off(0, 3), TA = 8.1;
    const band = (s, x, y, col, a, from, size = 58) => { const k = easeOut(prog(u, a, a + 0.3)); if (k <= 0) return; const w = size * [...s].length + 80, xx = lerp(from, x, k); c.save(); c.translate(xx, y); c.rotate(-0.03); shape([[-w / 2 - 20, -size * 0.85], [w / 2, -size * 0.85], [w / 2 + 20, size * 0.85], [-w / 2, size * 0.85]], col, { w: 1.2 }); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
    const card = (s, x, y, col, a, size = 66) => { const k = prog(u, a, a + 0.18); if (k <= 0) return; const w = size * [...s].length * 0.98 + 90, sc = lerp(1.5, 1, easeOut(k)); c.save(); c.translate(x, y); c.rotate(-0.025); c.scale(sc, sc); c.globalAlpha = Math.min(1, k * 3);
      c.fillStyle = 'rgba(0,0,0,0.3)'; c.fillRect(-w / 2 + 10, -size * 0.85 + 12, w, size * 1.7); shape([[-w / 2, -size * 0.85], [w / 2, -size * 0.85], [w / 2, size * 0.85], [-w / 2, size * 0.85]], col, { w: 1.2 });
      E(-w / 2 + 34, -size * 0.85 + 4, 16, 16, '#e2302a', { w: 0.8 }); E(w / 2 - 34, -size * 0.85 + 4, 16, 16, '#e2302a', { w: 0.8 }); text(c, s, 0, 0, { size, color: '#ffffff', ow: 0 }); c.restore(); };
    if (u < TA) { // A: 黒板にチョークで書く
      board(t); let tip = null;
      const r1 = chalkWrite(c, 'アニメでわかる', W / 2, 300, 112, '#ffe14d', prog(u, 0.2, 1.0)); if (r1) tip = [...r1, '#ffe14d'];
      const r2 = chalkWrite(c, '歴史の教科書', W / 2, 500, 236, '#ffffff', prog(u, 1.1, 2.7)); if (r2) tip = [...r2, '#f4f1ea'];
      const ku = prog(u, 2.7, 2.95); if (ku > 0) { c.save(); c.globalAlpha = 0.85; c.lineCap = 'round'; c.strokeStyle = '#ffe14d'; c.lineWidth = 12; for (const [dy, dx] of [[0, 0], [26, 40]]) { c.beginPath(); c.moveTo(W / 2 - 720 + dx, 650 + dy); c.lineTo(lerp(W / 2 - 720 + dx, W / 2 + 720 - dx, ku), 650 + dy - 8 * ku); c.stroke(); } c.restore(); if (ku < 1) tip = [lerp(W / 2 - 720, W / 2 + 720, ku), 650, '#ffe14d']; }
      card('中学教科書版！', 610, 840, '#2f8a4a', 3.0); card('旧石器時代 Part1', 1300, 840, '#1f3a8a', 6.0);
      const r3 = chalkWrite(c, '第1話', 330, 170, 104, '#ff8fb0', prog(u, 4.9, 5.5)); if (r3) tip = [...r3, '#ff8fb0']; if (u > 5.5) { c.save(); c.globalAlpha = 0.85 * prog(u, 5.5, 5.7); c.strokeStyle = '#ff8fb0'; c.lineWidth = 8; c.beginPath(); c.ellipse(330, 170, 175, 78, -0.04, 0, TAU); c.stroke(); c.restore(); }
      chalkDust(c, u, 0.2, 5.5, tip); if (tip) chalkHand(c, tip[0], tip[1], u, tip[2]);
      const fl = prog(u, TA - 0.25, TA); if (fl > 0) { c.fillStyle = `rgba(255,255,255,${fl})`; c.fillRect(0, 0, W, H); } return; }
    // B: 進化の行進 → 問い
    const v = u - TA, z = lerp(1.25, 1.0, easeOut(prog(v, 0, 1.2))); const sh = v > 1.2 && v < 1.5 ? 12 : 0;
    cam(960, 560, z, () => { savanna(t);
      MARCH.forEach(([sp, lean], i) => { const x = 260 + i * 340 + Math.sin(u * 0.5) * 10, k = prog(v, 0.05 + i * 0.14, 0.25 + i * 0.14); if (k <= 0) return; const s = easeBack(k);
        if (sp === 'monkey') monkey(x, 960, 0.9 * s, t); else person(x, 960, sp, { s: 1.15 * s, f: 1, seed: i, lean, pose: POSE.walk(u * 4 + i, 0.6), face: { eyes: i === 4 && v > 1.3 ? 'wide' : 'normal', mouth: i === 4 && v > 1.3 ? 'o' : 'smile', brows: i < 3 ? 'determined' : undefined } });
        if (i < 4 && k >= 1) { const ax = x + 170; shape([[ax - 30, 700], [ax + 10, 700], [ax + 10, 684], [ax + 34, 710], [ax + 10, 736], [ax + 10, 720], [ax - 30, 720]], '#ffffff', { w: 0.8 }); } }); }, sh);
    if (v < 0.4) { c.save(); c.fillStyle = `rgba(255,255,255,${1 - v / 0.4})`; c.fillRect(0, 0, W, H); c.restore(); }
    const kq = prog(v, 1.2, 1.42); if (kq > 0) { c.save(); c.globalAlpha = 0.85; FX.speedLines(c, W / 2, 330, W, H, { n: 80, col: 'rgba(255,255,255,0.35)', r0: 0.32 }); c.restore();
      c.save(); c.translate(W / 2, 330); const s = lerp(2.6, 1, easeOut(kq)) * (1 + 0.025 * Math.sin(u * 7)); c.scale(s, s); c.globalAlpha = Math.min(1, kq * 2); FX.big(c, '人類はどこから来た？', 0, 0, 150, FX.WHITE, { rot: -0.03, font: 'Dela' }); c.restore(); }
    band('中学教科書版！', 290, 90, '#2f8a4a', 0.3, -400, 44); band('第1話', 625, 90, '#c2185b', 0.38, -500, 44); band('旧石器時代 Part1', 1040, 90, '#1f3a8a', 0.45, -600, 44);
    if (u > L1) stamp('アフリカ！', 1500, 620, u, L1 + 4.2, { size: 90 }); }],
  [(u, t) => { // 1 今回の流れ
    board(t, '第1話の流れ'); const c = G.ctx;
    [[300, '猿人', 'enjin', 0.3], [760, '原人', 'genjin', 1.2], [1220, '新人', 'shinjin', 2.1], [1650, '旧石器時代', null, 3.0]].forEach(([x, l, sp, a], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 580, 380, 520, k, '#fffaf0');
      if (k < 1) return; if (sp) person(x, 760, sp, { s: 0.95, seed: i, lean: sp === 'enjin' ? 0.2 : 0, face: { eyes: 'happy', mouth: 'smile' } }); else { handAxe(x, 560, 0.9, 0.3); text(c, '（日本）', x, 720, { size: 46, color: '#2a2220', ow: 0 }); }
      text(c, l, x, 380, { size: l.length > 3 ? 50 : 64, color: '#2a2220', ow: 0 }); if (i < 3) text(c, '▶', x + 225, 580, { size: 50, color: '#f6d24a', ow: 0 }); }); }],
  [(u, t) => { // 2 約700万年前 アフリカ
    const z = lerp(1.0, 1.8, ease(prog(u, 0.5, 2.5))); cam(lerp(960, 1000, ease(prog(u, 0.5, 2.5))), lerp(540, 630, ease(prog(u, 0.5, 2.5))), z, () => { worldMap(t, { hiAfrica: true });
      const k = prog(u, 2.6, 3.0); if (k > 0) person(1000, 720, 'enjin', { s: 0.55 * easeBack(k), lean: 0.25, pose: POSE.walk(u * 4, 0.5), face: { eyes: 'normal', mouth: 'smile' } }); });
    pop('約700万年前', 480, 220, u, 1.6, 99, { size: 90, color: '#ffffff', ow: 0, box: '#b8322c' }); term(G.ctx, '猿人', 'えんじん', 1450, 300, prog(u, 4.2, 4.6));
    const L2 = off(2, 1); if (u > L2) pop('想像もつかない！', 480, 800, u, L2 + 0.2, 99, { size: 64, color: '#3f9a3a', ow: 12, outline: '#ffffff' }); }],
  [(u, t) => { // 3 2本足で立つ→手が自由
    const L1 = off(3, 1), L2 = off(3, 2); cam(960, 540, 1.0, () => { savanna(t); const up = ease(prog(u, 1.0, 3.0)), x = lerp(500, 900, prog(u, 3, 12));
      person(x, 960, 'enjin', { s: 1.9, f: 1, lean: lerp(0.9, 0.18, up), pose: up < 1 ? { armF: [0.4, 0.2], armB: [-0.3, -0.1] } : (u > L1 + 2 ? { ...POSE.walk(u * 3, 0.5), armF: [1.4, 1.9] } : POSE.walk(u * 3, 0.5)), face: { eyes: up >= 1 ? 'happy' : 'normal', mouth: 'smile' },
        propFront: h => { if (u > L1 + 2) { const [hx, hy] = h.front; L([hx, hy + 40], [hx + 60, hy - 120], { w: 1.4, color: '#6b4424' }); } } }); });
    pop('2本の足で歩く（直立二足歩行）', 960, 160, u, 2.6, 99, { size: 76, color: '#ffffff', ow: 0, box: '#b8322c' });
    if (u > L1) pop('手が自由に！ → 道具', 1350, 380, u, L1 + 1.4, 99, { size: 64, color: '#ffffff', ow: 0, box: '#2f5a46' }); }],
  [(u, t) => { // 4 原人 約200万年前 火と言葉
    cam(960, 540, 1.0, () => { savanna(t, { dusk: true, sun: [1600, 520] }); fire(1180, 960, 1.1, t); person(760, 970, 'genjin', { s: 1.7, f: 1, lean: 0.1, face: { eyes: 'happy', mouth: u % 1.2 < 0.6 ? 'open' : 'smile' }, pose: { armF: [1.6, 1.4], armB: [-0.4, -0.2] } }); });
    const L1 = off(4, 1); if (u > L1) { cam(960, 540, 1.0, () => worldMap(t)); const c = G.ctx; for (const [x, y, l, a] of [[1450, 380, '北京原人（中国）', 0.8], [1440, 615, 'ジャワ原人（インドネシア）', 2.2]]) { const k = prog(u, L1 + a, L1 + a + 0.3); if (k <= 0) continue; E(x, y, 16 * k, 16 * k, '#e2483d', { w: 1 }); pop(l, x - 260, y - 60, u, L1 + a, 99, { size: 50, color: '#ffffff', ow: 0, box: '#b8322c' }); } term(c, '原人', 'げんじん', 400, 300, 1); return; }
    pop('約200万年前', 480, 210, u, 0.6, 99, { size: 86, color: '#ffffff', ow: 0, box: '#b8322c' }); term(G.ctx, '原人', 'げんじん', 1150, 230, prog(u, 1.8, 2.2));
    pop('火', 1500, 460, u, 4.0, 99, { size: 96, color: '#ffffff', ow: 0, box: '#e2602a' }); pop('言葉', 1500, 640, u, 5.0, 99, { size: 80, color: '#ffffff', ow: 0, box: '#3d5f8f' }); }],
  [(u, t) => { // 5 打製石器
    const L1 = off(5, 1); board(t, '打製石器'); const c = G.ctx; const hit = [1.2, 2.2, 3.2]; const done = u > 4.0;
    if (!done) { rock(800, 760, 2.2); const ph = hit.reduce((m, a) => (u > a - 0.5 && u < a + 0.3 ? (u - (a - 0.5)) / 0.8 : m), -1); const hx = 1050, hy = lerp(380, 600, ph < 0 ? 0 : Math.sin(Math.min(1, ph) * Math.PI));
      rock(hx, hy, 0.9, '#6a665e'); for (const a of hit) { const v = u - a; if (v > 0 && v < 0.8) for (let k = 0; k < 6; k++) chip(900 + k * 25 + v * (80 + k * 30), 600 - v * 200 + v * v * 400, 1.4, k + v * 8); } }
    else handAxe(760, 600, 2.4 * easeBack(prog(u, 4.0, 4.5)), 0.25, 0.5 + 0.5 * Math.sin(t * 5));
    pop('石を打ちかいて作る', 1380, 330, u, 0.8, 99, { size: 66, color: '#ffffff', ow: 0 }); term(c, '打製石器', 'だせいせっき', 1380, 540, prog(u, 4.4, 4.8));
  }],
  [(u, t) => { // 6 火のおかげ
    const c = G.ctx; cam(960, 540, 1.0, () => { savanna(t, { dusk: true, sun: [300, 640] }); c.save(); c.fillStyle = 'rgba(10,10,40,0.45)'; c.fillRect(-800, -800, W + 1600, 2000); c.restore();
      fire(960, 960, 1.2, t); person(640, 980, 'genjin', { s: 1.2, f: 1, seed: 1, pose: { ...POSE.sit, armF: [1.5, 1.6], armB: [1.3, 1.5] }, face: { eyes: 'happy', mouth: 'smile', blush: true } });
      person(1300, 980, 'genjin', { s: 1.2, f: -1, seed: 2, pose: { ...POSE.sit, armF: [1.5, 1.6], armB: [1.3, 1.5] }, face: { eyes: 'happy', mouth: 'smile' } });
      for (const [x, y] of [[180, 700], [1760, 680]]) { const bl = (t % 3) < 0.15; if (!bl) { E(x, y, 12, 8, '#ffe27a', { stroke: null }); E(x + 40, y, 12, 8, '#ffe27a', { stroke: null }); } } });
    [['寒さをしのぐ', 380, 0.6, '#3d5f8f'], ['けものから守る', 960, 2.0, '#6a4a8a'], ['焼いて食べる', 1540, 3.6, '#b8322c']].forEach(([s, x, a, col]) => pop(s, x, 180, u, a, 99, { size: 56, color: '#ffffff', ow: 0, box: col })); }],
  [(u, t) => { // 7 新人 約20万年前 → 世界へ
    const L1 = off(7, 1), L2 = off(7, 2); cam(960, 540, 1.0, () => { worldMap(t, { hiAfrica: true }); const ok = prog(u, 0.6, 1.0); if (ok > 0) person(1000, 700, 'shinjin', { s: 0.6 * easeBack(ok), face: { eyes: 'happy', mouth: 'smile' } });
      if (u > L1) { const k = prog(u, L1, L1 + 4); arrowPath([[1020, 520], [1150, 420], [1350, 330], [1600, 330]], k); arrowPath([[1060, 520], [1300, 520], [1450, 620], [1540, 690]], k); arrowPath([[1000, 480], [980, 330], [1060, 240]], k);
        arrowPath([[1200, 400], [1500, 250], [1640, 210], [1800, 200], [2000, 220]], prog(u, L1 + 2, L1 + 5)); arrowPath([[-100, 220], [380, 230], [460, 420], [540, 650]], prog(u, L1 + 3, L1 + 6)); } });
    pop('約20万年前', 400, 200, u, 0.8, 99, { size: 80, color: '#ffffff', ow: 0, box: '#b8322c' }); term(G.ctx, '新人', 'しんじん（ホモ・サピエンス）', 1350, 200, prog(u, 3.6, 4.0), 84);
    if (u > L1) pop('世界じゅうへ！', 760, 900, u, L1 + 1.0, 99, { size: 80, color: '#ffd23f', ow: 16, outline: '#2a1a10' }); if (u > L2) pop('みんなのご先祖さま', 1400, 900, u, L2 + 0.4, 99, { size: 60, color: '#3f9a3a', ow: 12, outline: '#ffffff' }); }],
  [(u, t) => { // 8 洞くつの壁画
    const c = G.ctx; const L1 = off(8, 1); cam(960, 540, 1.0, () => { cave(t, prog(u, 1.0, 5.0)); person(1560, 1000, 'shinjin', { s: 1.3, f: -1, pose: { armF: [2.4, 2.7 + Math.sin(u * 6) * 0.2] }, face: { eyes: 'happy', mouth: 'smile', look: [1, -1] },
      propFront: h => { const [x, y] = h.front; L([x, y], [x + 20, y - 60], { w: 1.2, color: '#5a3a1e' }); E(x + 22, y - 66, 10, 10, '#b0401c', { w: 0.6 }); } }); });
    pop('洞くつの壁画', 960, 140, u, 0.6, 99, { size: 86, color: '#ffffff', ow: 0, box: '#5a3820' });
    pop('ラスコー（フランス）', 760, 860, u, L1 + 0.2, 99, { size: 60, color: '#ffffff', ow: 0, box: '#3d5f8f' }); }],
  [(u, t) => { // 9 氷河時代 海面が低い→陸つづき
    const L1 = off(9, 1), L2 = off(9, 2); const c = G.ctx;
    if (u < L1 - 0.2) { cam(960, 540, 1.0, () => { worldMap(t); E(1630, 380, 70, 90, null, { w: 1.4, color: '#e2483d' }); }); pop('日本に人が来たのは？', 960, 160, u, 0.4, 99, { size: 90, color: '#ffffff', ow: 0, box: '#2f5a46' }); return; }
    const lv = 1 - ease(prog(u, L1 + 3.5, L1 + 7)); seaSection(t, lv);
    term(c, '氷河時代', 'ひょうがじだい', 960, 160, prog(u, L1 + 0.8, L1 + 1.2), 80, '#1f4a7a'); pop('海面が低い！', 960, 300, u, L1 + 5.0, 99, { size: 70, color: '#1f4a7a', ow: 12, outline: '#ffffff' });
    if (u > L2) pop('陸つづき！', 960, 560, u, L2 + 1.6, 99, { size: 110, color: '#ffd23f', ow: 18, outline: '#2a1a10' }); }],
  [(u, t) => { // 10 ナウマンゾウを追って / 野尻湖
    const L1 = off(10, 1); const c = G.ctx;
    if (u < L1) { cam(960, 540, 1.0, () => { iceLand(t); const x = lerp(-300, 900, prog(u, 0, L1));
      naumann(x + 500, 960, 1.0, t); deer(x + 120, 960, 0.9, t + 1); if (u > 4.5) naumann(x + 1050, 960, 0.85, t + 2, 1, '#6a4a2e'); [0, 1].forEach(i => person(x - 300 - i * 200, 980, 'shinjin' + (i ? '2' : ''), { s: 1.0, f: 1, seed: i, pose: POSE.run(u * 10 + i), face: { eyes: 'mean', brows: 'determined', mouth: 'open' }, propFront: h => spear(h) })); });
      pop('ナウマンゾウ', 1400, 300, u, 1.2, 99, { size: 64, color: '#ffffff', ow: 0, box: '#5a5a6a' }); pop('マンモス', 1750, 420, u, 4.8, 99, { size: 56, color: '#ffffff', ow: 0, box: '#6a4a2e' }); return; }
    board(t, '長野県・野尻湖'); const k = prog(u, L1 + 0.4, L1 + 1.0); card(700, 600, 640, 520, k, '#fffaf0'); if (k >= 1) { curve([[480, 700], [620, 560], [820, 500], [920, 520]], { w: 7, color: INK }); curve([[480, 700], [620, 560], [820, 500], [920, 520]], { w: 5.6, color: '#f4efe2' }); text(c, 'ゾウのきばの化石', 700, 790, { size: 44, color: '#2a2220', ow: 0 }); }
    const k2 = prog(u, L1 + 2.0, L1 + 2.6); card(1300, 600, 420, 520, k2, '#fffaf0'); if (k2 >= 1) { handAxe(1300, 560, 1.2, 0.3); text(c, '石器・骨の道具', 1300, 790, { size: 50, color: '#2a2220', ow: 0 }); }
    if (u > L1 + 3.2) pop('いっしょに見つかった！', 960, 900, u, L1 + 3.2, 99, { size: 64, color: '#f6d24a', ow: 0 }); }],
  [(u, t) => { // 11 旧石器時代の暮らし
    const L1 = off(11, 1); const c = G.ctx; cam(960, 540, 1.0, () => { iceLand(t, { snow: false }); tent(1500, 960, 1.3); fire(1180, 980, 0.6, t);
      const go = prog(u, L1, L1 + 4) * 1600;
      person(500 - go, 980, 'shinjin', { s: 1.1, f: u > L1 ? -1 : 1, pose: u > L1 ? POSE.walk(u * 5, 0.6) : { armF: [2.2, 2.6] }, face: { eyes: 'happy', mouth: 'smile' }, propFront: h => spear(h, 170) });
      person(760 - go, 980, 'shinjin2', { s: 1.05, f: u > L1 ? -1 : 1, seed: 2, basket: 1, pose: u > L1 ? POSE.walk(u * 5 + 1, 0.6) : {}, face: { eyes: 'normal', mouth: 'smile' } }); });
    [['狩り', 420, 0.8, '#b8322c'], ['採集', 860, 1.8, '#3a8a5a'], ['移動', 1300, 2.8, '#3d5f8f']].forEach(([s, x, a, col]) => pop(s, x, 400, u, a, 99, { size: 70, color: '#ffffff', ow: 0, box: col }));
    term(c, '旧石器時代', 'きゅうせっきじだい', 960, 160, prog(u, 4.8, 5.2), 96); }],
  [(u, t) => { // 12 なぞ：日本に旧石器時代はなかった？
    const L1 = off(12, 1); board(t); const c = G.ctx; const q = easeBack(prog(u, 0.3, 0.8)); c.save(); c.translate(960, 480); c.scale(q, q); text(c, '？', 0, 0, { size: 420, color: '#f6d24a', ow: 0 }); c.restore();
    pop('日本に旧石器時代の人はいなかった', 960, 760, u, 1.4, 99, { size: 64, color: '#ffffff', ow: 0 }); pop('…と考えられていた', 960, 860, u, 3.2, 99, { size: 56, color: '#dfe8e0', ow: 0 });
    if (u > L1) pop('えっ！？', 1500, 300, u, L1 + 0.1, 99, { size: 110, color: '#3f9a3a', ow: 14, outline: '#ffffff' }); }],
  [(u, t) => { // 13 岩宿遺跡
    const L1 = off(13, 1), L2 = off(13, 2); const c = G.ctx;
    cam(960, 540, 1.0, () => { const g = c.createLinearGradient(0, 0, 0, 500); g.addColorStop(0, '#9fd6ef'); g.addColorStop(1, '#eef7e8'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2000);
      soil(-100, 420, 2200, 700, u > 2.2 && u < L1 ? prog(u, 2.2, 2.8) : 0, t); for (let k = 0; k < 20; k++) shape([[k * 110 - 40, 424], [k * 110 - 10, 380 - (k % 3) * 14], [k * 110 + 20, 424]], '#4f8a5e', { w: 0.6 });
      if (u < L1) person(lerp(300, 1050, ease(prog(u, 0, 2.2))), 400, 'aizawa', { s: 1.0, f: 1, pose: u < 2.2 ? POSE.walk(u * 5, 0.6) : { armF: [2.0, 2.2] }, face: u > 2.4 ? { eyes: 'wide', mouth: 'o', brows: 'up' } : { eyes: 'normal', mouth: 'smile' }, exclaim: prog(u, 2.4, 2.7) });
      else { person(500, 400, 'sci', { s: 0.95, f: 1, face: { eyes: 'happy', mouth: 'smile', glasses: true }, pose: { armF: [2.2, 2.6] } }); person(760, 400, 'aizawa', { s: 0.95, f: 1, seed: 1, face: { eyes: 'happy', mouth: 'smile' } }); person(1450, 400, 'man', { s: 0.95, f: -1, seed: 2, face: { eyes: 'happy', mouth: 'smile' }, pose: { armF: [1.6, 1.4] } }); handAxe(1100, 620, 0.9, 0.3, 0.5 + 0.5 * Math.sin(t * 5)); } });
    if (u < L1) { pop('戦後まもなく 群馬県・岩宿', 960, 120, u, 0.6, 99, { size: 72, color: '#ffffff', ow: 0, box: '#b8322c' }); pop('相沢忠洋', 1400, 260, u, 3.6, 99, { size: 64, color: '#ffffff', ow: 0, box: '#5a6a4a' }); pop('石器を発見！', 560, 880, u, 6.0, 99, { size: 70, color: '#ffffff', ow: 0, box: '#b8322c' }); }
    else { pop('1949年 発掘調査', 960, 120, u, L1 + 0.3, 99, { size: 72, color: '#ffffff', ow: 0, box: '#3d5f8f' }); term(c, '岩宿遺跡', 'いわじゅくいせき（群馬県）', 1400, 860, prog(u, L1 + 6.0, L1 + 6.4), 90);
      if (u > L2) pop('教科書が変わった！', 700, 860, u, L2 + 0.4, 99, { size: 64, color: '#ffd23f', ow: 14, outline: '#2a1a10' }); } }],
  [(u, t) => { // 14 約1万年前 日本列島ができる
    const lv = ease(prog(u, 2.0, 6.0)); seaSection(t, lv); const c = G.ctx;
    pop('約1万年前', 960, 140, u, 0.6, 99, { size: 86, color: '#ffffff', ow: 0, box: '#b8322c' }); pop('海面が上がる', 960, 400, u, 3.0, 99, { size: 64, color: '#ffffff', ow: 12, outline: '#1f4a7a' });
    pop('日本列島に！', 1560, 180, u, 6.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#2f5a46' });
  }],
  [(u, t) => { // 15 新石器時代
    const L1 = off(15, 1), L2 = off(15, 2); const c = G.ctx;
    if (u < L1) { board(t, '約1万年前〜 世界では'); polishedAxe(560, 560, 1.8 * easeBack(prog(u, 1.2, 1.7)), 0.2, 0.5 + 0.5 * Math.sin(t * 5)); pot(1300, 720, 1.5 * easeBack(prog(u, 3.4, 3.9)));
      term(c, '磨製石器', 'ませいせっき（みがいた石器）', 560, 880, prog(u, 1.6, 2.0), 72); term(c, '土器', 'どき', 1300, 880, prog(u, 3.8, 4.2), 72); return; }
    cam(960, 540, 1.0, () => { savanna(t, { sun: [300, 220] }); for (let k = 0; k < 22; k++) wheat(80 + k * 42, 1000, 1.3, t); sheep(1400, 980, 1.3, t); sheep(1650, 1000, 1.1, t + 1); person(1000, 1000, 'shinjin', { s: 1.1, f: 1, face: { eyes: 'happy', mouth: 'smile' } }); });
    pop('農耕', 480, 380, u, L1 + 0.3, 99, { size: 70, color: '#ffffff', ow: 0, box: '#a07a2a' }); pop('牧畜', 1500, 380, u, L1 + 1.0, 99, { size: 70, color: '#ffffff', ow: 0, box: '#5a7a3a' });
    term(c, '新石器時代', 'しんせっきじだい', 960, 180, prog(u, L1 + 2.4, L1 + 2.8), 96);
    if (u > L2) { card(960, 620, 1000, 300, prog(u, L2, L2 + 0.3), '#fffaf0'); if (u > L2 + 0.3) { text(c, '打つ ＝ 打製石器', 960, 560, { size: 64, color: '#5a5a6a', ow: 0 }); text(c, 'みがく ＝ 磨製石器', 960, 680, { size: 64, color: '#3a7a5a', ow: 0 }); } } }],
  [(u, t) => { // 16 まとめ（年表）
    board(t, 'まとめ'); const c = G.ctx; timeline(u - 0.3, [[0.06, '約700万年前', '猿人', '#f08a5a'], [0.3, '約200万年前', '原人', '#f0b85a'], [0.54, '約20万年前', '新人', '#8ad06a'], [0.76, '旧石器時代', '打製石器', '#6ab0f0'], [0.96, '約1万年前〜', '新石器時代', '#c08af0']], Math.min(4, Math.floor(prog(u, 0.6, 9.0) * 5)));
    pop('日本の旧石器時代の証拠 ＝ 岩宿遺跡', 960, 840, u, 8.2, 99, { size: 58, color: '#ffffff', ow: 0, box: '#b8322c' }); }],
  [(u, t) => { // 17 登録・いいね＋更新時間＋次回
    const L0 = off(17, 1), L1 = off(17, 2); board(t); const c = G.ctx;
    if (u > L0 && u < L1) { const k = prog(u, L0, L0 + 0.3) * (1 - prog(u, L1 - 0.3, L1)); c.save(); c.globalAlpha = k; c.fillStyle = 'rgba(20,40,30,0.92)'; c.fillRect(160, 560, W - 320, 400); c.restore();
      pop('中学・高校の歴史の教科書にそって', 960, 630, u, L0 + 0.2, L1, { size: 62, color: '#ffffff', ow: 0 }); pop('毎日アニメで解説中！', 960, 730, u, L0 + 1.4, L1, { size: 72, color: '#ffe14d', ow: 0 });
      [['歴史が好きな人に', 520, '#2f8a4a'], ['学び直しに', 960, '#1f3a8a'], ['テスト勉強にも！', 1400, '#c2185b']].forEach(([s, x, col], i) => pop(s, x, 870, u, L0 + 4.4 + i * 0.9, L1, { size: 50, color: '#ffffff', ow: 0, box: col })); }
    pop('見てくれてありがとう！', 960, 200, u, 0.2, 99, { size: 90, color: '#f6d24a', ow: 0 });
    { const k = prog(u, 1.2, 1.6); if (k > 0) { c.save(); c.translate(700, 420); c.scale(easeBack(k), easeBack(k)); shape([[-230, -70], [230, -70], [230, 70], [-230, 70]], '#e2302a', { w: 1.2 }); text(c, 'チャンネル登録', 0, 0, { size: 58, color: '#ffffff', ow: 0 }); c.restore(); } }
    { const k = prog(u, 2.6, 3.0); if (k > 0) { c.save(); c.translate(1260, 420); c.scale(easeBack(k), easeBack(k)); shape([[-170, -70], [170, -70], [170, 70], [-170, 70]], '#ffffff', { w: 1.2 }); text(c, 'いいね！', 0, 0, { size: 58, color: '#2a2220', ow: 0 }); c.restore(); }
      const tap = prog(u, 3.4, 3.8); if (tap > 0 && tap < 1) { c.save(); c.globalAlpha = 1 - tap; E(1260, 420, 200 * tap + 40, 200 * tap + 40, null, { w: 1.4, color: '#f6d24a' }); c.restore(); } }
    if (u > L1) { pop('毎日更新 中学版12時・高校版17時', 960, 640, u, L1 + 0.2, 99, { size: 68, color: '#ffffff', ow: 0, box: '#2f5a46' }); pop('次回 四大文明', 960, 820, u, L1 + 2.4, 99, { size: 70, color: '#2a2220', ow: 0, box: '#f6d24a' }); }
    const e = prog(u, G.dur - 1.0, G.dur); if (e > 0) { c.fillStyle = `rgba(0,0,0,${e})`; c.fillRect(0, 0, W, H); } }],
];
const MIN = [14, 8, 12, 15, 10, 10, 9, 17, 10, 18, 14, 13, 11, 22, 9, 12, 12, 12];
const ERA = ['', '', '約700万年前', '約700万年前', '約200万年前', '約200万年前', '約200万年前', '約20万年前', '約20万年前', '旧石器時代', '旧石器時代', '旧石器時代', '日本の旧石器時代', '岩宿遺跡（群馬県）', '約1万年前', '新石器時代', '', ''];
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
  for (const b of [ST[1], ST[2], ST[4], ST[7], ST[9], ST[12], ST[15], ST[16], ST[17]]) { const d = Math.abs(t - b); if (d < 0.3) { c.fillStyle = `rgba(0,0,0,${1 - d / 0.3})`; c.fillRect(0, 0, W, H); } }
  G.ctx = c; eraBadge(c, ERA[i]); if (!process.env.NOCAP) caption(t); if (t < 0.4) { c.fillStyle = `rgba(0,0,0,${1 - t / 0.4})`; c.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'dur') console.log(ST.map(x => x.toFixed(1)).join(' '));
else if (a[2] === 'frames') { const END = a[3] ? +a[3] : ST.at(-1); for (let k = 0; k < Math.round(END * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let off2 = 0; while (off2 < b.length) { try { off2 += fs.writeSync(1, b, off2, b.length - off2); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
