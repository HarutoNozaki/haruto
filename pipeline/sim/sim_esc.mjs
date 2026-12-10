// エスカレーター 片側空け vs 両側立ち シミュレーション（縦1080x1920）
// node sim_esc.mjs <dir> calc|frames|still t
import fs from 'node:fs';
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
const F = new URL('../fonts/', import.meta.url).pathname;
GlobalFonts.registerFromPath(F + 'DelaGothicOne-Regular.ttf', 'Dela');
GlobalFonts.registerFromPath(F + 'ZenMaruGothic-Bold.ttf', 'Zen');
const [, , DIR, MODE, ARG] = process.argv;
const W = 1080, H = 1920, FPS = 30;
// ---- モデル（単純化した仮定）----
const N = 100, WALK_RATIO = 0.25, LEN = 15, V = 0.5, VW = 1.2, GAP_S = 0.8, GAP_W = 2.0, K = 5, T0 = 4.5;
function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }
function makeEsc(mode) {
  const r = rng(7); const ppl = [];
  for (let i = 0; i < N; i++) ppl.push({ walk: r() < WALK_RATIO, lane: -1, pos: null, done: null });
  const q = [[], []];
  if (mode === 'kata') ppl.forEach(p => q[p.walk ? 1 : 0].push(p));
  else ppl.forEach((p, i) => q[i % 2].push(p));
  return { mode, ppl, q, on: [[], []], arrived: 0, finish: null };
}
function step(e, s, dt) {
  for (let L = 0; L < 2; L++) {
    const lane = e.on[L];
    for (let i = 0; i < lane.length; i++) {
      const p = lane[i]; const walking = e.mode === 'kata' && L === 1;
      let v = walking ? VW : V; let np = p.pos + v * dt;
      if (i > 0) { const gap = walking ? GAP_W : GAP_S; np = Math.min(np, lane[i - 1].pos - gap); np = Math.max(np, p.pos); }
      p.pos = np;
    }
    while (lane.length && lane[0].pos >= LEN) { const p = lane.shift(); p.done = s; e.arrived++; if (e.arrived === N) e.finish = s; }
    const walking = e.mode === 'kata' && L === 1, gap = walking ? GAP_W : GAP_S;
    if (e.q[L].length && (!lane.length || lane[lane.length - 1].pos >= gap)) { const p = e.q[L].shift(); p.lane = L; p.pos = 0; lane.push(p); }
  }
}
function simulate() {
  const A = makeEsc('kata'), B = makeEsc('ryou'); const dt = 1 / (FPS * 4); const frames = [];
  let s = 0;
  const snap = () => frames.push([A, B].map(e => ({ q: e.q.map(x => x.map(p => p.walk)), on: e.on.map(l => l.map(p => [p.pos, p.walk])), arrived: e.arrived, finish: e.finish })));
  snap();
  while ((A.finish === null || B.finish === null) && s < 600) {
    for (let k = 0; k < 4 * 1; k++) { step(A, s, dt); step(B, s, dt); s += dt; }
    if (Math.abs((s * FPS / K) - Math.round(s * FPS / K)) < 1e-6 || true) { if (frames.length * K / FPS <= s) snap(); }
  }
  for (let i = 0; i < FPS * 3; i++) snap();
  return { frames, kata: A.finish, ryou: B.finish };
}
const SIM = simulate();
if (MODE === 'calc') { console.log(JSON.stringify({ kata: Math.round(SIM.kata), ryou: Math.round(SIM.ryou), simFrames: SIM.frames.length })); process.exit(0); }
const cfg = JSON.parse(fs.readFileSync(`${DIR}/timeline.json`));
// ---- 描画 ----
const cv = createCanvas(W, H), c = cv.getContext('2d');
const ESC = [{ x: 80, title: '片側空け', sub: '歩く人は右' }, { x: 580, title: '両側立ち', sub: '全員止まる' }];
const EW = 420, TOP = 470, BOT = 1090, PX = (BOT - TOP) / LEN;
function txt(s, x, y, size, fill, stroke = '#111', font = 'Dela', align = 'center', sw = 0.2) {
  c.font = `${size}px ${font}`; c.textAlign = align; c.textBaseline = 'middle'; c.lineJoin = 'round';
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = size * sw; c.strokeText(s, x, y); }
  c.fillStyle = fill; c.fillText(s, x, y);
}
function person(x, y, walk, r = 15) {
  c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(x + 3, y + 4, r, r, 0, 0, 7); c.fill();
  c.fillStyle = walk ? '#ff8a1f' : '#2f7cf6'; c.beginPath(); c.ellipse(x, y + r * 0.25, r * 1.05, r * 0.8, 0, 0, 7); c.fill();
  c.fillStyle = '#ffd9b8'; c.beginPath(); c.arc(x, y - r * 0.3, r * 0.6, 0, 7); c.fill();
  c.fillStyle = '#3b2a20'; c.beginPath(); c.arc(x, y - r * 0.45, r * 0.5, Math.PI, 0); c.fill();
}
function frame(t) {
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1d2340'); g.addColorStop(1, '#2d3a66');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  const si = Math.max(0, Math.min(SIM.frames.length - 1, Math.floor((t - T0) * FPS)));
  const fr = SIM.frames[t < T0 ? 0 : si]; const simS = Math.min(Math.max(0, (t - T0) * K), SIM.kata);
  txt('エスカレーター', W / 2, 120, 84, '#fff');
  txt('100人が早く上がれるのは？', W / 2, 225, 62, '#ffe14d');
  ESC.forEach((E, k) => {
    const st = fr[k];
    txt(E.title, E.x + EW / 2, 330, 64, k ? '#7fd3ff' : '#ffb27a');
    txt(E.sub, E.x + EW / 2, 400, 34, '#fff', '#111', 'Zen');
    // 本体
    c.fillStyle = '#9aa3b5'; c.fillRect(E.x - 14, TOP - 10, EW + 28, BOT - TOP + 20);
    c.fillStyle = '#3c4252'; c.fillRect(E.x, TOP, EW, BOT - TOP);
    const off = ((t < T0 ? 0 : simS) * V * PX) % 28;
    c.strokeStyle = '#555d70'; c.lineWidth = 3;
    for (let y = BOT + off - 28; y > TOP; y -= 28) { c.beginPath(); c.moveTo(E.x, y); c.lineTo(E.x + EW, y); c.stroke(); }
    c.strokeStyle = '#ffd34d'; c.lineWidth = 4; c.setLineDash([18, 14]); c.beginPath(); c.moveTo(E.x + EW / 2, TOP); c.lineTo(E.x + EW / 2, BOT); c.stroke(); c.setLineDash([]);
    // 乗っている人
    st.on.forEach((lane, L) => lane.forEach(([pos, walk]) => person(E.x + EW / 4 + L * EW / 2, BOT - pos * PX, walk)));
    // 列（下）
    st.q.forEach((ql, L) => ql.forEach((walk, i) => {
      const col = i % 6, row = Math.floor(i / 6);
      person(E.x + 22 + col * 34 + L * EW / 2, BOT + 40 + row * 29, walk, 12);
    }));
    // 到着カウンター
    c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(E.x, TOP - 58 - 0, EW, 0);
    if (st.finish !== null) {
      c.fillStyle = k ? 'rgba(40,160,255,.92)' : 'rgba(255,120,40,.92)'; const by = 560;
      c.beginPath(); c.roundRect(E.x - 6, by, EW + 12, 150, 24); c.fill();
      txt('全員ゴール！', E.x + EW / 2, by + 50, 50, '#fff');
      txt(`${Math.round(st.finish)}秒`, E.x + EW / 2, by + 112, 60, '#ffe14d');
    }
  });
  // カウンター帯
  ESC.forEach((E, k) => { const st = fr[k]; c.fillStyle = 'rgba(0,0,0,.55)'; c.beginPath(); c.roundRect(E.x + 60, 1705, EW - 120, 76, 20); c.fill(); txt(`上に着いた ${st.arrived}人`, E.x + EW / 2, 1743, 40, '#fff', null, 'Zen'); });
  txt(`経過 ${Math.floor(simS)}秒`, W / 2, 1830, 52, '#fff');
  txt('×5倍速', W - 110, 1830, 30, '#ffe14d', null, 'Zen');
  // 凡例
  person(150, 1890 - 20, false, 12); txt('止まる人', 230, 1870, 30, '#fff', null, 'Zen');
  person(420, 1890 - 20, true, 12); txt('歩く人', 490, 1870, 30, '#fff', null, 'Zen');
  txt('シミュレーション（仮定は説明欄）', 820, 1870, 26, '#cfd6e6', null, 'Zen');
  // 字幕
  const cap = cfg.caps.find(x => t >= x.s && t < x.e);
  if (cap) { c.fillStyle = 'rgba(0,0,0,.7)'; c.beginPath(); c.roundRect(60, 1500, W - 120, 180, 30); c.fill();
    const ls = cap.text.split('\n'); ls.forEach((l, i) => txt(l, W / 2, 1590 - (ls.length - 1) * 38 + i * 76, 54, '#fff', '#000', 'Zen', 0.12)); }
  // 最後の問いかけ
  if (t > cfg.T - 6) { c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(0, 700, W, 560);
    txt('あなたは', W / 2, 820, 80, '#fff'); txt('歩く派？止まる派？', W / 2, 960, 86, '#ffe14d'); txt('コメントで教えて！', W / 2, 1110, 64, '#fff'); }
}
if (MODE === 'still') { frame(+ARG); fs.writeFileSync(`${DIR}/out/still_${ARG}.png`, cv.toBuffer('image/png')); }
else { const n = Math.ceil(cfg.T * FPS); for (let i = 0; i < n; i++) { frame(i / FPS); process.stdout.write(Buffer.from(c.getImageData(0, 0, W, H).data.buffer)); } }
