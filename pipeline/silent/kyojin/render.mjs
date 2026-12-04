// 巨人は実在した？ 1920x1080（シンプル図解アニメ風・ナレーション）
import fs from 'node:fs';
import { createCanvas, text, G, INK, TAU, clamp, lerp, prog, ease, easeOut, easeBack, shape, E, L, curve, arc, sparkle, puff, exclaim, note, sweat } from '../urashima2/toon.mjs';
import { person, POSE } from '../urashima2/eli.mjs';
import { beach } from '../urashima2/bg.mjs';
import { valley, paper, minka } from '../orochi/art.mjs';
import { fuji, lake, footPond, scroll, clam, shellMound, temple, skull, elephant, ape, tooth, jaw, shop, forest, cube, bone, statue, phone, ruler } from './art.mjs';
G.clean = true;
const W = 1920, H = 1080, FPS = 30, GR = 880;
const cv = createCanvas(W, H);
function cam(cx, cy, z, fn, shake = 0) { const c = G.ctx; c.save(); c.translate(W / 2 + Math.sin(G.t * 53) * shake, H / 2 + Math.cos(G.t * 47) * shake); c.scale(z, z); c.translate(-cx, -cy); G.camz = z; fn(); c.restore(); G.camz = 1; }
const pop = (s, x, y, u, a, b = 1e9, o = {}) => { const al = Math.min(prog(u, a, a + 0.3), 1 - prog(u, b - 0.3, b)); if (al <= 0) return; const c = G.ctx; c.save(); c.translate(x, y); const sc = lerp(0.6, 1, easeBack(prog(u, a, a + 0.35))); c.scale(sc, sc); c.rotate(o.rot ?? 0);
  if (o.box) { const sz = o.size ?? 64, w = sz * [...s].length * 0.98 + 60; c.globalAlpha = al; shape([[-w / 2, -sz * 0.8], [w / 2, -sz * 0.8], [w / 2, sz * 0.8], [-w / 2, sz * 0.8]], o.box, { w: 1 }); c.globalAlpha = 1; }
  text(c, s, 0, 0, { size: o.size ?? 64, color: o.color ?? '#ffffff', ow: o.ow ?? 12, outline: o.outline, alpha: al }); c.restore(); };
const stamp = (s, x, y, u, a, o = {}) => { const k = prog(u, a, a + 0.25); if (k <= 0) return; const c = G.ctx; c.save(); c.translate(x, y); c.rotate(-0.18); const sc = lerp(2.2, 1, easeOut(k)); c.scale(sc, sc); c.globalAlpha = k;
  const sz = o.size ?? 110, w = sz * [...s].length * 1.0 + 70; c.lineWidth = 10; c.strokeStyle = '#e2483d'; c.strokeRect(-w / 2, -sz * 0.75, w, sz * 1.5); text(c, s, 0, 0, { size: sz, color: '#e2483d', ow: 0 }); c.restore(); };
