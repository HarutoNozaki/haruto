// Model sheet: index.html?test=model (drawn with the real puppets and pieces)
import { drawNoah, drawAnimal, drawBird, mul, Tm, Sm } from './puppets.js';
import { buildSet, drawP, M_, drawRods } from './set.js';

const P = {
  stand: { F: [20, 98], B: [26, 66], staff: true, head: -.05 },
  reach: { F: [76, -40], B: [26, 66], staff: true, head: -.4, rot: -.04, hF: -.4 },
  hamUp: { F: [-6, -64], B: [30, 70], hammer: true, hamA: -2.1, head: -.06, rot: -.04 },
  hamDn: { F: [86, 26], B: [30, 70], hammer: true, hamA: -1.35, head: .08, rot: .06 },
  beckon: { F: [44, -16], B: [26, 66], staff: true, head: -.06, hF: -1.2, sx: -1 },
  worship: { F: [66, -84], B: [52, -70], head: -.46, rot: -.06, hF: -.6, hB: -.4 }
};
export function run(test, { tr, fr, t }) {
  const S = buildSet();
  tr.setTransform(1, 0, 0, 1, 0, 0); tr.fillStyle = '#fff'; tr.fillRect(0, 0, 1920, 1080);
  const C = [1, 0, 0, 1, 0, 0];
  const label = (x, y, s) => { fr.save(); fr.setTransform(1, 0, 0, 1, 0, 0); fr.font = '600 22px "Cormorant Garamond"'; fr.fillStyle = '#2b170d'; fr.textAlign = 'center'; fr.fillText(s, x, y); fr.restore(); };
  // Row 1: Noah key poses (scale .62 as in the film, and one at 1.0)
  const big = drawNoah(tr, C, { ...P.stand, x: 150, y: 300, s: 1 });
  drawRods(tr, big.rods, big.rods.map((q, j) => [q[0] - 80 + j * 30, 1080]), 2, .5);
  label(150, 40, 'NOAH (1.0×) · open-cut face');
  Object.entries(P).forEach(([n, p], i) => {
    const x = 400 + i * 150, y = 330;
    drawNoah(tr, C, { ...p, x, y, s: .62 });
    label(x, 500, n);
  });
  // Row 2: animals
  [['elephant', 1110, .56], ['giraffe', 1380, .56], ['lion', 1600, .56], ['rabbit', 1800, .8]].forEach(([k, x, s], i) => {
    drawAnimal(tr, C, k, { x, y: 500, s, ph: .8 + i }); drawAnimal(tr, C, k, { x: x - 60, y: 492, s: s * .9, ph: 2.2 + i });
    label(x, 530, k + ' ×2');
  });
  drawBird(tr, C, 'bird', { x: 1150, y: 150, flap: 1 }); drawBird(tr, C, 'dove', { x: 1350, y: 140, flap: 2, olive: true, s: .9 });
  label(1250, 220, 'bird · dove with olive');
  // Row 3: the ark complete, the water strips, the rainbow, heaven roundel, cloud, plaque
  const MA = mul(Tm(560, 1010), Sm(.95));
  for (const pc of [S.ark.planks, S.ark.cabin, S.ark.roof]) drawP(tr, MA, pc);
  drawP(tr, mul(MA, Tm(78, -262)), S.ark.shutter);
  drawP(tr, mul(MA, mul(Tm(-520, 0), [Math.cos(-.11), Math.sin(-.11), -Math.sin(-.11), Math.cos(-.11), 0, 0])), S.ark.ramp);
  drawP(tr, mul(MA, Tm(-560, -560)), S.ark.ribs);
  label(560, 1060, 'the ark: ribs → planks → cabin → roof, ramp, shutter');
  tr.save(); tr.beginPath(); tr.rect(1000, 560, 920, 520); tr.clip();
  drawP(tr, M_(C, 980, 0, .5, 0), S.rainbow);
  [0, 1, 2, 3].forEach(k => drawP(tr, M_(C, 1000, 900 + k * 40 - 300 + 300, .5), S.water[k][0]));
  tr.restore();
  drawP(tr, M_(C, 1210, 690, .5), S.heaven); drawP(tr, M_(C, 1700, 650, .45), S.clouds[0]);
  label(1460, 1060, 'rainbow · water strips (4) · heaven roundel · storm cloud');
  return { lamps: [[300, 200, 1, .9], [900, 300, .9, .9], [1500, 250, 1, .9], [700, 800, .8, .9], [1500, 850, .9, .9]], cam: [960, 540, 1], sigB: 900, sigC: 140, amb: .4, expo: 1.0, vign: .3, sat: 1.1, contrast: .12, bloom: .2 };
}
