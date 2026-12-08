// もしも世界中の給料が同じになったら — 5-min flat explainer, 1920x1080, code-drawn.
import fs from 'node:fs';
import * as L from './lib2.mjs';
import { scenes } from './scenes.mjs';
const { createCanvas, W, H, TL, LS, lineAt, caption, camera, lerp, ease, prog } = L;
const FPS = 30;
const canvas = createCanvas(W, H), ctx = canvas.getContext('2d');

export function frame(t) {
  const i = lineAt(t), u = t - LS[i], end = (LS[i + 1] ?? TL.duration) - LS[i];
  const line = TL.lines[i]; globalThis.__BASE = LS[i]; globalThis.__U = u;
  const cap = k => Math.max(0, (line.caps[Math.min(k, line.caps.length - 1)].s - LS[i]));
  ctx.save();
  const sc = scenes[i]; const z = sc.zoom === false ? 1 : lerp(1, 1.035, ease(u / Math.max(1, end)));
  camera(ctx, z, sc.cx ?? W / 2, sc.cy ?? H / 2);
  sc.draw(ctx, u, { t, end, cap, line, i });
  ctx.restore();
  // short white flash on cuts
  const f = Math.max(0, 1 - u / 0.12); if (f > 0 && i > 0 && sc.flash !== false) { ctx.fillStyle = `rgba(255,255,255,${0.5 * f})`; ctx.fillRect(0, 0, W, H); }
  caption(ctx, t);
}
const a = process.argv;
if (a[2] === 'still') for (const s of a.slice(3)) { frame(+s); fs.writeFileSync(new URL(`./out/s-${s}.png`, import.meta.url), canvas.toBuffer('image/png')); }
else if (a[2] === 'line') { for (const s of a.slice(3)) { const i = +s - 1; const tt = TL.lines[i].caps.at(-1).s + 0.3; frame(tt); fs.writeFileSync(new URL(`./out/l-${s}.png`, import.meta.url), canvas.toBuffer('image/png')); } }
else if (a[2] === 'info') { console.log(TL.estimated ? 'ESTIMATED' : 'REAL', TL.duration.toFixed(1)); TL.lines.forEach((l, i) => console.log(i + 1, LS[i].toFixed(2), l.caps.map(c => c.text).join(' | '))); }
else if (a[2] === 'cues') { for (let t = 0; t < TL.duration; t += 0.1) frame(t); fs.writeFileSync(new URL('./audio/tl_dump.json', import.meta.url), JSON.stringify(TL)); const r = { cuts: LS, pop: [...L.CUES.pop].sort((x, y) => x - y), stamp: [...L.CUES.stamp].sort((x, y) => x - y) }; fs.writeFileSync(new URL('./audio/cues.json', import.meta.url), JSON.stringify(r)); console.log(r.pop.length, r.stamp.length); }
else if (a[2] === 'frames') { const t0 = +(a[3] || 0), t1 = +(a[4] || TL.duration); for (let k = Math.round(t0 * FPS); k < Math.round(t1 * FPS); k++) { frame(k / FPS); const b = Buffer.from(canvas.data()); let off = 0; while (off < b.length) { try { off += fs.writeSync(1, b, off, b.length - off); } catch (e) { if (e.code !== 'EAGAIN') throw e; } } } }
