// 音ハメ版 雑学ソング 縦動画. usage: node render3.mjs <dir> frames [a0 a1] | still t...
import fs from 'node:fs';
import { createCanvas, text } from '../moshimo/flat.mjs';
import { loadImage } from '@napi-rs/canvas';
const D = process.argv[2], W = 1080, H = 1920, FPS = 30;
const S = JSON.parse(fs.readFileSync(`${D}/audio/score.json`));
const BEAT = 60 / S.bpm, BAR = BEAT * 4;
const IMG = {}; for (const n of ['tako', 'kirin', 'koala', 'rakko', 'hee']) IMG[n] = await loadImage(`../sukatto/img/z_${n}.png`);
const ANI = ['tako', 'kirin', 'koala', 'rakko'];
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), pr = (t, a, b) => cl((t - a) / (b - a));
const eb = t => { t = cl(t); const c1 = 2.4, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const BG = [['#ff3d7f', '#ff9f1c'], ['#00b4d8', '#7b2ff7'], ['#2ec4b6', '#3a86ff'], ['#f72585', '#7209b7']];
const c = createCanvas(W, H), x = c.getContext('2d');
function rr(X, Y, w, h, r, fill, stroke, lw = 6) { x.beginPath(); x.roundRect(X, Y, w, h, r); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.lineWidth = lw; x.strokeStyle = stroke; x.stroke(); } }
function img(im, cx, cy, h, rot = 0) { const w = im.width * h / im.height; x.save(); x.translate(cx, cy); x.rotate(rot); x.drawImage(im, -w / 2, -h / 2, w, h); x.restore(); }
const kickT = []; // beats where kick hits (quarter notes outside breaks)
const inBreak = t => S.breaks.find(b => t >= b.t && t < b.end);
const inChorus = t => S.chorus.find(cc => t >= cc.t && t < cc.end);
function lastHit(t) { let h = -1; for (const v of S.hits) if (v <= t) h = Math.max(h, v); for (const d of S.drops) if (d <= t) h = Math.max(h, d); return h; }
function frame(t) {
  const vi = Math.max(0, S.cards.findIndex((cd, i) => t >= cd.q && (i + 1 >= S.cards.length || t < S.cards[i + 1].q)));
  const br = inBreak(t), ch = inChorus(t);
  const beatPh = (t % BEAT) / BEAT, kickK = br ? 0 : Math.max(0, 1 - beatPh * 3);
  const hk = Math.max(0, 1 - (t - lastHit(t)) / 0.25);
  // shake
  const sh = (kickK * 6 + hk * 22) * (t < S.end ? 1 : 0); x.save(); x.translate(Math.sin(t * 91) * sh, Math.cos(t * 77) * sh);
  // background
  const [a, b] = ch ? ['#ffd60a', '#ff8500'] : BG[vi % BG.length]; const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(-40, -40, W + 80, H + 80);
  x.save(); x.translate(W / 2, 780); x.rotate(t * 0.4); x.globalAlpha = 0.14 + 0.14 * kickK; x.fillStyle = '#fff'; for (let i = 0; i < 16; i++) { x.rotate(Math.PI / 8); x.beginPath(); x.moveTo(0, 0); x.lineTo(1500, -130); x.lineTo(1500, 130); x.closePath(); x.fill(); } x.restore(); x.globalAlpha = 1;
  if (br) { const k = pr(t, br.t, br.t + 0.08); x.fillStyle = `rgba(10,5,30,${0.82 * k})`; x.fillRect(-40, -40, W + 80, H + 80); const sp = x.createRadialGradient(W / 2, 760, 50, W / 2, 760, 520); sp.addColorStop(0, 'rgba(255,255,255,0.25)'); sp.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = sp; x.fillRect(0, 0, W, H); }
  // header
  rr(-40, -40, W + 80, 290, 0, '#14002e'); text(x, '♪ 雑学ソング ♪', W / 2, 70, { size: 42, color: '#fff', ow: 0, outline: null });
  x.save(); x.translate(W / 2, 168); const hp = 1 + 0.06 * kickK; x.scale(hp, hp); text(x, S.title, 0, 0, { size: 88, color: '#ffe14d', outline: '#000', ow: 14 }); x.restore();
  // main area
  if (t >= S.end) { }
  else if (ch) {
    const k0 = eb(pr(t, ch.t, ch.t + 0.3)); img(IMG.hee, W / 2, 760, 520 * k0 * (1 + 0.05 * kickK));
    ch.he.forEach((h, i) => { const k = eb(pr(t, h, h + 0.18)); if (k > 0) { x.save(); x.translate([250, 830, 540][i], [420, 470, 1060][i]); x.rotate([-0.25, 0.22, -0.08][i]); x.scale(k, k); text(x, 'へぇ〜', 0, 0, { size: 150, color: '#fff', outline: '#e63946', ow: 18 }); x.restore(); } });
  } else if (S.cards[vi]) {
    const cd = S.cards[vi];
    if (t < cd.r) {
      const k = eb(pr(t, cd.q, cd.q + 0.3)); const bob = Math.sin(t * Math.PI * 2 / BEAT) * 14;
      if (!br) { img(IMG[ANI[vi]], W / 2, 700 + bob, 560 * k, Math.sin(t * Math.PI / BEAT) * 0.06); rr(W / 2 - 380, 1010, 760, 110, 55, '#fff', '#000', 6); text(x, cd.top, W / 2, 1066, { size: 62, color: '#222', outline: null, ow: 0 }); }
      else { const pk = 1 + 0.12 * Math.max(0, 1 - ((t - br.t) % BEAT) / BEAT * 2); x.save(); x.translate(W / 2, 760); x.scale(pk, pk); text(x, '？', 0, 0, { size: 420, color: '#ffe14d', outline: '#000', ow: 20 }); x.restore(); text(x, cd.top + 'は…', W / 2, 1066, { size: 64, color: '#fff', ow: 10 }); }
    } else {
      // reveal: answer slams; on drop, card
      const dr = S.drops[vi];
      if (t < dr) { const k = eb(pr(t, cd.r, cd.r + 0.15)); x.save(); x.translate(W / 2, 760); x.scale(k, k); x.rotate(-0.05); text(x, cd.big, 0, 0, { size: cd.big.length > 4 ? 170 : 300, color: '#ffe14d', outline: '#000', ow: 22 }); x.restore(); }
      else {
        const k = eb(pr(t, dr, dr + 0.25)); img(IMG[ANI[vi]], W / 2 - 250, 620, 380, -0.08);
        x.save(); x.translate(W / 2 + 140, 640); x.scale(k, k); x.rotate(0.06); text(x, cd.big, 0, 0, { size: cd.big.length > 4 ? 120 : 220, color: '#ffe14d', outline: '#000', ow: 18 }); x.restore();
        const k2 = eb(pr(t, dr + BEAT, dr + BEAT + 0.25)); if (k2 > 0) { x.save(); x.translate(W / 2, 960); x.scale(k2, k2); rr(-470, -70, 940, 140, 30, '#fff', '#e63946', 8); text(x, cd.sub, 0, 4, { size: cd.sub.length > 10 ? 58 : 72, color: '#c1121f', outline: null, ow: 0 }); x.restore(); }
        for (let i = 0; i < 26; i++) { const u = pr(t, dr, dr + 1.6); if (u >= 1) break; const ang = i * 2.39, sp = 300 + (i % 5) * 120; x.globalAlpha = 1 - u; x.fillStyle = ['#ffe14d', '#ff5d8f', '#8fd0ff', '#9be15d'][i % 4]; x.save(); x.translate(W / 2 + Math.cos(ang) * sp * u * 1.6, 700 + Math.sin(ang) * sp * u * 1.6 + 400 * u * u); x.rotate(u * 9 + i); x.fillRect(-14, -8, 28, 16); x.restore(); } x.globalAlpha = 1;
      }
    }
  }
  // lyrics (karaoke by mora)
  const ln = [...S.lines].reverse().find(l => t >= l.t - 0.08 && t < l.end + 0.6);
  if (ln && t < S.end) { const disp = ln.disp; const nM = ln.mt.length; const chars = [...disp]; const vis = chars.filter(c2 => c2 !== ' ').length;
    let on = 0; for (const m of ln.mt) if (t >= m) on++; const shown = Math.round(vis * on / nM);
    const size = ln.kind === 'answer' ? 110 : 84; x.font = `700 ${size}px ZenMaru`; const tw = x.measureText(disp).width; let xx = (W - tw) / 2, cnt = 0;
    const col = ln.who.startsWith('めたん') ? '#ff8fab' : '#9be15d'; rr(W / 2 - 170, 1180, 340, 66, 33, ln.who.includes('+') ? '#ffe14d' : col, '#000', 5); text(x, ln.who.replace('+', '＆'), W / 2, 1214, { size: 38, color: '#111', outline: null, ow: 0 });
    for (const ch2 of chars) { const w = x.measureText(ch2).width; if (ch2 !== ' ') { const lit = cnt < shown; const pop = lit && cnt === shown - 1 ? 1 + 0.25 * (1 - pr(t, ln.mt[on - 1], ln.mt[on - 1] + 0.15)) : 1; x.save(); x.translate(xx + w / 2, 1340); x.scale(pop, pop); text(x, ch2, 0, 0, { size, color: lit ? '#ffe14d' : '#fff', outline: '#000', ow: 12, alpha: lit ? 1 : 0.8 }); x.restore(); cnt++; } xx += w; } }
  // hey
  for (const h of S.hits) if (inChorus(h)) { const k = pr(t, h, h + 0.4); if (k > 0 && k < 1) { x.save(); x.translate(860, 1080); x.rotate(-0.2); x.scale(eb(k * 2), eb(k * 2)); text(x, 'ヘイ！', 0, 0, { size: 96, color: '#fff', outline: '#e63946', ow: 14 }); x.restore(); } }
  // ending
  if (t >= S.end) { const k = eb(pr(t, S.end, S.end + 0.3)); x.save(); x.translate(W / 2, 760); x.scale(k, k); text(x, 'へぇ〜！', 0, 0, { size: 230, color: '#fff', outline: '#e63946', ow: 22 }); x.restore(); text(x, 'いくつ 知ってた？', W / 2, 1060, { size: 80, color: '#ffe14d', outline: '#000', ow: 12, alpha: pr(t, S.end + 0.3, S.end + 0.6) }); }
  x.restore();
  // flash on drops
  for (const d of [...S.drops, ...S.chorus.map(cc => cc.t)]) { const k = pr(t, d, d + 0.12); if (k > 0 && k < 1) { x.fillStyle = `rgba(255,255,255,${0.7 * (1 - k)})`; x.fillRect(0, 0, W, H); } }
  if (t < 1.9) { const a = 1 - pr(t, 1.6, 1.9); x.globalAlpha = a; rr(60, 1450, W - 120, 230, 30, '#ffe14d', '#000', 8); const hs = S.hook.split('\n'); hs.forEach((h, i) => text(x, h, W / 2, 1520 + i * 95, { size: 70, color: i ? '#c1121f' : '#111', outline: null, ow: 0 })); x.globalAlpha = 1; }
  if (t < 0.1) { x.fillStyle = `rgba(255,255,255,${1 - t / 0.1})`; x.fillRect(0, 0, W, H); }
}
const mode = process.argv[3] || 'frames';
if (mode === 'still') { for (const ts of process.argv.slice(4)) { frame(+ts); fs.writeFileSync(`${D}/still_${ts}.png`, c.toBuffer('image/png')); } }
else { const N = Math.ceil(S.duration * FPS), a0 = +(process.argv[4] || 0), a1 = Math.min(N, +(process.argv[5] || N)); for (let i = a0; i < a1; i++) { frame(i / FPS); fs.writeSync(1, x.getImageData(0, 0, W, H).data); } }
