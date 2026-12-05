// ピラミッドの謎 1920x1080（ずんだもん×四国めたん 掛け合い）
import fs from 'node:fs';
import { createCanvas, text, G, INK, TAU, clamp, lerp, prog, ease, easeOut, easeBack, shape, E, L, curve, arc, sparkle, exclaim } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { paper } from '../orochi/art.mjs';
import { cube } from '../kyojin/art.mjs';
import { desert, palm, pyramid, block, sledge, rope, boat, water, hut, bread, jar, tomb, healedBone, papyrus, section, muons, detector, car, building, whip } from './art.mjs';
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
const SC = [
  [(u, t) => { // 0 つかみ：作りかけのピラミッドと石を引く人たち
    cam(960, 520, 0.95, () => { desert(t, { sun: [1650, 140], palms: [[120, 900, 1.0], [1820, 940, 0.9]] }); pyramid(1150, 760, 1.25, { built: 0.62 });
      const sx = lerp(-200, 760, u / 12); sledge(sx, 960, 1.0, 1);
      ['worker', 'worker2', 'worker', 'worker2'].forEach((sp, i) => { const x = sx + 260 + i * 120; rope([sx + 140, 930], [x, 860]); person(x, 1000, sp, { s: 0.85, f: 1, seed: i, pose: { ...pull(u, x, i), armF: [-1.6, -1.4], armB: [-1.5, -1.3], lean: 0.25 }, face: { eyes: 'squeeze', mouth: 'clench', sweat: i % 2 === 0 } }); }); });
    pop('ピラミッドの謎', 960, 150, u, 0.4, 99, { size: 130, color: '#ffd23f', ow: 22, outline: '#3a2010' }); }],
  [(u, t) => { // 1 3つの謎
    paper(t, '3つの謎'); const c = G.ctx;
    [[420, 'だれが作った？', 0.6], [960, 'どう運んだ？', 2.0], [1500, '中に何がある？', 3.6]].forEach(([x, l, a], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 560, 440, 500, k);
      if (k < 1) return; if (i === 0) person(x, 720, 'worker', { s: 0.95, face: { eyes: 'happy', mouth: 'smile' } }); if (i === 1) block(x, 690, 1.6); if (i === 2) { pyramid(x, 720, 0.4, {}); text(c, '?', x, 560, { size: 160, color: '#e2483d', ow: 14 }); }
      text(c, l, x, 380, { size: 46, color: '#2a2220', ow: 0 }); }); }],
  [(u, t) => { // 2 クフ王のピラミッド 146m・ビル40階
    const L1 = off(2, 1); cam(960, 560, 1.0, () => { desert(t, { far: false, sun: [300, 140] }); pyramid(820, 940, 1.6, {});
      if (u > L1 - 0.3) { const k = easeBack(prog(u, L1 - 0.3, L1 + 0.4)); building(1560, 940, 200, 600 * k, 40); } });
    pop('クフ王のピラミッド', 820, 120, u, 0.6, 99, { size: 80, color: '#ffffff', ow: 14 }); pop('約4500年前', 820, 230, u, 2.6, 99, { size: 60, color: '#ffd23f', ow: 12 });
    pop('高さ 約146m', 380, 420, u, 5.6, 99, { size: 64, color: '#ffffff', ow: 0, box: '#b8322c' }); pop('40階建てビル', 1560, 280, u, L1 + 0.4, 99, { size: 56, color: '#ffffff', ow: 0, box: '#3d5f8f' }); }],
  [(u, t) => { // 3 石230万個・2.5トン＝車2台
    paper(t, '石の数と重さ'); const c = G.ctx; const n = Math.floor(clamp(u / 4) * 120);
    for (let k = 0; k < n; k++) { const r = Math.floor(k / 15), q = k % 15; block(250 + q * 40 + (r % 2) * 20, 860 - r * 50, 0.32); }
    pop('約230万個', 560, 300, u, 1.0, 99, { size: 90, color: '#b8322c', ow: 0 });
    if (u > 3.4) { const k = prog(u, 3.4, 4.0); block(1300, 600, 2.0 * easeBack(k)); text(c, '=', 1300, 680, { size: 90, color: '#2a2220', ow: 0, alpha: prog(u, 4.4, 4.8) }); car(1180, 820, 0.8 * easeBack(prog(u, 4.6, 5.0)), '#e2483d'); car(1430, 820, 0.8 * easeBack(prog(u, 4.9, 5.3)), '#3d8fd9');
      pop('1個 平均2.5トン', 1320, 300, u, 3.6, 99, { size: 64, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('車2台分', 1320, 880, u, 5.4, 99, { size: 54, color: '#2a2220', ow: 0 }); } }],
  [(u, t) => { // 4 約3800年 世界一高い
    cam(960, 560, 1.0, () => { desert(t, { tod: 'dusk', sun: [1500, 300], far: false }); pyramid(960, 960, 1.5, {}); });
    const c = G.ctx, k = prog(u, 1.0, 5.5); shape([[260, 180], [1660, 180], [1660, 230], [260, 230]], '#fffaf0', { w: 1 }); shape([[260, 180], [260 + 1400 * k, 180], [260 + 1400 * k, 230], [260, 230]], '#f6c945', { w: 1 });
    text(c, '完成', 260, 280, { size: 40, color: '#ffffff', ow: 8 }); text(c, '約3800年', 960, 120, { size: 64, color: '#ffffff', ow: 12, alpha: prog(u, 1.4, 1.8) });
    pop('世界一高い建物！', 960, 420, u, 5.0, 99, { size: 90, color: '#ffd23f', ow: 16 }); for (let q = 0; q < 6; q++) if (u > 5.2) sparkle(960 + Math.cos(q + t * 2) * 300, 560 + Math.sin(q * 2 + t * 2) * 90, 18); }],
  [(u, t) => { // 5 奴隷説？ → 今はちがう
    const L1 = off(5, 1); const c = G.ctx;
    cam(960, 560, 1.0, () => { desert(t, { far: false }); pyramid(1300, 860, 1.0, { built: 0.5 });
      ['worker2', 'worker', 'worker2'].forEach((sp, i) => person(380 + i * 220, 980, sp, { s: 1.0, f: 1, seed: i, pose: { ...POSE.walk(u * 3 + i, 0.4), armF: [2.8, 3.0], armB: [-2.8, -3.0] }, face: { eyes: 'tired', mouth: 'frown', sweat: true }, propFront: h => block(h.front[0] - 40, h.front[1] + 10, 0.5) }));
      person(1020, 980, 'pharaoh', { s: 1.05, f: -1, face: { eyes: 'mean', mouth: 'smirk', brows: 'angry' }, propFront: h => whip(h.front[0], h.front[1], 0.8) }); });
    c.save(); c.globalCompositeOperation = 'saturation'; c.fillStyle = `rgba(0,0,0,${0.9})`; c.fillRect(0, 0, W, H); c.restore();
    pop('奴隷が作った？', 960, 150, u, 0.6, 99, { size: 90, color: '#ffffff', ow: 16 }); stamp('昔の説', 1400, 420, u, L1 + 1.2, { size: 110 }); }],
  [(u, t) => { // 6 働く人の町：パン・ビール・お墓
    const L1 = off(6, 1); cam(960, 560, 1.0, () => { desert(t, { sun: [1700, 120] }); for (const [x, s] of [[300, 0.9], [620, 0.8], [1640, 0.9]]) hut(x, 860, s);
      jar(1180, 920, 1.0); jar(1270, 930, 0.8, '#a85a30'); for (let k = 0; k < 4; k++) bread(820 + (k % 2) * 90, 940 - Math.floor(k / 2) * 40, 0.9);
      person(980, 1000, 'worker', { s: 0.9, f: -1, face: { eyes: 'happy', mouth: 'laugh', blush: true }, pose: { armF: [2.4, 2.8 + Math.sin(u * 6) * 0.2] }, propFront: h => bread(h.front[0], h.front[1] - 10, 0.6) });
      person(1460, 1000, 'worker2', { s: 0.9, f: -1, face: { eyes: 'happy', mouth: 'smile' }, pose: { armF: [2.2, 2.6] }, propFront: h => jar(h.front[0], h.front[1] + 20, 0.35) });
      if (u > 6.0) for (const [x, s] of [[200, 0.7], [400, 0.5]]) tomb(x, 1040, s * easeBack(prog(u, 6.0, 6.5))); });
    pop('働いた人の町', 960, 130, u, 0.6, 99, { size: 84, color: '#ffffff', ow: 14 }); pop('パン', 860, 760, u, 3.4, 99, { size: 54, color: '#ffffff', ow: 0, box: '#d98a3a' }); pop('ビール', 1230, 720, u, 4.0, 99, { size: 54, color: '#ffffff', ow: 0, box: '#b8693a' }); pop('お墓', 300, 640, u, 6.2, 99, { size: 54, color: '#ffffff', ow: 0, box: '#6b5a7a' });
    if (u > L1) pop('！？', 1600, 600, u, L1 + 0.3, 99, { size: 110, color: '#ffd23f', ow: 14 }); }],
  [(u, t) => { // 7 骨折を治療したあと
    paper(t, 'お墓の骨を調べると…'); healedBone(620, 580, 1.3, prog(u, 1.4, 2.2)); const c = G.ctx;
    if (u > 1.8) { c.save(); c.strokeStyle = '#e2483d'; c.lineWidth = 8; c.beginPath(); c.arc(620, 590, 90 + 6 * Math.sin(t * 6), 0, TAU); c.stroke(); c.restore(); }
    pop('骨折を治したあと', 620, 900, u, 2.0, 99, { size: 64, color: '#b8322c', ow: 0 });
    person(1380, 940, 'worker', { s: 1.4, f: -1, face: { eyes: 'happy', mouth: 'smile', blush: true }, pose: { armF: [2.4, 3.0] } });
    pop('大切にされた働き手', 1380, 330, u, 4.6, 99, { size: 64, color: '#ffffff', ow: 0, box: '#3a8a5a' }); }],
  [(u, t) => { // 8 謎2 どうやって運んだ？
    cam(960, 560, 1.0, () => { desert(t, { sun: [1600, 160] }); block(960, 860, 3.0); });
    pop('謎 2', 960, 160, u, 0.3, 99, { size: 100, color: '#ffd23f', ow: 16 }); pop('どうやって運んだ？', 960, 320, u, 1.0, 99, { size: 90, color: '#ffffff', ow: 16 });
    const c = G.ctx; c.save(); c.globalAlpha = prog(u, 1.6, 2.0); text(c, '?', 1300 + Math.sin(t * 5) * 8, 660, { size: 200, color: '#e2483d', ow: 16 }); text(c, '?', 620 - Math.sin(t * 5) * 8, 700, { size: 150, color: '#5aa7ff', ow: 14 }); c.restore(); }],
  [(u, t) => { // 9 メレルの日記 → 船で運ぶ
    const L1 = off(9, 1);
    if (u < L1 - 0.2) { paper(t); papyrus(960, 520, 1.5, easeOut(prog(u, 0.3, 1.6))); pop('2013年発見', 960, 900, u, 2.0, 99, { size: 64, color: '#b8322c', ow: 0 }); pop('メレルの日記', 960, 150, u, 3.4, 99, { size: 76, color: '#2a2220', ow: 0 }); }
    else { const v = u - L1; cam(960, 560, 1.0, () => { desert(t, { far: false, sun: [1700, 120] }); pyramid(1650, 640, 0.5, {}); water(700, t); boat(lerp(200, 1100, v / 7), 820, 0.9, t);
        person(lerp(200, 1100, v / 7) - 160, 760 + Math.sin(t * 2) * 4, 'worker2', { s: 0.6, f: 1, pose: { armF: [1.2, 1.4] }, face: { eyes: 'happy', mouth: 'smile' } }); });
      pop('船で運んだ！', 960, 150, u, L1 + 1.0, 99, { size: 90, color: '#ffffff', ow: 16 }); pop('ナイル川', 400, 960, u, L1 + 0.6, 99, { size: 56, color: '#ffffff', ow: 10 }); } }],
  [(u, t) => { // 10 2024年 ナイル川の支流（地図）
    const L1 = off(10, 1); paper(t, '上から見た地図'); const c = G.ctx;
    shape([[120, 200], [1800, 200], [1800, 1000], [120, 1000]], '#ecd29a', { w: 1 });
    c.save(); c.lineWidth = 46; c.lineCap = 'round'; c.strokeStyle = '#4fa3d6'; c.beginPath(); c.moveTo(1620, 200); c.bezierCurveTo(1560, 450, 1700, 700, 1600, 1000); c.stroke(); c.restore();
    text(c, 'ナイル川（今）', 1500, 620, { size: 44, color: '#1f5a8a', ow: 8, outline: '#ffffff' });
    for (const [x, y, s] of [[520, 440, 0.12], [600, 560, 0.18], [480, 700, 0.1], [560, 820, 0.12]]) pyramid(x, y, s, {});
    text(c, 'ピラミッド', 380, 300, { size: 44, color: '#5a3a1a', ow: 0 });
    L([680, 600], [1520, 600], { w: 1.2, color: '#b8322c' }); pop('遠い…', 1100, 560, u, 1.0, L1, { size: 56, color: '#b8322c', ow: 0 });
    if (u > L1 + 1.0) { const k = prog(u, L1 + 1.0, L1 + 4.0); c.save(); c.lineWidth = 30; c.lineCap = 'round'; c.setLineDash([40, 24]); c.strokeStyle = '#2f7fc0'; c.beginPath(); const N = 40; for (let q = 0; q <= N * k; q++) { const v = q / N, x = 760 + Math.sin(v * 6) * 40, y = 200 + v * 800; q ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.restore();
      pop('昔の支流', 940, 330, u, L1 + 2.0, 99, { size: 60, color: '#ffffff', ow: 0, box: '#2f7fc0' }); pop('2024年の研究', 1100, 900, u, L1 + 2.6, 99, { size: 54, color: '#b8322c', ow: 0 }); } }],
  [(u, t) => { // 11 ぬれた砂とそり
    const L2 = off(11, 2); const c = G.ctx, wet = prog(u, 4.0, 6.0);
    cam(960, 600, 1.0, () => { desert(t, { far: false, sun: [300, 140] }); const sx = lerp(360, 760, clamp(u / 16)); sledge(sx, 960, 1.2, wet);
      person(sx + 360, 1000, 'worker2', { s: 1.0, f: -1, face: { eyes: 'happy', mouth: 'o' }, pose: { armF: [1.0, 1.3 + Math.sin(u * 5) * 0.1] }, propFront: h => { jar(h.front[0] - 20, h.front[1] + 30, 0.45, '#b8693a'); if (wet > 0 && wet < 1) for (let k = 0; k < 6; k++) E(h.front[0] - 60 - k * 12, h.front[1] + 40 + ((t * 300 + k * 40) % 120), 6, 10, '#5aa7ff', { stroke: null }); } });
      ['worker', 'worker'].forEach((sp, i) => { const x = sx + 520 + i * 140; rope([sx + 170, 930], [x, 860]); person(x, 1000, sp, { s: 1.0, f: 1, seed: i, pose: { ...POSE.walk(u * 4 + i, 0.6), armF: [-1.6, -1.4], armB: [-1.5, -1.3], lean: 0.2 }, face: { eyes: u > L2 ? 'happy' : 'squeeze', mouth: u > L2 ? 'smile' : 'clench' } }); }); });
    pop('水をまく！', 960, 150, u, 4.2, 99, { size: 90, color: '#ffffff', ow: 16 });
    if (u > L2 + 1.5) { const k = prog(u, L2 + 1.5, L2 + 3.0); shape([[200, 300], [700, 300], [700, 620], [200, 620]], '#fffaf0', { w: 1 }); text(c, '引っぱる力', 450, 340, { size: 40, color: '#2a2220', ow: 0 });
      shape([[260, 580], [400, 580], [400, 400], [260, 400]], '#d98a5a', { w: 1 }); shape([[500, 580], [640, 580], [640, 580 - 180 * lerp(1, 0.5, k)], [500, 580 - 180 * lerp(1, 0.5, k)]], '#5aa7ff', { w: 1 }); text(c, 'かわいた砂', 330, 600 + 0, { size: 26, color: '#2a2220', ow: 0 }); text(c, 'ぬれた砂', 570, 600, { size: 26, color: '#2a2220', ow: 0 });
      pop('約半分！', 450, 680, u, L2 + 3.0, 99, { size: 50, color: '#b8322c', ow: 0 }); } }],
  [(u, t) => { // 12 坂の説（まだ決着なし）
    const L1 = off(12, 1); paper(t, '高く上げる方法は？'); const c = G.ctx;
    const k1 = prog(u, L1 + 0.6, L1 + 1.2), k2 = prog(u, L1 + 3.0, L1 + 3.6);
    if (k1 > 0) { card(520, 600, 700, 560, k1); if (k1 >= 1) { pyramid(600, 800, 0.55, { built: 0.7 }); shape([[180, 800], [480, 800], [480, 640]], '#c9a061', { w: 1 }); text(c, 'まっすぐな坂', 520, 400, { size: 50, color: '#2a2220', ow: 0 }); } }
    if (k2 > 0) { card(1400, 600, 700, 560, k2); if (k2 >= 1) { pyramid(1400, 800, 0.55, { built: 0.85 }); for (let q = 0; q < 4; q++) L([1400 - 220 + q * 30, 800 - q * 70], [1400 + 120 - q * 30, 800 - q * 70 - 40], { w: 2.4, color: '#8a5a32' }); text(c, 'ぐるぐる回る坂', 1400, 400, { size: 50, color: '#2a2220', ow: 0 }); } }
    stamp('まだ決着なし', 960, 960, u, L1 + 6.0, { size: 70 }); if (u < L1) { text(c, '?', 960, 600, { size: 260, color: '#e2483d', ow: 18, alpha: prog(u, 0.3, 0.7) }); } }],
  [(u, t) => { // 13 謎3 ミューオンで中をすかす
    const L1 = off(13, 1); cam(960, 560, 1.0, () => { desert(t, { tod: 'night', far: false }); pyramid(960, 900, 1.3, {}); if (u > L1) { muons(t, 300, 1500, -100, 900, 50); detector(700, 1000, 1.2); detector(1240, 1000, 1.2); } });
    pop('謎 3', 960, 150, u, 0.3, L1, { size: 100, color: '#ffd23f', ow: 16 }); pop('中に何がある？', 960, 300, u, 1.0, L1, { size: 84, color: '#ffffff', ow: 16 });
    pop('ミューオン', 1550, 260, u, L1 + 3.6, 99, { size: 70, color: '#7fe0ff', ow: 12, outline: '#0c1430' }); pop('宇宙から降る小さな粒', 1450, 380, u, L1 + 4.4, 99, { size: 48, color: '#ffffff', ow: 10, outline: '#0c1430' }); pop('2017年', 300, 160, u, L1 + 0.6, 99, { size: 64, color: '#ffffff', ow: 12, outline: '#0c1430' }); }],
  [(u, t) => { // 14 なぞの空間
    const L1 = off(14, 1), L2 = off(14, 2); paper(t, 'ピラミッドの断面図'); section(960, 960, 1.4, { void: prog(u, 1.5, 2.2) }); const c = G.ctx;
    pop('なぞの空間', 1520, 280, u, 2.4, 99, { size: 70, color: '#ffffff', ow: 0, box: '#e2483d' }); pop('長さ30m以上', 1520, 390, u, 3.6, 99, { size: 54, color: '#b8322c', ow: 0 });
    if (u > L1 && u < L2) for (let q = 0; q < 5; q++) sparkle(1000 + Math.cos(q * 1.3 + t * 3) * 120, 500 + Math.sin(q * 2 + t * 3) * 60, 16);
    if (u > L1) pop('お宝！？', 460, 360, u, L1 + 0.3, L2, { size: 80, color: '#ffd23f', ow: 14 }); if (u > L2) pop('入る方法がない…', 460, 360, u, L2 + 0.3, 99, { size: 60, color: '#ffffff', ow: 0, box: '#3d5f8f' }); }],
  [(u, t) => { // 15 2023年 かくれた通路
    paper(t, '2023年の発見'); section(960, 960, 1.4, { void: 0.35, corridor: prog(u, 1.4, 2.0) });
    pop('かくれた通路', 560, 380, u, 2.0, 99, { size: 66, color: '#ffffff', ow: 0, box: '#2a4fa0' }); pop('約9m', 560, 500, u, 3.0, 99, { size: 64, color: '#2a4fa0', ow: 0 }); pop('入り口の上', 600, 860, u, 3.8, 99, { size: 48, color: '#2a2220', ow: 0 }); }],
  [(u, t) => { // 16 白くかがやくピラミッド
    const L1 = off(16, 1); const k = prog(u, L1 + 3.0, L1 + 5.0);
    cam(960, 560, 1.0, () => { desert(t, { sun: [1600, 130], far: false, palms: [[200, 940, 1.0]] }); const c = G.ctx; c.save(); c.globalAlpha = 1 - k; pyramid(960, 920, 1.4, {}); c.restore(); if (k > 0) { c.save(); c.globalAlpha = k; pyramid(960, 920, 1.4, { white: true }); c.restore(); for (let q = 0; q < 8; q++) sparkle(960 + Math.cos(q + t) * 420, 600 + Math.sin(q * 1.7 + t) * 200, 14 + 6 * Math.sin(t * 5 + q), '#ffffff'); } });
    if (u < L1) pop('ひみつだらけ…', 960, 160, u, 0.4, L1, { size: 80, color: '#ffffff', ow: 14 });
    pop('白い石灰岩でおおわれていた', 960, 160, u, L1 + 3.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#c99a1e' }); }],
  [(u, t) => { // 17 まとめ
    const L1 = off(17, 1); cam(960, 560, 1.0, () => desert(t, { tod: 'dusk', sun: [960, 420] })); const c = G.ctx;
    [[400, '働き手', 0.6], [960, '船とそり', 2.0], [1520, '知恵', 3.4]].forEach(([x, l, a], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; c.save(); c.translate(x, 540); c.scale(easeBack(k), easeBack(k)); E(0, 0, 200, 200, '#fffaf0', { w: 1.2 }); c.restore();
      if (k >= 1) { if (i === 0) person(x, 660, 'worker', { s: 0.75, face: { eyes: 'happy', mouth: 'smile' } }); if (i === 1) sledge(x, 600, 0.6, 0); if (i === 2) pyramid(x, 640, 0.3, {}); } text(c, l, x, 800, { size: 54, color: '#ffffff', ow: 10, alpha: k }); });
    if (u > L1) pop('なぞの空間は まだ不明', 960, 880, u, L1 + 0.2, 99, { size: 56, color: '#ffffff', ow: 0, box: '#e2483d' }); }],
  [(u, t) => { // 18 コメント誘導＋次回予告
    const L1 = off(18, 1); paper(t); const c = G.ctx; pop('一番おどろいた謎は？', 960, 200, u, 0.3, 99, { size: 90, color: '#b8322c', ow: 0 });
    ['① 働いた人の町とお墓', '② 船で石を運んだ', '③ ぬれた砂でそり', '④ なぞの空間'].forEach((s, i) => pop(s, 960, 360 + i * 95, u, 1.0 + i * 0.4, 99, { size: 54, color: '#2a2220', ow: 0 }));
    pop('コメントで教えてね！', 960, 780, u, 3.0, 99, { size: 72, color: '#ffffff', ow: 0, box: '#e2483d' });
    if (u > L1) pop('次回 16時「忍者とは？」', 960, 930, u, L1 + 0.2, 99, { size: 56, color: '#ffffff', ow: 0, box: '#262a33' });
    const e = prog(u, G.dur - 1.0, G.dur); if (e > 0) { c.fillStyle = `rgba(0,0,0,${e})`; c.fillRect(0, 0, W, H); } }],
];
const MIN = [11, 8, 14, 12, 9, 11, 13, 9.5, 6, 15, 14, 18, 12, 15, 18, 8, 13, 11, 11];
const ND = SC.map((s, i) => Math.max(MIN[i], ...NARR.filter(n => n.scene === i).map(n => n.off + n.dur + 0.6)));
const ST = []; { let s = 0; for (const d of ND) { ST.push(s); s += d; } ST.push(s); }
fs.writeFileSync(new URL('./audio/timing.json', import.meta.url), JSON.stringify({ ND, ST }));
const SPK = { 3: ['ずんだもん', '#3f9a3a'], 2: ['めたん', '#d0508a'], 11: ['玄野', '#3a5a9a'] };
function chunks(s, M = 27) { const sent = s.match(/[^。！？]+[。！？」]*|[^。！？]+$/g) || [s]; const out = []; let cur = '';
  const pushPieces = (x) => { if (x.length <= M) return [x]; const parts = x.match(/[^、…]+[、…]*/g) || [x]; const r = []; let c2 = ''; for (const p2 of parts) { if ((c2 + p2).length > M && c2) { r.push(c2); c2 = ''; } c2 += p2; } if (c2) r.push(c2); return r; };
  for (const x of sent.flatMap(pushPieces)) { if ((cur + x).length > M && cur) { out.push(cur); cur = ''; } cur += x; } if (cur) out.push(cur); return out; }
function caption(t) { const n = NARR.find(n => { const s = ST[n.scene] + n.off; return t >= s - 0.05 && t <= s + n.dur + 0.25; }); if (!n) return; const c = cv.getContext('2d');
  const ch = chunks(n.text), tot = ch.reduce((a2, x) => a2 + x.length, 0); let acc = 0, s = ch[0]; const p = (t - ST[n.scene] - n.off) / n.dur * tot; for (const x of ch) { if (p >= acc) s = x; acc += x.length; }
  let rows = [s]; if (s.length > 30) { const m = s.length / 2; const cand = [...s].map((ch2, k) => '、。…？！'.includes(ch2) && k > 3 && k < s.length - 3 ? k + 1 : -1).filter(k => k > 0); const k = cand.length ? cand.reduce((a2, b2) => Math.abs(b2 - m) < Math.abs(a2 - m) ? b2 : a2) : Math.ceil(m); rows = Math.abs(k - m) < m * 0.6 ? [s.slice(0, k), s.slice(k)] : [s.slice(0, Math.ceil(m)), s.slice(Math.ceil(m))]; }
  const [nm, col] = SPK[n.spk] || ['', '#2a2220'];
  rows.forEach((r, k) => text(c, r, W / 2, H - 62 - (rows.length - 1 - k) * 66, { size: 54, color: '#ffffff', outline: col, ow: 10 }));
  const ty = H - 62 - (rows.length - 1) * 66 - 62, tw = nm.length * 34 + 40; G.ctx = c; c.save(); c.globalAlpha = 0.95; shape([[120, ty - 26], [120 + tw, ty - 26], [120 + tw, ty + 26], [120, ty + 26]], col, { w: 0.8 }); c.restore(); text(c, nm, 120 + tw / 2, ty, { size: 34, color: '#ffffff', ow: 0 }); }
function frame(t) { let i = 0; while (i + 1 < SC.length && t >= ST[i + 1]) i++;
  G.ctx = cv.getContext('2d'); G.t = t; G.dur = ND[i]; G.hairpin = 0; G.ctx.save(); SC[i][0](t - ST[i], t); G.ctx.restore(); const c = G.ctx;
  for (const b of [ST[2], ST[5], ST[8], ST[13], ST[17]]) { const d = Math.abs(t - b); if (d < 0.3) { c.fillStyle = `rgba(0,0,0,${1 - d / 0.3})`; c.fillRect(0, 0, W, H); } }
  caption(t); if (t < 0.4) { c.fillStyle = `rgba(0,0,0,${1 - t / 0.4})`; c.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'dur') console.log(ST.map(x => x.toFixed(1)).join(' '));
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(ST.at(-1) * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let off2 = 0; while (off2 < b.length) { try { off2 += fs.writeSync(1, b, off2, b.length - off2); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
