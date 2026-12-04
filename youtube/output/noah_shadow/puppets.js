// Puppets for "Noah's Ark": Noah (jointed, IK arms, open-cut face), quadrupeds (elephant, giraffe, lion, rabbit), birds, dove with olive.
// All face right (+x). Units = screen px at camera 1×. Rotation positive = clockwise.
import { piece, drawPiece, fill, cut, cutLine, ink, within, smooth, poly, scales, scalesOpen, lattice, coin, cloud, beads, beadLine, plum, meander, rivet, flameTongue, DYE } from './carve.js';

// ================= Matrices =================
export const mul = (A, B) => [A[0] * B[0] + A[2] * B[1], A[1] * B[0] + A[3] * B[1], A[0] * B[2] + A[2] * B[3], A[1] * B[2] + A[3] * B[3], A[0] * B[4] + A[2] * B[5] + A[4], A[1] * B[4] + A[3] * B[5] + A[5]];
export const Tm = (x, y) => [1, 0, 0, 1, x, y];
export const Rm = a => { const c = Math.cos(a), s = Math.sin(a); return [c, s, -s, c, 0, 0]; };
export const Sm = (kx, ky = kx) => [kx, 0, 0, ky, 0, 0];
export const ap = (M, x, y) => [M[0] * x + M[2] * y + M[4], M[1] * x + M[3] * y + M[5]];
const set = (g, M) => g.setTransform(M[0], M[1], M[2], M[3], M[4], M[5]);

// ================= Noah =================
const HK = 1.42;
export const NJ = { neck: [8, -132], shF: [12, -112], shB: [-4, -116], rod: [6, -124], elbow: [0, 56], wrist: [0, 50] };
const UA = 56, FA = 50, HANDR = 14;
export const NOAH_FOOT = 214;           // waist → sole