const shakeAt = (u, list) => list.some(a => u > a && u < a + 0.35) ? 7 : 0;
// ---------- scenes ----------
const SC = [
  [(u, t) => { // 0 つかみ：山をまたぐ巨人
    const steps = [0.6, 2.0, 3.4, 4.8, 6.2, 7.6, 9.0], gx = lerp(300, 1500, u / 11);
    cam(960, 470, 0.72, () => { valley(t, { tod: 'day' }); for (const [x, s2] of [[1300, 0.7], [1650, 0.55]]) minka(x, 900, s2);
      person(gx, 960, 'daida', { s: 3.0, f: 1, pose: POSE.walk(u * 2.2, 0.9), face: { eyes: 'normal', mouth: 'smile', look: [1, 0.6] } });
      [['vil1', 1400], ['vil2', 1560], ['jomon', 1720], ['man', 1850]].forEach(([sp, x], i) => person(x + u * 60, 1010, sp, { s: 0.75, f: 1, seed: i, pose: POSE.run(u * 13 + i), face: { eyes: 'wide', mouth: 'scream', brows: 'up', sweat: true } })); }, shakeAt(u, steps));
    pop('巨人は実在した？', 960, 150, u, 6.6, 99, { size: 120, color: '#ffd23f', ow: 22, outline: '#3a2010' }); }],
  [(u, t) => { // 1 タイトル：今回の内容
    paper(t, '巨人伝説の正体'); const c = G.ctx;
    [[420, '日本の巨人', 0.4], [960, '一つ目の巨人', 1.0], [1500, '巨大なサル', 1.6]].forEach(([x, l, a], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; c.save(); c.translate(x, 560); c.scale(easeBack(k), easeBack(k));
      shape([[-220, -250], [220, -250], [220, 250], [-220, 250]], '#fffaf0', { w: 1 }); c.restore();
      if (i === 0) person(x, 720, 'daida', { s: 0.95, face: { eyes: 'happy', mouth: 'smile' } }); if (i === 1) person(x, 720, 'cyc', { s: 0.95, face: { eyes: 'one', mouth: 'grin' } }); if (i === 2) ape(x, 760, 0.62, { happy: true });
      text(c, l, x, 360, { size: 46, color: '#2a2220', ow: 0 }); }); }],
  [(u, t) => { // 2 ダイダラボッチと富士山・琵琶湖
    const k = ease(prog(u, 3.0, 9.0)); cam(960, 520, 0.85, () => { valley(t, { tod: 'day', river: false });
      if (u > 7) lake(420, 960, 260 * ease(prog(u, 7, 9)), 70 * ease(prog(u, 7, 9)), t); fuji(1480, 900, 1.15, Math.max(0.02, k));
      const carry = u < 9.5, x = lerp(500, 1000, (Math.sin(u * 0.9) + 1) / 2);
      person(x, 980, 'daida', { s: 2.2, f: Math.cos(u * 0.9) > 0 ? 1 : -1, pose: carry ? { ...POSE.walk(u * 4, 0.7), armF: [2.7, 3.0], armB: [-2.7, -3.0] } : { armF: [2.6, 2.9 + Math.sin(u * 8) * 0.3] }, face: { eyes: 'happy', mouth: 'smile', blush: true },
        propFront: carry ? h => { shape([[h.front[0] - 70, h.front[1] - 10], [h.front[0] + 70, h.front[1] - 10], [h.front[0] + 50, h.front[1] - 60], [h.front[0] - 50, h.front[1] - 60]], '#8a6a4a', { w: 0.8 }); E(h.front[0], h.front[1] - 70, 60, 30, '#9a7a4a', { w: 0.7 }); } : undefined }); });
    pop('富士山', 1480, 340, u, 7.0, 99, { size: 64, color: '#ffffff', ow: 12 }); pop('琵琶湖', 420, 820, u, 8.6, 99, { size: 64, color: '#ffffff', ow: 12 }); pop('ダイダラボッチ', 960, 120, u, 0.5, 5.0, { size: 84, color: '#ffd23f', ow: 16 }); }],
  [(u, t) => { // 3 代田の足あと
    paper(t, '東京・世田谷区 代田'); footPond(960, 640, 1.35, t); for (const [x, y, s] of [[480, 520, 0.4], [1450, 480, 0.45], [520, 880, 0.35], [1420, 900, 0.4]]) minka(x, y, s);
    pop('巨人の足あと！？', 960, 940, u, 2.0, 99, { size: 64, color: '#2a4c78', ow: 0 }); }],
  [(u, t) => { // 4 常陸国風土記：貝を食べる大男
    const L1 = NARR.find(n => n.scene === 4 && n.off > 1)?.off ?? 6;
    if (u < L1 - 0.2) { paper(t); scroll(960, 520, 1.5 * easeBack(prog(u, 0.2, 0.8)), '常陸国風土記'); pop('約1300年前', 960, 870, u, 1.4, 99, { size: 64, color: '#b8322c', ow: 0 }); }
    else { const v = u - L1; cam(900, 560, 0.9, () => { beach(t, { tod: 'day', sun: [1700, 120], hut: false });
        shape([[-400, 960], [-200, 640], [200, 560], [560, 640], [760, 960]], '#7fb06a', { w: 1, smooth: true });
        const reach = (Math.sin(v * 1.8) + 1) / 2; person(220, 650, 'daida', { s: 1.8, f: 1, pose: { ...POSE.sit, armF: [lerp(1.6, 1.0, reach), lerp(1.9, 1.2, reach)], armB: [2.4, 2.9] }, face: { eyes: 'happy', mouth: v % 1.2 < 0.6 ? 'grin' : 'smile', blush: true },
          propFront: h => clam(h.front[0] + 20, h.front[1], 2.2) });
        const n = Math.min(1, v / 8); shellMound(700, 980, 160 + n * 200, 40 + n * 200, 1.6); }); } }],
  [(u, t) => { // 5 大串貝塚の正体
    const L1 = NARR.filter(n => n.scene === 5)[1]?.off ?? 9;
    cam(960, 620, 1.0, () => { valley(t, { tod: 'day', river: false }); shellMound(980, 900, 520, 300, 1.9);
      [['jomon', 520, 1], ['jomon2', 1480, -1]].forEach(([sp, x, f], i) => { const th = (u * 0.9 + i * 0.5) % 1; person(x, GR + 40, sp, { f, seed: i, pose: { armF: [lerp(0.4, 2.6, Math.min(1, th * 3)), lerp(0.2, 2.8, Math.min(1, th * 3))] }, face: { eyes: 'happy', mouth: 'smile' } });
        if (th > 0.33) { const k = (th - 0.33) / 0.67; clam(lerp(x + f * 60, 980 + f * -100, k), lerp(GR - 220, 700, k) - Math.sin(k * Math.PI) * 160, 1.8, k * 8); } });
      if (u > L1) { const c = G.ctx; c.save(); c.globalAlpha = 0.3 * prog(u, L1, L1 + 1); person(980, 640, 'daida', { s: 1.9, face: { eyes: 'happy', mouth: 'grin' }, shadow: false }); c.restore(); } });
    pop('大串貝塚（茨城県水戸市）', 960, 130, u, 0.6, L1, { size: 70, color: '#ffffff', ow: 14 }); pop('縄文時代の人のゴミ捨て場！', 960, 130, u, 3.4 + 0.1, L1, { size: 0.01, color: '#000', ow: 0 });
    stamp('縄文時代の貝塚', 960, 300, u, 4.8, { size: 80 }); }],
  [(u, t) => { // 6 キュクロプス
    cam(1000, 600, 1.05, () => { beach(t, { tod: 'day', sun: [300, 120], hut: false }); temple(1500, 840, 0.9);
      person(900, GR + 40, 'cyc', { s: 1.7, f: 1, face: { eyes: 'one', mouth: u % 2 < 1 ? 'grin' : 'open', look: [Math.sin(u * 1.4), 0.2] }, pose: { armF: [2.0 + Math.sin(u * 2) * 0.2, 2.6] },
        propFront: h => { L(h.front, [h.front[0] + 40, h.front[1] - 200], { w: 3.6, color: '#6b4a2e' }); E(h.front[0] + 44, h.front[1] - 210, 26, 34, '#7a5233', { w: 0.9 }); } }); });
    pop('キュクロプス', 960, 130, u, 0.6, 99, { size: 90, color: '#ffd23f', ow: 16 }); pop('正体はゾウの頭の骨？', 960, 260, u, 6.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#3d5f8f' }); }],
  [(u, t) => { // 7 ゾウの頭の骨
    const L1 = NARR.filter(n => n.scene === 7)[1]?.off ?? 8; paper(t, 'ゾウの頭の骨');
    if (u < 4.5) { elephant(lerp(200, 900, u / 4.5), 780, 1.6, t); pop('地中海の島の小さなゾウ', 1300, 400, u, 0.6, 4.5, { size: 60, color: '#2a2220', ow: 0 }); }
    else { skull(960, 560, 1.25, prog(u, 5.6, 6.2)); pop('鼻の穴', 1380, 440, u, 5.8, 99, { size: 64, color: '#e2483d', ow: 0 });
      if (u > L1) { const c = G.ctx, k = prog(u, L1, L1 + 1); c.save(); c.globalAlpha = k * 0.85; E(960, 485, 120, 110, '#ffffff', { w: 1.2 }); E(960, 485, 52, 60, INK, { stroke: null }); E(978, 460, 16, 16, '#fff', { stroke: null }); c.restore(); pop('一つ目に見える！', 1450, 720, u, L1 + 0.6, 99, { size: 70, color: '#b8322c', ow: 0 }); } } }],
  [(u, t) => { // 8 YES
    paper(t); const c = G.ctx; c.save(); c.globalAlpha = 0.25; ape(960, 1000, 1.2, {}); c.restore(); pop('?', 960, 480, u, 0.4, 3.2, { size: 260, color: '#5aa7ff', ow: 20 }); stamp('YES!', 960, 480, u, 3.4, { size: 200 }); }],
  [(u, t) => { // 9 香港の薬屋
    cam(960, 560, 1.0, () => { shop(t); const found = u > 3.2;
      person(760, 1000, 'sci', { s: 1.8, f: 1, face: found ? { eyes: 'wide', mouth: 'o', brows: 'up', glasses: true } : { eyes: 'normal', mouth: 'flat', glasses: true, look: [1, -0.4] }, exclaim: found && u < 6 ? prog(u, 3.2, 3.5) : 0, pose: found ? { armF: [2.2, 2.7] } : {},
        propFront: found ? h => tooth(h.front[0] + 30, h.front[1] - 40, 0.9) : undefined }); });
    pop('1935年 香港', 960, 120, u, 0.4, 99, { size: 72, color: '#ffffff', ow: 14 }); pop('竜の骨…じゃない！？', 1350, 520, u, 4.0, 99, { size: 64, color: '#ffffff', ow: 0, box: '#b8322c' }); }],
  [(u, t) => { // 10 ギガントピテクスと人間の比較
    paper(t, 'ギガントピテクス'); const pp = 2.6; ruler(240, 1000, pp, 300);
    const c = G.ctx;
    c.save(); c.translate(0, 0); c.restore();
    const k1 = prog(u, 0.6, 1.2), k2 = prog(u, 2.0, 2.8);
    if (k1 > 0) person(700, 1000, 'man', { s: 170 * pp / 275 * easeBack(k1), face: { eyes: 'wide', mouth: 'o', brows: 'up', look: [1, -0.6] } });
    if (k2 > 0) ape(1250, 1000, 300 * pp / 582 * easeBack(k2), { happy: u > 6 });
    pop('170cm', 700, 1000 - 170 * pp - 60, u, 1.2, 99, { size: 48, color: '#2a2220', ow: 0 }); pop('約3m・300kg近く', 1250, 1000 - 300 * pp + 60 - 120, u, 3.6, 99, { size: 56, color: '#b8322c', ow: 0 }); }],
  [(u, t) => { // 11 姿を消した・歯とあごだけ
    cam(960, 560, 1.0, () => { forest(t); const c = G.ctx, fade = 1 - prog(u, 4.5, 6.5); if (fade > 0) { c.save(); c.globalAlpha = fade; ape(lerp(500, 1100, u / 7), 900, 0.9, {}); c.restore(); } });
    pop('約30万〜20万年前に絶滅', 960, 140, u, 1.0, 99, { size: 72, color: '#ffffff', ow: 14 });
    const k = prog(u, 7.0, 7.6); if (k > 0) { const c = G.ctx; c.save(); c.globalAlpha = k; c.fillStyle = 'rgba(239,227,196,0.94)'; c.fillRect(260, 300, 1400, 560); c.restore(); tooth(640, 560, 1.6 * easeBack(k)); jaw(1260, 560, 1.3 * easeBack(prog(u, 7.4, 8.0)));
      pop('見つかったのは 歯とあごだけ', 960, 800, u, 8.0, 99, { size: 60, color: '#2a2220', ow: 0 }); } }],
  [(u, t) => { // 12 カーディフの巨人（ニセモノ）・合成写真
    const ns = NARR.filter(n => n.scene === 12), L1 = ns[1]?.off ?? 9, L2 = ns[2]?.off ?? 18;
    if (u < L2 - 0.2) { cam(960, 600, 1.0, () => { valley(t, { tod: 'day', river: false }); shape([[560, 900], [1360, 900], [1300, 980], [620, 980]], '#6b4a2e', { w: 1 }); statue(960, 950, 1.0);
        [['vil1', 380, 1], ['vil2', 520, 1], ['man', 1440, -1], ['suit', 1600, -1], ['jomon', 1740, -1]].forEach(([sp, x, f], i) => person(x, GR + 60, sp, { s: 0.8, f, seed: i, face: u < L1 ? { eyes: 'sparkle', mouth: 'laugh', brows: 'up', open: 0.8 } : { eyes: 'wide', mouth: 'o', brows: 'up', sweat: true }, pose: u < L1 ? { armF: [2.6, 2.9 + Math.sin(u * 9 + i) * 0.3] } : {}, exclaim: u > L1 && u < L1 + 3 ? prog(u, L1 + 0.6, L1 + 0.9) : 0 })); });
      pop('1869年 アメリカ', 960, 120, u, 0.5, L1, { size: 72, color: '#ffffff', ow: 14 }); stamp('ニセモノ！', 960, 380, u, L1 + 3.2); pop('カーディフの巨人', 960, 120, u, L1 + 5.0, 99, { size: 72, color: '#ffffff', ow: 14 }); }
    else { paper(t); phone(960, 560, 1.4, t, prog(u, L2 + 2.0, L2 + 2.4)); } }],
  [(u, t) => { // 13 世界一背の高い人
    const L1 = NARR.filter(n => n.scene === 13)[1]?.off ?? 12; paper(t, '世界一背の高い人'); const pp = 2.6; ruler(240, 1000, pp, 300);
    const k = prog(u, 3.0, 3.8); person(760, 1000, 'man', { s: 171 * pp / 275, face: { eyes: 'wide', mouth: 'o', brows: 'up', look: [1, -0.8] } });
    if (k > 0) person(1250, 1000, 'suit', { s: 272 * pp / 290 * easeBack(k), face: { eyes: 'normal', mouth: 'smile', look: [-1, 0.4] } });
    pop('171cm', 760, 1000 - 171 * pp - 50, u, 1.0, 99, { size: 46, color: '#2a2220', ow: 0 }); pop('272cm', 1250, 1000 - 272 * pp - 50, u, 4.0, 99, { size: 56, color: '#b8322c', ow: 0 });
    pop('ロバート・ワドロー（1918〜1940）', 1450, 1000 - 272 * pp - 130 + 40, u, 6.0, 99, { size: 0.01, color: '#000', ow: 0 });
    pop('成長ホルモンが出すぎる病気', 1600, 620, u, L1 + 0.5, 99, { size: 46, color: '#ffffff', ow: 0, box: '#3d5f8f' }); }],
  [(u, t) => { // 14 二乗三乗の法則
    const L1 = NARR.filter(n => n.scene === 14)[1]?.off ?? 14; paper(t, '二乗三乗の法則'); const c = G.ctx;
    if (u < L1 - 0.2) { const a = prog(u, 4.0, 4.6), b = prog(u, 7.0, 7.6), d = prog(u, 9.6, 10.2);
      if (a > 0) { cube(260, 640, 120, '#f6c945'); pop('身長 1', 330, 720, u, 4.0, 99, { size: 40, color: '#2a2220', ow: 0 }); cube(560, 640, 240 * easeBack(a), '#f6c945', { grid: 2 }); pop('身長 2倍', 680, 720, u, 4.2, 99, { size: 40, color: '#2a2220', ow: 0 }); }
      if (b > 0) pop('体重 8倍', 680, 300, u, 7.0, 99, { size: 72, color: '#e2483d', ow: 0 });
      if (d > 0) { E(1220, 560, 50, 50, '#f4efe2', { w: 1 }); E(1550, 560, 100 * easeBack(d), 100 * easeBack(d), '#f4efe2', { w: 1 }); L([1450, 560], [1650, 560], { w: 0.6 }); L([1550, 460], [1550, 660], { w: 0.6 });
        text(c, '骨の太さ', 1380, 380, { size: 44, color: '#2a2220', ow: 0, alpha: d }); pop('支える力 4倍', 1450, 760, u, 10.2, 99, { size: 64, color: '#3d5f8f', ow: 0 }); } }
    else { person(700, 960, 'sci', { s: 1.5, f: 1, face: { eyes: 'happy', mouth: 'smile', glasses: true }, pose: { armF: [2.3, 2.9] }, propFront: h => { c.save(); c.translate(h.front[0], h.front[1]); c.rotate(-0.6); shape([[0, -14], [220, -24], [220, 24], [0, 14]], '#c99a1e', { w: 0.9 }); c.restore(); } });
      pop('ガリレオ・ガリレイ', 1400, 420, u, L1 + 2.0, 99, { size: 70, color: '#2a2220', ow: 0 }); pop('約400年前', 1400, 540, u, L1 + 3.0, 99, { size: 56, color: '#b8322c', ow: 0 }); } }],
  [(u, t) => { // 15 20mの巨人は骨が折れる
    const z = lerp(0.42, 1.2, ease(prog(u, 2.0, 4.5))), cy = lerp(-600, 700, ease(prog(u, 2.0, 4.5)));
    cam(960, cy, z, () => { valley(t, { tod: 'day', river: false }); const s = 7.5; person(960, 1000, 'daida', { s, f: 1, face: { eyes: u > 5.5 ? 'wide' : 'normal', mouth: u > 5.5 ? 'scream' : 'smile', brows: u > 5.5 ? 'up' : undefined, sweat: u > 5.5 }, pose: u > 6 ? { legF: [0.3, 0.6], legB: [-0.1, 0.0] } : {} });
      person(1300, 1000, 'man', { s: 0.75, f: -1, face: { eyes: 'wide', mouth: 'o', brows: 'up', look: [-1, -1] } });
      if (u > 4.3) { const c = G.ctx; c.save(); c.globalAlpha = 0.85 * prog(u, 4.3, 4.8); c.fillStyle = 'rgba(20,40,80,0.6)'; c.fillRect(920 - 30, 1000 - 280, 180, 300); c.restore(); bone(1010, 990, 250, 40, 0, prog(u, 5.6, 6.2)); } });
    pop('身長20m', 960, 140, u, 0.6, 3.0, { size: 90, color: '#ffffff', ow: 16 }); pop('ポキッ！', 1300, 400, u, 5.7, 99, { size: 120, color: '#ffe05a', ow: 18 }); }],
  [(u, t) => { // 16 まとめ
    cam(960, 560, 1.0, () => { valley(t, { tod: 'dawn' }); const c = G.ctx; c.save(); c.globalAlpha = 0.25 * prog(u, 0.5, 2.0); person(960, 1000, 'daida', { s: 3.0, shadow: false, face: { eyes: 'happy', mouth: 'smile' } }); c.restore(); });
    const items = [[420, '貝塚', 5.0], [960, '化石', 6.0], [1500, 'ギガントピテクス', 7.4]]; items.forEach(([x, l, a], i) => { const k = prog(u, a, a + 0.4); if (k <= 0) return; const c = G.ctx; c.save(); c.translate(x, 560); c.scale(easeBack(k), easeBack(k)); E(0, 0, 200, 200, '#fffaf0', { w: 1.2 }); c.restore();
      if (i === 0) shellMound(x, 620, 140, 120, 1.0); if (i === 1) skull(x, 560, 0.45); if (i === 2) ape(x, 720, 0.38, { happy: true }); text(c, l, x, 820, { size: 50, color: '#ffffff', ow: 10 }); }); }],
  [(u, t) => { // 17 コメント誘導
    paper(t); const c = G.ctx; pop('一番おどろいた巨人は？', 960, 220, u, 0.3, 99, { size: 90, color: '#b8322c', ow: 0 });
    ['① ダイダラボッチ（貝塚）', '② キュクロプス（ゾウの骨）', '③ ギガントピテクス', '④ カーディフの巨人'].forEach((s, i) => pop(s, 960, 390 + i * 100, u, 1.0 + i * 0.4, 99, { size: 54, color: '#2a2220', ow: 0 }));
    pop('コメントで教えてね！', 960, 850, u, 3.0, 99, { size: 80, color: '#ffffff', ow: 0, box: '#e2483d' });
    const e = prog(u, G.dur - 1.0, G.dur); if (e > 0) { c.fillStyle = `rgba(0,0,0,${e})`; c.fillRect(0, 0, W, H); } }],
];
const NARR = JSON.parse(fs.readFileSync(new URL('./audio/narr.json', import.meta.url)));
const MIN = [11, 6.5, 12, 9, 14, 14, 11, 14, 6.5, 9, 13, 13, 24, 20, 22, 9, 13, 8.5];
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
  G.ctx = cv.getContext('2d'); G.t = t; G.dur = ND[i]; G.hairpin = 0; G.ctx.save(); SC[i][0](t - ST[i], t); G.ctx.restore(); const c = G.ctx;
  for (const b of [ST[2], ST[6], ST[8], ST[12], ST[14], ST[16]]) { const d = Math.abs(t - b); if (d < 0.3) { c.fillStyle = `rgba(0,0,0,${1 - d / 0.3})`; c.fillRect(0, 0, W, H); } }
  caption(t); if (t < 0.4) { c.fillStyle = `rgba(0,0,0,${1 - t / 0.4})`; c.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'dur') console.log(ST.map(x => x.toFixed(1)).join(' '));
else if (a[2] === 'frames') { for (let k = 0; k < Math.round(ST.at(-1) * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
