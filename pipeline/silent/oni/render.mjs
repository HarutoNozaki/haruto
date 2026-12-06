// 忍者とは？ 1920x1080（ずんだもん×玄野武宏 掛け合い）
import fs from 'node:fs';
import { createCanvas, text, G, INK, TAU, clamp, lerp, prog, ease, easeOut, easeBack, shape, E, L, curve, arc, sparkle, exclaim } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { paper } from '../orochi/art.mjs';
import { nightTown, roof, castle, shuriken, book, oldDoc, stage, pond, mizugumo, mountains, gate, sign, univ, pills, scale, speedBg } from './art.mjs';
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
  [(u, t) => { // 0 つかみ：夜の屋根を走る黒い忍者
    const L1 = off(0, 1); cam(960, 540, 1.0, () => { nightTown(t, { castle: [1500, 760, 0.7] });
      const x = lerp(150, 1750, ((u * 0.11) % 1)), jump = Math.abs(Math.sin(u * 2.2)) * 160;
      person(x, 830 - jump, 'ninja', { s: 1.1, f: 1, pose: POSE.run(u * 9), face: { eyes: 'mean', brows: 'determined' } });
      for (let k = 0; k < 3; k++) { const ph = ((u * 0.8 + k / 3) % 1); shuriken(lerp(200, 1800, ph), 500 + k * 80 - Math.sin(ph * 3) * 40, 0.9, t * 18); } }, shakeAt(u, [L1 + 1.2]));
    pop('忍者とは？', 960, 160, u, 0.4, 99, { size: 150, color: '#ffd23f', ow: 22, outline: '#1a1030' }); if (u > L1 + 1.0) stamp('本当は？', 1400, 420, u, L1 + 4.0, { size: 90 }); }],
  [(u, t) => { // 1 3つのひみつ
    paper(t, '3つのひみつ'); const c = G.ctx;
    [[420, '服', 0.4], [960, '仕事', 1.2], [1500, '道具', 2.0]].forEach(([x, l, a], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 560, 440, 500, k);
      if (k < 1) return; if (i === 0) person(x, 720, 'ninja', { s: 0.95, face: { eyes: 'normal' } }); if (i === 1) { castle(x, 720, 0.55); text(c, '?', x + 140, 480, { size: 120, color: '#e2483d', ow: 12 }); } if (i === 2) shuriken(x, 600, 2.4, t);
      text(c, l, x, 380, { size: 64, color: '#2a2220', ow: 0 }); }); }],
  [(u, t) => { // 2 「しのび」と呼ばれた
    const L1 = off(2, 1), L2 = off(2, 2); paper(t, '当時の呼び名'); const c = G.ctx; oldDoc(700, 560, 1.2);
    pop('しのび', 700, 560, u, 2.2, 99, { size: 140, color: '#2a2220', ow: 0 }); pop('忍者', 1450, 460, u, L1 + 0.4, 99, { size: 120, color: '#7a7a7a', ow: 0 });
    pop('昭和から広まった', 1450, 620, u, L1 + 2.0, 99, { size: 56, color: '#ffffff', ow: 0, box: '#b8322c' });
    if (u > L2) pop('えっ！？', 1500, 860, u, L2 + 0.1, 99, { size: 90, color: '#3f9a3a', ow: 12, outline: '#ffffff' }); }],
  [(u, t) => { // 3 伊賀と甲賀
    cam(960, 560, 1.0, () => mountains(t)); const c = G.ctx;
    pop('伊賀（三重県）', 620, 420, u, 1.4, 99, { size: 70, color: '#ffffff', ow: 0, box: '#262a33' }); pop('甲賀（滋賀県）', 1320, 300, u, 2.6, 99, { size: 70, color: '#ffffff', ow: 0, box: '#3d5f8f' });
    pop('山にかこまれた土地', 960, 140, u, 4.2, 99, { size: 70, color: '#ffffff', ow: 14 });
    for (const [x, d] of [[700, 0], [1250, 0.5]]) { const k = prog(u, 1.6 + d * 2, 2.2 + d * 2); if (k > 0) person(x, 980, 'ninja', { s: 0.8 * easeBack(k), face: { eyes: 'happy', mouth: 'smile' } }); } }],
  [(u, t) => { // 4 黒い服は本当？
    const L1 = off(4, 1); speedBg(t); const c = G.ctx;
    person(960, 980, 'ninja', { s: 1.9, face: { eyes: 'mean', brows: 'determined' }, pose: { armF: [2.5, 0.2], armB: [-1.0, -2.2] }, propFront: h => shuriken(h.front[0] + 20, h.front[1] - 10, 0.8, t * 2) });
    pop('黒い服は本当？', 960, 150, u, 0.3, 99, { size: 96, color: '#ffffff', ow: 16 }); stamp('お芝居のイメージ', 1420, 520, u, L1 + 3.4, { size: 70 }); pop('江戸時代', 480, 420, u, L1 + 1.4, 99, { size: 70, color: '#ffd23f', ow: 12 }); }],
  [(u, t) => { // 5 お芝居のお約束：黒＝見えない
    cam(960, 540, 1.0, () => { stage(t); person(760, 940, 'lord', { s: 1.3, f: 1, face: { eyes: 'normal', mouth: 'open' }, pose: { armF: [2.0, 2.6] } });
      const x = lerp(1500, 1100, ease(prog(u, 1.0, 3.0))); person(x, 940, 'ninja', { s: 1.25, f: -1, face: { eyes: 'normal', mouth: 'flat' }, pose: POSE.walk(u * 4, 0.3) }); });
    pop('黒い服 ＝ 見えない人', 960, 200, u, 2.0, 99, { size: 72, color: '#ffffff', ow: 0, box: '#262a33' }); pop('お芝居のお約束', 960, 330, u, 3.2, 99, { size: 56, color: '#ffd23f', ow: 12 }); }],
  [(u, t) => { // 6 変装：農民・商人・お坊さん
    const c = G.ctx; cam(960, 560, 1.0, () => { mountains(t, {}); for (const [sp, x, a, lab] of [['farmer', 420, 0.6, '農民'], ['merchant', 960, 1.6, '商人'], ['monk', 1500, 2.6, 'お坊さん']]) { const k = prog(u, a, a + 0.4); if (k <= 0) continue; person(x, 980, sp, { s: 1.3 * easeBack(k), f: 1, face: { eyes: 'normal', mouth: 'smile', look: [1, 0] }, pose: POSE.walk(u * 3, 0.3) }); text(c, lab, x, 600, { size: 54, color: '#ffffff', ow: 10, alpha: k }); } });
    pop('目立たないように変装', 960, 150, u, 4.0, 99, { size: 76, color: '#ffffff', ow: 14 }); for (const x of [420, 960, 1500]) if (u > 5.5) { c.save(); c.globalAlpha = 0.5 + 0.5 * Math.sin(t * 6); text(c, '忍', x + 120, 760, { size: 60, color: '#e2483d', ow: 8 }); c.restore(); } }],
  [(u, t) => { // 7 一番の仕事は情報集め
    const L1 = off(7, 1), L2 = off(7, 2); const c = G.ctx;
    if (u < L1 - 0.2) { speedBg(t, '#5a1a1a', '#120404'); person(960, 980, 'ninja', { s: 1.8, face: { eyes: 'mean', brows: 'angry' }, pose: { armF: [2.6, 1.0] } }); pop('暗殺？', 960, 200, u, 0.4, 99, { size: 110, color: '#ffffff', ow: 16 }); return; }
    cam(960, 540, 1.0, () => { nightTown(t, { castle: [1400, 760, 1.0], moon: [400, 200] });
      if (u < L2) { person(700, 900, 'farmer', { s: 1.2, f: 1, face: { eyes: 'normal', mouth: 'flat', look: [1, -0.6] } }); for (let k = 0; k < 5; k++) if (u > L1 + 3 + k * 0.5) text(c, `${k + 1}`, 1150 + k * 80, 480, { size: 50, color: '#ffd23f', ow: 8 }); }
      else { person(lerp(700, -200, prog(u, L2, L2 + 3)), 900, 'farmer', { s: 1.2, f: -1, pose: POSE.run(u * 10), face: { eyes: 'normal', mouth: 'open', sweat: true } }); } });
    pop('情報を集める', 960, 140, u, L1 + 1.0, L2, { size: 84, color: '#ffffff', ow: 0, box: '#3d5f8f' }); pop('生きて帰る！', 960, 140, u, L2 + 0.3, 99, { size: 96, color: '#ffd23f', ow: 16 }); }],
  [(u, t) => { // 8 万川集海（1676年）
    paper(t, '忍者の教科書'); book(760, 560, 1.4, '万川集海', easeBack(prog(u, 0.4, 1.0)));
    pop('1676年', 1420, 380, u, 1.8, 99, { size: 90, color: '#b8322c', ow: 0 }); pop('伊賀と甲賀の忍術', 1420, 540, u, 3.4, 99, { size: 60, color: '#2a2220', ow: 0 }); if (u > off(8, 1)) pop('教科書！', 1420, 720, u, off(8, 1) + 0.2, 99, { size: 80, color: '#ffffff', ow: 0, box: '#3f9a3a' }); }],
  [(u, t) => { // 9 兵糧丸
    paper(t, '万川集海の中身'); const c = G.ctx; pills(960, 640, 2.2 * easeBack(prog(u, 3.6, 4.2)));
    pop('薬', 420, 380, u, 0.8, 99, { size: 80, color: '#ffffff', ow: 0, box: '#3a8a5a' }); pop('保存食', 1500, 380, u, 1.4, 99, { size: 80, color: '#ffffff', ow: 0, box: '#d98a3a' }); pop('兵糧丸', 960, 880, u, 4.0, 99, { size: 90, color: '#b8322c', ow: 0 }); }],
  [(u, t) => { // 10 手裏剣は重い
    const L1 = off(10, 1); paper(t, '手裏剣'); const c = G.ctx;
    if (u < L1) { for (let k = 0; k < 8; k++) shuriken(400 + k * 160, 560 + Math.sin(k + t * 3) * 30, 1.6, t * 10 + k); return; }
    const v = u - L1, tilt = lerp(0, 0.3, ease(prog(v, 1.0, 2.0))); scale(700, 900, 1.6, tilt); { const px = 700 + 1.6 * (200 * Math.cos(tilt) - 90 * Math.sin(tilt)), py = 900 - 352 + 1.6 * (200 * Math.sin(tilt) + 90 * Math.cos(tilt)); for (let k = 0; k < 5; k++) shuriken(px - 30 + (k % 3) * 30, py - 30 - Math.floor(k / 3) * 26, 0.55, k); }
    pop('鉄で重い！', 700, 260, u, L1 + 1.6, 99, { size: 80, color: '#b8322c', ow: 0 }); person(1450, 960, 'ninja', { s: 1.4, f: -1, face: { eyes: 'tired', mouth: 'wavy', sweat: true }, pose: { armF: [0.4, 0.2], armB: [-0.4, -0.2] } });
    pop('あまり使われなかった説', 1350, 400, u, L1 + 5.0, 99, { size: 54, color: '#ffffff', ow: 0, box: '#3d5f8f' }); }],
  [(u, t) => { // 11 水ぐも
    const L1 = off(11, 1), L2 = off(11, 2); const c = G.ctx;
    cam(960, 560, 1.0, () => { mountains(t); const marsh = u > L1; pond(960, 940, 820, 160, t, marsh);
      const sink = marsh ? 0 : ease(prog(u, 4.5, 7.0)) * 90; for (const dx of [-60, 60]) mizugumo(960 + dx, 930 + sink * 0.3, 0.7);
      c.save(); if (!marsh) { c.beginPath(); c.rect(-800, -800, W + 1600, 930 + 800); c.clip(); } person(960, 930 + sink, 'ninja', { s: 1.2, face: sink > 20 ? { eyes: 'wide', mouth: 'scream', brows: 'up', sweat: true } : { eyes: 'normal', mouth: 'smile' }, pose: sink > 20 ? { armF: [2.8, 3.0], armB: [-2.8, -3.0] } : {} }); c.restore(); });
    pop('水ぐも', 960, 140, u, 0.6, L1, { size: 110, color: '#ffffff', ow: 16 }); if (!(u > L1)) pop('ドボン！', 1300, 620, u, 6.0, L1, { size: 90, color: '#5aa7ff', ow: 14 });
    pop('沼や湿地をわたる道具？', 960, 140, u, L1 + 0.3, 99, { size: 72, color: '#ffffff', ow: 0, box: '#3a6a3a' }); }],
  [(u, t) => { // 12 1582年 伊賀越え
    const L1 = off(12, 1); cam(960, 560, 1.0, () => { mountains(t, { dusk: true }); const x = lerp(-200, 1300, clamp(u / 15));
      person(x, 960, 'lord', { s: 1.1, f: 1, pose: POSE.walk(u * 5, 0.7), face: { eyes: 'normal', mouth: 'flat', sweat: true } });
      if (u > L1) { person(x + 220, 960, 'farmer', { s: 1.0, f: 1, seed: 1, pose: { ...POSE.walk(u * 5 + 1, 0.7), armF: [-2.2, -2.4] }, face: { eyes: 'happy', mouth: 'smile' } }); person(x - 200, 960, 'ninja', { s: 1.0, f: 1, seed: 2, pose: POSE.walk(u * 5 + 2, 0.7), face: { eyes: 'mean' } }); } });
    pop('1582年', 360, 140, u, 0.6, 99, { size: 80, color: '#ffffff', ow: 14 }); pop('伊賀の山をこえて', 1200, 140, u, 3.0, 99, { size: 70, color: '#ffffff', ow: 14 });
    if (u > L1) { pop('道案内', 1500, 520, u, L1 + 1.6, 99, { size: 60, color: '#ffffff', ow: 0, box: '#3a8a5a' }); pop('護衛', 380, 520, u, L1 + 2.4, 99, { size: 60, color: '#ffffff', ow: 0, box: '#262a33' }); } }],
  [(u, t) => { // 13 半蔵門
    const L1 = off(13, 1); cam(960, 560, 1.0, () => { mountains(t, {}); gate(820, 960, 1.4); person(1520, 980, 'hanzo', { s: 1.2, f: -1, face: { eyes: 'normal', mouth: 'smile' } }); });
    pop('服部半蔵', 1520, 520, u, 2.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#3a3f4a' }); pop('半蔵門', 820, 260, u, 4.0, 99, { size: 100, color: '#ffd23f', ow: 16 });
    if (u > L1) sign(960, 560, 1.4, '半蔵門', easeBack(prog(u, L1, L1 + 0.5))); }],
  [(u, t) => { // 14 三重大学の研究センター
    cam(960, 560, 1.0, () => { mountains(t, {}); univ(960, 960, 1.3); person(400, 990, 'sci', { s: 1.1, f: 1, face: { eyes: 'happy', mouth: 'smile', glasses: true } }); person(1550, 990, 'ninja', { s: 1.1, f: -1, face: { eyes: 'happy', mouth: 'smile' } }); });
    pop('2017年', 960, 140, u, 0.6, 99, { size: 80, color: '#ffffff', ow: 14 }); pop('忍者を研究するセンター', 960, 300, u, 2.0, 99, { size: 70, color: '#ffffff', ow: 0, box: '#b8322c' }); }],
  [(u, t) => { // 15 まとめ
    const L1 = off(15, 1); speedBg(t, '#2a3a7a', '#060a1e'); const c = G.ctx;
    [[400, '目立たない', 0.6], [960, '情報を集める', 2.2], [1520, '生きて帰る', 4.0]].forEach(([x, l, a], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; c.save(); c.translate(x, 520); c.scale(easeBack(k), easeBack(k)); E(0, 0, 210, 210, '#fffaf0', { w: 1.2 }); c.restore();
      if (k >= 1) { if (i === 0) person(x, 640, 'farmer', { s: 0.7, face: { eyes: 'normal', mouth: 'smile' } }); if (i === 1) castle(x, 620, 0.42); if (i === 2) person(x, 640, 'ninja', { s: 0.7, pose: POSE.run(u * 8), face: { eyes: 'happy', mouth: 'smile' } }); } text(c, l, x, 800, { size: 54, color: '#ffffff', ow: 10, alpha: k }); });
    if (u > L1) pop('かっこいい！', 960, 160, u, L1 + 0.2, 99, { size: 100, color: '#ffd23f', ow: 16 }); }],
  [(u, t) => { // 16 コメント誘導＋次回
    const L1 = off(16, 1); paper(t); const c = G.ctx; pop('一番おどろいたひみつは？', 960, 200, u, 0.3, 99, { size: 86, color: '#b8322c', ow: 0 });
    ['① 「しのび」と呼ばれていた', '② 黒い服はお芝居から', '③ 手裏剣はあまり使わない説', '④ 水ぐもで水は歩けない'].forEach((s, i) => pop(s, 960, 360 + i * 95, u, 1.0 + i * 0.4, 99, { size: 52, color: '#2a2220', ow: 0 }));
    pop('コメントで教えてね！', 960, 780, u, 3.0, 99, { size: 72, color: '#ffffff', ow: 0, box: '#e2483d' });
    if (u > L1) pop('毎日10時・16時に新作！', 960, 920, u, L1 + 0.2, 99, { size: 56, color: '#ffffff', ow: 0, box: '#262a33' });
    const e = prog(u, G.dur - 1.0, G.dur); if (e > 0) { c.fillStyle = `rgba(0,0,0,${e})`; c.fillRect(0, 0, W, H); } }],
];
const MIN = [11, 6, 16, 10, 11, 10, 11, 18, 11, 9, 14, 18, 17, 12, 9, 12, 11];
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
  for (const b of [ST[2], ST[4], ST[7], ST[10], ST[12], ST[15]]) { const d = Math.abs(t - b); if (d < 0.3) { c.fillStyle = `rgba(0,0,0,${1 - d / 0.3})`; c.fillRect(0, 0, W, H); } }
  caption(t); if (t < 0.4) { c.fillStyle = `rgba(0,0,0,${1 - t / 0.4})`; c.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'dur') console.log(ST.map(x => x.toFixed(1)).join(' '));
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(ST.at(-1) * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let off2 = 0; while (off2 < b.length) { try { off2 += fs.writeSync(1, b, off2, b.length - off2); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
