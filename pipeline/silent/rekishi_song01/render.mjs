// 歌でおぼえる年号ソング（縦 1080x1920）
import fs from 'node:fs';
import { createCanvas, text } from '../../moshimo/flat.mjs';
const W = 1080, H = 1920, FPS = 30;
const S = JSON.parse(fs.readFileSync(new URL('./audio/score.json', import.meta.url)));
const E8 = S.E, BEAT = E8 * 2;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), pr = (t, a, b) => cl((t - a) / (b - a));
const eo = t => 1 - Math.pow(1 - cl(t), 3), eb = t => { t = cl(t); const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const ERA_COL = { '奈良時代': '#e07a5f', '平安時代': '#c77dff', '鎌倉時代': '#3a86ff', '室町時代': '#2a9d8f', '戦国時代': '#e63946', '江戸時代': '#f4a261', '明治時代': '#8d99ae' };
const c = createCanvas(W, H), x = c.getContext('2d');
function rr(X, Y, w, h, r, fill, stroke, lw = 6) { x.beginPath(); x.roundRect(X, Y, w, h, r); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.lineWidth = lw; x.strokeStyle = stroke; x.stroke(); } }
function board(t) {
  x.fillStyle = '#7a4e2c'; x.fillRect(0, 0, W, H);
  const g = x.createRadialGradient(W / 2, 800, 100, W / 2, 900, 1200); g.addColorStop(0, '#2f5a46'); g.addColorStop(1, '#1b3328'); x.fillStyle = g; x.fillRect(24, 24, W - 48, H - 48);
  x.globalAlpha = 0.05; x.strokeStyle = '#fff'; x.lineWidth = 2; for (let i = 0; i < 40; i++) { const yy = (i * 97) % H, xx = (i * 211) % W; x.beginPath(); x.moveTo(xx, yy); x.lineTo(xx + 160, yy + 14); x.stroke(); } x.globalAlpha = 1;
}
// ---- icons (simple chalk-ish drawings) ----
function L(a, b, col = '#fff', w = 8) { x.beginPath(); x.moveTo(...a); x.lineTo(...b); x.strokeStyle = col; x.lineWidth = w; x.lineCap = 'round'; x.stroke(); }
function poly(p, fill, st = '#1b1b1b', w = 6) { x.beginPath(); p.forEach((q, i) => i ? x.lineTo(...q) : x.moveTo(...q)); x.closePath(); if (fill) { x.fillStyle = fill; x.fill(); } if (st) { x.strokeStyle = st; x.lineWidth = w; x.lineJoin = 'round'; x.stroke(); } }
const ICON = {
  '平城京': () => { poly([[-260, 40], [260, 40], [260, 70], [-260, 70]], '#d9483b'); poly([[-300, -10], [300, -10], [240, -60], [-240, -60]], '#555'); poly([[-200, -60], [200, -60], [150, -110], [-150, -110]], '#555'); for (const xx of [-200, -100, 0, 100, 200]) poly([[xx - 14, -10], [xx + 14, -10], [xx + 14, 40], [xx - 14, 40]], '#d9483b'); for (let i = -3; i <= 3; i++) L([i * 90, 110], [i * 90, 230], '#e8e1c8', 5); for (let j = 0; j < 3; j++) L([-300, 120 + j * 55], [300, 120 + j * 55], '#e8e1c8', 5); },
  '平安京': () => { ICON['平城京'](); x.save(); x.translate(230, -150); poly([[0, 0], [30, -20], [70, -10], [40, 10]], '#9acd32'); x.restore(); text(x, 'ホーホケキョ', 160, -200, { size: 46, color: '#c9f27a', ow: 8 }); },
  '鎌倉幕府': () => { poly([[-170, 60], [170, 60], [140, -40], [0, -90], [-140, -40]], '#3b4a6b'); poly([[-60, -60], [-170, -210], [-120, -60]], '#f2c94c'); poly([[60, -60], [170, -210], [120, -60]], '#f2c94c'); poly([[-230, 60], [230, 60], [200, 130], [-200, 130]], '#3b4a6b'); x.beginPath(); x.arc(0, -30, 26, 0, 7); x.fillStyle = '#f2c94c'; x.fill(); },
  '応仁の乱': () => { for (const [dx, col, r] of [[-150, '#e63946', -0.25], [150, '#2a6fdb', 0.25]]) { x.save(); x.translate(dx, 120); x.rotate(r); L([0, 0], [0, -330], '#c8a26a', 12); poly([[0, -330], [150 * Math.sign(dx) * -1, -300], [150 * Math.sign(dx) * -1, -180], [0, -210]], col); x.restore(); } text(x, '東軍 vs 西軍', 0, 190, { size: 56, color: '#fff', ow: 10 }); },
  'キリスト教伝来': () => { poly([[-260, 40], [260, 40], [200, 130], [-200, 130]], '#8b5a2b'); for (const xx of [-120, 30, 160]) { L([xx, 40], [xx, -230], '#6b4423', 10); poly([[xx - 70, -200], [xx + 70, -200], [xx + 80, -60], [xx - 80, -60]], '#f4f1de'); } for (let i = 0; i < 5; i++) L([-320 + i * 160, 170], [-240 + i * 160, 150], '#7ec8e3', 8); },
  '江戸幕府': () => { poly([[-240, 160], [240, 160], [200, 60], [-200, 60]], '#9a9a9a'); poly([[-160, 60], [160, 60], [160, -20], [-160, -20]], '#f4f1de'); poly([[-210, -20], [210, -20], [140, -80], [-140, -80]], '#2e3a4f'); poly([[-110, -80], [110, -80], [110, -140], [-110, -140]], '#f4f1de'); poly([[-160, -140], [160, -140], [90, -200], [-90, -200]], '#2e3a4f'); poly([[-60, -200], [60, -200], [0, -250]], '#2e3a4f'); },
  '明治維新': () => { poly([[-260, 100], [120, 100], [120, -40], [-260, -40]], '#2b2d42'); poly([[120, 100], [260, 100], [260, -110], [120, -110]], '#2b2d42'); poly([[-200, -40], [-140, -40], [-150, -140], [-190, -140]], '#2b2d42'); for (const xx of [-200, -60, 80, 200]) { x.beginPath(); x.arc(xx, 120, 42, 0, 7); x.fillStyle = '#d90429'; x.fill(); x.lineWidth = 6; x.strokeStyle = '#111'; x.stroke(); } poly([[150, -80], [230, -80], [230, -10], [150, -10]], '#f2c94c'); },
};
function smoke(t, k) { for (let i = 0; i < 4; i++) { const u = ((t * 0.8 + i * 0.25) % 1); x.globalAlpha = (1 - u) * 0.6 * k; x.beginPath(); x.arc(-170 - u * 120, -160 - u * 200, 30 + u * 50, 0, 7); x.fillStyle = '#ddd'; x.fill(); } x.globalAlpha = 1; }
function karaoke(disp, mt, dmap, t, y, size, showDigits) {
  // build morae positions (spaces = line break candidates). Two lines max.
  const tokens = []; let mi = 0; for (const d of disp) { if (d === ' ') tokens.push(null); else tokens.push({ s: d, i: mi++ }); }
  const words = []; let cur = []; for (const tk of tokens) { if (tk === null) { words.push(cur); cur = []; } else cur.push(tk); } words.push(cur);
  x.font = `700 ${size}px ZenMaru`; const wW = w => w.reduce((a, tk) => a + x.measureText(tk.s).width, 0);
  const lines = []; let line = [], lw = 0, gap = size * 0.35;
  for (const w of words) { const ww = wW(w); if (line.length && lw + gap + ww > W - 120) { lines.push(line); line = []; lw = 0; } line.push(w); lw += (line.length > 1 ? gap : 0) + ww; } lines.push(line);
  lines.forEach((ln, li) => {
    const tot = ln.reduce((a, w, k) => a + wW(w) + (k ? gap : 0), 0); let xx = (W - tot) / 2; const yy = y + li * size * 1.75;
    ln.forEach((w, k) => { if (k) xx += gap; for (const tk of w) { const ww = x.measureText(tk.s).width, st = mt[tk.i] ?? 1e9; const on = t >= st; const pop = on ? eb(pr(t, st, st + 0.12)) : 1; const sc = on ? 1 + 0.25 * (1 - pr(t, st, st + 0.25)) : 1;
      x.save(); x.translate(xx + ww / 2, yy); x.scale(sc, sc); text(x, tk.s, 0, 0, { size, color: on ? '#ffe14d' : '#ffffff', outline: '#10221a', ow: 12, alpha: on ? 1 : 0.55 }); x.restore();
      const dg = dmap && dmap[String(tk.i)]; if (dg && showDigits && on) { const k2 = eb(pr(t, st, st + 0.18)); x.save(); x.translate(xx + ww / 2, yy - size * 0.95); x.scale(k2, k2); x.beginPath(); x.arc(0, 0, size * 0.42, 0, 7); x.fillStyle = '#e63946'; x.fill(); x.lineWidth = 5; x.strokeStyle = '#fff'; x.stroke(); text(x, dg, 0, 2, { size: size * 0.6, color: '#fff', ow: 0, outline: null }); x.restore(); }
      xx += ww; } });
  });
}
function header(t) {
  rr(24, 24, W - 48, 210, 0, '#10221a'); text(x, 'アニメでわかる 歴史の教科書', W / 2, 78, { size: 40, color: '#ffffff', ow: 0, outline: null });
  const p = 1 + 0.04 * Math.max(0, Math.cos(((t % BEAT) / BEAT) * Math.PI));
  x.save(); x.translate(W / 2, 160); x.scale(p, p); text(x, '♪ 歌でおぼえる 年号ソング ♪', 0, 0, { size: 70, color: '#ffe14d', outline: '#000', ow: 12 }); x.restore();
}
function timelineBar(t, upto) {
  const y0 = 1500, x0 = 110, x1 = W - 110; L([x0, y0], [x1, y0], '#e8e1c8', 6);
  S.verses.forEach((v, i) => { const xx = x0 + (x1 - x0) * i / (S.verses.length - 1); const on = t >= v.ys; x.beginPath(); x.arc(xx, y0, on ? 20 : 12, 0, 7); x.fillStyle = on ? (ERA_COL[v.era]) : '#556b5e'; x.fill(); x.lineWidth = 4; x.strokeStyle = '#fff'; x.stroke(); if (on) text(x, v.year, xx, y0 + 52, { size: 34, color: '#fff', ow: 6 }); });
}
function burst(t0, t, cx, cy, col = '#ffe14d') { const k = pr(t, t0, t0 + 0.3); if (k <= 0 || k >= 1) return; x.save(); x.globalAlpha = 1 - k; x.strokeStyle = col; x.lineWidth = 10; for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; const r0 = 60 + 160 * k, r1 = r0 + 70; L([cx + Math.cos(a) * r0, cy + Math.sin(a) * r0], [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1], col, 10); } x.restore(); }
function frame(t) {
  board(t); header(t);
  const beatK = Math.max(0, 1 - (t % BEAT) / BEAT * 2.5); // pulse
  const [b0, b1] = S.break;
  // which segment?
  const vi = S.verses.findIndex(v => t >= v.start && t < v.end);
  if (t < S.verses[0].start) { // intro
    karaoke(['ご', 'ろ', 'で', ' ', 'お', 'ぼ', 'え', 'る', ' ', 'ね', 'ん', 'ご', 'う', ' ', 'そ', 'ん', 'ぐ'], [...Array(14)].map((_, i) => i * E8), null, t, 1000, 92, false);
    const sc = 1 + 0.06 * beatK; x.save(); x.translate(W / 2, 600); x.scale(sc, sc); text(x, '710 → 1868', 0, 0, { size: 130, color: '#fff', outline: '#000', ow: 14 }); text(x, '年号7つを 一気に！', 0, 150, { size: 70, color: '#ffe14d', ow: 12 }); x.restore();
  } else if (vi >= 0) {
    const v = S.verses[vi], col = ERA_COL[v.era];
    rr(W / 2 - 190, 270, 380, 90, 45, col, '#fff', 5); text(x, v.era, W / 2, 316, { size: 54, color: '#fff', ow: 8 });
    const inY = t >= v.ys; const ik = eb(pr(t, v.start, v.start + 0.3));
    x.save(); x.translate(W / 2, 640); const s = (0.95 + 0.05 * beatK) * ik * (inY ? 0.75 : 1); x.scale(s, s); x.globalAlpha = inY ? 0.35 : 1; ICON[v.event](); if (v.event === '明治維新') smoke(t, 1); x.restore(); x.globalAlpha = 1;
    if (inY) { // big year digits one by one
      const ds = v.year.split(''); const fs2 = 250; x.font = `700 ${fs2}px ZenMaru`; const tw = ds.reduce((a, d) => a + x.measureText(d).width, 0); let xx = W / 2 - tw / 2 - 40;
      ds.forEach((d, i) => { const st = v.yt[Math.min(v.yt.length - 1, Math.round(i * v.yt.length / ds.length))]; const k = eb(pr(t, st, st + 0.15)); const w = x.measureText(d).width; if (k > 0) { x.save(); x.translate(xx + w / 2, 640); x.scale(k, k); text(x, d, 0, 0, { size: fs2, color: '#ffe14d', outline: '#000', ow: 18 }); x.restore(); } xx += w; });
      if (t >= v.yt[v.yt.length - 1]) text(x, '年', xx + 60, 680, { size: 110, color: '#fff', ow: 12 });
      burst(v.ys, t, W / 2, 640);
    }
    karaoke(v.disp, v.mt, v.dmap, t, 1000, 84, true);
    const ek = eb(pr(t, v.mt[v.mt.length - 4] ?? v.start, (v.mt[v.mt.length - 4] ?? v.start) + 0.25));
    if (ek > 0) { x.save(); x.translate(W / 2, 1330); x.scale(ek, ek); x.font = '700 100px ZenMaru'; const tw = x.measureText(v.event).width; rr(-tw / 2 - 40, -75, tw + 80, 150, 20, '#fff8e8', '#e63946', 10); text(x, v.event, 0, 4, { size: 100, color: '#c1121f', outline: null, ow: 0 }); x.restore(); }
  } else if (t >= S.papa.start && t < b0 + 0.01) { // papa verse
    const p = S.papa; rr(W / 2 - 240, 270, 480, 90, 45, '#555', '#fff', 5); text(x, 'パパの時代は…', W / 2, 316, { size: 54, color: '#fff', ow: 8 });
    karaoke(p.disp, p.mt, p.dmap, t, 1000, 84, true);
    if (t >= p.ys) { const k = eb(pr(t, p.ys, p.ys + 0.3)); x.save(); x.translate(W / 2, 640); x.scale(k, k); text(x, '1192？', 0, 0, { size: 230, color: '#ffe14d', outline: '#000', ow: 18 }); x.restore(); }
    else { x.save(); x.translate(W / 2, 640); ICON['鎌倉幕府'](); x.restore(); }
  } else if (t >= b0 && t < b1) { // break: talk
    const k = pr(t, b0, b0 + 0.4);
    text(x, 'いいくに 1192', W / 2, 560, { size: 120, color: '#cfcfcf', outline: '#000', ow: 14 });
    const sk = pr(t, b0 + 0.3, b0 + 0.6); if (sk > 0) L([W / 2 - 360, 600], [W / 2 - 360 + 720 * sk, 520], '#e63946', 22);
    const T2 = S.talk[1].t; const nk = eb(pr(t, S.talk[0].t + 1.0, S.talk[0].t + 1.35));
    if (nk > 0) { x.save(); x.translate(W / 2, 800); x.scale(nk, nk); text(x, 'いいはこ 1185', 0, 0, { size: 140, color: '#ffe14d', outline: '#000', ow: 16 }); x.restore(); }
    for (const [i, tk] of S.talk.entries()) if (t >= tk.t) { const yy = 1080 + i * 200; const kk = eb(pr(t, tk.t, tk.t + 0.25)); x.save(); x.translate(W / 2, yy); x.scale(kk, kk); rr(-470, -80, 940, 160, 30, i ? '#d6f5c3' : '#ffd6e8', '#000', 6); text(x, tk.who, -440, -95, { size: 38, color: '#fff', ow: 8, align: 'left' }); x.font = '700 50px ZenMaru'; const lines = tk.text.length > 16 ? [tk.text.slice(0, tk.text.indexOf(' ') > 0 ? tk.text.indexOf(' ') : 16), tk.text.slice(tk.text.indexOf(' ') > 0 ? tk.text.indexOf(' ') + 1 : 16)] : [tk.text]; lines.forEach((ln, j) => text(x, ln, 0, (j - (lines.length - 1) / 2) * 62, { size: 50, color: '#222', outline: null, ow: 0 })); x.restore(); }
  } else { // final
    const f = S.final; karaoke(f.disp, f.mt, null, t, 1000, 100, false);
    const k = eb(pr(t, f.start, f.start + 0.3)); x.save(); x.translate(W / 2, 640); x.scale(k, k); text(x, 'ぜんぶ言えた？', 0, 0, { size: 120, color: '#ffe14d', outline: '#000', ow: 16 }); x.restore();
    for (let i = 0; i < 14; i++) { const a = i * 2.4 + t * 1.5, r = 330 + 40 * Math.sin(t * 3 + i); text(x, '★', W / 2 + Math.cos(a) * r, 640 + Math.sin(a) * r * 0.6, { size: 50, color: ['#ffe14d', '#ff8fab', '#8fd0ff'][i % 3], ow: 0, outline: null }); }
    text(x, '本編では 教科書をまるごとアニメで解説中！', W / 2, 1330, { size: 46, color: '#fff', ow: 8 });
  }
  timelineBar(t);
  for (const h of S.hoi) { const k = pr(t, h, h + 0.35); if (k > 0 && k < 1) { x.save(); x.translate(860, 470); x.rotate(-0.2); x.scale(eb(k * 2), eb(k * 2)); x.globalAlpha = 1 - Math.max(0, k - 0.6) / 0.4; text(x, 'ほいっ！', 0, 0, { size: 90, color: '#ff5d8f', outline: '#fff', ow: 14 }); x.restore(); } }
  // hook (first 1.8s)
  if (t < 1.9) { const a = 1 - pr(t, 1.6, 1.9); x.globalAlpha = a; rr(60, 1250, W - 120, 260, 30, '#ffe14d', '#000', 8); text(x, '年号7つ、歌ったら', W / 2, 1330, { size: 74, color: '#111', outline: null, ow: 0 }); text(x, '一発で覚えられる？', W / 2, 1430, { size: 74, color: '#c1121f', outline: null, ow: 0 }); x.globalAlpha = 1; }
  // white flash at 0
  if (t < 0.12) { x.fillStyle = `rgba(255,255,255,${1 - t / 0.12})`; x.fillRect(0, 0, W, H); }
}
const mode = process.argv[2] || 'frames';
if (mode === 'still') { for (const ts of process.argv.slice(3)) { frame(+ts); fs.writeFileSync(new URL(`./out/still_${ts}.png`, import.meta.url), c.toBuffer('image/png')); } }
else { const N = Math.ceil(S.duration * FPS), a0 = +(process.argv[3] || 0), a1 = Math.min(N, +(process.argv[4] || N)); for (let i = a0; i < a1; i++) { frame(i / FPS); fs.writeSync(1, x.getImageData(0, 0, W, H).data); } }