function noahHead() {
  return piece([-62 * HK, -112 * HK, 40 * HK, 96 * HK], g => {
    g.scale(HK, HK);
    // Hood: indigo cloth wrapped round the back of the head and falling to the shoulders
    const hood = q => smooth(q, [[6, -82], [-14, -90], [-30, -80], [-38, -56], [-40, -20], [-42, 14], [-38, 34], [-24, 30], [-18, 4], [-14, -26], [-8, -60], [12, -70]]);
    fill(g, DYE.teal, hood);
    within(g, hood, () => { cloud(g, -26, -52, 8, 0, 1.4); cloud(g, -30, -14, 6, 2, 1.2, -1); beadLine(g, -36, 2, -32, 26, 1.6, 6); for (let k = 0; k < 4; k++) cutLine(g, 1.1, q => { q.moveTo(-10 - k * 6, -74 + k * 3); q.quadraticCurveTo(-26 - k * 3, -60, -36 - k, -28 + k * 5); }); });
    ink(g, 1.8, hood);
    // Headband (ochre) with a meander
    const band = q => poly(q, [[14, -64], [16, -74], [-30, -78], [-34, -68]]);
    fill(g, DYE.yellow, band); within(g, band, () => meander(g, -30, -67.5, 12, 3.4, 1)); ink(g, 1.5, band);
    // Open-cut face: only the outline strip and thin strips for the features remain
    const prof = [[10, -64], [14, -54], [16, -46], [15, -40], [20, -36], [24, -30], [27, -24], [22, -22], [20, -18], [18, -14]];
    ink(g, 2.4, q => smooth(q, prof, false));
    // Eye (half-closed, kind), brow (bushy, white hide)
    ink(g, 1.3, q => { q.moveTo(11, -43); q.quadraticCurveTo(5, -45.5, -1, -43); q.quadraticCurveTo(5, -41.2, 11, -43); });
    g.beginPath(); g.arc(7, -43.3, 1.6, 0, Math.PI * 2); g.fillStyle = DYE.ink; g.fill();
    const brow = q => smooth(q, [[15, -50], [6, -54], [-4, -55], [-10, -50], [-2, -50.5], [8, -49]]);
    fill(g, DYE.hide, brow); ink(g, 1.1, brow);
    ink(g, 1, q => { q.moveTo(13, -38); q.quadraticCurveTo(8, -33, 2, -36); });          // cheek line
    ink(g, 1.1, q => { q.moveTo(-6, -46); q.bezierCurveTo(-12, -46, -12, -36, -6.5, -36.5); });   // ear
    // Beard: one big piece of raw hide, combed with slits, flowing over the chest
    const beard = q => smooth(q, [[18, -16], [21, -6], [19, 10], [16, 26], [11, 42], [5, 54], [-1, 46], [-6, 30], [-10, 12], [-12, -4], [-8, -20], [2, -30], [12, -28]]);
    fill(g, DYE.hide, beard);
    within(g, beard, () => { for (let k = 0; k < 7; k++) cutLine(g, 1.25, q => { const x = 15 - k * 3.6; q.moveTo(x, -16 + k * 1.5); q.bezierCurveTo(x + 2, 8, x - 2, 26, x - 4 + k * .4, 44 - k * 2); }); plum(g, 2, -8, 2.6); });
    ink(g, 1.7, beard);
    // Moustache (separate strip over the beard)
    const mo = q => smooth(q, [[22, -22], [12, -20], [2, -14], [-4, -4], [4, -10], [14, -15]]);
    fill(g, DYE.hide2, mo); ink(g, 1.2, mo);
  }, { seed: 31 });
}
function noahRobe() {
  // Long robe in ochre; vermilion stole down the front; indigo belt with coins; lattice panel; scalloped hem; ink shoes
  const robe = q => smooth(q, [[-30, -122], [-14, -136], [6, -140], [24, -134], [36, -118], [40, -90], [38, -50], [40, -10], [48, 60], [58, 140], [66, 200], [40, 206], [0, 208], [-40, 206], [-66, 200], [-60, 140], [-50, 60], [-40, -10], [-38, -60]]);
  return piece([-80, -150, 92, 222], g => {
    fill(g, DYE.gold, robe);
    within(g, robe, () => {
      lattice(g, -40, 30, 50, 150, 13, 2.4);
      scalesOpen(g, -70, 160, 70, 200, 8);
      for (let y = -110; y < -20; y += 18) { coin(g, -18, y, 5); }
    });
    const stole = q => smooth(q, [[18, -136], [32, -124], [34, -60], [36, 10], [46, 120], [54, 196], [34, 200], [24, 120], [18, 10], [12, -80], [8, -128]]);
    fill(g, DYE.red, stole); within(g, stole, () => { for (let y = -110; y < 190; y += 26) cloud(g, 24 + y * .09, y, 6.5, y * .1, 1.3, (y / 26) % 2 ? 1 : -1); }); ink(g, 1.6, stole);
    const belt = q => poly(q, [[-42, -14], [41, -16], [42, 4], [-43, 6]]);
    fill(g, DYE.teal, belt); within(g, belt, () => { for (let x = -34; x < 40; x += 14) coin(g, x, -5, 4.6); }); ink(g, 1.6, belt);
    // Tassels hanging from the belt
    const tas = q => smooth(q, [[-30, 4], [-24, 4], [-22, 40], [-34, 40]]);
    fill(g, DYE.red, tas); for (let k = 0; k < 3; k++) cutLine(g, .9, q => { q.moveTo(-31 + k * 3.4, 12); q.lineTo(-31 + k * 3.4, 38); }); ink(g, 1.2, tas);
    // Collar: four-lobed cloud collar in malachite
    const col = q => smooth(q, [[-26, -126], [-30, -108], [-12, -98], [4, -104], [22, -98], [36, -110], [28, -130], [6, -140], [-14, -136]]);
    fill(g, DYE.green, col); within(g, col, () => { cloud(g, -14, -116, 6, 0, 1.2); cloud(g, 18, -114, 6, 2, 1.2, -1); beads(g, [[2, -122]], 2.6); }); ink(g, 1.6, col);
    ink(g, 2.2, robe);
    // Shoes: ink, upturned toe, pale sole
    const shoe = q => smooth(q, [[30, 198], [56, 196], [76, 200], [86, 192], [84, 206], [72, 214], [34, 214]]);
    fill(g, DYE.ink, shoe); fill(g, DYE.hide, q => poly(q, [[34, 210], [74, 210], [72, 214], [34, 214]])); cloud(g, 52, 204, 3.6, 0, .9);
  }, { seed: 32 });
}
function noahUA() {   // wide sleeve, vermilion; pivot = shoulder
  return piece([-22, -14, 26, 66], g => {
    const s = q => smooth(q, [[-9, -8], [9, -8], [12, 20], [15, 56], [-4, 62], [-12, 40], [-11, 10]]);
    fill(g, DYE.crim, s); within(g, s, () => { scales(g, -20, 10, 26, 58, 5, 1.1); }); ink(g, 1.6, s);
  }, { seed: 33 });
}
function noahFA() {   // forearm sleeve with a cuff; pivot = elbow
  return piece([-20, -10, 22, 60], g => {
    const s = q => smooth(q, [[-8, -6], [8, -6], [11, 28], [13, 50], [-9, 52], [-10, 24]]);
    fill(g, DYE.red, s); within(g, s, () => { lattice(g, -14, 0, 18, 36, 9, 2); });
    const cuff = q => poly(q, [[-10, 40], [13, 40], [14, 52], [-10, 54]]); fill(g, DYE.green, cuff); within(g, cuff, () => beadLine(g, -6, 47, 10, 46, 1.6, 5)); ink(g, 1.2, cuff);
    ink(g, 1.6, s);
  }, { seed: 34 });
}
function noahHand(kind) {   // pivot = wrist
  return piece([-14, -4, 18, 28], g => {
    const f = kind === 'grip'
      ? q => smooth(q, [[-7, -1], [7, -1], [12, 8], [12, 18], [6, 23], [-5, 22], [-9, 12]])
      : q => smooth(q, [[-7, -1], [7, -1], [10, 8], [15, 14], [12, 24], [4, 26], [-6, 20], [-9, 10]]);
    fill(g, DYE.skin, f);
    if (kind === 'grip') cut(g, q => { q.ellipse(2, 12.5, 2.6, 3.4, 0, 0, Math.PI * 2); });
    cutLine(g, .8, q => { q.moveTo(3, 8); q.quadraticCurveTo(9, 11, 8, 18); });
    ink(g, 1.4, f);
  }, { seed: 35 });
}
function hammerPiece() {   // handle along +y from the grip; head at the far end
  return piece([-24, -8, 24, 92], g => {
    fill(g, DYE.brown, q => poly(q, [[-3, -6], [3, -6], [3.5, 78], [-3.5, 78]])); ink(g, 1.1, q => poly(q, [[-3, -6], [3, -6], [3.5, 78], [-3.5, 78]]));
    const hd = q => poly(q, [[-22, 72], [22, 72], [22, 90], [-22, 90]]);
    fill(g, '#5a3a24', hd); within(g, hd, () => { coin(g, -12, 81, 5); coin(g, 12, 81, 5); }); ink(g, 1.4, hd);
  }, { seed: 36 });
}
function staffPiece() {
  return piece([-14, -200, 14, 220], g => {
    const s = q => smooth(q, [[-4, -190], [0, -198], [5, -190], [4, 210], [-4, 210]]);
    fill(g, DYE.brown, s); for (let y = -160; y < 200; y += 40) cutLine(g, 1, q => { q.moveTo(-3, y); q.lineTo(3, y + 4); }); ink(g, 1.2, s);
    const knob = q => smooth(q, [[-2, -196], [-12, -206], [-6, -222], [8, -220], [10, -204]]);
    fill(g, DYE.brown, knob); cloud(g, 0, -210, 5, 0, 1.1); ink(g, 1.2, knob);
  }, { seed: 37 });
}
let NP = null;
export function buildNoah() {
  if (NP) return NP;
  NP = { head: noahHead(), robe: noahRobe(), ua: noahUA(), fa: noahFA(), grip: noahHand('grip'), open: noahHand('open'), hammer: hammerPiece(), staff: staffPiece() };
  return NP;
}
function ik(s, p, bend, sc = 1) {
  const L1 = UA * sc, L2 = (FA + HANDR) * sc; let dx = p[0] - s[0], dy = p[1] - s[1], d = Math.hypot(dx, dy);
  d = Math.max(Math.abs(L1 - L2) + 1, Math.min(L1 + L2 - .3, d));
  const phi = Math.atan2(dy, dx), al = Math.acos((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d));
  const a1 = phi + bend * al, e = [s[0] + Math.cos(a1) * L1, s[1] + Math.sin(a1) * L1];
  const a2 = Math.atan2(p[1] - e[1], p[0] - e[0]);
  return [a1 - Math.PI / 2, a2 - Math.PI / 2];
}
// pose: {x,y (waist),rot,head, F:[dx,dy] front-hand target rel. front shoulder, B: back-hand target, bendF, bendB, hF, hB (wrist angles), hammer, staff, sx (1 or -1 facing)}
export const NREST = { x: 0, y: 0, rot: 0, head: 0, F: [14, 108], B: [6, 110], bendF: 1, bendB: 1, hF: 0, hB: 0, hammer: false, staff: false };
export function drawNoah(g, Cam, pose, opt = {}) {
  const P = buildNoah(), p = { ...NREST, ...pose };
  const sc = p.s || 1, MW = mul(Tm(p.x, p.y), mul(Rm(p.rot), Sm((p.sx || 1) * sc, sc)));
  const W = mul(Cam, MW);
  const k = Math.hypot(Cam[0], Cam[1]) * sc;
  const fl = p.sx || 1;
  const arm = (sh, T, bend, hA) => {
    const s = ap(MW, ...NJ[sh]), t = ap(MW, NJ[sh][0] + T[0], NJ[sh][1] + T[1]);
    // IK in world space; when the puppet is flipped, mirror the bend
    const [a1, a2] = ik(s, t, bend * fl, sc);
    const Mu = mul(Cam, mul(Tm(...s), mul(Rm(a1), Sm(sc))));
    const Mf = mul(Mu, mul(Tm(...NJ.elbow), Rm(a2 - a1)));
    const Mh = mul(Mf, mul(Tm(...NJ.wrist), mul(Rm(hA * fl), Sm(fl, 1))));
    return [Mu, Mf, Mh];
  };
  const [MuB, MfB, MhB] = arm('shB', p.B, p.bendB, p.hB);
  const [MuF, MfF, MhF] = arm('shF', p.F, p.bendF, p.hF);
  const Mhead = mul(W, mul(Tm(...NJ.neck), Rm(p.head)));
  g.save(); g.globalCompositeOperation = 'multiply'; if (opt.alpha != null) g.globalAlpha = opt.alpha; if (opt.blur > .3) g.filter = `blur(${opt.blur}px)`;
  const dp = (M, pc) => { set(g, M); drawPiece(g, pc); };
  // back arm → staff → robe → head → front arm → hammer
  dp(MuB, P.ua); dp(MfB, P.fa);
  if (p.staff) { const gp = ap(MhB, 2, 12); dp([Cam[0] * sc, 0, 0, Cam[3] * sc, gp[0], gp[1] + 60 * sc * Math.abs(Cam[3])], P.staff); }
  dp(MhB, p.staff ? P.grip : P.open);
  dp(W, P.robe); dp(Mhead, P.head);
  dp(MuF, P.ua); dp(MfF, P.fa);
  if (p.hammer) dp(mul(MhF, mul(Tm(2, 12), Rm(p.hamA ?? -1.5))), P.hammer);
  dp(MhF, p.hammer ? P.grip : P.open);
  g.restore();
  const riv = [ap(W, ...NJ.neck), ap(W, ...NJ.shB), ap(W, ...NJ.shF), ap(MuB, ...NJ.elbow), ap(MfB, ...NJ.wrist), ap(MuF, ...NJ.elbow), ap(MfF, ...NJ.wrist)];
  set(g, [1, 0, 0, 1, 0, 0]);
  if (opt.rivets !== false && !(opt.blur > .3)) for (const q of riv) rivet(g, q[0], q[1], 3.2 * Math.abs(k));
  return { rods: [ap(W, ...NJ.rod), ap(MhB, 0, 10), ap(MhF, 0, 10)], hand: ap(MhF, 2, 12), handB: ap(MhB, 2, 12) };
}

