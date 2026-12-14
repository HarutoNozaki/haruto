// 聖書アニメ 試作「ノアの方舟」日本語版 1920x1080（映画風シルエット）
import fs from 'node:fs';
import { createCanvas, W, H, S, clamp, lerp, prog, ease, easeOut, hash, poly, ell, line, rect, sky, glow, alpha, cam, clouds, ridge, peak, waves, waterY, rain, bolt, flash, godRays, stars, ark, fig, beast, bird, city, tree, tent, altar, smoke, rainbow, leaf, finish, mtext } from '../art.mjs';
const FPS = 30, BAR = 120;
const cv = createCanvas(W, H), cx = cv.getContext('2d'); S.c = cx;
const NARR = JSON.parse(fs.readFileSync(new URL('./audio/narr.json', import.meta.url)));
const off = (sc, k) => NARR.filter(n => n.scene === sc)[k]?.off ?? 99;
const end = (sc, k) => { const n = NARR.filter(n => n.scene === sc)[k]; return n ? n.off + n.dur : 99; };
const INK = '#07060a';
const fadeIn = (u, a, d = 0.8) => prog(u, a, a + d);
const label = (s, u, a, b = 99, y = 230, size = 54) => alpha(Math.min(fadeIn(u, a), 1 - prog(u, b - 0.6, b)), () => mtext(s, W / 2, y, size, '#f3ead2', { spacing: 8 }));
const FAM = (x, y, s, col, rim, o = {}) => { fig(x, y, s, { col, rim, beard: true, staff: true, ...o.noah }); fig(x - 90 * s, y, s * 0.94, { col, rim, veil: true, f: 1, ...o.wife }); [[150, 0.97], [230, 0.95], [305, 0.92]].forEach(([dx, k], i) => fig(x + dx * s, y, s * k, { col, rim, f: -1, beard: i === 0, ...(o.sons ? o.sons(i) : {}) })); };
// 嵐の海（共通）
const storm = (u, t, o = {}) => { sky([[0, '#05070d'], [0.5, '#111a2a'], [1, '#1b2638']]); clouds(3, 200, 520, '#1c2333', 0.95, 40, t, 30, 24); clouds(7, 330, 420, '#2a3346', 0.7, 70, t, 26, 20);
  const fl = o.flash ?? 0; flash(fl * 0.6); if (o.boltK) bolt(o.boltSeed ?? 3, o.boltX ?? 1400, 120, 640, o.boltK);
  rain(t, 420, 0.25, 0.22, 60, '#9fb2cc', 2200); };

