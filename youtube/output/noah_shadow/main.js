// Noah's Ark — a wordless shadow play (lemo-opuscar, Shadow Puppetry style)
import { makeGL } from './gl.js';
import { canvas, DYE } from './carve.js';
import { clamp, lerp, seg, ss, eio, eo, ei, back, vnoise } from '/core/lib.js';
import { drawNoah, NOAH_FOOT, drawAnimal, drawBird, buildNoah, buildAnimals, mul, Tm, Rm, Sm, ap } from './puppets.js';
import { buildSet, drawP, press, lift, groundY, M_, DOOR, RAMP, WATER_TOP, RAINBOW, drawFrame, drawAudience, drawRods } from './set.js';
import { T, DUR, SHOTS, shotAt, BEAT } from './story.js';

const qs = new URLSearchParams(location.search);
const W = 1920, H = 1080;
const [trc, tr] = canvas(W, H), [frc, fr] = canvas(W, H), [lmc, lm] = canvas(W, H);
const GL = makeGL(document.getElementById('gl'));
for (const f of ['600', '700']) await document.fonts.load(`${f} 40px "Cormorant Garamond"`);
await document.fonts.load('800 40px "Shippori Mincho"', 'ノアの方舟おしまい影絵');
const TEST = qs.get('test');
const testMod = TEST ? await import('./test.js') : null;
buildNoah(); buildAnimals(); const S = buildSet();
const E = (t, a, b) => ss(seg(t, a, b));

// ================= World layout =================
export const AX = 1250, AS = 1.15, AGROUND = 942;      // ark pivot (hull bottom centre) on the ground
export const NS = .74;                                 // Noah's scale
const footY = x => groundY(x) + 6;
const noahY = x => footY(x) - NOAH_FOOT * NS;
const RW = { x0: AX + RAMP.x0 * AS, y0: AGROUND + RAMP.y0 * AS, x1: AX + RAMP.x1 * AS, y1: AGROUND + RAMP.y1 * AS };
const DOORX = AX + (DOOR[0] + DOOR[2]) / 2 * AS;
const surfaceAt = x => x < RW.x0 ? footY(x) : x > RW.x1 ? RW.y1 : lerp(RW.y0, RW.y1, (x - RW.x0) / (RW.x1 - RW.x0)) - 4;

// ================= Lamps =================
const LP = [[1000, 230], [600, 260], [1150, 300], [300, 380], [960, 170], [1660, 420], [230, 250]];
const SCHED = { 0: [[T.lamp0, 1]], 1: [[T.parts[2], 1], [T.snuff[1], 0], [T.relight1, 1]], 2: [[T.parts[4], 1], [T.snuff[0], 0], [T.relight2, 1]], 3: [[T.relight3, 1]], 4: [[T.glory[0], 1]], 5: [[T.glory[1], 1]], 6: [[T.glory[2], 1]] };
const BOLTS = [[700, 120], [1500, 110], [380, 100], [1100, 130]];
function lampI(k, t) {
  const fl = 1 + .06 * (vnoise(t * 7 + k * 13) - .5) * 2 + .03 * Math.sin(t * 23 + k);
  let ev = null; for (const e of SCHED[k]) if (t >= e[0]) ev = e;
  let I = 0;
  if (ev) {
    const u = t - ev[0];
    if (ev[1]) I = u < .3 ? lerp(0, 1, eo(u / .3)) + .5 * Math.sin(u / .3 * Math.PI) : 1;
    else { const v = u / .35; I = v < 1 ? (1 - v) * (.7 + .3 * Math.sin(v * 40)) : 0; }
  }
  if (t > T.dark) { const v = (t - T.dark) / .35; I *= v < 1 ? (1 - v) * (.7 + .3 * Math.sin(v * 40)) : 0; }
  return Math.max(0, I * fl);
}
function flashI(t) {   // lightning: a bare lamp flashed behind the cloth
  let I = 0, at = null;
  T.flash.forEach((f, i) => { const u = t - f; if (u >= 0 && u < .6) { const v = 3.2 * Math.exp(-u / .07) + (u > .14 ? 1.6 * Math.exp(-(u - .14) / .06) : 0); if (v > I) { I = v; at = BOLTS[i]; } } });
  return [I, at];
}
function lamps(t) {
  const L = LP.map(([x, y], k) => [x, y, lampI(k, t), .95]);
  const [fI, at] = flashI(t); if (fI > .01) L.push([at[0], at[1] + 120, fI, 1.2]);
  return L;
}

