// 「アニメでわかる歴史の教科書」アイコン 800x800・バナー 2560x1440（オリジナル）
import fs from 'node:fs';
import { createCanvas, text, G, shape, E, L, curve } from '../../silent/urashima2/toon.mjs';
import { person, POSE } from '../../silent/urashima2/eli.mjs';
import { handAxe } from '../../silent/rekishi01/art.mjs';
import * as FX from '../../short/flashy.mjs';
G.clean = true; G.t = 1.0;
function boardBg(c, w, h, frame) { c.fillStyle = '#8a5a32'; c.fillRect(0, 0, w, h); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2f5a46'); g.addColorStop(1, '#234536'); c.fillStyle = g; c.fillRect(frame, frame, w - frame * 2, h - frame * 2);
  c.save(); c.globalAlpha = 0.07; for (let k = 0; k < 30; k++) { const x = (Math.sin(k * 12.9) * 0.5 + 0.5) * w, y = (Math.sin(k * 7.3) * 0.5 + 0.5) * h; curve([[x, y], [x + w * 0.1, y + 15], [x + w * 0.22, y - 6]], { w: 2, color: '#ffffff' }); } c.restore(); }
function scroll(c, x, y, s, k = 1) { c.save(); c.translate(x, y); c.scale(s, s); shape([[-170, -60], [170, -60], [170, 60], [-170, 60]], '#f4ead0', { w: 1.2 });
  for (const sx of [-1, 1]) { E(sx * 180, 0, 22, 74, '#b8743a', { w: 1 }); } L([-130, 0], [130, 0], { w: 1, color: '#8a6a3a' }); for (const [px, col] of [[-110, '#f08a5a'], [-40, '#f0b85a'], [30, '#8ad06a'], [100, '#6ab0f0']]) E(px, 0, 13, 13, col, { w: 0.8 }); c.restore(); }
// ---------- アイコン ----------
{ const S = 800, cv = createCanvas(S, S), c = cv.getContext('2d'); G.ctx = c; boardBg(c, S, S, 0);
  c.save(); c.globalAlpha = 0.2; E(400, 330, 300, 300, '#f6d24a', { stroke: null }); c.restore();
  text(c, '歴史', 400, 175, { size: 160, color: '#ffffff', ow: 0 }); c.save(); c.globalAlpha = 0.85; L([250, 268], [550, 268], { w: 3, color: '#f6d24a' }); c.restore();
  person(330, 760, 'shinjin', { s: 1.45, f: 1, face: { eyes: 'happy', mouth: 'smile', blush: true }, pose: { armF: [1.6, 2.2], armB: [-0.3, -0.2] } });
  scroll(c, 540, 560, 0.62);
  fs.writeFileSync(new URL('./icon.png', import.meta.url), cv.toBuffer('image/png')); }
// ---------- バナー（中央 1546x423 が全端末で見える範囲）----------
{ const W = 2560, H = 1440, cv = createCanvas(W, H), c = cv.getContext('2d'); G.ctx = c; boardBg(c, W, H, 0);
  // 年表の帯（左右に流れる）
  const y = 880; L([540, y], [2020, y], { w: 3, color: 'rgba(255,255,255,0.55)' });
  [['旧石器', '#6ab0f0'], ['縄文', '#8ad06a'], ['弥生', '#c0d06a'], ['古墳', '#f0d06a'], ['飛鳥', '#f0b85a'], ['奈良', '#f0985a'], ['平安', '#f08a8a'], ['鎌倉', '#d08af0'], ['室町', '#a08af0'], ['戦国', '#8a9af0'], ['江戸', '#6ac0d0'], ['明治', '#6ad0a0'], ['大正', '#a0d06a'], ['昭和', '#f0c06a'], ['平成', '#f0a06a'], ['令和', '#f07a7a']]
    .forEach(([s, col], i) => { const x = 580 + i * 93; E(x, y, 11, 11, col, { w: 0.8 }); c.save(); c.globalAlpha = 0.8; text(c, s, x, y + 32, { size: s.length > 2 ? 22 : 26, color: '#ffffff', ow: 0 }); c.restore(); });
  person(700, 850, 'shinjin', { s: 0.95, f: 1, seed: 3, face: { eyes: 'happy', mouth: 'smile' }, pose: { armF: [2.4, 2.8] } });
  person(850, 850, 'enjin', { s: 0.95, f: 1, lean: 0.2, face: { eyes: 'happy', mouth: 'smile' } });
  person(1720, 850, 'ninja', { s: 0.95, f: -1, face: { eyes: 'happy', mouth: 'smile' } }); person(1860, 850, 'lord', { s: 0.92, f: -1, seed: 2, face: { eyes: 'normal', mouth: 'smile' } });
  FX.big(c, 'アニメでわかる', W / 2, 585, 78, FX.WHITE, { rot: 0 });
  FX.big(c, '歴史の教科書', W / 2, 690, FX.fit(c, '歴史の教科書', 130, 780, 'Dela'), FX.GOLD, { rot: 0 });
  shape([[W / 2 - 300, 778], [W / 2 + 300, 778], [W / 2 + 300, 830], [W / 2 - 300, 830]], '#e2483d', { w: 1 }); text(c, '旧石器時代から現代まで、毎日更新', W / 2, 804, { size: 34, color: '#ffffff', ow: 0 });
  fs.writeFileSync(new URL('./banner.png', import.meta.url), cv.toBuffer('image/png'));
  // 確認用: 安全エリア枠
  c.strokeStyle = '#ff00ff'; c.lineWidth = 4; c.strokeRect((W - 1546) / 2, (H - 423) / 2, 1546, 423); fs.writeFileSync('/tmp/claude-0/banner_safe.png', cv.toBuffer('image/png')); }