// ================= Quadrupeds =================
// spec: body(g) draws the body (pivot at the body centre), head(g) (pivot at neck joint), leg(g) one leg (pivot at the top), joints
function legPiece(len, w, col, hoof, seed, toe = false) {
  return piece([-w - 6, -8, w + 10, len + 10], g => {
    const L = q => smooth(q, [[-w, -4], [w, -4], [w * .85, len * .5], [w * .8, len - 4], [w * (toe ? 1.25 : .95), len + 2], [-w * .9, len + 2], [-w * .8, len * .5]]);
    fill(g, col, L); within(g, L, () => { for (let y = 14; y < len - 10; y += 16) cutLine(g, 1.1, q => { q.moveTo(-w * .5, y); q.quadraticCurveTo(0, y + 4, w * .5, y); }); });
    fill(g, hoof, q => poly(q, [[-w * .9, len - 8], [w * (toe ? 1.25 : .95), len - 8], [w * (toe ? 1.25 : .95), len + 2], [-w * .9, len + 2]]));
    ink(g, 1.4, L);
  }, { seed });
}
function elephant() {
  const col = '#4f6d7a';
  const body = piece([-150, -110, 150, 80], g => {
    const b = q => smooth(q, [[-130, 10], [-138, -40], [-110, -86], [-40, -104], [40, -100], [104, -78], [128, -40], [124, 20], [96, 56], [-100, 58]]);
    fill(g, col, b);
    within(g, b, () => { for (let k = 0; k < 6; k++) cutLine(g, 2.2, q => { q.moveTo(-110 + k * 6, 40 - k * 8); q.quadraticCurveTo(-10, 60 - k * 18, 110 - k * 4, 30 - k * 10); }); });
    // saddle cloth
    const sc = q => smooth(q, [[-70, -98], [50, -100], [60, -20], [-4, 4], [-76, -24]]);
    fill(g, DYE.red, sc); within(g, sc, () => { lattice(g, -70, -96, 60, -30, 12, 2.2); meander(g, -70, -18, 60, 4.5, 1.2); }); ink(g, 1.6, sc);
    for (const x of [-60, -30, 0, 30]) { const t = q => smooth(q, [[x - 5, -14 + Math.abs(x) * .05], [x + 5, -14], [x + 2, 4], [x - 2, 4]]); fill(g, DYE.yellow, t); ink(g, 1, t); }
    // tail
    ink(g, 3, q => { q.moveTo(-134, -30); q.quadraticCurveTo(-150, 0, -144, 30); });
    ink(g, 2.2, b);
  }, { seed: 41 });
  const head = piece([-70, -90, 110, 150], g => {
    const h = q => smooth(q, [[-30, -60], [10, -80], [52, -70], [74, -36], [80, 0], [86, 40], [92, 80], [100, 116], [86, 130], [76, 110], [66, 70], [50, 36], [16, 30], [-20, 30]]);
    fill(g, col, h);
    within(g, h, () => { for (let k = 0; k < 9; k++) cutLine(g, 1.6, q => { const y = 20 + k * 11; q.moveTo(68 + k * 2.2, y); q.lineTo(86 + k * 1.4, y + 3); }); cloud(g, 30, -40, 10, 0, 1.6); });
    ink(g, 2, h);
    // eye
    ink(g, 1.3, q => { q.moveTo(54, -24); q.quadraticCurveTo(46, -28, 40, -24); q.quadraticCurveTo(46, -20, 54, -24); }); g.beginPath(); g.arc(48, -24, 2, 0, 7); g.fillStyle = DYE.ink; g.fill();
    // tusk
    const tk = q => smooth(q, [[50, 24], [70, 34], [96, 30], [74, 42], [52, 36]]); fill(g, DYE.white, tk); ink(g, 1.4, tk);
    // ear (big, separate dye, carved)
    const ear = q => smooth(q, [[6, -64], [-40, -70], [-62, -30], [-54, 26], [-24, 50], [4, 30], [14, -20]]);
    fill(g, '#3e5a66', ear); within(g, ear, () => { scalesOpen(g, -62, -60, 10, 40, 7); }); ink(g, 1.8, ear);
  }, { seed: 42 });
  return { body, head, legF: legPiece(92, 20, col, DYE.ink, 43, true), legB: legPiece(92, 21, col, DYE.ink, 44, true),
    neck: [112, -50], hipF: [80, 30], hipB: [-86, 30], legLen: 92, scale: 1, h: 30 + 92 };
}
function giraffe() {
  const col = DYE.yellow;
  const body = piece([-110, -70, 110, 60], g => {
    const b = q => smooth(q, [[-96, -10], [-90, -50], [-30, -62], [50, -66], [96, -40], [100, 10], [70, 40], [-80, 36]]);
    fill(g, col, b);
    within(g, b, () => { const pts = [[-70, -30], [-40, -40], [-10, -30], [20, -44], [50, -36], [76, -20], [-56, 6], [-24, -4], [8, 4], [40, 0], [70, 10], [-36, 26], [0, 28], [36, 26]]; for (const [x, y] of pts) { cut(g, q => smooth(q, [[x - 11, y - 6], [x, y - 11], [x + 11, y - 4], [x + 8, y + 8], [x - 6, y + 9]])); } });
    ink(g, 3, q => { q.moveTo(-94, -30); q.quadraticCurveTo(-112, 0, -106, 34); }); fill(g, DYE.ink, q => smooth(q, [[-110, 26], [-100, 26], [-104, 44]]));
    ink(g, 2, b);
  }, { seed: 45 });
  const head = piece([-40, -260, 80, 30], g => {
    const n = q => smooth(q, [[-26, 10], [-10, -60], [0, -150], [6, -200], [24, -226], [50, -230], [72, -214], [74, -204], [46, -200], [34, -190], [30, -140], [24, -60], [26, 10]]);
    fill(g, col, n);
    within(g, n, () => { for (let k = 0; k < 7; k++) { const y = -10 - k * 28, x = -2 + k * 2.4 + (k % 2) * 8; cut(g, q => smooth(q, [[x - 8, y - 6], [x + 2, y - 10], [x + 9, y], [x, y + 8], [x - 8, y + 4]])); } });
    // mane strip
    const mn = q => smooth(q, [[-26, 8], [-12, -60], [-4, -150], [6, -196], [0, -200], [-10, -150], [-20, -60], [-34, 6]]);
    fill(g, DYE.brown, mn); within(g, mn, () => { for (let y = -190; y < 0; y += 12) cutLine(g, 1, q => { q.moveTo(-6 + y * .1, y); q.lineTo(-14 + y * .1, y + 6); }); }); ink(g, 1.2, mn);
    // ossicones + ear
    for (const x of [22, 34]) { fill(g, DYE.brown, q => poly(q, [[x - 3, -224], [x + 3, -224], [x + 4, -246], [x - 4, -246]])); fill(g, DYE.ink, q => q.arc(x, -248, 5, 0, 7)); }
    const ear = q => smooth(q, [[14, -218], [-6, -230], [-2, -214]]); fill(g, col, ear); ink(g, 1.2, ear);
    ink(g, 1.3, q => { q.moveTo(50, -216); q.quadraticCurveTo(44, -219, 40, -215); q.quadraticCurveTo(45, -212, 50, -216); }); g.beginPath(); g.arc(46, -215.5, 1.7, 0, 7); g.fillStyle = DYE.ink; g.fill();
    ink(g, 2, n);
  }, { seed: 46 });
  return { body, head, legF: legPiece(150, 11, col, DYE.ink, 47), legB: legPiece(150, 12, col, DYE.ink, 48),
    neck: [70, -40], hipF: [70, 24], hipB: [-74, 22], legLen: 150, scale: 1, h: 24 + 150 };
}
function lion() {
  const col = '#c98a26';
  const body = piece([-120, -60, 110, 60], g => {
    const b = q => smooth(q, [[-100, 0], [-96, -36], [-40, -50], [40, -52], [86, -30], [90, 10], [60, 34], [-84, 32]]);
    fill(g, col, b);
    within(g, b, () => { for (let k = 0; k < 5; k++) cutLine(g, 1.8, q => { q.moveTo(-60 + k * 26, -44); q.quadraticCurveTo(-56 + k * 26, -10, -66 + k * 26, 24); }); });
    ink(g, 3.2, q => { q.moveTo(-98, -20); q.bezierCurveTo(-130, -10, -126, -60, -112, -70); });
    const tuft = q => smooth(q, [[-112, -60], [-120, -78], [-104, -86], [-100, -70]]); fill(g, DYE.red, tuft); ink(g, 1.2, tuft);
    ink(g, 2, b);
  }, { seed: 51 });
  const head = piece([-60, -80, 80, 70], g => {
    // mane: ring of flame tongues in vermilion
    g.save(); g.translate(10, -6);
    for (let k = 0; k < 11; k++) { const a = -Math.PI * .95 + k * Math.PI * 1.9 / 10; g.save(); g.rotate(a + Math.PI / 2); const ft = q => flameTongue(q, 50, 26, k % 2 ? 1 : -1); g.translate(0, -22); fill(g, DYE.red, ft); ink(g, 1.1, ft); g.restore(); }
    g.restore();
    const m = q => q.arc(10, -6, 42, 0, 7); fill(g, DYE.orange, m); within(g, m, () => { cloud(g, -10, -20, 10, 0, 1.5); cloud(g, -12, 14, 9, 2, 1.4, -1); }); ink(g, 1.6, m);
    const f = q => smooth(q, [[10, -36], [40, -34], [60, -18], [66, 0], [58, 18], [40, 26], [18, 26], [8, 6]]);
    fill(g, col, f); within(g, f, () => { beads(g, [[54, 6], [48, 10], [56, 12]], 1.6); }); ink(g, 1.8, f);
    ink(g, 1.3, q => { q.moveTo(44, -16); q.quadraticCurveTo(38, -20, 32, -16); q.quadraticCurveTo(38, -12, 44, -16); }); g.beginPath(); g.arc(39, -16, 1.9, 0, 7); g.fillStyle = DYE.ink; g.fill();
    fill(g, DYE.ink, q => smooth(q, [[62, -4], [68, 0], [62, 4]]));
    ink(g, 1.2, q => { q.moveTo(62, 10); q.quadraticCurveTo(52, 18, 42, 14); });
  }, { seed: 52 });
  return { body, head, legF: legPiece(80, 12, col, DYE.brown, 53, true), legB: legPiece(80, 13, col, DYE.brown, 54, true),
    neck: [86, -24], hipF: [64, 20], hipB: [-70, 18], legLen: 80, scale: 1, h: 20 + 80 };
}
function rabbit() {
  const col = DYE.hide;
  const body = piece([-50, -40, 46, 36], g => {
    const b = q => smooth(q, [[-40, 10], [-38, -18], [-10, -32], [24, -26], [36, -6], [30, 20], [-30, 24]]);
    fill(g, col, b); within(g, b, () => { scales(g, -40, -24, 30, 20, 5, 1); }); ink(g, 1.6, b);
    const tl = q => q.arc(-42, -6, 8, 0, 7); fill(g, DYE.white, tl); ink(g, 1.2, tl);
  }, { seed: 55 });
  const head = piece([-20, -64, 36, 20], g => {
    for (const [dx, c] of [[-6, DYE.hide2], [0, col]]) { const e = q => smooth(q, [[dx - 4, -14], [dx - 10, -40], [dx - 4, -62], [dx + 4, -60], [dx + 6, -36], [dx + 6, -14]]); fill(g, c, e); cutLine(g, 1.2, q => { q.moveTo(dx - 2, -20); q.quadraticCurveTo(dx - 4, -40, dx - 1, -56); }); ink(g, 1.2, e); }
    const h = q => smooth(q, [[-12, -10], [4, -22], [22, -16], [30, -2], [22, 10], [-4, 12]]); fill(g, col, h); ink(g, 1.5, h);
    g.beginPath(); g.arc(14, -8, 2, 0, 7); g.fillStyle = DYE.ink; g.fill();
    fill(g, DYE.red, q => q.arc(29, -1, 2.4, 0, 7));
  }, { seed: 56 });
  return { body, head, legF: legPiece(26, 6, col, DYE.hide2, 57), legB: legPiece(28, 9, col, DYE.hide2, 58),
    neck: [26, -16], hipF: [20, 12], hipB: [-24, 10], legLen: 26, scale: 1, h: 12 + 26, hop: true };
}
let QP = null;
export function buildAnimals() {
  if (QP) return QP;
  QP = { elephant: elephant(), giraffe: giraffe(), lion: lion(), rabbit: rabbit(), bird: birdPieces(), dove: dovePieces() };
  return QP;
}
// st: {x, y (ground line), s (scale), ph (gait phase, radians), head (nod), alpha, sx (facing)}
export function drawAnimal(g, Cam, kind, st) {
  const A = buildAnimals()[kind];
  const s = (st.s || 1) * A.scale, sx = st.sx || 1, ph = st.ph || 0;
  const hop = A.hop ? Math.max(0, Math.sin(ph)) * 18 : Math.abs(Math.sin(ph)) * 3;
  const by = st.y - A.h * s - hop * s;
  const W = mul(Cam, mul(Tm(st.x, by), mul(Rm((st.rot || 0) + (A.hop ? -Math.cos(ph) * .12 : 0)), Sm(s * sx, s))));
  g.save(); g.globalCompositeOperation = 'multiply'; if (st.alpha != null) g.globalAlpha = st.alpha; if (st.blur) g.filter = `blur(${st.blur}px)`;
  const dp = (M, pc) => { set(g, M); drawPiece(g, pc); };
  const sw = A.hop ? (Math.sin(ph) > 0 ? .5 : 0) * Math.sin(ph) : .34 * Math.sin(ph);
  // far legs (opposite phase), then body, near legs, head
  dp(mul(W, mul(Tm(A.hipB[0] + 8, A.hipB[1] - 4), Rm(-sw))), A.legB); dp(mul(W, mul(Tm(A.hipF[0] + 8, A.hipF[1] - 4), Rm(sw))), A.legF);
  dp(W, A.body);
  dp(mul(W, mul(Tm(...A.hipB), Rm(sw))), A.legB); dp(mul(W, mul(Tm(...A.hipF), Rm(-sw))), A.legF);
  const Mh = mul(W, mul(Tm(...A.neck), Rm((st.head || 0) + .04 * Math.sin(ph * 2))));
  dp(Mh, A.head);
  g.restore();
  const k = Math.hypot(Cam[0], Cam[1]) * s;
  if (!st.blur) { set(g, [1, 0, 0, 1, 0, 0]); for (const q of [ap(W, ...A.neck), ap(W, ...A.hipF), ap(W, ...A.hipB)]) rivet(g, q[0], q[1], 3 * k); }
}