// ================= Water, ark =================
function strip(k, t) {   // {top (world y), lift u}
  const r = E(t, T.rise[k], T.rise[k] + .7), li = seg(t, T.fall[3 - k], T.fall[3 - k] + .9);
  return { top: WATER_TOP[k] + (1 - eo(r)) * 560, r, li, level: WATER_TOP[k] + (1 - eo(r)) * 560 + ss(li) * 420 };
}
function ark(t) {
  let surf = 2000; for (let k = 0; k < 4; k++) { const s = strip(k, t); if (s.r > 0) surf = Math.min(surf, s.level); }
  const by = Math.min(AGROUND, surf + 46);
  const storm = E(t, T.rain0, T.rain0 + 1) * (1 - E(t, T.stop - .2, T.stop + 1.5));
  const float = clamp((AGROUND - by) / 60);
  const amp = float * (.012 + .05 * storm);
  const rot = amp * Math.sin(t * (1.6 + 1.4 * storm)) + amp * .4 * Math.sin(t * 3.1 + 1);
  const dy = float * (4 + 10 * storm) * Math.sin(t * 2.2 + .5);
  return { x: AX, y: by + dy, rot };
}
const arkM = (C, A) => mul(C, mul(Tm(A.x, A.y), mul(Rm(A.rot), Sm(AS))));

