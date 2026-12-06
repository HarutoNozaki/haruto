// 浦島太郎の本当の結末 1920x1080（ずんだもん×冥鳴ひまり 掛け合い）
import fs from 'node:fs';
import { createCanvas, text, G, INK, TAU, clamp, lerp, prog, ease, easeOut, easeBack, shape, E, L, curve, arc, sparkle, exclaim, puff } from '../urashima2/toon.mjs';
import { turtle } from '../urashima2/eli.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { paper } from '../orochi/art.mjs';
import { beach } from '../urashima2/bg.mjs';
import { palaceIn, newVillage } from '../urashima2/sea.mjs';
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
const box = (x, y, s, open = 0) => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-70, 0], [70, 0], [70, -80], [-70, -80]], '#1a1a1a', { w: 1 }); L([-70, -40], [70, -40], { w: 0.8, color: '#d9443a' }); L([0, 0], [0, -80], { w: 0.8, color: '#d9443a' }); c.save(); c.translate(-75, -80); c.rotate(-open * 1.2); shape([[0, 0], [150, 0], [150, -26], [0, -26]], '#1a1a1a', { w: 1 }); L([75, 0], [75, -26], { w: 0.8, color: '#d9443a' }); c.restore(); c.restore(); };
const smoke = (x, y, u, a, s = 1) => { const k = prog(u, a, a + 3); if (k <= 0) return; for (let q = 0; q < 7; q++) { const kk = clamp(k * 1.4 - q * 0.08, 0, 1); if (kk <= 0) continue; puff(x + Math.sin(q * 2.1 + u) * 60 * s, y - kk * 420 * s - q * 30 * s, (60 + q * 14) * s * kk, 0.85 * (1 - k * 0.5)); } };
const crane = (x, y, s, t) => { const c = G.ctx, fl = Math.sin(t * 6) * 0.5; c.save(); c.translate(x, y); c.scale(s, s); E(0, 0, 90, 34, '#ffffff', { w: 1 }); for (const d of [-1, 1]) shape([[-30, -10], [40, -10], [10 + d * 0, -10 - 130 * Math.cos(fl) * 1]], '#ffffff', { w: 1 });
  shape([[-40, -10], [20, -10], [-10, -130 * Math.cos(fl)]], '#f4f4f4', { w: 1 }); L([80, -10], [170, -60], { w: 1.4 }); E(178, -64, 14, 12, '#ffffff', { w: 1 }); E(180, -74, 7, 5, '#e2302a', { stroke: null }); L([190, -62], [235, -55], { w: 1, color: '#d9a441' }); L([-80, 10], [-190, 30], { w: 1 }); L([-80, 14], [-190, 40], { w: 1 }); c.restore(); };