// ================= Birds & dove =================
function birdPieces() {
  const body = piece([-40, -20, 44, 20], g => {
    const b = q => smooth(q, [[-36, 0], [-20, -10], [10, -12], [30, -8], [42, -2], [30, 4], [10, 10], [-20, 8]]);
    fill(g, DYE.green, b); within(g, b, () => scales(g, -30, -10, 20, 10, 4, .9)); ink(g, 1.4, b);
    fill(g, DYE.ink, q => q.arc(28, -5, 1.6, 0, 7)); fill(g, DYE.yellow, q => poly(q, [[40, -4], [48, -1], [40, 2]]));
    const tl = q => poly(q, [[-34, -2], [-52, -12], [-48, 2], [-52, 12], [-34, 4]]); fill(g, DYE.teal, tl); ink(g, 1.2, tl);
  }, { seed: 61 });
  const wing = piece([-30, -40, 20, 4], g => {
    const w = q => smooth(q, [[-26, 0], [-20, -20], [-4, -36], [12, -30], [14, -10], [8, 2]]);
    fill(g, DYE.jade, w); for (let k = 0; k < 4; k++) cutLine(g, 1.1, q => { q.moveTo(8 - k * 7, -2); q.lineTo(4 - k * 8, -26 + k * 3); }); ink(g, 1.3, w);
  }, { seed: 62 });
  return { body, wing };
}
function dovePieces() {
  const col = '#c99a5e';
  const body = piece([-60, -30, 60, 30], g => {
    const b = q => smooth(q, [[-50, 2], [-28, -14], [6, -20], [30, -22], [44, -16], [50, -8], [36, 0], [14, 12], [-24, 14]]);
    fill(g, col, b); within(g, b, () => { scalesOpen(g, -30, -12, 20, 12, 5); }); ink(g, 1.8, b);
    const tl = q => smooth(q, [[-46, -2], [-70, -16], [-74, 4], [-70, 18], [-46, 8]]); fill(g, col, tl); for (let k = 0; k < 3; k++) cutLine(g, 1.1, q => { q.moveTo(-50, 2); q.lineTo(-70, -10 + k * 12); }); ink(g, 1.5, tl);
    fill(g, DYE.ink, q => q.arc(38, -14, 2.2, 0, 7)); fill(g, DYE.orange, q => poly(q, [[49, -12], [58, -9], [49, -5]]));
  }, { seed: 63 });
  const wing = piece([-50, -70, 26, 6], g => {
    const w = q => smooth(q, [[-40, 0], [-36, -30], [-14, -60], [12, -64], [20, -40], [14, 2]]);
    fill(g, col, w); for (let k = 0; k < 5; k++) cutLine(g, 1.4, q => { q.moveTo(12 - k * 9, 0); q.lineTo(10 - k * 10, -50 + k * 6); }); ink(g, 1.6, w);
  }, { seed: 64 });
  const olive = piece([-10, -30, 60, 30], g => {
    ink(g, 2.4, q => { q.moveTo(0, 0); q.quadraticCurveTo(26, -4, 52, 6); }, DYE.brown);
    for (const [x, y, a] of [[14, -2, -.9], [24, 2, .8], [34, -2, -.7], [44, 6, .9], [52, 4, -.3]]) {
      const lf = q => { const c = Math.cos(a), s = Math.sin(a); smooth(q, [[x, y], [x + c * 8 - s * 5, y + s * 8 + c * 5], [x + c * 18, y + s * 18], [x + c * 8 + s * 5, y + s * 8 - c * 5]]); };
      fill(g, DYE.green, lf); ink(g, 1, lf);
    }
    fill(g, '#3d4a1a', q => q.arc(30, 10, 3.6, 0, 7));
  }, { seed: 65 });
  return { body, wing, olive, col };
}
export function drawBird(g, Cam, kind, st) {   // kind 'bird' | 'dove'; st: {x,y,s,flap (radians), rot, olive, alpha, blur}
  const B = buildAnimals()[kind], s = st.s || 1, sx = st.sx || 1;
  const W = mul(Cam, mul(Tm(st.x, st.y), mul(Rm(st.rot || 0), Sm(s * sx, s))));
  g.save(); g.globalCompositeOperation = 'multiply'; if (st.alpha != null) g.globalAlpha = st.alpha; if (st.blur) g.filter = `blur(${st.blur}px)`;
  const dp = (M, pc) => { set(g, M); drawPiece(g, pc); };
  const fa = Math.sin(st.flap || 0);
  dp(mul(W, mul(Tm(kind === 'dove' ? 4 : 2, -6), mul(Rm(-.3 + fa * .5), Sm(1, .8 + .4 * fa)))), B.wing);   // far wing
  dp(W, B.body);
  if (st.olive) dp(mul(W, Tm(54, -8)), B.olive);
  dp(mul(W, mul(Tm(0, -4), mul(Rm(.1 - fa * .7), Sm(1, .7 + .5 * fa)))), B.wing);    // near wing
  g.restore();
}