// ================= Noah's performance =================
const P = {
  stand: { F: [20, 98], B: [26, 66], staff: true, head: -.05, bendF: 1, bendB: 1 },
  look: { F: [20, 98], B: [26, 66], staff: true, head: -.32, bendF: 1, bendB: 1 },
  reach: { F: [76, -40], B: [26, 66], staff: true, head: -.4, rot: -.04, hF: -.4, bendF: 1, bendB: 1 },
  hamUp: { F: [-6, -64], B: [30, 70], hammer: true, hamA: -2.1, head: -.06, rot: -.04, bendF: 1 },
  hamDn: { F: [86, 26], B: [30, 70], hammer: true, hamA: -1.35, head: .08, rot: .06, bendF: 1 },
  hamRest: { F: [26, 94], B: [30, 70], hammer: true, hamA: -.4, head: -.2, rot: 0, bendF: 1 },
  welcome: { F: [70, 20], B: [26, 66], staff: true, head: .02, rot: .04, hF: -.6, bendF: 1 },
  beckon: { F: [44, -16], B: [26, 66], staff: true, head: -.06, hF: -1.2, bendF: 1 },
  walk: { F: [30, 92], B: [26, 66], staff: true, head: 0, rot: .06 },
  worship: { F: [66, -84], B: [52, -70], staff: false, head: -.46, rot: -.06, hF: -.6, hB: -.4, bendF: 1, bendB: 1 }
};
function mix(A, B, u) {
  const o = { ...A };
  for (const k of Object.keys(B)) { const a = A[k], b = B[k]; if (typeof b === 'number' && typeof a === 'number' && !k.startsWith('bend')) o[k] = lerp(a, b, u); else if (Array.isArray(b) && Array.isArray(a)) o[k] = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; else o[k] = u < .5 ? (a ?? b) : b; }
  for (const k of ['rot', 'head', 'hF', 'hB']) if (o[k] == null) o[k] = lerp(A[k] || 0, B[k] || 0, u);
  return o;
}
function noah(t) {   // → {pose, blur, alpha} or null
  let p, x, sx = 1, o = {};
  if (t < T.noahIn) return null;
  if (t < 5.0) {
    x = 420;
    p = t < T.heaven ? P.stand : t < T.pose ? mix(P.stand, P.look, E(t, T.heaven, T.heaven + .5)) : mix(P.look, P.reach, back(seg(t, T.pose - .1, T.pose + .25), 1.4));
    const pr = press(seg(t, T.noahIn, T.noahIn + .55)); o = { s: pr.s, blur: pr.blur, alpha: pr.alpha };
  } else if (t < T.hammer0) {   // shuffle to the hull, swap staff for hammer
    const u = E(t, 5.0, T.hammer0); x = lerp(420, 760, u);
    p = mix(u < .5 ? mix(P.reach, P.walk, u * 2) : { ...P.walk, staff: false, hammer: true, hamA: -.4 }, P.hamRest, ss(seg(u, .6, 1)));
    p = { ...p, staff: u < .5, hammer: u >= .5, hamA: p.hamA ?? -.4 };
    p.y = -Math.abs(Math.sin(u * Math.PI * 7)) * 6;
  } else if (t < T.hammer1 + .3) {   // one hammer stroke per beat, landing on the beat
    x = 760; const f = ((t - T.parts[0]) / BEAT % 1 + 1) % 1, n = Math.floor((t - T.parts[0]) / BEAT);
    if (t < T.parts[0] - .3) p = mix(P.hamRest, P.hamUp, E(t, T.hammer0, T.parts[0] - .3));
    else if (t < T.parts[0]) p = mix(P.hamUp, P.hamDn, ei(seg(t, T.parts[0] - .3, T.parts[0])));
    else if (t > T.hammer1) p = mix(P.hamDn, P.hamRest, E(t, T.hammer1, T.hammer1 + .3));
    else p = f < .12 ? P.hamDn : f < .72 ? mix(P.hamDn, P.hamUp, eio(seg(f, .12, .72))) : mix(P.hamUp, P.hamDn, ei(seg(f, .72, 1)));
  } else if (t < T.parade0) {       // admire the ark, then shuffle to the foot of the ramp and turn round
    const u = E(t, 13.0, 13.9); x = lerp(760, 600, u);
    p = mix(P.hamRest, { ...P.walk, hammer: false, staff: true }, u); p = { ...p, hammer: u < .5, staff: u >= .5 };
    if (u > 0 && u < 1) p.y = -Math.abs(Math.sin(u * Math.PI * 6)) * 6;
    if (t > 13.75) sx = -1;
  } else if (t < T.noahUp) {        // greet the animals; beckon the last pair
    x = 600; sx = -1;
    const wav = .5 + .5 * Math.sin((t - T.parade0) * 2.2);
    p = mix(P.stand, P.welcome, .35 + .5 * wav);
    if (t > T.beckon) { const b = E(t, T.beckon, T.beckon + .3); p = mix(p, { ...P.beckon, hF: -1.2 + .6 * Math.sin((t - T.beckon) * 14) }, b); }
  } else {                           // up the ramp and into the ark (lift off at the door)
    if (t < 50) {
      const u = seg(t, T.noahUp, 22.05); x = lerp(600, DOORX - 10, u); sx = 1;
      p = { ...P.walk, y: -Math.abs(Math.sin(u * Math.PI * 9)) * 7 };
      const lf = lift(seg(t, 22.05, 22.4)); o = { s: lf.s, blur: lf.blur, alpha: lf.alpha, dy: lf.dy };
      if (t > 22.42) return null;
    } else {                         // out again after the flood
      if (t < T.noahOut) return null;
      const u = seg(t, T.noahOut + .2, 51.4); x = lerp(DOORX - 10, 640, eio(u)); sx = t < 51.6 ? -1 : 1;
      p = { ...P.walk, y: u > 0 && u < 1 ? -Math.abs(Math.sin(u * Math.PI * 8)) * 7 : 0 };
      const pr = press(seg(t, T.noahOut, T.noahOut + .5)); o = { s: pr.s, blur: pr.blur, alpha: pr.alpha };
      if (t > 51.6) p = mix(P.stand, P.look, E(t, T.lookUp, T.lookUp + .8));
      if (t > T.arms) p = mix(p, P.worship, E(t, T.arms, T.arms + .9));
    }
  }
  const sy = (x >= RW.x0 - 5 && x <= RW.x1 + 5 && t > 20 && (t < 23 || t > 50)) ? surfaceAt(x) - NOAH_FOOT * NS : noahY(x);
  // Hand tremor (the puppet is alive in the hand)
  const q = { ...p, x: x + (vnoise(t * 2.1) - .5) * 3, y: sy + (p.y || 0) + (vnoise(t * 2.7 + 9) - .5) * 2.4 + (o.dy || 0), rot: (p.rot || 0) + (vnoise(t * 1.7 + 4) - .5) * .018, sx, s: NS * (o.s || 1) };
  return { pose: q, blur: o.blur || 0, alpha: o.alpha ?? 1 };
}