const SC = [
  [(u, t) => { // 0 コールドオープン：嵐の中の方舟 → 中の家族
    const L4 = off(0, 4), fl = [5.2, 13.6, 24.0].reduce((m, a) => Math.max(m, 1 - prog(u, a, a + 0.5) - (u < a ? 1 : 0)), 0);
    if (u < L4 - 0.4) { const z = lerp(0.82, 1.05, ease(prog(u, 0, L4))); cam(960, 560, z, () => { storm(u, t, { flash: fl, boltK: fl, boltSeed: Math.floor(u / 8) + 2, boltX: 1300 + Math.floor(u / 8) * 120 });
        if (u > off(0, 2) && u < off(0, 3) + 1) { const k = prog(u, off(0, 2), off(0, 3)); peak(460, 640 + k * 260, 220, -220, '#0a0e16', 4); peak(1500, 660 + k * 260, 180, -170, '#0a0e16', 9); }
        const ay = waterY(960, t, 700, 1.6) - 20; ark(960, ay + 10, 0.62, { col: '#141016', dk: '#07060a', lt: '#3a3040', rock: Math.sin(t * 0.9) * 0.05, rim: 0.35 + fl * 0.6, door: 1, lit: 0.6 });
        waves(t, 700, [['#0b1220', '#4a5f7e'], ['#0a1020', '#5a7090'], ['#070b16', '#6a82a6']], 1.6); rain(t + 9, 360, 0.35, 0.25, 70, '#b8c8de', 2500); });
      alpha(1 - prog(u, 0, 1.4), () => rect(0, 0, W, H, '#000')); }
    else { const k = fadeIn(u, L4 - 0.4, 0.6); alpha(k, () => { const rk = Math.sin(t * 0.9) * 0.03; cam(960, 560, 1.05 + (u - L4) * 0.01, () => {
        rect(-200, -200, W + 400, H + 400, '#120b07'); for (let i = 0; i < 9; i++) rect(-100 + i * 260, -200, 26, H + 400, '#1e130c'); for (let j = 0; j < 6; j++) rect(-200, 150 + j * 150, W + 400, 8, '#1a110a');
        const lx = 960 + Math.sin(t * 0.9) * 40; line([960, 0], [lx, 300], '#2a1a10', 3); glow(lx, 330, 700, 'rgba(255,150,60,0.55)', 1); ell(lx, 330, 16, 22, '#ffd28a'); glow(lx, 330, 90, 'rgba(255,230,160,0.9)', 1);
        FAM(820, 930, 1.1, INK, '#6a3a1a', { noah: { kneel: true }, wife: { kneel: true }, sons: i => ({ kneel: i !== 1 }) });
        for (let i = 0; i < 6; i++) { const ex = 200 + i * 300 + (i > 2 ? 300 : 0), ey = 600 + (i % 2) * 90; alpha(0.5 + 0.5 * Math.sin(t * 0.7 + i), () => { ell(ex, ey, 5, 3, '#ffcf70'); ell(ex + 22, ey, 5, 3, '#ffcf70'); }); } }, rk); }); }
  }],
  [(u, t) => { // 1 タイトル
    rect(0, 0, W, H, '#000'); alpha(0.5, () => rain(t, 200, 0.2, 0.2, 50, '#6a7a90', 1600)); glow(960, 520, 600, 'rgba(180,140,70,0.25)', fadeIn(u, 0.5, 2));
    alpha(fadeIn(u, 0.6, 1.6) * (1 - prog(u, G.dur - 1, G.dur)), () => { mtext('ノアの方舟', 960, 500, 170, '#e9d29a', { spacing: 30, blur: 30 }); mtext('創世記 6〜9章より', 960, 660, 42, '#b8a888', { spacing: 12 }); }); }],
  [(u, t) => { // 2 荒れた地上
    const L3 = off(2, 3), dk = prog(u, L3, L3 + 4); sky([[0, lerp(0, 1, dk) > 0.5 ? '#1a1418' : '#3a1a20'], [0.55, dk > 0.5 ? '#3a2a2a' : '#c05a2a'], [1, '#e8a050']]);
    glow(1500, 640, 700, 'rgba(255,150,60,0.6)', 1 - dk); clouds(11, 220, 400, '#2a1a22', 0.5 + dk * 0.5, 25, t, 28, 22);
    const px = lerp(0, -260, ease(prog(u, 0, 40))); cam(960 - px * 0.2, 540, 1.04, () => { ridge(780, 90, '#3a1c18', 2, 0.003); city(820, '#1a0e10', 4, 0.8, t);
      for (let i = 0; i < 3; i++) smoke(300 + i * 600, 640, 0.8, t + i * 2); });
    cam(960 - px, 540, 1.0, () => { rect(-400, 900, W + 800, 300, INK); const L2 = off(2, 2);
      if (u > L2 - 0.5) { const k = prog(u, L2, L2 + 1.2); fig(820, 920, 1.25, { col: INK, f: 1, armF: lerp(0.3, 1.6, k) }); { const c = S.c; c.save(); c.translate(930 + k * 60, 920); c.rotate(0.55 * ease(k)); fig(0, 0, 1.15, { col: INK, f: -1, armF: lerp(0.3, 2.4, k), armB: lerp(-0.2, -1.4, k) }); c.restore(); } }
      for (let i = 0; i < 6; i++) fig(1200 + i * 120, 920, 0.9 + hash(i) * 0.2, { col: INK, f: hash(i + 3) > 0.5 ? 1 : -1, cup: i % 2 === 0 }); });
    flash(dk > 0 && dk < 1 ? Math.max(0, 1 - Math.abs(u - L3 - 2.5) * 4) : 0); }],
  [(u, t) => { // 3 ノア（夕暮れの丘）
    sky([[0, '#2a3a6a'], [0.5, '#d9885a'], [1, '#f6cf86']]); glow(1400, 700, 520, 'rgba(255,200,110,0.9)', 1); ell(1400, 700, 80, 80, '#fff1c8'); clouds(21, 300, 300, '#a85a5a', 0.45, 15, t, 22, 22);
    const z = lerp(1.0, 1.12, ease(prog(u, 0, 30))); cam(900, 640, z, () => { ridge(820, 120, '#6a4a5a', 5, 0.002); ridge(900, 160, '#2a1a22', 8, 0.0025);
      tree(330, 900, 1.2, '#1a1014', t); tent(560, 905, 1.0, '#1a1014');
      const L2 = off(3, 2); fig(900, 900, 1.35, { col: INK, beard: true, staff: true, rim: '#ffcf80', rimDx: -4, f: 1 });
      alpha(fadeIn(u, L2, 1.2), () => { fig(760, 905, 1.2, { col: INK, veil: true, rim: '#ffcf80', rimDx: -3 }); [[620, 1.15], [680, 1.1], [540, 1.05]].forEach(([x, s], i) => fig(x, 905, s, { col: INK, f: 1, rim: '#ffcf80', rimDx: -3, beard: i === 0 })); });
      for (let i = 0; i < 4; i++) bird(1100 + i * 90 + (t * 30) % 300, 380 + Math.sin(i) * 40, 0.35, t * 6 + i, '#2a1a22'); });
    label('ノア', u, off(3, 1), off(3, 2) + 1, 250, 90); }],
  [(u, t) => { // 4 神の声と命令
    const L3 = off(4, 4), L5 = off(4, 6), L7 = off(4, 7), plan = u > L3 - 0.3 && u < L7 - 0.3;
    if (!plan) { sky([[0, '#03050c'], [0.6, '#0b1428'], [1, '#18223a']]); stars(160, 0.8, t, 760); const open = prog(u, off(4, 1) - 0.5, off(4, 1) + 2);
      clouds(31, 250 - open * 60, 440, '#1a2238', 0.95, 12, t, 30, 24); glow(1060, 150, 520, 'rgba(255,225,160,0.55)', open); godRays(1060, 120, open * 0.9, 'rgba(255,232,170,0.55)', 9, 0.7, 1100, t);
      cam(960, 600, lerp(1.0, 1.08, ease(prog(u, 0, 60))), () => { ridge(900, 140, '#0a0c14', 12, 0.002); fig(880, 905, 1.35, { col: INK, beard: true, kneel: u > off(4, 1), rim: '#ffe2a0', rimDx: 4, rimA: open, f: 1 }); }); }
    else { const k = prog(u, L3 - 0.3, L3 + 0.5); alpha(k, () => { rect(0, 0, W, H, '#0e1420'); const c = S.c; c.save(); c.globalAlpha = 0.12; for (let x = 0; x < W; x += 60) line([x, 0], [x, H], '#7a9ac8', 1); for (let y = 0; y < H; y += 60) line([0, y], [W, y], '#7a9ac8', 1); c.restore();
        const dk = prog(u, L3, L3 + 4); c.save(); c.globalAlpha = 0.95; c.setLineDash([2000]); c.lineDashOffset = 2000 * (1 - dk);
        poly([[360, 640], [1560, 640], [1500, 760], [420, 760]], null, { stroke: '#f0d38a', w: 4 }); poly([[440, 640], [1480, 640], [1480, 560], [440, 560]], null, { stroke: '#f0d38a', w: 4 }); poly([[400, 560], [1520, 560], [1420, 510], [500, 510]], null, { stroke: '#f0d38a', w: 4 }); c.restore();
        alpha(prog(u, L3 + 1.5, L3 + 2.5), () => { line([360, 820], [1560, 820], '#f0d38a', 3); mtext('長さ 300アンマ（約135m）', 960, 870, 46, '#f0d38a'); line([1620, 510], [1620, 760], '#f0d38a', 3); mtext('高さ 30（約13m）', 1700, 470, 36, '#f0d38a'); mtext('幅 50アンマ（約22m）', 960, 440, 36, '#f0d38a'); });
        const L4 = off(4, 5); if (u > L4 - 0.2) { alpha(prog(u, L4, L4 + 0.8), () => { rect(0, 0, W, H, 'rgba(14,20,32,0.82)'); const sx = 1200 / 135;
            poly([[360, 520], [360 + 135 * sx, 520], [360 + 135 * sx, 640], [360, 640]], 'rgba(240,211,138,0.2)', { stroke: '#f0d38a', w: 4 }); mtext('方舟 約135m', 960, 580, 52, '#f0d38a');
            poly([[360, 700], [360 + 105 * sx, 700], [360 + 105 * sx, 800], [360, 800]], 'rgba(120,200,120,0.25)', { stroke: '#8fd08f', w: 4 }); mtext('サッカー場 約105m', 360 + 52 * sx, 750, 46, '#8fd08f');
            fig(1500, 640, 0.18, { col: '#f0d38a' }); mtext('人', 1500, 680, 28, '#f0d38a'); }); } }); }
    label('ゴフェルの木で 箱舟を造りなさい', u, off(4, 3), off(4, 3) + 6.5, 230, 46); }],
  [(u, t) => { // 5 方舟づくり
    const k = ease(prog(u, 0, off(5, 4))); sky([[0, '#4a86c8'], [0.6, '#a8d0ea'], [1, '#e8eedc']]); ell(1600, 200, 60, 60, '#fff8d8'); glow(1600, 200, 300, 'rgba(255,250,210,0.6)', 1);
    const L4 = off(5, 4), town = u > L4 - 0.4;
    if (!town) cam(960, 600, lerp(1.06, 1.0, ease(prog(u, 0, L4))), () => { ridge(760, 120, '#8aa070', 3, 0.002); ridge(900, 80, '#5a6a3a', 6, 0.003); rect(-200, 880, W + 400, 400, '#4a5a30');
        ark(1000, 900, 0.95, { build: lerp(0.08, 0.98, k), col: '#7a4e2a', dk: '#3a2414', scaffold: true });
        fig(420, 910, 1.15, { col: '#2a1c14', beard: true, hammer: true }); fig(1560, 910, 1.1, { col: '#2a1c14', f: -1, hammer: true }); fig(560, 910, 1.08, { col: '#2a1c14', f: 1, beard: true, armF: 1.2 });
        for (let i = 0; i < 3; i++) rect(180 + i * 40, 880 - i * 18, 160, 16, '#6a4424'); });
    else alpha(fadeIn(u, L4 - 0.4, 0.6), () => cam(960, 600, 1.02 + (u - L4) * 0.004, () => { ridge(820, 160, '#7a9a60', 3, 0.002); rect(-200, 900, W + 400, 400, '#4a5a30');
        ark(1550, 520, 0.32, { build: 0.95, col: '#6a4424', dk: '#3a2414' }); peak(1550, 560, 380, -60, '#6a8a50', 2);
        for (let i = 0; i < 3; i++) rect(240 + i * 420, 860, 300, 20, '#5a3a20');
        for (let i = 0; i < 12; i++) fig(220 + i * 115, 920, 0.95 + hash(i) * 0.15, { col: '#1e1612', f: i % 2 ? 1 : -1, cup: i % 3 === 0, armF: i % 3 === 1 ? 1.4 + Math.sin(t * 3 + i) * 0.3 : 0.35, veil: i % 4 === 2 }); })); }],
  [(u, t) => { // 6 動物たち
    sky([[0, '#3a4a7a'], [0.55, '#e09a5a'], [1, '#f2c27a']]); glow(300, 700, 600, 'rgba(255,190,100,0.8)', 1); clouds(41, 260, 300, '#a86a6a', 0.4, 10, t, 22, 22);
    cam(960, 600, lerp(1.0, 1.08, ease(prog(u, 0, 36))), () => { ridge(800, 90, '#6a4a4a', 7, 0.002); rect(-200, 860, W + 400, 400, '#2a1a1a');
      ark(1380, 880, 0.78, { col: '#1a1012', dk: '#0a0608', ramp: 1, door: 0 });
      const T = ['elephant', 'elephant', 'giraffe', 'giraffe', 'camel', 'camel', 'lion', 'lion', 'horse', 'horse', 'deer', 'deer', 'bear', 'bear', 'sheep', 'sheep'];
      T.forEach((ty, i) => { const st = 1.2 + i * 1.5, p = (u - st) * 70; const x = -300 + p, sc = ty === 'sheep' ? 1.0 : ty === 'elephant' ? 0.75 : 0.8;
        if (x < -400 || x > 1250) return; const yy = 900 + (i % 2) * 18; beast(ty, x - (i % 2) * 60, yy, sc, { col: '#120a0c', ph: u * 5 + i }); });
      fig(1080, 870, 1.0, { col: '#120a0c', beard: true, staff: true, f: -1, rim: '#ffcf80' }); fig(1000, 872, 0.95, { col: '#120a0c', veil: true, f: -1, rim: '#ffcf80' });
      for (let i = 0; i < 14; i++) bird(-200 + ((u * 120 + i * 140) % 1500), 320 + Math.sin(i * 2.3) * 120, 0.28, t * 8 + i, '#2a1a1a'); }); }],
  [(u, t) => { // 7 扉が閉ざされる → 7日後 → 空が暗く
    const L1 = off(7, 1), L2 = off(7, 2), L3 = off(7, 3), dk = prog(u, L3 - 0.5, L3 + 3);
    sky([[0, dk > 0.5 ? '#151a26' : '#5a6a8a'], [1, dk > 0.5 ? '#2a3040' : '#c9a07a']]); clouds(51, 220, 500, '#20263a', 0.3 + dk * 0.7, 30 + dk * 30, t, 30, 24);
    const door = ease(prog(u, L1 + 4.5, L1 + 7.5)); cam(1100, 700, lerp(1.4, 1.2, ease(prog(u, 0, 20))), () => { ridge(820, 60, '#2a2a30', 7, 0.002); rect(-200, 860, W + 400, 400, '#141218');
      ark(1380, 880, 0.78, { col: '#2a1c16', dk: '#0e0a08', ramp: 1 - prog(u, L1 + 8, L1 + 9), door, lit: prog(u, L1 + 7.5, L1 + 9) * 0.8 }); });
    if (u > L1 + 7.4 && u < L1 + 7.9) flash(0.3, '#ffffff');
    label('七日後', u, L2 - 0.1, L3 + 2.2, 500, 100); if (dk > 0.6) rain(t, Math.floor(120 * dk), 0.2, 0.2, 40); }],
  [(u, t) => { // 8 大洪水
    const L1 = off(8, 1), L2 = off(8, 2), L3 = off(8, 3); const fl = [1.2, 9.5, 17.0, 26.0].reduce((m, a) => Math.max(m, u > a ? 1 - prog(u, a, a + 0.45) : 0), 0);
    if (u < L2 - 0.3) { storm(u, t, { flash: fl, boltK: fl, boltSeed: Math.floor(u / 6), boltX: 500 + Math.floor(u / 6) * 300 });
      cam(960, 560, 1.0, () => { ridge(760, 80, '#0c1018', 3, 0.002); city(880, '#0a0c12', 9, 0.3, t, 0.9); const lv = lerp(1000, 820, ease(prog(u, L1, L2)));
        for (let i = 0; i < 7; i++) { const gx = 140 + i * 280, gk = prog(u, 0.6 + i * 0.4, 1.4 + i * 0.4), gh = 380 * gk * (0.8 + 0.2 * Math.sin(t * 6 + i)); if (gk > 0) { const c = S.c; c.save(); c.filter = 'blur(5px)'; const g = c.createLinearGradient(0, 1000, 0, 1000 - gh); g.addColorStop(0, 'rgba(120,150,180,0.7)'); g.addColorStop(1, 'rgba(225,238,250,0.95)'); const sw = Math.sin(t * 11 + i) * 10; poly([[gx - 14, 1000], [gx - 40 + sw, 1000 - gh], [gx + sw, 1000 - gh - 30], [gx + 40 + sw, 1000 - gh], [gx + 14, 1000]], g); c.filter = 'blur(12px)'; for (let q = 0; q < 8; q++) { const a2 = (t * 1.1 + q / 8) % 1, dir = q % 2 ? 1 : -1; c.globalAlpha = 0.7 * (1 - a2); ell(gx + sw + dir * (20 + a2 * 160), 1000 - gh - 20 + a2 * a2 * 300 - a2 * 80, 26 + a2 * 24, 18 + a2 * 16, '#e6f0fa'); } c.restore(); } }
        waves(t, lv, [['#101a2a', '#5a6f8e'], ['#0b1322', '#6a809e']], 1.1); rain(t + 5, 500, 0.35, 0.22, 70, '#b8c8de', 2600); }); }
    else { storm(u, t, { flash: fl * 0.6 }); const lv = lerp(820, 600, ease(prog(u, L2, L3 + 9))); cam(960, 560, lerp(1.0, 0.92, ease(prog(u, L2, L3 + 10))), () => {
        peak(1500, 560, 330, -360, '#0b0f16', 3); peak(380, 620, 260, -260, '#0b0f16', 7); peak(960, 680, 220, -160, '#0a0d14', 5);
        const ay = waterY(1000, t, lv, 1.3) - 10 - (1 - prog(u, L2, L2 + 3)) * -80; ark(980, ay + 8, 0.42, { col: '#141016', dk: '#07060a', rock: Math.sin(t * 0.8) * 0.06, rim: 0.3 + fl * 0.5, door: 1, lit: 0.6 });
        waves(t, lv, [['#0b1220', '#4a5f7e'], ['#0a1020', '#5a7090'], ['#070b16', '#6a82a6']], 1.3); rain(t + 5, 500, 0.35, 0.22, 70, '#b8c8de', 2600); }); }
    label('四十日 四十夜', u, L1, L1 + 6, 240, 64); }],
  [(u, t) => { // 9 方舟の中（150日）
    const rk = Math.sin(t * 0.7) * 0.025; cam(960, 560, 1.06, () => { rect(-200, -200, W + 400, H + 400, '#120b07'); for (let i = 0; i < 9; i++) rect(-100 + i * 260, -200, 26, H + 400, '#1e130c'); for (let j = 0; j < 6; j++) rect(-200, 150 + j * 150, W + 400, 8, '#1a110a');
      const lx = 700 + Math.sin(t * 0.7) * 50; line([700, 0], [lx, 280], '#2a1a10', 3); glow(lx, 310, 760, 'rgba(255,150,60,0.55)', 1); ell(lx, 310, 16, 22, '#ffd28a'); glow(lx, 310, 90, 'rgba(255,230,160,0.9)', 1);
      FAM(760, 930, 1.12, INK, '#6a3a1a', { noah: { kneel: true }, wife: { kneel: true, f: 1 }, sons: i => ({ kneel: true }) });
      beast('sheep', 1450, 930, 1.2, { col: INK }); beast('horse', 1700, 930, 1.1, { col: INK, f: -1 });
      const L4 = off(9, 4), n = Math.floor(150 * ease(prog(u, L4, L4 + 5))); for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), r = i % 5, x = 1180 + (g % 15) * 44, y = 240 + Math.floor(g / 15) * 50; line(r === 4 ? [x - 4, y + 34] : [x + r * 7, y], r === 4 ? [x + 34, y] : [x + r * 7, y + 36], '#c8a070', 2.5); } }, rk);
    label('百五十日', u, off(9, 4), 99, 860, 70); }],
  [(u, t) => { // 10 水が引く・アララト
    const k = ease(prog(u, 0, 22)); sky([[0, '#2a3a6a'], [0.55, '#b8a0b0'], [1, '#f2d6b0']]); glow(1500, 700, 500, 'rgba(255,220,170,0.7)', 1);
    for (let i = 0; i < 6; i++) { const yy = 260 + i * 70, xx = ((t * 260 + i * 400) % 2400) - 300; alpha(0.25, () => line([xx, yy], [xx + 260, yy - 6], '#ffffff', 3)); }
    cam(960, 600, lerp(1.06, 1.0, k), () => { const lv = lerp(700, 860, k); peak(960, 700, 360, 300, '#3a3040', 6); peak(300, lv + 10 + 160 * (1 - prog(u, off(10, 2), off(10, 2) + 6)), 200, -150, '#4a3a48', 2); peak(1650, lv + 20 + 160 * (1 - prog(u, off(10, 2) + 1, off(10, 2) + 7)), 220, -140, '#4a3a48', 8);
      ark(960, 455, 0.42, { col: '#2a1c18', dk: '#140c0a', door: 1 }); waves(t * 0.5, lv, [['#4a5a7a', '#c8c0d0'], ['#3a4a6a', '#d8d0e0']], 0.4); });
    label('アララトの山', u, off(10, 1) + 3, off(10, 2) + 1, 880, 60); }],
  [(u, t) => { // 11 カラスと鳩
    const L1 = off(11, 1), L2 = off(11, 2), L3 = off(11, 3), L5 = off(11, 5), eve = u > L3 - 0.5 && u < L5 - 0.5;
    if (!eve) { sky([[0, '#4a6a9a'], [0.6, '#c8d4e0'], [1, '#eef0e8']]); glow(1500, 260, 400, 'rgba(255,255,230,0.6)', 1); clouds(61, 300, 260, '#ffffff', 0.4, 18, t, 20, 22);
      cam(800, 640, 1.0, () => { ark(820, 980, 1.25, { col: '#4a3020', dk: '#24160c', door: 1 }); rect(300, 640, 120, 90, '#0c0806');
        if (u < L1 - 0.3) { const p = prog(u, 1.0, 11); bird(360 + p * 1500, 680 - Math.sin(p * 9) * 160 - p * 200, 0.7, t * 9, '#0a0a0c'); }
        else if (u < L2 - 0.3) { const p = prog(u, L1, L2 - 0.5); const x = 360 + Math.sin(p * Math.PI) * 1000, y = 680 - Math.sin(p * Math.PI) * 380; bird(x, y, 0.6, t * 9, '#ffffff', p < 0.5 ? 1 : -1); }
        else if (u < L3) { label('七日後', u, L2, L3 - 0.4, 240, 64); }
        else { const p = prog(u, L5, L5 + 5); bird(360 + p * 1500, 680 - p * 420, 0.6, t * 9, '#ffffff'); } }); }
    else { sky([[0, '#3a2a5a'], [0.55, '#e0805a'], [1, '#f6c27a']]); glow(1400, 760, 600, 'rgba(255,180,100,0.8)', 1); ell(1400, 760, 90, 90, '#ffe0a8');
      cam(960, 600, lerp(1.0, 1.15, ease(prog(u, L3, L5))), () => { const p = ease(prog(u, L3 + 0.5, L3 + 5)); rect(-200, 700, W + 400, 600, '#1a0e0c'); rect(200, 400, 40, 700, '#2a1810'); rect(700, 400, 40, 700, '#2a1810'); rect(200, 400, 540, 40, '#2a1810');
        const hx = 560, hy = 640; fig(380, 1000, 1.7, { col: '#0e0808', beard: true, armF: 1.6, f: 1, rim: '#ffb070', rimDx: 5 });
        const bx = lerp(1500, hx + 20, p), by = lerp(300, hy - 10, p); bird(bx, by, 1.0, p < 1 ? t * 9 : 0.6, '#f6f0e6', -1); leaf(bx - 70, by + 6, 1.4, 3.3); }); }
  }],
  [(u, t) => { // 12 地に降りる・祭壇
    sky([[0, '#6a8ac0'], [0.6, '#d8e0e0'], [1, '#e8ead0']]); glow(1500, 300, 420, 'rgba(255,250,220,0.6)', 1);
    cam(960, 600, lerp(1.0, 1.06, ease(prog(u, 0, 20))), () => { peak(1400, 560, 520, -300, '#6a6a7a', 4); ark(1400, 270, 0.3, { col: '#3a2a22', dk: '#1a120c', door: 0 }); ridge(860, 100, '#6a8a4a', 3, 0.002); rect(-200, 900, W + 400, 400, '#3a5a2a');
      const L1 = off(12, 1); const wk = prog(u, 0, L1); const fire = prog(u, L1 + 1, L1 + 3); altar(700, 910, 1.0, '#4a4a48', fire, t); smoke(700, 760, fire, t);
      fig(lerp(1200, 880, wk), 920, 1.2, { col: '#1a1410', beard: true, staff: wk < 1, kneel: wk >= 1, armUp: wk >= 1 ? prog(u, L1 + 2, L1 + 4) * 0.8 : 0, f: -1, walk: wk < 1 ? u * 5 : null });
      [[1000, 0.95], [1100, 1.0], [1180, 0.98], [1260, 0.95]].forEach(([x, s], i) => fig(lerp(x + 320, x, wk), 925, s, { col: '#1a1410', f: -1, veil: i === 0, walk: wk < 1 ? u * 5 + i : null }));
      for (let i = 0; i < 6; i++) beast(i % 2 ? 'deer' : 'sheep', 1500 + i * 70 + u * 20, 940 + (i % 2) * 14, 0.6, { col: '#2a3a1a', ph: u * 4 + i }); }); }],
  [(u, t) => { // 13 虹の約束
    const k = ease(prog(u, off(13, 1) - 2, off(13, 2) + 3)); sky([[0, '#3a5a8a'], [0.6, '#a8c0d8'], [1, '#e6e8e0']]); clouds(71, 220, 400, '#5a6a80', 0.6 * (1 - k * 0.6), 8, t, 26, 24);
    godRays(1300, 80, 0.6 + 0.3 * k, 'rgba(255,245,210,0.5)', 8, 0.8, 1200, t); rainbow(960, 900, 820, k, 0.5);
    cam(960, 600, lerp(1.0, 0.94, ease(prog(u, 0, 26))), () => { ridge(860, 120, '#4a6a4a', 9, 0.002); ridge(940, 70, '#1e2a1a', 3, 0.003); FAM(900, 950, 0.7, '#0e120c', '#ffffff', {}); }); }],
  [(u, t) => { // 14 解説
    sky([[0, '#e9dcc0'], [1, '#d6c4a0']]); const c = S.c; c.save(); c.globalAlpha = 0.12; for (let i = 0; i < 40; i++) ell(hash(i) * W, hash(i * 3) * H, 80 + hash(i * 5) * 160, 40 + hash(i * 7) * 60, '#8a6a3a'); c.restore();
    mtext('物語の背景', 960, 200, 60, '#5a3a1a', { shadow: false, spacing: 10 }); line([760, 240], [1160, 240], '#8a6a3a', 2);
    const L1 = off(14, 1), L2 = off(14, 2), L3 = off(14, 3), L4 = off(14, 4), L5 = off(14, 5); const show = (a, b) => Math.min(fadeIn(u, a, 0.6), 1 - prog(u, b - 0.6, b));
    alpha(show(L1, L2), () => { mtext('一　箱舟の形', 960, 330, 50, '#3a2412', { shadow: false }); const bars = [['長さ', 30, '#8a5a2a'], ['幅', 5, '#a87a4a'], ['高さ', 3, '#c89a6a']];
      bars.forEach(([s, v, col], i) => { const w = v * 36 * ease(prog(u, L1 + 1 + i * 0.6, L1 + 2 + i * 0.6)); rect(500, 440 + i * 110, w, 70, col); mtext(s, 440, 475 + i * 110, 40, '#3a2412', { shadow: false }); mtext(`${v}`, 520 + w + 30, 475 + i * 110, 40, '#3a2412', { shadow: false, align: 'left' }); });
      mtext('細長く 波に強い形', 960, 820, 46, '#7a2a1a', { shadow: false, a: prog(u, L1 + 6, L1 + 7) }); });
    alpha(show(L2, L4), () => { mtext('二　ほかの洪水物語', 960, 330, 50, '#3a2412', { shadow: false }); poly([[620, 420], [1300, 400], [1320, 820], [600, 840]], '#b8946a', { stroke: '#6a4a2a', w: 4 });
      for (let r = 0; r < 8; r++) for (let q = 0; q < 14; q++) { const x = 660 + q * 44 + (r % 2) * 10, y = 460 + r * 44; poly([[x, y], [x + 18, y + 8], [x, y + 16]], '#6a4a2a'); line([x + 18, y + 8], [x + 30, y + 8], '#6a4a2a', 3); }
      alpha(prog(u, L2 + 3, L2 + 4), () => { rect(560, 870, 800, 64, 'rgba(90,58,26,0.9)'); mtext('ギルガメシュ叙事詩（古代メソポタミア）', 960, 902, 38, '#f3ead2', { shadow: false }); });
      alpha(prog(u, L2 + 9, L2 + 10), () => { for (let i = 0; i < 3; i++) bird(1480 + i * 120, 520 + i * 60, 0.45, t * 8 + i, '#3a2412'); }); });
    alpha(show(L4, 999), () => { mtext('三　裁きのあとの約束', 960, 330, 50, '#3a2412', { shadow: false }); const k = ease(prog(u, L4 + 2, L4 + 7));
      alpha(1 - k * 0.6, () => { mtext('洪水', 620, 560, 90, '#3a3a4a', { shadow: false }); }); mtext('→', 960, 560, 90, '#8a6a3a', { shadow: false, a: k });
      alpha(k, () => { mtext('約束', 1300, 560, 110, '#7a2a1a', { shadow: false }); }); const rc = S.c; rc.save(); rc.globalCompositeOperation = 'multiply'; rc.restore();
      if (u > L5) { const kk = ease(prog(u, L5, L5 + 3)); const cols = ['#e2483d', '#f08a3a', '#f3d24a', '#5ab85a', '#4a8ad8', '#8a4ab8']; cols.forEach((col, i) => { const c2 = S.c; c2.save(); c2.globalAlpha = 0.6; c2.beginPath(); c2.arc(960, 900, 260 - i * 18, Math.PI, Math.PI + Math.PI * kk); c2.lineWidth = 16; c2.strokeStyle = col; c2.stroke(); c2.restore(); }); } }); }],
  [(u, t) => { // 15 次回予告
    sky([[0, '#1a1420'], [0.6, '#8a4a3a'], [1, '#e0a060']]); glow(960, 860, 700, 'rgba(255,170,90,0.6)', 1);
    cam(960, 600, lerp(1.0, 1.08, ease(prog(u, 0, 14))), () => { ridge(880, 50, '#1a0e10', 2, 0.002); const T = '#120a0c'; for (let k = 0; k < 7; k++) { const w = 520 - k * 64; rect(960 - w / 2, 880 - (k + 1) * 92, w, 94, T); for (let q = 0; q < 6; q++) rect(960 - w / 2 + 20 + q * (w - 40) / 6, 880 - (k + 1) * 92 + 30, 14, 26, '#3a1c18'); }
      rect(940, 880 - 7 * 92 - 120, 40, 120, T); for (let i = 0; i < 8; i++) fig(500 + i * 40 + (i > 3 ? 700 : 0), 890, 0.6, { col: T }); });
    alpha(fadeIn(u, 1.0, 1.0), () => { mtext('次回', 960, 260, 56, '#e9d29a', { spacing: 10 }); mtext('バベルの塔', 960, 360, 110, '#f3ead2', { spacing: 20, blur: 24 }); });
    alpha(prog(u, G.dur - 1.2, G.dur), () => rect(0, 0, W, H, '#000')); }],
];
const G = { dur: 0 };
const MIN = [26, 8, 27, 21, 44, 27, 24, 16, 26, 20, 16, 32, 14, 21, 50, 11];
const TAIL = [2.5, 0, 2.0, 2.5, 2.0, 2.0, 3.0, 3.5, 4.0, 2.5, 2.0, 3.0, 4.0, 5.0, 2.5, 2.5];
const ND = SC.map((s, i) => Math.max(MIN[i], ...NARR.filter(n => n.scene === i).map(n => n.off + n.dur + TAIL[i])));
const ST = []; { let s = 0; for (const d of ND) { ST.push(s); s += d; } ST.push(s); }
fs.writeFileSync(new URL('./audio/timing.json', import.meta.url), JSON.stringify({ ND, ST }));
const NAME = { 13: ['', '#f0d38a'], 53: ['ノア', '#e8d8b8'], 16: ['妻', '#e8c8c8'], 52: ['セム', '#c8d8e8'], 21: ['町の男', '#ccc'] };
function chunks(s, M = 34) { const sent = s.match(/[^。！？]+[。！？」]*|[^。！？]+$/g) || [s]; const out = []; let cur = '';
  const pieces = x => { if (x.length <= M) return [x]; const ps = x.match(/[^、…]+[、…]*/g) || [x]; const r = []; let c2 = ''; for (const p of ps) { if ((c2 + p).length > M && c2) { r.push(c2); c2 = ''; } c2 += p; } if (c2) r.push(c2); return r; };
  for (const x of sent.flatMap(pieces)) { if ((cur + x).length > M && cur) { out.push(cur); cur = ''; } cur += x; } if (cur) out.push(cur); return out; }
