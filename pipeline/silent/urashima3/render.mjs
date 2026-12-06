// 鬼の正体 1920x1080（ずんだもん×雨晴はう 掛け合い）
import fs from 'node:fs';
import { createCanvas, text, G, INK, TAU, clamp, lerp, prog, ease, easeOut, easeBack, shape, E, L, curve, arc, sparkle, exclaim } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { paper } from '../orochi/art.mjs';
import { nightTown, castle, oldDoc, mountains, speedBg } from '../ninja/art.mjs';
import { furnace, sword } from '../orochi/art.mjs';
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
const ONI = (x, y, s, o = {}) => person(x, y, o.blue ? 'oniB' : 'oni', { s, f: o.f ?? 1, seed: o.seed ?? 0, pose: o.pose, face: o.face ?? { eyes: 'mean', brows: 'angry', mouth: 'open' }, propFront: o.club === false ? undefined : (h => kanabo(h.front[0], h.front[1], 1)) });
const kanabo = (x, y, s) => { const c = G.ctx; c.save(); c.translate(x, y); c.rotate(0.75); c.scale(s, s); shape([[-12, 40], [12, 40], [22, -200], [-22, -200]], '#4a4a52', { w: 1 }); for (let k = 0; k < 5; k++) for (const d of [-1, 1]) E(d * 20, -30 - k * 38, 6, 6, '#c9c9d2', { w: 0.6 }); c.restore(); };
const tora = (x, y, w, h) => { shape([[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], '#f2c230', { w: 1 }); for (let k = 0; k < 4; k++) L([x - w / 2 + 20 + k * w / 4, y - h / 2], [x - w / 2 + 40 + k * w / 4, y + h / 2], { w: 2.2, color: '#2a2220' }); };
const compass = (u) => { const c = G.ctx, Z12 = '子丑寅卯辰巳午未申酉戌亥'; E(960, 560, 330, 330, '#fff6df', { w: 1.2 }); for (let k = 0; k < 12; k++) { const an = -Math.PI / 2 + k * TAU / 12; const hl = (k === 1 || k === 2) && u > 3; text(c, Z12[k], 960 + Math.cos(an) * 260, 560 + Math.sin(an) * 260, { size: hl ? 84 : 62, color: hl ? '#e2483d' : '#2a2220', ow: 0 }); }
  text(c, '北', 960, 150, { size: 56, color: '#ffffff', ow: 10 }); text(c, '南', 960, 975, { size: 56, color: '#ffffff', ow: 10 }); text(c, '東', 1340, 560, { size: 56, color: '#ffffff', ow: 10 }); text(c, '西', 580, 560, { size: 56, color: '#ffffff', ow: 10 });
  if (u > 3) { c.save(); c.strokeStyle = '#e2483d'; c.lineWidth = 12; c.beginPath(); c.moveTo(960, 560); c.lineTo(960 + 200, 560 - 200); c.stroke(); c.restore(); } };
const fog = (t, a = 0.5) => { const c = G.ctx; c.save(); for (let k = 0; k < 7; k++) { c.globalAlpha = a * (0.4 + 0.3 * Math.sin(t * 0.8 + k)); E(((k * 330 + t * 40) % 2400) - 200, 620 + (k % 3) * 90, 360, 90, '#6a3a8a', { stroke: null }); } c.restore(); };
const SC = [
  [(u, t) => { // 0 つかみ：夜の山に赤鬼と青鬼
    const L1 = off(0, 1); cam(960, 540, 1.0 + u * 0.01, () => { nightTown(t, { moon: [1600, 180] }); fog(t, 0.4);
      ONI(700, 1000, 1.7, { pose: { armF: [2.4, 0.4], armB: [-1.2, -1.8] } }); ONI(1260, 1000, 1.55, { blue: true, f: -1, seed: 2, pose: { armF: [2.2, 0.6], armB: [-1.0, -2.0] } }); }, shakeAt(u, [0.5]));
    pop('鬼の正体は？', 960, 160, u, 0.4, 99, { size: 150, color: '#ffd23f', ow: 22, outline: '#1a1030' }); if (u > L1) stamp('見えないもの！？', 1350, 450, u, L1 + 4.6, { size: 84 }); }],
  [(u, t) => { // 1 3つのなぞ
    paper(t, '3つのなぞ'); const c = G.ctx;
    [[420, '名前', 0.4], [960, 'すがた', 1.2], [1500, '正体', 2.0]].forEach(([x, l, a], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 560, 440, 500, k);
      if (k < 1) return; if (i === 0) text(c, '隠', x, 600, { size: 200, color: '#2a2220', ow: 0 }); if (i === 1) ONI(x, 760, 0.9, { club: false, face: { eyes: 'normal', mouth: 'smile' } }); if (i === 2) text(c, '？', x, 600, { size: 220, color: '#e2483d', ow: 0 });
      text(c, l, x, 380, { size: 64, color: '#2a2220', ow: 0 }); }); }],
  [(u, t) => { // 2 名前：隠（おん）
    const L1 = off(2, 1); paper(t, '名前のなぞ'); const c = G.ctx; oldDoc(640, 560, 1.15, '');
    pop('和名類聚抄', 640, 400, u, 1.2, 99, { size: 72, color: '#2a2220', ow: 0 }); pop('平安時代の辞書', 640, 520, u, 2.0, 99, { size: 50, color: '#7a5a3a', ow: 0 });
    pop('隠（おん）', 1400, 400, u, 5.0, 99, { size: 110, color: '#ffffff', ow: 0, box: '#3a2a5a' }); pop('↓', 1400, 540, u, 6.5, 99, { size: 90, color: '#e2483d', ow: 0 }); pop('おに', 1400, 680, u, 7.2, 99, { size: 130, color: '#e2483d', ow: 0 });
    if (u > L1) pop('かくれて見えないもの', 960, 900, u, L1 + 0.5, 99, { size: 64, color: '#ffffff', ow: 0, box: '#b8322c' }); }],
  [(u, t) => { // 3 見えないこわいもの
    const L1 = off(3, 1); cam(960, 540, 1.0, () => { nightTown(t, {}); fog(t, 0.7);
      person(640, 960, 'vil1', { s: 1.2, f: 1, face: { eyes: 'scared', mouth: 'open', sweat: true }, pose: POSE.walk(Math.sin(t * 9), 0.15) }); person(900, 960, 'vil2', { s: 1.15, f: 1, seed: 3, face: { eyes: 'scared', mouth: 'o', sweat: true } });
      const c = G.ctx; c.save(); c.globalAlpha = 0.35 + 0.15 * Math.sin(t * 3); ONI(1450, 980, 1.6, { club: false, face: { eyes: 'mean', mouth: 'smile' } }); c.restore(); });
    pop('はやり病・災い', 960, 170, u, 1.2, 99, { size: 90, color: '#ffffff', ow: 16 }); pop('＝ 鬼の仕業？', 960, 300, u, 4.0, 99, { size: 72, color: '#ffd23f', ow: 14 });
    if (u > L1) pop('えっ！？', 1500, 500, u, L1 + 0.1, 99, { size: 110, color: '#3f9a3a', ow: 14, outline: '#ffffff' }); }],
  [(u, t) => { // 4 方角：鬼門
    const L1 = off(4, 1); speedBg(t, '#3a2a5a', '#0b0820'); const c = G.ctx;
    if (u < L1) { ONI(960, 1000, 1.9, { club: false, face: { eyes: 'normal', mouth: 'smile' } }); pop('角と虎のパンツ、なぜ？', 960, 160, u, 0.4, 99, { size: 90, color: '#ffffff', ow: 16 }); return; }
    compass(u - L1); pop('北東 ＝ 丑寅（うしとら）', 1480, 250, u, L1 + 3.5, 99, { size: 54, color: '#ffffff', ow: 0, box: '#b8322c' }); stamp('鬼門', 1500, 760, u, L1 + 6.4, { size: 110 }); }],
  [(u, t) => { // 5 牛の角＋虎の皮
    const L1 = off(5, 1); speedBg(t, '#8a1020', '#200408'); const c = G.ctx;
    ONI(960, 1010, 2.1, { club: false, face: { eyes: 'happy', mouth: 'smile' } });
    pop('丑（うし）→ 牛の角', 470, 330, u, 1.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#5a3d26' }); pop('寅（とら）→ 虎の皮', 1450, 640, u, 3.6, 99, { size: 64, color: '#2a2220', ow: 0, box: '#f2c230' });
    if (u > 3.6) tora(1450, 780, 260, 90);
    if (u > L1) pop('なぞなぞみたい！', 960, 160, u, L1 + 0.1, 99, { size: 90, color: '#3f9a3a', ow: 14, outline: '#ffffff' }); }],
  [(u, t) => { // 6 鬼に金棒
    speedBg(t, '#1a4f9a', '#050f26'); const c = G.ctx;
    ONI(760, 1010, 2.0, { pose: { armF: [2.5, 0.2], armB: [-1.0, -2.2] } }); for (let k = 0; k < 6; k++) { const an = k * TAU / 6 + t; sparkle(1100 + Math.cos(an) * 160, 420 + Math.sin(an) * 120, 18, '#ffd23f'); }
    pop('金棒 ＝ 鉄の棒', 1420, 320, u, 0.8, 99, { size: 72, color: '#ffffff', ow: 0, box: '#4a4a52' }); stamp('鬼に金棒', 1420, 620, u, 4.0, { size: 100 }); pop('強い者がさらに強くなる', 1420, 830, u, 5.0, 99, { size: 52, color: '#ffffff', ow: 12 }); }],
  [(u, t) => { // 7 説①：山でくらす人たち
    const L1 = off(7, 1); cam(960, 560, 1.0, () => { mountains(t, { dusk: true }); });
    if (u < L1) { pop('正体は？', 960, 300, u, 0.4, 99, { size: 140, color: '#ffffff', ow: 20 }); return; }
    pop('説①', 300, 160, u, L1 + 0.2, 99, { size: 90, color: '#ffffff', ow: 0, box: '#b8322c' }); pop('都から遠い山でくらす人たち', 1080, 160, u, L1 + 2.5, 99, { size: 66, color: '#ffffff', ow: 14 });
    for (const [x, d] of [[760, 0], [1160, 0.5]]) { const k = prog(u, L1 + 3 + d, L1 + 3.6 + d); if (k > 0) person(x, 990, d ? 'daida' : 'jomon2', { s: 1.1 * easeBack(k), seed: d * 4, face: { eyes: 'normal', mouth: 'flat' } }); } }],
  [(u, t) => { // 8 大江山の酒呑童子
    const L1 = off(8, 1); cam(960, 540, 1.0, () => { mountains(t, { dusk: true }); ONI(1350, 1000, 1.5, { pose: { armF: [2.4, 0.4] }, face: { eyes: 'happy', mouth: 'open' } }); ONI(1650, 1000, 1.2, { blue: true, seed: 3, club: false, face: { eyes: 'happy', mouth: 'smile' } });
      person(500, 1000, 'lord', { s: 1.3, f: 1, pose: { armF: [2.6, 0.3] }, face: { eyes: 'mean', brows: 'determined' }, propFront: h => sword(h.front[0], h.front[1], -0.6, 0.8) }); }, shakeAt(u, [1.0]));
    pop('大江山（京都）', 960, 140, u, 0.6, 99, { size: 72, color: '#ffffff', ow: 0, box: '#3a2a5a' }); pop('酒呑童子', 1400, 330, u, 2.0, 99, { size: 70, color: '#ffffff', ow: 0, box: '#b8322c' }); pop('源頼光', 500, 420, u, 4.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#3d5f8f' });
    if (u > L1) pop('山にこもる強い集団？', 960, 260, u, L1 + 1.5, 99, { size: 64, color: '#ffd23f', ow: 14 }); }],
  [(u, t) => { // 9 説②：鉄を作る人たち
    const L1 = off(9, 1), L2 = off(9, 2); const c = G.ctx; c.fillStyle = '#2a1a14'; c.fillRect(0, 0, W, H);
    { const g = c.createRadialGradient(1100, 700, 50, 1100, 700, 900); g.addColorStop(0, `rgba(255,120,40,${0.55 + 0.1 * Math.sin(t * 9)})`); g.addColorStop(1, 'rgba(255,120,40,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
    furnace(1150, 900, 1.3, t); person(620, 1000, 'smith', { s: 1.4, f: 1, face: { eyes: 'normal', mouth: 'flat', sweat: true }, pose: { armF: [1.6, 0.3] } });
    pop('説②', 300, 160, u, 0.2, 99, { size: 90, color: '#ffffff', ow: 0, box: '#b8322c' }); pop('たたら製鉄', 1050, 160, u, 1.2, 99, { size: 80, color: '#ffffff', ow: 16 });
    if (u > L1) { pop('赤い顔', 620, 430, u, L1 + 0.6, 99, { size: 64, color: '#ffffff', ow: 0, box: '#e2574a' }); pop('鉄の道具', 1500, 430, u, L1 + 2.4, 99, { size: 64, color: '#ffffff', ow: 0, box: '#4a4a52' }); pop('＝ 赤鬼と金棒？', 1050, 300, u, L1 + 4.4, 99, { size: 72, color: '#ffd23f', ow: 14 }); }
    if (u > L2) pop('ヤマタノオロチ回にも鉄！', 960, 560, u, L2 + 0.1, 99, { size: 70, color: '#3f9a3a', ow: 14, outline: '#ffffff' }); }],
  [(u, t) => { // 10 こぶとりじいさん：おどりが好きな鬼
    const L1 = off(10, 1), L2 = off(10, 2); cam(960, 540, 1.0, () => { nightTown(t, { moon: [400, 180] });
      person(960, 1000, 'old', { s: 1.4, pose: { ...POSE.walk(t * 6, 0.6), armF: [2.6 + Math.sin(t * 8) * 0.4, 0.4], armB: [-2.4 - Math.sin(t * 8) * 0.4, -0.4] }, face: { eyes: 'happy', mouth: 'open' } });
      ONI(450, 1000, 1.4, { club: false, pose: { armF: [1.4 + Math.sin(t * 10) * 0.3, 1.2], armB: [-1.4, -1.2] }, face: { eyes: 'happy', mouth: 'open' } }); ONI(1450, 1000, 1.35, { blue: true, f: -1, seed: 2, club: false, pose: { armF: [1.4 + Math.cos(t * 10) * 0.3, 1.2] }, face: { eyes: 'happy', mouth: 'open' } });
      for (let k = 0; k < 4; k++) text(G.ctx, '♪', 700 + k * 180, 380 + Math.sin(t * 4 + k) * 30, { size: 70, color: '#ffd23f', ow: 10 }); });
    pop('宇治拾遺物語（鎌倉時代）', 960, 150, u, 1.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#3a2a5a' });
    if (u > L1) pop('こぶとりじいさんのもと', 960, 270, u, L1 + 0.3, 99, { size: 64, color: '#ffd23f', ow: 14 }); }],
  [(u, t) => { // 11 まとめ
    const L1 = off(11, 1), L2 = off(11, 2); paper(t, 'まとめ　鬼の正体'); const c = G.ctx;
    [[420, '見えない\n病・災い', 1.0], [960, '方角\n（鬼門）', 2.6], [1500, '山や鉄の\n人たち', 4.4]].forEach(([x, l, a]) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; card(x, 520, 440, 380, k); if (k < 1) return; l.split('\n').forEach((r, j) => text(c, r, x, 470 + j * 90, { size: 66, color: '#2a2220', ow: 0 })); });
    if (u > L1) stamp('昔の人の不安のすがた', 960, 830, u, L1 + 1.0, { size: 80 }); }],
  [(u, t) => { // 12 エンディング
    const L1 = off(12, 1); speedBg(t, '#3a2a7a', '#0b0820'); ONI(640, 1000, 1.6, { club: false, pose: { armF: [2.8 + Math.sin(t * 6) * 0.3, 0.2] }, face: { eyes: 'happy', mouth: 'open' } }); ONI(1280, 1000, 1.5, { blue: true, f: -1, seed: 2, club: false, pose: { armF: [2.8 + Math.cos(t * 6) * 0.3, 0.2] }, face: { eyes: 'happy', mouth: 'open' } });
    pop('どの説が正体だと思う？', 960, 160, u, 0.3, 99, { size: 80, color: '#ffffff', ow: 16 }); pop('コメントで教えてね！', 960, 290, u, 1.5, 99, { size: 64, color: '#ffd23f', ow: 12 });
    if (u > L1) pop('毎日10時・16時に新しいなぞ！', 960, 440, u, L1 + 0.2, 99, { size: 60, color: '#ffffff', ow: 0, box: '#b8322c' }); }],
];
const MIN = [12, 6, 14, 11, 12, 11, 10, 11, 13, 18, 15, 16, 11];
const ND = SC.map((s, i) => Math.max(MIN[i], ...NARR.filter(n => n.scene === i).map(n => n.off + n.dur + 0.6)));
const ST = []; { let s = 0; for (const d of ND) { ST.push(s); s += d; } ST.push(s); }
fs.writeFileSync(new URL('./audio/timing.json', import.meta.url), JSON.stringify({ ND, ST }));
const SPK = { 3: ['ずんだもん', '#3f9a3a'], 10: ['はう', '#d0508a'] };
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