// ================= Animals =================
const KIND = ['elephant', 'giraffe', 'lion', 'rabbit'], ASC = [.68, .64, .66, .95], VEL = 330, STRIDE = [.034, .04, .05, .09], GAP = [205, 140, 150, 80];
function animalsAt(t) {
  const out = [];
  // in: pairs walk on from the left, up the ramp, and lift off into the doorway
  T.pairs.forEach((t0, i) => {
    for (const [m, off, sc, dy] of [[0, 0, 1, 0], [1, -GAP[i], .9, -8]]) {
      const x0 = -300 + off, xd = DOORX - 14;
      const x = x0 + VEL * (t - t0); if (x < -420) continue;
      const tArr = t0 + (xd - x0) / VEL;
      const xx = Math.min(x, xd), lf = lift(seg(t, tArr, tArr + .45));
      if (t > tArr + .46) continue;
      out.push({ kind: KIND[i], x: xx, y: surfaceAt(xx) + dy, s: ASC[i] * sc * lf.s, ph: xx * STRIDE[i] * (i === 3 ? 1 : 1), blur: lf.blur, alpha: lf.alpha, sx: 1, head: Math.sin(t * 2 + i) * .04 });
    }
  });
  // out: after the flood, down the ramp and away to the left (the rabbits stay)
  T.out.forEach((t0, i) => {
    if (t < t0) return;
    for (const [m, off, sc, dy] of [[0, 0, 1, 0], [1, 70, .9, -8]]) {
      const xs = DOORX - 14, tt = t - t0 - (m ? GAP[i] / (VEL * .85) : 0); if (tt < 0) continue;
      let x = xs - VEL * .85 * tt; const stop = i === 3 ? (m ? 470 : 400) : -500; x = Math.max(x, stop);
      if (x < -420) continue;
      const pr = press(seg(tt, 0, .45));
      const sx = i === 3 && x <= stop + .5 && t > 54.2 ? 1 : -1;
      out.push({ kind: KIND[i], x, y: surfaceAt(x) + dy, s: ASC[i] * sc * pr.s, ph: x * STRIDE[i], blur: pr.blur, alpha: pr.alpha, sx, head: i === 3 && t > T.lookUp ? -.25 : 0 });
    }
  });
  return out;
}
function birdsAt(t) {
  const b = [];
  // in: two birds fly to the roof and lift off
  for (const [m, d] of [[0, 0], [1, .35]]) {
    const u = seg(t, T.birds + d, T.birds + d + 2.1); if (u <= 0 || t > T.birds + d + 2.5) continue;
    const x = lerp(-80, AX - 60 * AS, u), y = lerp(260 + m * 50, AGROUND - 300 * AS, eio(u)) - Math.sin(u * Math.PI) * 120;
    const lf = lift(seg(t, T.birds + d + 2.1, T.birds + d + 2.45));
    b.push({ kind: 'bird', x, y, s: .9 * lf.s * (m ? .85 : 1), flap: t * 22 + m, rot: -.15 + .2 * Math.sin(t * 3), blur: lf.blur, alpha: lf.alpha });
  }
  // out: from the roof, up and round under the rainbow
  for (const [m, d] of [[0, 0], [1, .3]]) {
    const u = seg(t, T.birdsOut + d, T.birdsOut + d + 4.2); if (u <= 0 || u >= 1) continue;
    const pr = press(seg(t, T.birdsOut + d, T.birdsOut + d + .45));
    const x = lerp(AX - 40, -150, u) + Math.sin(u * 6) * 40, y = lerp(AGROUND - 300 * AS, 330 + m * 60, eo(u)) - Math.sin(u * Math.PI) * 60;
    b.push({ kind: 'bird', x, y, s: .9 * pr.s * (m ? .85 : 1), sx: -1, flap: t * 20 + m * 2, rot: .1 * Math.sin(t * 2.5), blur: pr.blur, alpha: pr.alpha });
  }
  return b;
}
function doveAt(t, A) {
  if (t < T.doveOut || t > T.doveHome + .4) return null;
  const C = arkM([1, 0, 0, 1, 0, 0], A), win = ap(C, 105, -239);
  if (t < T.doveAway) {
    const u = seg(t, T.doveOut, T.doveAway), x = lerp(win[0], 2150, ei(u) * .6 + u * .4), y = lerp(win[1], 360, eo(u)) - Math.sin(u * Math.PI) * 60;
    const pr = press(seg(t, T.doveOut, T.doveOut + .3));
    return { kind: "dove", x, y, s: 1.15 * pr.s, flap: t * 16, rot: -.25 + .1 * Math.sin(t * 4), blur: pr.blur, alpha: pr.alpha };
  }
  if (t < T.doveBack) return { hidden: true, x: 2200, y: 200 };
  const u = seg(t, T.doveBack, T.doveHome), x = lerp(2150, win[0] + 20, eo(u)), y = lerp(340, win[1] - 6, eio(u)) - Math.sin(u * Math.PI) * 70;
  const lf = lift(seg(t, T.doveHome, T.doveHome + .35));
  return { kind: "dove", x, y, s: 1.15 * lf.s, sx: -1, flap: u < .92 ? t * 15 : 1.2, rot: .12 * Math.sin(t * 3.5), olive: true, blur: lf.blur, alpha: lf.alpha };
}