function caption(t) { const n = NARR.find(n => { if (n.scene === 1) return false; const s = ST[n.scene] + n.off; return t >= s - 0.05 && t <= s + n.dur + 0.2; }); if (!n) return;
  const ch = chunks(n.text), tot = ch.reduce((a, x) => a + x.length, 0); let acc = 0, s = ch[0]; const p = (t - ST[n.scene] - n.off) / n.dur * tot; for (const x of ch) { if (p >= acc) s = x; acc += x.length; }
  const [nm, col] = NAME[n.spk] || ['', '#f3ead2']; const god = n.spk === 13; const y = H - BAR / 2;
  if (nm) mtext(nm, W / 2, y - 46, 28, col, { spacing: 4 }); mtext(n.spk === 31 ? s : `「${s}」`.replace('「」', ''), W / 2, y + 4, 44, god ? '#f0d38a' : '#f3ead2', { blur: 6 }); }
function frame(t) { let i = 0; while (i + 1 < SC.length && t >= ST[i + 1]) i++; S.t = t; G.dur = ND[i];
  cx.save(); cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H); SC[i][0](t - ST[i], t); cx.restore();
  for (const b of ST.slice(1, -1)) { const d = Math.abs(t - b); if (d < 0.45) { cx.fillStyle = `rgba(0,0,0,${1 - d / 0.45})`; cx.fillRect(0, 0, W, H); } }
  finish(t, BAR); if (!process.env.NOCAP) caption(t); if (t < 0.3) { cx.fillStyle = '#000'; cx.fillRect(0, 0, W, H); } }
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), cv.toBuffer('image/png')); }
else if (a[2] === 'dur') console.log(ST.map(x => x.toFixed(1)).join(' '));
else if (a[2] === 'frames') { const A = a[3] ? +a[3] : 0, B = a[4] ? +a[4] : ST.at(-1); for (let k = Math.round(A * FPS); k < Math.round(B * FPS); k++) { frame(k / FPS); const b = Buffer.from(cv.data()); let o = 0; while (o < b.length) { try { o += fs.writeSync(1, b, o, b.length - o); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
else if (a[2] === 'thumb') { S.t = 3; cx.save(); storm(3, 3, { flash: 0.4, boltK: 1, boltSeed: 5, boltX: 1500 }); cam(960, 560, 1.0, () => { waves(3.6, 700, [['#0d1626', '#4a5f7e']], 1.6); ark(860, 800, 0.85, { col: '#141016', dk: '#07060a', rock: -0.05, rim: 0.9, door: 1, lit: 0.9 }); waves(3, 790, [['#0a1020', '#7a92b6'], ['#070b16', '#8aa2c6']], 1.5); rain(5, 400, 0.4, 0.22, 70, '#c8d6ea', 2500); });
  const v = cx.createLinearGradient(0, 0, 0, H); v.addColorStop(0, 'rgba(0,0,0,0.55)'); v.addColorStop(0.45, 'rgba(0,0,0,0)'); cx.fillStyle = v; cx.fillRect(0, 0, W, H);
  mtext('ノアの方舟', 960, 210, 190, '#f3d78a', { spacing: 24, blur: 30 }); mtext('40日、雨は止まなかった', 960, 400, 72, '#ffffff', { spacing: 6 }); cx.restore();
  const o = createCanvas(1280, 720); o.getContext('2d').drawImage(cv, 0, 0, 1280, 720); fs.writeFileSync(new URL('./out/thumb.png', import.meta.url), o.toBuffer('image/png')); }
