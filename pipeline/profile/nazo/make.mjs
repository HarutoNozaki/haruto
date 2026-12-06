// 「なぞときアニメ研究所」アイコン 800x800・バナー 2560x1440（オリジナル）
import fs from 'node:fs';
import { createCanvas, text, G, shape, E, L } from '../../silent/urashima2/toon.mjs';
import { person } from '../../silent/urashima2/eli.mjs';
import * as FX from '../../short/flashy.mjs';
G.clean = true; G.t = 1.0;
function night(c, w, h) { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#141a3a'); g.addColorStop(1, '#2b2257'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  for (let k = 0; k < 90; k++) { const x = (Math.sin(k * 12.9898) * 43758.5 % 1 + 1) % 1 * w, y = (Math.sin(k * 78.233) * 12345.6 % 1 + 1) % 1 * h * 0.7; c.fillStyle = `rgba(255,255,255,${0.3 + (k % 5) * 0.12})`; c.fillRect(x, y, 3, 3); } }
function loupe(c, x, y, r) { c.save(); c.globalAlpha = 0.25; E(x, y, r, r, '#bfe6ff', { stroke: null }); c.restore(); E(x, y, r, r, null, { w: 3.2, color: '#f6d24a', stroke: '#f6d24a', fill: null });
  c.save(); c.lineCap = 'round'; c.strokeStyle = '#1b1b1b'; c.lineWidth = r * 0.34; c.beginPath(); c.moveTo(x + r * 0.74, y + r * 0.74); c.lineTo(x + r * 1.5, y + r * 1.5); c.stroke(); c.strokeStyle = '#8a5a32'; c.lineWidth = r * 0.24; c.stroke(); c.restore();
  c.save(); c.strokeStyle = '#f6d24a'; c.lineWidth = r * 0.12; c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); c.restore(); }
// ---------- アイコン ----------
{ const S = 800, cv = createCanvas(S, S), c = cv.getContext('2d'); G.ctx = c; night(c, S, S);
  E(610, 170, 90, 90, '#fff4c2', { stroke: null });
  shape([[60, 800], [300, 470], [540, 800]], '#d9a84e', { w: 1.2 }); shape([[300, 470], [540, 800], [420, 800]], '#b88a3a', { w: 0 });
  person(560, 780, 'ninja', { s: 1.3, f: -1, face: { eyes: 'happy', mouth: 'open' }, pose: { armF: [2.2, 2.6] } });
  loupe(c, 330, 330, 150);
  text(c, '？', 330, 335, { size: 210, color: '#ffffff', ow: 0 });
  fs.writeFileSync(new URL('./icon.png', import.meta.url), cv.toBuffer('image/png'));
  const r = createCanvas(S, S), rc = r.getContext('2d'); rc.beginPath(); rc.arc(S / 2, S / 2, S / 2, 0, 7); rc.clip(); rc.drawImage(cv, 0, 0); fs.writeFileSync('/tmp/nazo_icon_round.png', r.toBuffer('image/png')); }
// ---------- バナー（中央 1546x423 が全端末で見える）----------
{ const W = 2560, H = 1440, cv = createCanvas(W, H), c = cv.getContext('2d'); G.ctx = c; night(c, W, H);
  E(1960, 560, 70, 70, '#fff4c2', { stroke: null });
  shape([[520, 930], [720, 640], [920, 930]], '#d9a84e', { w: 1 }); shape([[720, 640], [920, 930], [820, 930]], '#b88a3a', { w: 0 });
  c.fillStyle = '#1c1640'; c.fillRect(0, 900, W, H - 900);
  person(1000, 910, 'ninja', { s: 0.9, f: 1, face: { eyes: 'happy', mouth: 'smile' } });
  person(1600, 910, 'lord', { s: 0.9, f: -1, seed: 2, face: { eyes: 'normal', mouth: 'open' } });
  person(1760, 910, 'shinjin', { s: 0.9, f: -1, seed: 3, face: { eyes: 'happy', mouth: 'smile' }, pose: { armF: [2.4, 2.8] } });
  FX.big(c, '伝説・昔話・歴史の', W / 2, 590, 64, FX.WHITE, { rot: 0 });
  FX.big(c, 'なぞときアニメ研究所', W / 2, 690, FX.fit(c, 'なぞときアニメ研究所', 120, 1100, 'Dela'), '#ffe14d', { rot: 0 });
  shape([[W / 2 - 330, 778], [W / 2 + 330, 778], [W / 2 + 330, 832], [W / 2 - 330, 832]], '#e2483d', { w: 1 }); text(c, '毎日10時・16時に新しいなぞを公開！', W / 2, 805, { size: 36, color: '#ffffff', ow: 0 });
  fs.writeFileSync(new URL('./banner.png', import.meta.url), cv.toBuffer('image/png')); }