// ================= Camera =================
const camM = ([cx, cy, z]) => [z, 0, 0, z, 960 - cx * z, 540 - cy * z];
function camRaw(t) {
  const [t0, t1, name] = shotAt(t), u = (t - t0) / (t1 - t0);
  switch (name) {
    case 'open': return [lerp(760, 790, eio(u)), lerp(560, 545, eio(u)), lerp(1.3, 1.36, eio(u))];
    case 'build': return [960, 540, 1.0];
    case 'parade': return [lerp(640, 880, eio(u)), 600, 1.32];
    case 'door': return [lerp(1000, 1130, eio(u)), lerp(620, 560, eio(u)), lerp(1.32, 1.6, eio(u))];
    case 'storm': {
      const A = ark(t); let c = [960, 540, 1.0];
      const cz = back(seg(t, T.crash, T.crash + 5 / 24), 1.3);
      if (t >= T.crash && t < T.whip) c = [lerp(960, A.x - 60, cz), lerp(540, A.y - 230, cz), lerp(1, 1.45, cz)];
      if (t >= T.whip) { const w = ei(seg(t, T.whip, T.whip + .22)), r = eio(seg(t, 32.4, 33.6)); c = [lerp(lerp(A.x - 60, BOLTS[2][0] + 300, w), 960, r), lerp(lerp(A.y - 230, 380, w), 540, r), lerp(1.45, 1.0, r)]; }
      const [fI] = flashI(t), sh = clamp(fI / 3) * 8;
      c[0] += (vnoise(t * 40) - .5) * sh * 2; c[1] += (vnoise(t * 43 + 5) - .5) * sh * 2;
      return c;
    }
    case 'calm': return [1180, lerp(330, 560, eio(seg(t, 34.2, 39.6))), 1.12];
    case 'dove': {
      const A = ark(t), d = doveAt(t, A), z = 1.35;
      let tx = A.x - 40, ty = A.y - 300;
      if (d && t > T.doveOut + .3 && t < T.doveHome + .2) { tx = d.x; ty = d.y + 60; }
      const k = t < T.doveOut + .3 ? 0 : E(t, T.doveOut + .3, T.doveOut + 1.0) * (1 - E(t, T.doveHome - .4, T.doveHome + .6));
      return [lerp(A.x - 40, tx, k), lerp(A.y - 300, ty, k), lerp(z, 1.0, E(t, 45.6, 47))];
    }
    case 'recede': return [960, 540, 1.0];
    case 'rainbow': return [960, 540, lerp(1.0, 1.03, eio(u))];
    case 'house': return [960, lerp(540, 560, eio(seg(t, T.pull0, 59))), lerp(1.0, .74, eio(seg(t, T.pull0, 59.2)))];
  }
  return [960, 540, 1];
}
function camAt(t) { const c = camRaw(t); if (c[2] >= 1) { c[0] = clamp(c[0], 960 / c[2], 1920 - 960 / c[2]); c[1] = clamp(c[1], 540 / c[2], 1080 - 540 / c[2]); } return c; }

