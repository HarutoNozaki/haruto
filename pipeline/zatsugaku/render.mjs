// 雑学ソング 縦動画 1080x1920. usage: node render.mjs <dir> frames [a0 a1] | still t...
import fs from 'node:fs';
import { createCanvas, text } from '../moshimo/flat.mjs';
const D = process.argv[2], W = 1080, H = 1920, FPS = 30;
const S = JSON.parse(fs.readFileSync(`${D}/audio/score.json`));
const BEAT = 60 / S.bpm;
const cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), pr = (t, a, b) => cl((t - a) / (b - a));
const eb = t => { t = cl(t); const c1 = 2.2, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const THEME = {
  pop4: { bg: [['#ff3d7f', '#7b2ff7'], ['#00b4d8', '#7b2ff7'], ['#ff9f1c', '#ff3d7f'], ['#2ec4b6', '#3a0ca3'], ['#f72585', '#4361ee']], band: '#14002e', acc: '#ffe14d', who: { 'めたん': '#ff8fab', 'ずんだもん': '#9be15d' } },
  ondo: { bg: [['#b5121b', '#5a0a10'], ['#1d3557', '#0b1a2e'], ['#b5121b', '#5a0a10'], ['#264653', '#0f2027'], ['#9d0208', '#370617']], band: '#0b1a2e', acc: '#ffd166', who: { 'じい': '#ffd166', 'つむぎ': '#ffadad' } },
};
const TH = THEME[S.style] || THEME.pop4;
const c = createCanvas(W, H), x = c.getContext('2d');
function rr(X, Y, w, h, r, fill, stroke, lw = 6) { x.beginPath(); x.roundRect(X, Y, w, h, r); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.lineWidth = lw; x.strokeStyle = stroke; x.stroke(); } }
function bg(t, ci) {
  const [a, b] = TH.bg[ci % TH.bg.length]; const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, a); g.addColorStop(1, b); x.fillStyle = g; x.fillRect(0, 0, W, H);
  const beat = Math.max(0, 1 - (t % BEAT) / BEAT * 2);
  if (S.style === 'ondo') { // lanterns + rope
    x.strokeStyle = '#2b1a0e'; x.lineWidth = 5; x.beginPath(); x.moveTo(0, 330); x.quadraticCurveTo(W / 2, 420, W, 330); x.stroke();
    for (let i = 0; i < 6; i++) { const lx = 90 + i * 180, ly = 345 + Math.sin(i / 5 * Math.PI) * 60 + Math.sin(t * 2 + i) * 6; x.save(); x.translate(lx, ly); x.rotate(Math.sin(t * 2 + i) * 0.05); x.beginPath(); x.ellipse(0, 50, 42, 55, 0, 0, 7); x.fillStyle = i % 2 ? '#fff4e0' : '#ff5d4f'; x.globalAlpha = 0.85 + 0.15 * beat; x.fill(); x.globalAlpha = 1; x.fillStyle = '#222'; x.fillRect(-26, -8, 52, 12); x.fillRect(-26, 102, 52, 12); x.restore(); }
    x.globalAlpha = 0.12; for (let i = 0; i < 12; i++) { x.beginPath(); x.arc((i * 173 + t * 40) % (W + 200) - 100, 1500 + (i % 3) * 120, 60, 0, 7); x.fillStyle = '#fff'; x.fill(); } x.globalAlpha = 1;
  } else { // rotating rays + dots
    x.save(); x.translate(W / 2, 760); x.rotate(t * 0.3); x.globalAlpha = 0.12 + 0.1 * beat; x.fillStyle = '#fff'; for (let i = 0; i < 16; i++) { x.rotate(Math.PI / 8); x.beginPath(); x.moveTo(0, 0); x.lineTo(1400, -120); x.lineTo(1400, 120); x.closePath(); x.fill(); } x.restore(); x.globalAlpha = 1;
    for (let i = 0; i < 18; i++) { const yy = (i * 137 + t * 120) % (H + 100) - 50; x.globalAlpha = 0.25; x.beginPath(); x.arc((i * 241) % W, yy, 10 + (i % 4) * 6, 0, 7); x.fillStyle = '#fff'; x.fill(); } x.globalAlpha = 1;
  }
}
function header(t) {
  rr(0, 0, W, 250, 0, TH.band); text(x, '♪ 雑学ソング ♪', W / 2, 70, { size: 42, color: '#fff', ow: 0, outline: null });
  const p = 1 + 0.05 * Math.max(0, Math.cos(((t % BEAT) / BEAT) * Math.PI)); x.save(); x.translate(W / 2, 165); x.scale(p, p); text(x, S.title, 0, 0, { size: 86, color: TH.acc, outline: '#000', ow: 14 }); x.restore();
}
function wrap(s, size, maxW) { x.font = `700 ${size}px ZenMaru`; const words = s.split(' '); const lines = []; let cur = ''; for (const w of words) { const tr = cur ? cur + ' ' + w : w; if (x.measureText(tr).width > maxW && cur) { lines.push(cur); cur = w; } else cur = tr; } lines.push(cur); return lines; }
function karaoke(ln, t) {
  const size = 78, lines = wrap(ln.disp, size, W - 120); const total = ln.disp.replace(/ /g, '').length;
  const f = ln.talk ? 1 : pr(t, ln.t, ln.end); let shown = Math.round(f * total), cnt = 0;
  const col = TH.who[ln.who] || TH.who[ln.who.split('+')[0]] || '#fff';
  rr(W / 2 - 170, 1060, 340, 70, 35, col, '#000', 5); text(x, ln.who.replace('+', '＆'), W / 2, 1096, { size: 40, color: '#111', outline: null, ow: 0 });
  lines.forEach((l, li) => { x.font = `700 ${size}px ZenMaru`; const tw = x.measureText(l).width; let xx = (W - tw) / 2; const yy = 1200 + li * size * 1.3;
    for (const ch of l) { const w = x.measureText(ch).width; if (ch !== ' ') { const on = cnt < shown; cnt++; text(x, ch, xx + w / 2, yy, { size, color: on ? TH.acc : '#fff', outline: '#000', ow: 12, alpha: on ? 1 : 0.75 }); } xx += w; } });
}
function card(cd, t, q, r) {
  const k = eb(pr(t, q, q + 0.3)); if (k <= 0) return; const rev = t >= r, rk = eb(pr(t, r, r + 0.25));
  x.save(); x.translate(W / 2, 720); x.scale(k, k);
  rr(-460, -300, 920, 600, 40, '#fffdf5', '#000', 10);
  text(x, cd.top, 0, -205, { size: 70, color: '#555', outline: null, ow: 0 });
  text(x, '▼', 0, -110, { size: 60, color: '#e63946', outline: null, ow: 0 });
  if (!rev) { const b = 1 + 0.1 * Math.max(0, 1 - (t % BEAT) / BEAT * 2); text(x, '？', 0, 60, { size: 200 * b, color: '#c1121f', outline: '#fff', ow: 8 }); x.restore(); return; }
  x.scale(rk, rk); const ls = cd.big.split('\n'); const sz = ls.some(l => l.length > 8) ? 84 : 110;
  ls.forEach((l, i) => text(x, l, 0, 10 + (i - (ls.length - 1) / 2) * sz * 1.25 + (ls.length > 1 ? 30 : 20), { size: sz, color: '#c1121f', outline: '#fff', ow: 8 }));
  x.restore();
}
function frame(t) {
  const ci = S.lines.filter(l => t >= l.t).length >> 1;
  bg(t, ci); header(t);
  // card phases: question line -> top + "？", answer line 55% -> reveal, stays until next question line
  const ph = S.cards.map(cd => { const ai = S.lines.findIndex(l => !l.talk && l.t <= cd.t + 1e-6 && cd.t <= l.end + 1e-6); const al = S.lines[ai]; const ql = S.lines[ai - 1] || al; return { cd, q: Math.min(ql.t, al.t), r: al.t + 0.55 * (al.end - al.t) }; });
  ph.forEach((p, i) => p.until = i + 1 < ph.length ? ph[i + 1].q : 1e9);
  const cur = ph.find(p => t >= p.q && t < p.until);
  if (!cur) { const b = 1 + 0.08 * Math.max(0, 1 - (t % BEAT) / BEAT * 2); x.save(); x.translate(W / 2, 720); x.scale(b, b); text(x, '？', 0, 0, { size: 380, color: '#fff', outline: '#000', ow: 20 }); x.restore(); }
  else card(cur.cd, t, cur.q, cur.r);
  const ln = [...S.lines].reverse().find(l => t >= l.t - 0.05) || S.lines[0];
  karaoke(ln, t);
  for (const cc of S.calls) { const k = pr(t, cc.t, cc.t + 0.4); if (k > 0 && k < 1) { x.save(); x.translate(850, 470); x.rotate(-0.2); x.scale(eb(k * 2), eb(k * 2)); x.globalAlpha = 1 - Math.max(0, k - 0.6) / 0.4; text(x, cc.text, 0, 0, { size: 88, color: '#fff', outline: '#e63946', ow: 14 }); x.restore(); } }
  if (t < 1.9) { const a = 1 - pr(t, 1.6, 1.9); x.globalAlpha = a; rr(60, 1390, W - 120, 240, 30, TH.acc, '#000', 8); const hs = S.hook.split('\n'); hs.forEach((h, i) => text(x, h, W / 2, 1460 + i * 100, { size: 72, color: i ? '#c1121f' : '#111', outline: null, ow: 0 })); x.globalAlpha = 1; }
  if (t < 0.12) { x.fillStyle = `rgba(255,255,255,${1 - t / 0.12})`; x.fillRect(0, 0, W, H); }
}
const mode = process.argv[3] || 'frames';
if (mode === 'still') { for (const ts of process.argv.slice(4)) { frame(+ts); fs.writeFileSync(`${D}/still_${ts}.png`, c.toBuffer('image/png')); } }
else { const N = Math.ceil(S.duration * FPS), a0 = +(process.argv[4] || 0), a1 = Math.min(N, +(process.argv[5] || N)); for (let i = a0; i < a1; i++) { frame(i / FPS); fs.writeSync(1, x.getImageData(0, 0, W, H).data); } }
