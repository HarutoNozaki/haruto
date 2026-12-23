// いらすとや劇場 本編（横1920x1080）: node render_main.mjs <dir> still t...|frames
import fs from 'node:fs';
import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas';
import { loadDefaultJapaneseParser } from 'budoux';
const BDX = loadDefaultJapaneseParser();
const F = new URL('../fonts/', import.meta.url).pathname;
GlobalFonts.registerFromPath(F + 'DelaGothicOne-Regular.ttf', 'Dela');
GlobalFonts.registerFromPath(F + 'ZenMaruGothic-Bold.ttf', 'ZenMaru');
const [, , DIR, MODE, ...ARGS] = process.argv;
const W = 1920, H = 1080, FPS = 30;
const cfg = JSON.parse(fs.readFileSync(`${DIR}/config.json`));
const L = JSON.parse(fs.readFileSync(`${DIR}/audio/lines.json`)), TL = JSON.parse(fs.readFileSync(`${DIR}/audio/tl.json`));
for (const l of L) { l.fx = {}; for (const p of (l.fxs || '').split(';').filter(Boolean)) { const [a, ...b] = p.split('='); l.fx[a] = b.join('=') || true; } }
const real = n => n === 'boss_sweat' ? 'boss_okoru' : n;
const IMG = {}; for (const n of new Set([...L.map(l => real(l.img)), 'bg_office', 'me_guts'])) IMG[n] = await loadImage(new URL(`img/${n}.png`, import.meta.url).pathname);
const cv = createCanvas(W, H), c = cv.getContext('2d');
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ease = k => 1 - Math.pow(1 - clamp(k), 3);
const back = k => { k = clamp(k); const s = 1.7; return 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
function outlined(txt, x, y, size, fill, stroke = '#111', sw = 0.22, font = 'Dela', align = 'left') {
  c.font = `${size}px ${font}`; c.textAlign = align; c.textBaseline = 'top'; c.lineJoin = 'round';
  txt.split('\n').forEach((s, i) => { const yy = y + i * size * 1.25; if (sw) { c.lineWidth = size * sw; c.strokeStyle = stroke; c.strokeText(s, x, yy); } c.fillStyle = fill; c.fillText(s, x, yy); });
}
function fit(img, cx, cy, maxW, maxH, sc = 1) { const k = Math.min(maxW / img.width, maxH / img.height) * sc; c.drawImage(img, cx - img.width * k / 2, cy - img.height * k / 2, img.width * k, img.height * k); }
const CX = 960, CY = 470;
function rays(col1, col2, n = 32, rot = 0) { c.save(); c.translate(CX, CY); c.rotate(rot); for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? col1 : col2; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 2000, i / n * Math.PI * 2, (i + 1) / n * Math.PI * 2); c.fill(); } c.restore(); }
function focus(t) { c.save(); c.strokeStyle = 'rgba(20,20,40,0.5)'; for (let i = 0; i < 110; i++) { const a = i * 2.399 + t * 3, r0 = 480 + ((i * 97) % 180); c.lineWidth = 3 + (i % 4) * 3; c.beginPath(); c.moveTo(CX + Math.cos(a) * r0 * 1.3, CY + Math.sin(a) * r0); c.lineTo(CX + Math.cos(a) * 2000, CY + Math.sin(a) * 2000); c.stroke(); } c.restore(); }
function bolt(x, y, s, col = '#ff2d6f') { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); [[0, 0], [60, 0], [30, 90], [80, 90], [-10, 260], [20, 130], [-30, 130]].forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); c.stroke(); c.fill(); c.restore(); }
function burst(x, y, r, txt, col = '#ffe14d') { if (r <= 0) return; c.save(); c.translate(x, y); c.fillStyle = col; c.strokeStyle = '#111'; c.lineWidth = 8; c.beginPath(); for (let i = 0; i < 24; i++) { const rr = i % 2 ? r : r * 0.62, a = i / 24 * Math.PI * 2; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill(); c.stroke(); c.restore(); const n = [...txt].length, sz = r * (n > 2 ? 1.6 / n : 0.62); outlined(txt, x, y - sz * 0.6, sz, '#e8183a', '#fff', 0.18, 'Dela', 'center'); }
function stamp(txt, x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.15); const s = 1 + (1 - ease(k)) * 1.4; c.scale(s, s); c.globalAlpha = clamp(k * 3); c.font = '110px Dela'; const w = c.measureText(txt).width + 90; c.fillStyle = 'rgba(255,255,255,0.85)'; c.fillRect(-w / 2, -85, w, 170); c.strokeStyle = '#e8183a'; c.lineWidth = 14; c.strokeRect(-w / 2, -85, w, 170); outlined(txt, 0, -62, 110, '#e8183a', '#fff', 0, 'Dela', 'center'); c.restore(); }
function sweat(u) { for (const [dx, dy, s] of [[230, -300, 1.2], [340, -200, 1], [170, -150, 0.8]]) { const x = CX + dx, yy = CY + dy + ((u * 120 + dx) % 60); c.fillStyle = '#7fd0ff'; c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.moveTo(x, yy - 60 * s); c.quadraticCurveTo(x + 40 * s, yy + 10 * s, x, yy + 30 * s); c.quadraticCurveTo(x - 40 * s, yy + 10 * s, x, yy - 60 * s); c.fill(); c.stroke(); } }
const OBJ = new Set(['kikaku', 'pc_back', 'hakusyu', 'present', 'zangyo', 'bucho', 'dogeza', 'copy_machine', 'syorui', 'ochakumi', 'graph_trouble', 'calendar', 'jimu']);
const MOODS = { boss_okoru: 'angry', boss_gekido: 'angry', me_shock: 'shock', boss_sweat: 'shock', me_guts: 'win', me_cry: 'sad' };
const NAMECOL = { 'たける': '#2f7de1', '黒田先輩': '#d9322b', '部長': '#2e9e5b', 'さくら': '#e5559a', '佐藤さん': '#e5559a', '課長': '#d9322b', '社長': '#2e9e5b' };
function wrapChars(s, n) { const ch = [...s], out = []; let cur = []; for (let i = 0; i < ch.length; i++) { cur.push(ch[i]); if (cur.length >= n && !'、。！？）」…'.includes(ch[i + 1] || '') && i < ch.length - 1) { out.push(cur.join('')); cur = []; } } if (cur.length) out.push(cur.join('')); return out; }
// BudouX で文節ごとに区切って、n文字をこえる前で改行（自然な日本語の改行）。文節が長すぎるときだけ文字で切る
function wrap(s, n) { if ([...s].length <= n) return [s]; const out = []; let cur = ''; for (const ph of BDX.parse(s)) { if ([...cur + ph].length > n && cur) { out.push(cur); cur = ''; } if ([...ph].length > n) { const w = wrapChars(ph, n); out.push(...w.slice(0, -1)); cur = w[w.length - 1]; } else cur += ph; } if (cur) out.push(cur); return out; }
function sub(l, u) {
  c.save(); c.globalAlpha = 0.78; c.fillStyle = '#111'; c.beginPath(); c.roundRect(110, 850, 1700, 200, 26); c.fill(); c.restore();
  c.strokeStyle = '#fff'; c.lineWidth = 5; c.beginPath(); c.roundRect(110, 850, 1700, 200, 26); c.stroke();
  if (l.tel) { c.font = '46px Dela'; const w = c.measureText(l.tel).width + 60; c.fillStyle = NAMECOL[l.tel] || '#555'; c.beginPath(); c.roundRect(140, 805, w, 76, 38); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 5; c.stroke(); outlined(l.tel, 140 + w / 2, 816, 46, '#fff', '#111', 0, 'Dela', 'center'); }
  const ls = wrap(l.text.replace(/　/g, ''), 25), sz = ls.length > 2 ? 52 : 62;
  outlined(ls.join('\n'), W / 2, 950 - ls.length * sz * 0.62 + 4, sz, l.tel ? '#fff' : '#ffe14d', '#000', 0.16, 'ZenMaru', 'center');
}
function scene(l, i, u) {
  const prev = i ? L[i - 1] : null, fresh = !prev || prev.img !== l.img, mood = l.fx.mood || MOODS[l.img] || 'normal';
  const ut = fresh ? u : u + 10;
  if (mood === 'angry') { rays('#ff4b4b', '#c8102e', 32, u * 0.3); focus(u); }
  else if (mood === 'shock') { rays('#3b3bb8', '#1e1e7a', 32, -u * 0.3); focus(u); }
  else if (mood === 'win') rays('#ffd23f', '#ff9f1c', 32, u * 0.5);
  else if (mood === 'sad') { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a4f7a'); g.addColorStop(1, '#1b2440'); c.fillStyle = g; c.fillRect(0, 0, W, H); }
  else { const b = IMG.bg_office, kk = Math.max(W / b.width, H / b.height) * 1.02; c.drawImage(b, W / 2 - b.width * kk / 2, H / 2 - b.height * kk / 2, b.width * kk, b.height * kk); c.fillStyle = 'rgba(255,255,255,0.35)'; c.fillRect(0, 0, W, H); }
  const pop = fresh ? back(u / 0.28) : 1, shake = (mood === 'angry' || mood === 'shock') && u < 0.45 ? Math.sin(u * 90) * 16 * (1 - u / 0.45) : 0, zoom = 1 + clamp((l.s - (fresh ? l.s : l.s)) + u, 0, 20) * 0.004;
  c.save(); c.translate(shake, 0);
  const im = IMG[real(l.img)];
  if (OBJ.has(l.img)) fit(im, CX, CY - 10, 1250, 760, pop * zoom); else fit(im, CX, CY + 200, 1300, 1200, pop * zoom);
  if (l.img === 'boss_sweat') sweat(u);
  c.restore();
  if (l.fx.stamp) { const onObj = OBJ.has(l.img), sx = onObj ? CX : (l.fx.burst && l.fx.bx !== 'l' ? 400 : 1520), sy = onObj ? CY - 60 : 560; stamp(l.fx.stamp, sx, sy, (u - (+l.fx.st || 0.6)) / 0.3); }  // 12/23 人物の絵では顔にかからないよう横に出す
  if (l.fx.burst) burst(l.fx.bx === 'l' ? 330 : 1590, 330, 170 * back(u / 0.25), l.fx.burst);
  if (l.fx.bolt || l.img === 'me_shock') { bolt(300, 120, 1.4 * clamp(u / 0.2)); bolt(1560, 150, 1.2 * clamp(u / 0.25)); }
  if (l.img === 'boss_gekido') burst(330, 330, 150 * back(u / 0.25), '怒');
}
function chapter(txt, u) {
  c.fillStyle = '#111'; c.fillRect(0, 0, W, H); const k = ease(u / 0.35);
  c.fillStyle = '#d0101c'; c.fillRect(-W + W * k, 380, W, 300);
  outlined(txt, W / 2, 465, 120, '#fff', '#111', 0.18, 'Dela', 'center');
}
function header(cur) {
  c.font = '40px Dela'; const w = c.measureText(cfg.head).width + 50; c.fillStyle = '#d0101c'; c.beginPath(); c.roundRect(24, 22, w, 68, 14); c.fill(); outlined(cfg.head, 24 + w / 2, 33, 40, '#fff', '#111', 0, 'Dela', 'center');
  if (cur) { c.font = '34px Dela'; const w2 = c.measureText(cur).width + 40; c.fillStyle = 'rgba(0,0,0,0.7)'; c.beginPath(); c.roundRect(W - 24 - w2, 26, w2, 60, 12); c.fill(); outlined(cur, W - 24 - w2 / 2, 36, 34, '#ffe14d', '#111', 0, 'Dela', 'center'); }
  outlined('イラスト：いらすとや', W - 20, H - 26, 20, '#fff', '#000', 0.25, 'ZenMaru', 'right');
}
function outro(u) { rays('#ffd23f', '#ff9f1c', 32, u * 0.5); fit(IMG.me_guts, CX + 450, CY + 200, 900, 900, back(u / 0.3)); outlined('最後まで見てくれて\nありがとう！', 120, 200, 96, '#fff', '#e8183a', 0.22); outlined('チャンネル登録・高評価\nよろしくね！', 120, 520, 80, '#ffe14d', '#111', 0.2); }
function frame(t) {
  c.fillStyle = '#111'; c.fillRect(0, 0, W, H);
  if (t >= TL.outro) { outro(t - TL.outro); header(''); return; }
  let i = L.findIndex(l => t < (L[L.indexOf(l) + 1] ? (L[L.indexOf(l) + 1].cs ?? L[L.indexOf(l) + 1].s) : TL.outro)); if (i < 0) i = L.length - 1;
  const l = L[i]; let chap = ''; for (let k = 0; k <= i; k++) if (L[k].fx.chapter) chap = L[k].fx.chapter;
  if (l.cs !== undefined && t < l.s) { chapter(l.fx.chapter, t - l.cs); return; }
  if (t < L[0].s && l.cs === undefined) { chapter(cfg.title || '', t); return; }
  scene(l, i, t - l.s); if (t < l.e + 0.35) sub(l, t - l.s); else sub(l, 0); header(chap);
}
if (MODE === 'still') for (const s of ARGS) { frame(+s); fs.writeFileSync(`${DIR}/out/s-${s}.png`, cv.toBuffer('image/png')); }
if (MODE === 'frames') { const n = Math.ceil(TL.T * FPS); for (let f = 0; f < n; f++) { frame(f / FPS); if (!process.stdout.write(Buffer.from(c.getImageData(0, 0, W, H).data.buffer))) await new Promise(r => process.stdout.once('drain', r)); } }