// ================= Draw the screen =================
function drawScreen(t, C, opt = {}) {
  tr.setTransform(1, 0, 0, 1, 0, 0); tr.fillStyle = '#fff'; tr.fillRect(0, 0, W, H);
  const k = Math.hypot(C[0], C[1]);
  const fr12 = Math.floor(t * 12);
  // Heaven roundel (framing lamp 0)
  if (t >= T.heaven && t < T.heavenOff + 1) {
    const pr = press(seg(t, T.heaven, T.heaven + .55), k), lf = lift(seg(t, T.heavenOff, T.heavenOff + .9), k);
    drawP(tr, M_(C, LP[0][0], LP[0][1] - 20 + (lf.dy || 0), .82 * pr.s * lf.s, t * .03), S.heaven, { blur: pr.blur + lf.blur, alpha: pr.alpha * lf.alpha });
  }
  // Clouds (storm)
  const CL = [[430, 230], [1040, 190], [1600, 250]];
  CL.forEach(([x, y], i) => {
    const t0 = T.clouds[i]; if (t < t0) return; const off = T.cloudsOff + i * .25;
    if (t > off + 1) return;
    const u = eo(seg(t, t0, t0 + 1.1)), lf = lift(seg(t, off, off + .9), k);
    const sway = Math.sin(t * .7 + i * 2) * 14 + (t > T.rain0 && t < T.stop ? Math.sin(fr12 * 1.7 + i) * 4 : 0);
    drawP(tr, M_(C, x + sway + (t - t0) * 8, lerp(-260, y, u) + lf.dy, 1.05 * lf.s), S.clouds[i], { blur: lf.blur, alpha: lf.alpha });
  });
  // Lightning bolts (3 frames)
  T.flash.forEach((f, i) => { if (t >= f && t < f + .17) drawP(tr, M_(C, BOLTS[i][0], BOLTS[i][1], 1), S.bolt[i % 3]); });
  // Rainbow (pressed on from far off the cloth)
  if (t >= T.hush) {
    const pr = press(seg(t, T.hush, T.rainbow), k);
    drawP(tr, M_(C, RAINBOW.cx, RAINBOW.cy - (1 - eo(seg(t, T.hush, T.rainbow))) * 80, pr.s * (t > T.rainbow ? 1 + .012 * Math.exp(-(t - T.rainbow) * 6) : 1)), S.rainbow, { blur: pr.blur, alpha: Math.min(1, pr.alpha * 1.1) });
  }
  // Land
  drawP(tr, M_(C, 0, 0), S.hillL); drawP(tr, M_(C, 0, 0), S.hillR);
  drawP(tr, M_(C, 140, groundY(140) + 4, .9), S.tree);
  drawP(tr, M_(C, 0, 0), S.ground);
  // Ark
  const A = ark(t), MA = arkM(C, A);
  const part = (i, pc, cx, cy) => {
    const tp = T.parts[i]; if (t < tp - .45) return;
    const pr = press(seg(t, tp - .45, tp), k);
    drawP(tr, mul(MA, mul(Tm(cx, cy), mul(Sm(pr.s), Tm(-cx, -cy)))), pc, { blur: pr.blur, alpha: pr.alpha });
  };
  if (t < T.parts[1] + .1) part(0, S.ark.ribs, 0, -90);
  part(1, S.ark.planks, 0, -90); part(2, S.ark.cabin, -15, -220); part(3, S.ark.roof, -15, -340);
  // window shutter (hinged at the top; swings up for the dove)
  if (t >= T.parts[2]) { const a = -1.75 * eo(seg(t, T.shutter, T.shutter + .4)); drawP(tr, mul(MA, mul(Tm(78, -262), Rm(a))), S.ark.shutter); }
  // ramp: pressed on with the last part, lifted off before the flood, pressed on again after
  const rampU = t < 40 ? Math.min(seg(t, T.parts[4] - .45, T.parts[4]), 1 - seg(t, T.rampOff, T.rampOff + .5)) : seg(t, T.rampOn, T.rampOn + .45);
  if (rampU > 0) {
    const up = t < 40 && t > T.rampOff, e = up ? lift(seg(t, T.rampOff, T.rampOff + .5), k) : press(rampU, k);
    const ang = Math.atan2(RAMP.y1 - RAMP.y0, RAMP.x1 - RAMP.x0);
    drawP(tr, mul(MA, mul(Tm(RAMP.x0, RAMP.y0 + (e.dy || 0)), mul(Rm(ang), Sm(e.s)))), S.ark.ramp, { blur: e.blur, alpha: e.alpha });
  }
  // door: pressed on to shut the ark; lifted off to open it
  if (t >= T.doorShut - .4 && t < T.doorOff + .9) {
    const pr = press(seg(t, T.doorShut - .4, T.doorShut), k), lf = lift(seg(t, T.doorOff, T.doorOff + .8), k);
    const cx = (DOOR[2] - DOOR[0]) / 2, cy = (DOOR[3] - DOOR[1]) / 2, s = pr.s * lf.s;
    drawP(tr, mul(MA, mul(Tm(DOOR[0] + cx, DOOR[1] + cy + (lf.dy || 0)), mul(Sm(s), Tm(-cx, -cy)))), S.ark.door, { blur: pr.blur + lf.blur, alpha: pr.alpha * lf.alpha });
  }
  // Animals & birds
  for (const a of animalsAt(t)) drawAnimal(tr, C, a.kind, { ...a, blur: a.blur * k });
  for (const b of birdsAt(t)) drawBird(tr, C, b.kind, { ...b, blur: b.blur * k });
  const dv = doveAt(t, A); if (dv && !dv.hidden) drawBird(tr, C, 'dove', { ...dv, blur: dv.blur * k });
  // Noah + rods
  const n = noah(t);
  if (n) {
    const r = drawNoah(tr, C, n.pose, { blur: n.blur * k, alpha: n.alpha });
    if (n.blur < 1 && !opt.noRods) drawRods(tr, r.rods, r.rods.map((q, j) => [q[0] - (120 - j * 40) * k * n.pose.sx, q[1] + 700 * k]), 2.2 * k, .62);
  }
  // Water strips (rising; crest pieces swapped at 12 fps)
  for (let kk = 0; kk < 4; kk++) {
    const s = strip(kk, t); if (s.r <= 0 || s.li >= 1) continue;
    const lf = lift(s.li, k), v = (fr12 + kk) % 3, drift = Math.sin(t * .6 + kk) * 30 + (t < T.stop ? Math.sin(fr12 * 1.3 + kk) * 6 : 0);
    drawP(tr, M_(C, drift, s.top + lf.dy, 1), S.water[kk][v], { blur: lf.blur, alpha: lf.alpha * Math.min(1, s.r * 3) });
  }
  // Rain (three carved sheets swapped at 12 fps)
  if (t >= T.rain0 && t < T.rain1) drawP(tr, M_(C, (fr12 % 2) * 14, 0), S.rain[fr12 % 3], { alpha: .85 * E(t, T.rain0, T.rain0 + .4) });
  // Title plaque
  if (t >= T.titleIn && t < T.titleOut + 1) {
    const pr = press(seg(t, T.titleIn, T.titleSet), k), lf = lift(seg(t, T.titleOut, T.titleOut + .9), k);
    const y = 490 + lf.dy, s = .72 * pr.s * lf.s;
    drawP(tr, M_(C, 900, y, s), S.title, { blur: pr.blur + lf.blur, alpha: pr.alpha * lf.alpha });
    if (pr.blur < 1 && lf.li !== 1 && seg(t, T.titleOut, T.titleOut + .9) < .2) { const r = [[-400, 150], [400, 150]].map(([a, b]) => [C[0] * (900 + a * s) + C[4], C[3] * (y + b * s) + C[5]]); drawRods(tr, r, r.map(p => [p[0] - 60 * k, p[1] + 900]), 2.4 * k, .6); }
  }
  // End plaque
  if (t >= T.endIn) {
    const pr = press(seg(t, T.endIn, T.endSet), k), y = 400, s = .9 * pr.s;
    drawP(tr, M_(C, 960, y, s), S.end, { blur: pr.blur, alpha: pr.alpha });
    if (pr.blur < 1) { const r = [[-330, 140], [330, 140]].map(([a, b]) => [C[0] * (960 + a * s) + C[4], C[3] * (y + b * s) + C[5]]); drawRods(tr, r, r.map(p => [p[0] - 60 * k, p[1] + 900]), 2.4 * k, .6); }
  }
}

