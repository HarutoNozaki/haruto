// スカッと職場劇場ショート（いらすとや素材＋オリジナル台本） node render.mjs <dir> frames|still t...
import fs from 'node:fs';
import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas';
const F = new URL('../fonts/', import.meta.url).pathname;
GlobalFonts.registerFromPath(F + 'DelaGothicOne-Regular.ttf', 'Dela');
GlobalFonts.registerFromPath(F + 'ZenMaruGothic-Bold.ttf', 'ZenMaru');
const [, , DIR, MODE, ...ARGS] = process.argv;
const W = 1080, H = 1920, FPS = 30, GAP = 0.1, OUTRO = 3.5;
const cfg = JSON.parse(fs.readFileSync(`${DIR}/config.json`)); const EN = cfg.lang === 'en'; // 英語版（12/10 試作）
const L = JSON.parse(fs.readFileSync(`${DIR}/audio/lines.json`));
let t0 = 0.15; for (const l of L) { l.s = t0; l.e = t0 + l.dur; t0 = l.e + GAP; }
const TOTAL = t0 + OUTRO;
for (const l of L) { l.fx = {}; for (const p of (l.fxs || '').split(';').filter(Boolean)) { const [a, ...b] = p.split('='); l.fx[a] = b.join('=') || true; } }
const IMG = {}; for (const n of new Set([...L.map(l => l.img).filter(n => n !== 'boss_sweat'), ...L.map(l => l.fx.pair).filter(Boolean), ...L.flatMap(l => l.fx.two ? l.fx.two.split(',').filter(n => !n.endsWith('_r')) : []), 'bg_office', 'boss_okoru', 'me_smile', 'me_guts'])) { IMG[n] = await loadImage(new URL(`img/${n}.png`, import.meta.url).pathname); IMG[n].name = n; }
const MO = await loadImage(new URL('img/mouth_open.png', import.meta.url).pathname), MC = await loadImage(new URL('img/mouth_close.png', import.meta.url).pathname);
const MOUTH = JSON.parse(fs.readFileSync(new URL('mouth.json', import.meta.url)));
const cv = createCanvas(W, H), c = cv.getContext('2d');
// 2人ならび用：他の人が写っている絵は本人だけ切り出す（名前_r）
const CROP = { boss_gekido: [300, 0, 800, 753], boss_okoru: [370, 0, 786, 800] };
for (const [n, [x0, y0, x1, y1]] of Object.entries(CROP)) { if (!IMG[n]) IMG[n] = await loadImage(new URL(`img/${n}.png`, import.meta.url).pathname); const cc = createCanvas(x1 - x0, y1 - y0); cc.getContext('2d').drawImage(IMG[n], -x0, -y0); cc.name = n + '_r'; IMG[n + '_r'] = cc; if (MOUTH[n]) MOUTH[n + '_r'] = { ...MOUTH[n], x: MOUTH[n].x - x0, y: MOUTH[n].y - y0 }; }
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), ease = k => 1 - Math.pow(1 - clamp(k), 3);
const back = k => { k = clamp(k); const s = 1.7; return 1 + (s + 1) * Math.pow(k - 1, 3) + s * Math.pow(k - 1, 2); };
function outlined(txt, x, y, size, fill, stroke = '#111', sw = 0.22, font = 'Dela', align = 'left', maxW = 0) {
  c.font = `${size}px ${font}`; if (maxW) { const w = Math.max(...txt.split('\n').map(s => c.measureText(s).width)) * (1 + sw * 0.5); if (w > maxW) { size = Math.floor(size * maxW / w); c.font = `${size}px ${font}`; } } c.textAlign = align; c.textBaseline = 'top'; c.lineJoin = 'round';
  txt.split('\n').forEach((s, i) => { const yy = y + i * size * 1.18; c.lineWidth = size * sw; c.strokeStyle = stroke; c.strokeText(s, x, yy); c.fillStyle = fill; c.fillText(s, x, yy); });
}
let TALK = 0; // 今しゃべっている口の開き 0〜1（-1=口パクなし）
function fit(img, cx, cy, maxW, maxH, sc = 1, talk = -1) { const k = Math.min(maxW / img.width, maxH / img.height) * sc, ox = cx - img.width * k / 2, oy = cy - img.height * k / 2; c.drawImage(img, ox, oy, img.width * k, img.height * k); const m = MOUTH[img.name]; if (m && talk >= 0) mouth(m, ox + m.x * k, oy + m.y * k, k, talk); }
function mouth(m, x, y, k, a) {
  // いらすとやの口（mouth_open/mouth_close）を貼る。元の口は肌色でぼかして消す
  const hide = (w, h) => { const g = c.createRadialGradient(x, y, 0, x, y, w / 2); g.addColorStop(0, m.skin); g.addColorStop(0.85, m.skin); g.addColorStop(1, m.skin + '00'); c.save(); c.translate(x, y); c.scale(1, h / w); c.translate(-x, -y); c.fillStyle = g; c.beginPath(); c.arc(x, y, w / 2, 0, Math.PI * 2); c.fill(); c.restore(); };
  const put = (s, w, hs = 1, dy = 0) => { const h = s.height * w / s.width * hs; c.drawImage(s, x - w / 2, y - h / 2 + dy, w, h); };
  if (!m.open) { if (a <= 0) return; hide(m.w * k * 1.5, m.h * k * 2.2); put(MO, Math.min(m.w, 80) * k * 0.9, a > 0.6 ? 1 : 0.6, m.h * k * 0.15); }
  else { if (a > 0) return; hide(m.w * k * 1.25, m.h * k * 1.35); put(MC, m.w * k * 0.6); }
}
const SAFE = 130, TOP = 300, BOT = 1650, MIDY = (TOP + BOT) / 2 + 80;
function rays(col1, col2, n = 28, rot = 0) { c.save(); c.translate(W / 2, MIDY); c.rotate(rot); for (let i = 0; i < n; i++) { c.fillStyle = i % 2 ? col1 : col2; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 1600, i / n * Math.PI * 2, (i + 1) / n * Math.PI * 2); c.fill(); } c.restore(); }
function focus(t) { c.save(); c.strokeStyle = 'rgba(20,20,40,0.55)'; for (let i = 0; i < 90; i++) { const a = i * 2.399 + t * 3, r0 = 380 + ((i * 97) % 160); c.lineWidth = 3 + (i % 4) * 3; c.beginPath(); c.moveTo(W / 2 + Math.cos(a) * r0, MIDY + Math.sin(a) * r0 * 1.3); c.lineTo(W / 2 + Math.cos(a) * 1500, MIDY + Math.sin(a) * 1500); c.stroke(); } c.restore(); }
function bolt(x, y, s, col = '#ff2d6f') { c.save(); c.translate(x, y); c.scale(s, s); c.fillStyle = col; c.strokeStyle = '#fff'; c.lineWidth = 10; c.beginPath(); [[0, 0], [60, 0], [30, 90], [80, 90], [-10, 260], [20, 130], [-30, 130]].forEach(([a, b], i) => i ? c.lineTo(a, b) : c.moveTo(a, b)); c.closePath(); c.stroke(); c.fill(); c.restore(); }
function burst(x, y, r, txt, col = '#ffe14d') { c.save(); c.translate(x, y); c.fillStyle = col; c.strokeStyle = '#111'; c.lineWidth = 8; c.beginPath(); for (let i = 0; i < 24; i++) { const rr = i % 2 ? r : r * 0.62, a = i / 24 * Math.PI * 2; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.fill(); c.stroke(); c.restore(); outlined(txt, x, y - r * 0.38, r * 0.62, '#e8183a', '#fff', 0.18, 'Dela', 'center'); }
function stamp(txt, x, y, k) { if (k <= 0) return; c.save(); c.translate(x, y); c.rotate(-0.2); const s = 1 + (1 - ease(k)) * 1.4; c.scale(s, s); c.globalAlpha = clamp(k * 3); c.strokeStyle = '#e8183a'; c.lineWidth = 14; c.strokeRect(-300, -80, 600, 160); outlined(txt, 0, -58, 104, '#e8183a', '#fff', 0.1, 'Dela', 'center'); c.restore(); }
const HOOK2 = cfg.hook && !cfg.oldhook; // 12/13 冒頭改善: フックはヘッダーに出して字幕と重ねない＋最初の絵をズームで2回動かす
function header(t = 9) {
  if (HOOK2 && t < 1.8) { const g = c.createLinearGradient(0, 0, 0, TOP); g.addColorStop(0, '#e8183a'); g.addColorStop(1, '#7a0008'); c.fillStyle = g; c.fillRect(0, 0, W, TOP); const [a, b] = cfg.hook.split('\n'), k = back(t / 0.2); c.save(); c.translate(W / 2, 0); c.scale(1, 1); outlined(a, 0, 34 - (1 - k) * 60, 74, '#ffffff', '#111', 0.2, 'Dela', 'center', W - 80); if (b) outlined(b, 0, 140, 112 * Math.min(1, k), '#ffe14d', '#111', 0.2, 'Dela', 'center', W - 60); c.restore(); return; }
  const g = c.createLinearGradient(0, 0, 0, TOP); const HC = cfg.headcol || ['#d0101c', '#7a0008']; g.addColorStop(0, HC[0]); g.addColorStop(1, HC[1]); c.fillStyle = g; c.fillRect(0, 0, W, TOP);
  if (HOOK2) { // 12/13: 一覧（ショート棚）でどの回か分かるように、話の題(head2)を大きく・シリーズ名は小さく
    outlined(cfg.head2, W / 2, 40, 116, '#ffe14d', '#111', 0.2, 'Dela', 'center', W - 70);
    c.fillStyle = '#111'; c.fillRect(0, 210, W, 80); outlined(cfg.head1, W / 2, 222, 50, '#ffffff', '#111', 0.12, 'Dela', 'center', W - SAFE * 2); return; }
  outlined(cfg.head1, W / 2, 48, 110, '#ffffff', '#111', 0.2, 'Dela', 'center', W - SAFE * 2);
  c.fillStyle = '#111'; c.fillRect(0, 190, W, 100); outlined(cfg.head2, W / 2, 205, 70, '#ffe14d', '#111', 0.16, 'Dela', 'center', W - SAFE * 2);
}
function scene(l, u, i) {
  const k = u / Math.max(0.01, l.dur); c.save(); c.beginPath(); c.rect(0, TOP, W, BOT - TOP); c.clip();
  const mood = { boss_okoru: 'angry', boss_gekido: 'angry', me_shock: 'shock', boss_sweat: 'shock', me_guts: 'win', bucho: 'calm' }[l.img] || 'normal'; if (l.fx.two && !l.fx.mood) l.fx.mood = 'normal';
  const mood2 = l.fx.mood || mood;
  if (mood2 === 'angry') { rays('#ff4b4b', '#c8102e', 30, u * 0.3); focus(u); }
  else if (mood2 === 'shock') { rays('#3b3bb8', '#1e1e7a', 30, -u * 0.3); focus(u); }
  else if (mood2 === 'win') rays('#ffd23f', '#ff9f1c', 30, u * 0.6);
  else if (cfg.bgcol) { const g = c.createLinearGradient(0, TOP, 0, BOT); g.addColorStop(0, cfg.bgcol); g.addColorStop(1, '#ffffff'); c.fillStyle = g; c.fillRect(0, TOP, W, BOT - TOP); }
  else { const b = IMG.bg_office, kk = Math.max(W / b.width, (BOT - TOP) / b.height) * 1.05; c.drawImage(b, W / 2 - b.width * kk / 2, TOP, b.width * kk, b.height * kk); c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(0, TOP, W, BOT - TOP); }
  const pop = back(u / 0.28), shake = (mood2 === 'angry' || mood2 === 'shock') && u < 0.5 ? Math.sin(u * 90) * 14 * (1 - u / 0.5) : 0;
  const zoom = 1 + u * 0.03;
  const ev = l.env ? (l.env[Math.floor(u * 30)] ?? 0) : 0; const fr = Math.floor(u * 30), T = (l.fx.nomouth || !cfg.kuchipaku) ? -1 : (ev > 0.2 && fr % 6 < 3 ? (ev > 0.6 ? 1 : 0.4) : 0);
  if (HOOK2 && i === 0 && mood2 === 'normal') focus(u);
  c.save(); c.translate(shake, 0);
  if (HOOK2 && i === 0) { const z = u < 0.3 ? 1.4 - 0.4 * ease(u / 0.3) : u < 0.95 ? 1 : 1 + 0.18 * ease((u - 0.95) / 0.12); c.translate(W / 2, MIDY - 100); c.scale(z, z); c.translate(-W / 2, -(MIDY - 100)); }
  if (l.img === 'boss_sweat') { fit(IMG.boss_okoru, W / 2, MIDY + 230, 1150, 1150, pop * zoom, T); for (const [dx, dy, s] of [[180, -260, 1], [290, -170, 0.8], [120, -120, 0.7]]) { const yy = MIDY + dy + ((u * 120 + dx) % 60); c.fillStyle = '#7fd0ff'; c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.moveTo(W / 2 + dx, yy - 60 * s); c.quadraticCurveTo(W / 2 + dx + 40 * s, yy + 10 * s, W / 2 + dx, yy + 30 * s); c.quadraticCurveTo(W / 2 + dx - 40 * s, yy + 10 * s, W / 2 + dx, yy - 60 * s); c.fill(); c.stroke(); } }
  else if (l.img === 'timecard') { fit(IMG.timecard, W / 2 - 170, MIDY + 60, 560, 900, pop * zoom); fit(IMG.me_smile, W / 2 + 215, MIDY + 330, 540, 900, pop); if (i === 5) stamp('遅刻：上司', W / 2, MIDY - 120, (u - 0.8) / 0.3); else stamp('遅刻 0回', W / 2, MIDY - 120, (u - 1.0) / 0.3); }
  else if (l.fx.two) { const [a, b] = l.fx.two.split(','), R = l.fx.talk === 'L' ? [T, -1] : [-1, T]; fit(IMG[a], W / 2 - 205, MIDY + 280, 520, 940, pop, R[0]); fit(IMG[b], W / 2 + 215, MIDY + 260, 540, 980, pop * zoom, R[1]); }
  else if (l.fx.pair) { fit(IMG[l.img], W / 2 - 170, MIDY + 60, 560, 900, pop * zoom); fit(IMG[l.fx.pair], W / 2 + 215, MIDY + 330, 540, 900, pop); }
  else if (l.fx.small) fit(IMG[l.img], W / 2, MIDY + 80, 820, 900, pop * zoom);
  else if (l.img === 'meisai') fit(IMG[l.img], W / 2, MIDY + 80, 820, 900, pop * zoom);
  else fit(IMG[l.img], W / 2, MIDY + 230, 1150, 1150, pop * zoom, T);
  if (l.fx.sweat) for (const [dx, dy, s] of [[180, -260, 1], [290, -170, 0.8], [120, -120, 0.7]]) { const yy = MIDY + dy + ((u * 120 + dx) % 60); c.fillStyle = '#7fd0ff'; c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.moveTo(W / 2 + dx, yy - 60 * s); c.quadraticCurveTo(W / 2 + dx + 40 * s, yy + 10 * s, W / 2 + dx, yy + 30 * s); c.quadraticCurveTo(W / 2 + dx - 40 * s, yy + 10 * s, W / 2 + dx, yy - 60 * s); c.fill(); c.stroke(); }
  c.restore();
  if (l.fx.stamp) stamp(l.fx.stamp, W / 2, MIDY + (l.fx.sy !== undefined ? +l.fx.sy : (['binsen','calendar','mail_spam','hanko_yama','tegami_w','radio_taisou','lei','fuzaihyou','syorui'].includes(l.img) ? -120 : 465)), (u - (+l.fx.st || 0.6)) / 0.3);
  if (l.fx.burst) burst(l.fx.bx === 'l' ? 250 : 830, l.fx.bx === 't' ? TOP + 330 : BOT - 300, (l.fx.bx === 't' ? 120 : 150) * back(u / 0.25), l.fx.burst); // bx=t: 右上（顔の大きい絵で口にかからない）
  if (l.fx.bolt) { bolt(220, TOP + 330, 1.3 * clamp(u / 0.2)); bolt(850, TOP + 360, 1.1 * clamp(u / 0.25)); }
  if (l.img === 'me_shock') { bolt(220, TOP + 330, 1.3 * clamp(u / 0.2)); bolt(850, TOP + 360, 1.1 * clamp(u / 0.25)); burst(830, BOT - 300, 150 * back(u / 0.25), '!?'); }
  if ((l.img === 'boss_okoru' || l.img === 'boss_gekido') && !l.fx.burst && !l.fx.noburst && !l.fx.two) burst(l.img === 'boss_gekido' ? 210 : 250, l.img === 'boss_gekido' ? TOP + 430 : BOT - 300, 120 * back(u / 0.25), EN ? '!!' : '怒'); // boss_gekido の絵は左下に部下の顔があるので、左上のあいている所に出す
  if (l.img === 'me_guts') burst(830, TOP + 380, 150 * back(u / 0.3), EN ? 'YES!' : 'スカッ');
  c.restore();
  // テロップ（左上）
  const tk = ease(u / 0.18); c.save(); c.globalAlpha = tk; c.translate(-40 * (1 - tk), 0);
  outlined(l.tel, W / 2, TOP + 36, 92, '#ffffff', '#111', 0.24, 'Dela', 'center', W - SAFE * 2); c.restore();
}
function outro(u) {
  rays('#ffd23f', '#ff9f1c', 30, u * 0.6); fit(IMG[cfg.outro_img || 'me_guts'], W / 2, MIDY + 200, 820, 900, back(u / 0.3));
  outlined(EN ? 'SUBSCRIBE\nFOR MORE!' : 'チャンネル登録\nよろしくね！', W / 2, TOP + 60, 100, '#ffffff', '#e8183a', 0.22, 'Dela', 'center'); outlined(cfg.outro_sub || '毎日8本 新しい話を公開中！', W / 2, BOT - 130, 64, '#ffe14d', '#111', 0.2, 'Dela', 'center', W - SAFE * 2);
}
function hookTelop(t) {
  const [a, b] = cfg.hook.split('\n'); const k = back(t / 0.25), al = t > 1.7 ? 1 - (t - 1.7) / 0.3 : 1;
  c.save(); c.globalAlpha = clamp(al); c.translate(W / 2, TOP + 300); c.scale(k, k); c.rotate(-0.03);
  c.fillStyle = '#fff'; c.strokeStyle = '#e8183a'; c.lineWidth = 14; c.beginPath(); c.roundRect(-470, -190, 940, 380, 36); c.fill(); c.stroke();
  outlined(a, 0, -160, 72, '#111', '#fff', 0.05, 'Dela', 'center', 860); if (b) outlined(b, 0, 10, 96, '#e8183a', '#fff', 0.08, 'Dela', 'center', 860);
  c.restore();
}
function frame(t) {
  c.fillStyle = '#111'; c.fillRect(0, 0, W, H); header(t);
  let i = L.findIndex(l => t < l.e + GAP); if (t >= t0) { c.save(); c.beginPath(); c.rect(0, TOP, W, BOT - TOP); c.clip(); outro(t - t0); c.restore(); }
  else { if (i < 0) i = L.length - 1; scene(L[i], Math.max(0, t - (i ? L[i - 1].e + GAP : 0)), i); }
  c.fillStyle = '#111'; c.fillRect(0, BOT, W, H - BOT); outlined(cfg.foot || 'いらすと小劇場', W / 2, BOT + 40, 46, '#ffe14d', '#111', 0.1, 'ZenMaru', 'center');
  if (cfg.hook && cfg.oldhook && t < 2.0) hookTelop(t);
  if (HOOK2 && t < 0.12) { c.fillStyle = `rgba(255,255,255,${0.9 * (1 - t / 0.12)})`; c.fillRect(0, 0, W, H); }  // 冒頭2秒の掴み（状況＋結末が気になる一言）
  outlined(EN ? 'Illustrations: Irasutoya' : 'イラスト：いらすとや', W - SAFE, H - 60, 28, '#bbbbbb', '#111', 0.1, 'ZenMaru', 'right');
  if (cfg.src) outlined(cfg.src, SAFE, H - 100, 26, '#bbbbbb', '#111', 0.1, 'ZenMaru', 'left', W - SAFE * 2); // 出典（ニュース用）
}
if (MODE === 'dur') console.log(TOTAL.toFixed(2), JSON.stringify(L.map(l => +l.s.toFixed(2))));
if (MODE === 'still') for (const s of ARGS) { frame(+s); fs.writeFileSync(`${DIR}/out/s-${s}.png`, cv.toBuffer('image/png')); }
if (MODE === 'frames') { const n = Math.ceil(TOTAL * FPS); for (let f = 0; f < n; f++) { frame(f / FPS); if (!process.stdout.write(Buffer.from(c.getImageData(0, 0, W, H).data.buffer))) await new Promise(r => process.stdout.once('drain', r)); } }