const sky = (t, gold) => { const c = G.ctx; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, gold ? '#f7b24a' : '#7fc6ee'); g.addColorStop(1, gold ? '#fde9b0' : '#d8f0fb'); c.fillStyle = g; c.fillRect(-800, -800, W + 1600, 2000); for (let q = 0; q < 5; q++) { const x = ((q * 470 + t * 30) % 2400) - 200; puff(x, 200 + (q % 3) * 220, 70, 0.9); puff(x + 70, 200 + (q % 3) * 220, 55, 0.9); } };
const book = (x, y, s, title, col = '#7a3a2a') => { const c = G.ctx; c.save(); c.translate(x, y); c.scale(s, s); shape([[-110, -150], [110, -150], [110, 150], [-110, 150]], col, { w: 1 }); shape([[-70, -120], [70, -120], [70, 110], [-70, 110]], '#f6ecd2', { w: 0.6 }); { const n = [...title].length, st = Math.min(46, 210 / n), sz = Math.min(40, st * 0.9); [...title].forEach((ch, i) => text(c, ch, 0, -100 + st / 2 + i * st, { size: sz, color: '#2a2220', ow: 0 })); } c.restore(); };
const SC = [
  [(u, t) => { // 0 つかみ：玉手箱の煙
    const L1 = off(0, 1); cam(960, 540, 1.0, () => { beach(t, { tod: 'day' }); person(820, 960, u > 6 ? 'old' : 'taro', { s: 1.4, f: 1, face: u > 6 ? { eyes: 'wide', mouth: 'o', sweat: true } : { eyes: 'happy', mouth: 'smile' } }); box(1060, 960, 1.1, prog(u, 3.5, 4.2)); smoke(1060, 880, u, 4.0, 1.0); });
    pop('浦島太郎の本当の結末は？', 960, 150, u, 0.4, 99, { size: 110, color: '#ffd23f', ow: 20, outline: '#1a3050' }); if (u > L1) stamp('つづきがある！', 1450, 450, u, L1 + 5.4, { size: 84 }); }],
  [(u, t) => { // 1 3つのなぞ
    paper(t, '3つのなぞ'); const c = G.ctx;
    [[420, '一番古い話', 0.4], [960, '御伽草子の結末', 2.0], [1500, 'なぜ変わった？', 4.4]].forEach(([x, l, a], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 560, 460, 500, k); if (k < 1) return;
      if (i === 0) book(x, 620, 0.9, '風土記'); if (i === 1) box(x, 720, 1.2, 0.4); if (i === 2) text(c, '？', x, 620, { size: 220, color: '#e2483d', ow: 0 }); text(c, l, x, 370, { size: 52, color: '#2a2220', ow: 0 }); }); }],
  [(u, t) => { // 2 一番古いお話：奈良時代の本
    const L1 = off(2, 1), L2 = off(2, 2); paper(t, '一番古いお話'); const c = G.ctx;
    [[420, '日本書紀', 2.6, '#7a3a2a'], [960, '万葉集', 3.6, '#2a5a7a'], [1500, '丹後国風土記', 4.6, '#3a6a3a']].forEach(([x, l, a, col]) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; book(x, 560, easeBack(k) * (l.length > 4 ? 0.95 : 1.1), l, col); });
    pop('奈良時代', 960, 230, u, 1.6, 99, { size: 66, color: '#ffffff', ow: 0, box: '#b8322c' }); if (u > L1) { pop('約1300年前', 520, 880, u, L1 + 0.4, 99, { size: 60, color: '#ffffff', ow: 0, box: '#3a2a5a' }); pop('名前は「浦嶋子」', 1400, 880, u, L1 + 3.4, 99, { size: 60, color: '#ffffff', ow: 0, box: '#1a3050' }); }
    if (u > L2) pop('1300年も前！？', 960, 740, u, L2 + 0.1, 99, { size: 80, color: '#3f9a3a', ow: 14, outline: '#ffffff' }); }],
  [(u, t) => { // 3 風土記：五色の亀 → 女性 → とこよのくに
    const L1 = off(3, 1), L2 = off(3, 2); cam(960, 540, 1.0, () => { beach(t, { tod: 'day' }); person(560, 960, 'taro', { s: 1.3, f: 1, face: { eyes: u > 3.5 ? 'wide' : 'happy', mouth: u > 3.5 ? 'o' : 'smile' } });
      const k = prog(u, 3.0, 4.0); const c = G.ctx; if (k < 1) { c.save(); c.globalAlpha = 1 - k; turtle(1100, 960, { s: 0.9, f: -1, face: { eyes: 'happy', mouth: 'smile' } }); c.restore(); for (let q = 0; q < 5; q++) sparkle(1000 + q * 50, 860 - (q % 2) * 40, 14, ['#e2483d', '#3f9a3a', '#f6d24a', '#3d6fbf', '#ffffff'][q]); }
      if (k > 0) { c.save(); c.globalAlpha = k; person(1100, 960, 'hime', { s: 1.3, f: -1, face: { eyes: 'happy', mouth: 'smile' } }); c.restore(); } });
    pop('五色の亀', 1100, 300, u, 1.4, 99, { size: 66, color: '#ffffff', ow: 0, box: '#3a6a3a' }); pop('→ 美しい女性に', 1100, 420, u, 3.8, 99, { size: 56, color: '#ffd23f', ow: 12 });
    if (u > L1) pop('とこよのくに', 600, 300, u, L1 + 2.6, 99, { size: 72, color: '#ffffff', ow: 0, box: '#6a3a8a' }); if (u > L2) pop('竜宮城じゃない！', 960, 150, u, L2 + 0.1, 99, { size: 84, color: '#3f9a3a', ow: 14, outline: '#ffffff' }); }],
  [(u, t) => { // 4 300年たっていた → 箱をあける → 若いすがたが空へ
    const L1 = off(4, 1); cam(960, 540, 1.0, () => { beach(t, { tod: 'dusk', village: true }); newVillage(t, {}); const old = u > L1 + 3.5;
      person(820, 960, old ? 'old' : 'taro', { s: 1.4, f: 1, face: old ? { eyes: 'tired', mouth: 'o' } : { eyes: 'wide', mouth: 'o', sweat: u > 4 } }); box(1060, 960, 1.0, prog(u, L1 + 1.5, L1 + 2.2)); smoke(1060, 880, u, L1 + 2.0, 1.0);
      if (u > L1 + 2.5) { const c = G.ctx; c.save(); c.globalAlpha = 0.5 * (1 - prog(u, L1 + 5, L1 + 6.5)); person(1060, 800 - (u - L1 - 2.5) * 120, 'taro', { s: 1.0, face: { eyes: 'closed', mouth: 'smile' } }); c.restore(); } });
    pop('3年 → 300年！', 960, 150, u, 4.6, 99, { size: 96, color: '#ffffff', ow: 0, box: '#b8322c' }); if (u > L1) pop('若いすがたが空へ…', 1450, 300, u, L1 + 3.4, 99, { size: 60, color: '#ffffff', ow: 12 }); }],
  [(u, t) => { // 5 御伽草子
    const L1 = off(5, 1); paper(t, '時代が進むと…'); const c = G.ctx; book(560, 560, 1.4, '御伽草子', '#8a2a4a');
    pop('室町〜江戸時代', 1360, 330, u, 2.6, 99, { size: 64, color: '#ffffff', ow: 0, box: '#3a2a5a' }); if (u > L1) { pop('竜宮城', 1200, 560, u, L1 + 0.8, 99, { size: 72, color: '#ffffff', ow: 0, box: '#d9443a' }); pop('玉手箱', 1560, 560, u, L1 + 1.6, 99, { size: 72, color: '#ffffff', ow: 0, box: '#1a1a1a' }); pop('今の形に近い！', 1380, 760, u, L1 + 3.0, 99, { size: 64, color: '#ffd23f', ow: 12 }); } }],
  [(u, t) => { // 6 助けたカメ＝お姫さま
    const L1 = off(6, 1); cam(960, 540, 1.0, () => { palaceIn(t, {}); const k = prog(u, 2.0, 3.2); const c = G.ctx;
      person(560, 960, 'taro', { s: 1.3, f: 1, face: { eyes: u > L1 ? 'wide' : 'happy', mouth: u > L1 ? 'o' : 'smile' } });
      c.save(); c.globalAlpha = 1 - k; turtle(1250, 960, { s: 0.9, f: -1, face: { eyes: 'happy', mouth: 'smile' } }); c.restore(); if (k > 0) { c.save(); c.globalAlpha = k; person(1250, 960, 'hime', { s: 1.35, f: -1, face: { eyes: 'happy', mouth: 'smile' } }); c.restore(); for (let q = 0; q < 6; q++) sparkle(1250 + Math.cos(t * 2 + q) * 180, 700 + Math.sin(t * 2 + q) * 120, 16, '#ffe14d'); } });
    pop('助けたカメ ＝ お姫さま', 960, 160, u, 2.4, 99, { size: 80, color: '#ffffff', ow: 0, box: '#d9443a' }); if (u > L1) pop('えっ！？', 600, 450, u, L1 + 0.1, 99, { size: 100, color: '#3f9a3a', ow: 14, outline: '#ffffff' }); }],
  [(u, t) => { // 7 700年 → おじいさん
    const L1 = off(7, 1); cam(960, 540, 1.0, () => { beach(t, { tod: 'day', village: true }); newVillage(t, {}); const old = u > L1 + 3.2;
      person(820, 960, old ? 'old' : 'taro', { s: 1.4, f: 1, face: old ? { eyes: 'squeeze', mouth: 'open' } : { eyes: 'wide', mouth: 'o', sweat: true } }); box(1060, 960, 1.0, prog(u, L1 + 1.4, L1 + 2.0)); smoke(1060, 880, u, L1 + 1.8, 1.1); });
    pop('竜宮城で3年', 560, 160, u, 0.8, 99, { size: 66, color: '#ffffff', ow: 0, box: '#3d6fbf' }); pop('→ ふるさとは700年！', 1300, 160, u, 4.2, 99, { size: 66, color: '#ffffff', ow: 0, box: '#b8322c' }); if (u > L1 + 3.2) stamp('おじいさんに', 1450, 450, u, L1 + 3.4, { size: 84 }); }],
  [(u, t) => { // 8 つづき：鶴になる → カメと再会
    const L1 = off(8, 1), L2 = off(8, 2); cam(960, 540, 1.0, () => { sky(t, false); const k = prog(u, 4.0, 6.0); const c = G.ctx;
      if (k < 1) { c.save(); c.globalAlpha = 1 - k; person(900, 1000, 'old', { s: 1.3, face: { eyes: 'closed', mouth: 'smile' } }); c.restore(); }
      if (k > 0) crane(lerp(900, 760, k) + Math.sin(t) * 20, lerp(800, 420, k) + Math.sin(t * 1.5) * 20, 1.4, t);
      if (u > L1) turtle(1400, 980, { s: 1.0, f: -1, face: { eyes: 'happy', mouth: 'smile' } }); });
    pop('つづきがある！', 960, 150, u, 0.6, 99, { size: 90, color: '#ffffff', ow: 0, box: '#b8322c' }); if (u > 4.6) pop('鶴になって空へ', 560, 280, u, 4.8, 99, { size: 64, color: '#2a2220', ow: 12, outline: '#ffffff' });
    if (u > L1) pop('カメのお姫さまと再会', 1400, 680, u, L1 + 1.0, 99, { size: 58, color: '#ffffff', ow: 0, box: '#3a6a3a' }); if (u > L2) pop('鶴に！？', 960, 300, u, L2 + 0.1, 99, { size: 90, color: '#3f9a3a', ow: 14, outline: '#ffffff' }); }],
  [(u, t) => { // 9 鶴は千年亀は万年 → ハッピーエンド
    const L1 = off(9, 1), L2 = off(9, 2); cam(960, 540, 1.0, () => { sky(t, true); crane(700 + Math.sin(t) * 30, 450 + Math.sin(t * 1.3) * 20, 1.3, t); turtle(1300, 900, { s: 1.1, f: -1, face: { eyes: 'happy', mouth: 'open' } }); for (let q = 0; q < 8; q++) sparkle(960 + Math.cos(t + q) * 700, 540 + Math.sin(t * 0.7 + q) * 380, 18, '#ffffff'); });
    pop('鶴は千年　亀は万年', 960, 160, u, 1.0, 99, { size: 80, color: '#ffffff', ow: 0, box: '#b8322c' }); pop('長生きのおめでたいしるし', 960, 290, u, 4.0, 99, { size: 56, color: '#2a2220', ow: 12, outline: '#ffffff' });
    if (u > L1) stamp('ハッピーエンド！', 1300, 520, u, L1 + 3.6, { size: 90 }); }],
  [(u, t) => { // 10 なぜ変わった？明治時代
    const L1 = off(10, 1), L2 = off(10, 2); paper(t, 'なぜ変わった？'); const c = G.ctx;
    if (u > L1) { book(560, 580, 1.3, 'むかしばなし', '#3d6fbf'); pop('明治時代', 1350, 330, u, L1 + 0.4, 99, { size: 72, color: '#ffffff', ow: 0, box: '#3a2a5a' }); pop('子ども向けの本などで', 1350, 480, u, L1 + 1.6, 99, { size: 56, color: '#2a2220', ow: 0 }); pop('おじいさんで終わる形に', 1350, 620, u, L1 + 4.4, 99, { size: 60, color: '#ffffff', ow: 0, box: '#b8322c' }); }
    else { person(960, 940, 'old', { s: 1.6, face: { eyes: 'tired', mouth: 'flat' } }); pop('なぜ？', 960, 300, u, 0.6, 99, { size: 140, color: '#e2483d', ow: 0 }); }
    if (u > L2) pop('約束を守る大切さ？', 1350, 800, u, L2 + 0.6, 99, { size: 60, color: '#3f9a3a', ow: 12, outline: '#ffffff' }); }],
  [(u, t) => { // 11 まとめ
    const L1 = off(11, 1); paper(t, 'まとめ　浦島太郎の結末'); const c = G.ctx;
    [[400, '奈良時代', '風土記など\n若いすがたが空へ', 0.6, '#3a6a3a'], [960, '室町〜江戸', '御伽草子\n鶴と亀のハッピーエンド', 2.4, '#d9443a'], [1520, '明治時代', '子ども向けの本\nおじいさんで終わる', 4.4, '#3d6fbf']].forEach(([x, h, b, a, col]) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 520, 500, 400, k); if (k < 1) return; shape([[x - 250, 345], [x + 250, 345], [x + 250, 415], [x - 250, 415]], col, { w: 0 }); text(c, h, x, 380, { size: 52, color: '#ffffff', ow: 0 }); b.split('\n').forEach((r, j) => text(c, r, x, 500 + j * 80, { size: j ? 40 : 52, color: '#2a2220', ow: 0 })); });
    if (u > L1) stamp('本当はハッピーエンド！', 960, 850, u, L1 + 1.0, { size: 76 }); }],
  [(u, t) => { // 12 エンディング
    const L1 = off(12, 1); cam(960, 540, 1.0, () => { sky(t, true); person(640, 1000, 'taro', { s: 1.4, pose: { armF: [2.8 + Math.sin(t * 6) * 0.3, 0.2] }, face: { eyes: 'happy', mouth: 'open' } }); person(1280, 1000, 'hime', { s: 1.4, f: -1, pose: { armF: [2.8 + Math.cos(t * 6) * 0.3, 0.2] }, face: { eyes: 'happy', mouth: 'open' } }); crane(960, 560 + Math.sin(t * 1.4) * 20, 0.8, t); });
    pop('どっちの結末が好き？', 960, 160, u, 0.3, 99, { size: 84, color: '#ffffff', ow: 16 }); pop('コメントで教えてね！', 960, 290, u, 1.5, 99, { size: 64, color: '#ffd23f', ow: 12 });
    if (u > L1) pop('毎日10時・16時に新しいなぞ！', 960, 420, u, L1 + 0.2, 99, { size: 60, color: '#ffffff', ow: 0, box: '#b8322c' }); }],
];
const MIN = [12, 8, 19, 15, 16, 14, 9, 16, 15, 17, 20, 13, 10];
const ND = SC.map((s, i) => Math.max(MIN[i], ...NARR.filter(n => n.scene === i).map(n => n.off + n.dur + 0.6)));
const ST = []; { let s = 0; for (const d of ND) { ST.push(s); s += d; } ST.push(s); }
fs.writeFileSync(new URL('./audio/timing.json', import.meta.url), JSON.stringify({ ND, ST }));
const SPK = { 3: ['ずんだもん', '#3f9a3a'], 14: ['ひまり', '#7a4ab0'] };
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
  for (const b of [ST[2], ST[4], ST[7], ST[10], ST[11]]) { const d = Math.abs(t - b); if (d < 0.3) { c.fillStyle = `rgba(0,0,0,${1 - d / 0.3})`; c.fillRect(0, 0, W, H); } }
  caption(t); if (t < 0.4) { c.fillStyle = `rgba(0,0,0,${1 - t / 0.4})`; c.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'dur') console.log(ST.map(x => x.toFixed(1)).join(' '));
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(ST.at(-1) * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let off2 = 0; while (off2 < b.length) { try { off2 += fs.writeSync(1, b, off2, b.length - off2); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