function render(t) {
  fr.setTransform(1, 0, 0, 1, 0, 0); fr.clearRect(0, 0, W, H); fr.globalAlpha = 1; fr.filter = 'none';
  if (testMod) { const o = testMod.run(TEST, { tr, fr, lm, t, qs, drawScreen, camM, lamps, ark, arkM }); GL.render(trc, frc, o, o.useMap ? lmc : undefined); return; }
  const [, , name] = shotAt(t);
  const L = lamps(t), nEff = L.slice(0, 7).reduce((a, l) => a + l[2], 0);
  const cam = camAt(t), C = camM(cam);
  drawScreen(t, C);
  if (cam[2] < 1.02) drawFrame(fr, C, clamp(nEff, 0, 3) / 1.5);
  if (name === 'house') drawAudience(fr, E(t, 57.6, 59) * .95, t);
  const [fI] = flashI(t);
  const o = { lamps: L, cam, sigB: 700, sigC: 120, amb: .3, time: t, vign: .45, sat: 1.1, contrast: .15,
    expo: 1.5 / Math.sqrt(Math.max(1, nEff)), bloom: .28 + .2 * clamp((nEff - 1) / 6, 0, 1),
    fade: Math.max(clamp(fI / 3.2) * .5, E(t, T.dark, T.dark + .45)), fadeCol: t > T.dark ? [0, 0, 0] : [1, .93, .8] };
  if (t < T.lamp0 + .1) o.bloom = .5;
  GL.render(trc, frc, o);
}

// ================= Sound events (for mix.py / music/score.py) =================
function events() {
  const ev = [], add = (type, t, o = {}) => ev.push({ type, t: +t.toFixed(3), ...o });
  add('clap', T.clap); add('ignite', T.lamp0); add('rodtap', T.noahIn + .5); add('rodtap', T.heaven + .5, { v: .5 }); add('shimmer', T.heaven, { d: 1.5 });
  add('rodtap', T.titleSet, { v: .7 }); add('liftoff', T.titleOut);
  add('step', 5.2, { v: .5 }); add('step', 5.45, { v: .4 }); add('step', 5.7, { v: .5 });
  for (let b = T.parts[0]; b <= T.hammer1 + .01; b += BEAT) add('knock', b, { v: T.parts.some(p => Math.abs(p - b) < .01) ? 1 : .6 });
  T.parts.forEach((p, i) => add('rodtap', p, { v: .8 }));
  add('flare', T.parts[2], { i: 1 }); add('flare', T.parts[4], { i: 2 });
  for (const s of [13.1, 13.35, 13.6]) add('step', s, { v: .5 });
  // animal footsteps: weight per kind
  const WGT = [1, .7, .55, .25];
  T.pairs.forEach((t0, i) => { for (const off of [0, -GAP[i]]) { const x0 = -300 + off, xd = DOORX - 14, tA = t0 + (xd - x0) / VEL, per = Math.PI / (STRIDE[i] * VEL); for (let tt = t0 + (-x0 - 60) / VEL; tt < tA; tt += per) if (tt > 14) add('paw', tt, { v: WGT[i] * (off ? .7 : 1), k: i }); add('liftoff', tA, { v: .4 }); } });
  add('trumpet', 15.9); add('roar', 19.4);
  for (let tt = T.birds; tt < T.birds + 2.4; tt += .11) add('wing', tt, { v: .35 });
  add('chirp', T.birds + .3); add('chirp', T.birds + 1.1, { v: .7 });
  for (let tt = T.noahUp; tt < 22.05; tt += .14) add('step', tt, { v: .4 });
  add('liftoff', 22.05, { v: .6 }); add('liftoff', T.rampOff, { v: .6 }); add('boom', T.doorShut);
  add('wind', 22.8, { d: 3.4 }); T.snuff.forEach((s, i) => add('snuff', s, { i }));
  T.flash.forEach((f, i) => add('thunder', f, { v: i === 0 ? 1 : .8 }));
  add('rain', T.rain0, { d: T.rain1 - T.rain0 }); T.rise.forEach((r, i) => add('surge', r, { v: .6 + i * .12 }));
  add('waves', T.stop + .6, { d: T.fall[0] - T.stop - .3 });
  add('creak', T.creak, { d: .5, v: .8 });
  add('creak', T.shutter, { d: .3, v: .6 });
  for (let tt = T.doveOut; tt < T.doveAway; tt += .2) add('wing', tt, { v: .55 });
  for (let tt = T.doveBack + .2; tt < T.doveHome; tt += .2) add('wing', tt, { v: .55 });
  add('flare', T.relight1, { i: 1 }); T.clouds.forEach((c, i) => { add('cloudin', c, { v: .5 }); add('liftoff', T.cloudsOff + i * .25, { v: .45 }); });
  add('chirp', T.birdsCall, { v: .6 }); add('chirp', 47.3, { v: .5 }); add('chirp', 48.6, { v: .7 }); add('chirp', 50.9, { v: .8 });
  T.fall.forEach(f => add('strip', f));
  add('flare', T.relight2, { i: 2 }); add('flare', T.relight3, { i: 3 });
  add('liftoff', T.doorOff, { v: .5 }); add('rodtap', T.rampOn + .4, { v: .6 }); add('rodtap', T.noahOut + .5, { v: .6 });
  for (let tt = T.noahOut + .3; tt < 51.4; tt += .15) add('step', tt, { v: .35 });
  T.out.forEach((t0, i) => { for (const m of [0, 1]) { const st = t0 + (m ? GAP[i] / (VEL * .85) : 0), per = Math.PI / (STRIDE[i] * VEL * .85); add('rodtap', st + .45, { v: .4 }); for (let tt = st + .5; tt < st + (i === 3 ? 1.6 : 3.4); tt += per) add('paw', tt, { v: WGT[i] * .6, k: i }); } });
  for (let tt = T.birdsOut; tt < T.birdsOut + 3.5; tt += .12) add('wing', tt, { v: .25 });
  T.glory.forEach((g, i) => add('flare', g, { i: 4 + i }));
  add('room', T.pull0, { d: T.clap2 - T.pull0 + .1 }); add('clap', T.clap2); add('snuff', T.dark + .05, { i: 9, v: .5 });
  return ev.sort((a, b) => a.t - b.t);
}
window.EV = events(); window.T = T;
window.render = render; window.DUR = DUR;
render(parseFloat(qs.get('t') ?? '10'));
window.READY = true;
