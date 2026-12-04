// Scenery & props for "Noah's Ark": ground strip, hills, the ark (built in stages), ramp, door, window shutter,
// water strips, storm clouds, rain, lightning, heaven light, rainbow, plaques, lacquer frame, audience.
import { piece, drawPiece, fill, cut, cutLine, ink, within, smooth, poly, cloud, beads, beadLine, plum, lattice, coin, strata, meander, scalesOpen, scales, waves, cutTaper, DYE, canvas } from './carve.js';
import { mulberry } from '/core/lib.js';

export const groundY = x => 930 + 8 * Math.sin(x / 260) + 5 * Math.sin(x / 97 + 1);
const GB = 1000;
const set = (g, M) => g.setTransform(M[0], M[1], M[2], M[3], M[4], M[5]);
export const M_ = (C, x, y, s = 1, r = 0, sy) => { const c = Math.cos(r) * s, sn = Math.sin(r) * s, k = (sy ?? s) / s; return [C[0] * c, C[3] * sn, -C[0] * sn * k, C[3] * c * k, C[0] * x + C[4], C[3] * y + C[5]]; };

// ================= Land =================
function groundPiece() {
  const top = []; for (let x = -260; x <= 2180; x += 16) top.push([x, groundY(x)]);
  const gp = q => poly(q, top.concat([[2180, GB], [-260, GB]]));
  return piece([-260, 900, 2180, GB + 4], g => {
    fill(g, '#8a6a34', gp);
    within(g, gp, () => {
      g.fillStyle = DYE.brown; g.fillRect(-260, GB - 26, 2440, 30);
      meander(g, -250, GB - 8, 2170, 6, 1.8);
      for (let x = -240; x < 2170; x += 38) coin(g, x, GB - 40, 5.5);
      const rr = mulberry(2);
      for (let x = -250; x < 2170; x += 16 + rr() * 16) { const y = groundY(x) + 3, h = 12 + rr() * 12; fill(g, DYE.green, q => poly(q, [[x - 6, y + 6], [x - 3, y - h], [x, y + 2], [x + 4, y - h * .8], [x + 7, y + 6]])); }
      for (let x = -230; x < 2160; x += 64) cloud(g, x, groundY(x) + 32, 6.5, x * .03, 1.6, (x / 64) % 2 ? 1 : -1);
    });
    ink(g, 2.4, q => poly(q, top, false), '#2e1a0c');
  }, { ss: 1.5, seed: 12 });
}
function hill(pk, col, seed) {
  const xs = pk.map(p => p[0]), x0 = Math.min(...xs) - 10, x1 = Math.max(...xs) + 10, y0 = Math.min(...pk.map(p => p[1])) - 10;
  const top = x => { for (let i = 0; i < pk.length - 1; i++) if (x >= pk[i][0] && x <= pk[i + 1][0]) { const u = (x - pk[i][0]) / (pk[i + 1][0] - pk[i][0]); return pk[i][1] + (pk[i + 1][1] - pk[i][1]) * (u * u * (3 - 2 * u)); } return 960; };
  return piece([x0, y0, x1, 960], g => {
    const m = q => smooth(q, [...pk, [pk[pk.length - 1][0], 960], [pk[0][0], 960]]);
    fill(g, col, m);
    within(g, m, () => {
      strata(g, x0, x1, x => top(x) + 4 * Math.sin(x / 40), 10, 18, 4);
      const r = mulberry(seed);
      for (let k = 0; k < 12; k++) { const x = x0 + 30 + r() * (x1 - x0 - 60); plum(g, x, top(x) + 120 + r() * 60, 3.4); }
      for (let i = 1; i < pk.length - 1; i++) if (pk[i][1] < pk[i - 1][1] && pk[i][1] < pk[i + 1][1]) cloud(g, pk[i][0], pk[i][1] + 40, 10, r() * 6, 2, 1);
    });
    ink(g, 2.4, m);
  }, { ss: 1.4, seed });
}
function treePiece() {   // a small olive tree: lace canopy + trunk, one piece
  return piece([-150, -330, 150, 20], g => {
    const tr = q => smooth(q, [[-14, 14], [-10, -60], [-30, -150], [-12, -150], [0, -100], [14, -160], [30, -156], [12, -60], [16, 14]]);
    fill(g, DYE.brown, tr); ink(g, 1.5, tr);
    const lobes = [[-130, -190], [-110, -260], [-50, -306], [30, -310], [100, -270], [134, -200], [100, -150], [20, -136], [-70, -140]];
    const cp = q => smooth(q, lobes);
    fill(g, DYE.jade, cp);
    within(g, cp, () => { const r = mulberry(9); for (let k = 0; k < 70; k++) { const x = -120 + r() * 240, y = -296 + r() * 150, a = r() * 6.28, L = 10 + r() * 5; cut(g, q => { q.moveTo(x - Math.cos(a) * L, y - Math.sin(a) * L); q.quadraticCurveTo(x - Math.sin(a) * 4, y + Math.cos(a) * 4, x + Math.cos(a) * L, y + Math.sin(a) * L); q.quadraticCurveTo(x + Math.sin(a) * 4, y - Math.cos(a) * 4, x - Math.cos(a) * L, y - Math.sin(a) * L); }); } });
    ink(g, 2, cp);
  }, { ss: 1.6, seed: 18 });
}

// ================= The ark (pivot = hull bottom centre). Stages: ribs → planks → cabin → roof; door, ramp, shutter separate =================
const hullTop = x => -150 - 40 * Math.pow(Math.abs(x) / 330, 3);
const hullPath = q => { const pts = []; for (let x = -340; x <= 340; x += 20) pts.push([x, hullTop(x)]); pts.push([300, -40], [230, 0], [-230, 0], [-300, -40]); smooth(q, pts); };
export const DOOR = [-250, -132, -180, -30];   // door hole in the hull side (x0,y0,x1,y1)
function ribs() {
  return piece([-360, -210, 360, 10], g => {
    const W = '#7a4a22';
    ink(g, 9, q => { q.moveTo(-230, 0); q.lineTo(230, 0); }, W);
    for (let x = -300; x <= 300; x += 50) { const y0 = hullTop(x); ink(g, 8, q => { q.moveTo(x, Math.min(-6, y0 * .02)); q.lineTo(x * 1.02, y0); }, W); }
    ink(g, 8, q => { for (let x = -340; x <= 340; x += 10) { const y = hullTop(x); if (x === -340) q.moveTo(x, y); else q.lineTo(x, y); } }, W);
    ink(g, 7, q => { q.moveTo(-300, -40); q.quadraticCurveTo(-330, -100, -340, hullTop(-340)); q.moveTo(300, -40); q.quadraticCurveTo(330, -100, 340, hullTop(340)); q.moveTo(-300, -40); q.lineTo(-230, 0); q.moveTo(300, -40); q.lineTo(230, 0); }, W);
    for (let x = -300; x <= 300; x += 50) for (const y of [-20, hullTop(x)]) { g.beginPath(); g.arc(x, y, 3.2, 0, 7); g.fillStyle = DYE.ink; g.fill(); }
  }, { seed: 71 });
}
function planks() {
  return piece([-360, -210, 360, 10], g => {
    fill(g, '#9a6430', hullPath);
    within(g, hullPath, () => {
      for (let k = 1; k < 7; k++) cutLine(g, 3.2, q => { for (let x = -350; x <= 350; x += 10) { const y = hullTop(x) * (1 - k / 7.2); if (x === -350) q.moveTo(x, y); else q.lineTo(x, y); } });
      for (let x = -120; x <= 260; x += 52) coin(g, x, -100, 11);
      g.fillStyle = DYE.red; g.fillRect(-360, -150 - 4, 720, 0);
      meander(g, -320, -22, 320, 6, 1.6);
      for (let x = -300; x <= 300; x += 34) cutLine(g, 1.6, q => { q.moveTo(x, -60); q.lineTo(x + 8, -48); });
    });
    // gunwale band (vermilion) with beads
    const gw = q => { q.moveTo(-340, hullTop(-340)); for (let x = -340; x <= 340; x += 10) q.lineTo(x, hullTop(x)); for (let x = 340; x >= -340; x -= 10) q.lineTo(x, hullTop(x) + 16); q.closePath(); };
    fill(g, DYE.red, gw); within(g, gw, () => { for (let x = -330; x < 340; x += 14) beads(g, [[x, hullTop(x) + 8]], 2.2); }); ink(g, 1.6, gw);
    cut(g, q => q.rect(DOOR[0], DOOR[1], DOOR[2] - DOOR[0], DOOR[3] - DOOR[1]));   // the doorway
    ink(g, 2.2, q => q.rect(DOOR[0], DOOR[1], DOOR[2] - DOOR[0], DOOR[3] - DOOR[1]));
    ink(g, 2.4, hullPath);
  }, { seed: 72 });
}
function cabin() {
  return piece([-230, -310, 200, -140], g => {
    const w = q => poly(q, [[-200, -146], [-200, -290], [170, -290], [170, -146]]);
    fill(g, '#b87a3a', w);
    within(g, w, () => { for (let y = -284, r = 0; y < -150; y += 14, r++) for (let x = -200 + (r % 2) * 13; x < 170; x += 26) cut(g, q => q.rect(x + 2, y + 2, 21, 9)); });
    ink(g, 2, w);
    // window frame (the shutter is a separate piece)
    const wf = q => q.rect(70, -270, 70, 62); fill(g, DYE.brown, wf); cut(g, q => q.rect(78, -262, 54, 46)); ink(g, 2, wf);
    for (const x of [-200, -80, 40, 170]) fill(g, DYE.brown, q => q.rect(x - 5, -292, 10, 146));
  }, { seed: 73 });
}
function roof() {
  return piece([-280, -400, 250, -280], g => {
    const r = q => poly(q, [[-260, -284], [-190, -380], [160, -380], [232, -284]]);
    fill(g, DYE.red, r); within(g, r, () => scalesOpen(g, -270, -374, 240, -292, 11)); ink(g, 2.2, r);
    const ridge = q => poly(q, [[-200, -394], [170, -394], [168, -378], [-198, -378]]); fill(g, DYE.green, ridge); within(g, ridge, () => meander(g, -196, -381, 166, 5, 1.3)); ink(g, 1.6, ridge);
    for (const [x, d] of [[-208, -1], [178, 1]]) { const c = q => smooth(q, [[x, -394], [x + d * 26, -410], [x + d * 40, -396], [x + d * 26, -386]]); fill(g, DYE.green, c); cloud(g, x + d * 24, -398, 5.4, 0, 1.2, d); ink(g, 1.4, c); }
    fill(g, '#5a2414', q => poly(q, [[-268, -286], [240, -286], [236, -278], [-264, -278]]));
  }, { seed: 74 });
}
function doorPiece() {   // pivot = top-left of the doorway
  const w = DOOR[2] - DOOR[0], h = DOOR[3] - DOOR[1];
  return piece([-6, -6, w + 6, h + 6], g => {
    const d = q => q.rect(-3, -3, w + 6, h + 6);
    fill(g, '#5a3018', d); within(g, d, () => { for (let x = 10; x < w; x += 18) cutLine(g, 2, q => { q.moveTo(x, 6); q.lineTo(x, h - 6); }); coin(g, w / 2, h * .32, 9); coin(g, w / 2, h * .7, 7); }); ink(g, 2.2, d);
    fill(g, DYE.yellow, q => q.rect(-3, 18, w + 6, 8)); fill(g, DYE.yellow, q => q.rect(-3, h - 26, w + 6, 8));
  }, { seed: 75 });
}
export const RAMP = { x0: -520, y0: 0, x1: DOOR[0] + 20, y1: DOOR[3] };    // ark-local
function rampPiece() {
  const L = Math.hypot(RAMP.x1 - RAMP.x0, RAMP.y1 - RAMP.y0);
  return piece([-4, -12, L + 4, 12], g => {
    const r = q => poly(q, [[0, -8], [L, -8], [L, 8], [0, 8]]);
    fill(g, '#7a4a22', r); within(g, r, () => { for (let x = 10; x < L; x += 22) cut(g, q => q.rect(x, -4, 10, 8)); }); ink(g, 1.8, r);
  }, { seed: 76 });
}
function shutterPiece() {   // pivot = hinge at the top of the window
  return piece([-4, -4, 60, 52], g => { const s = q => q.rect(0, 0, 54, 46); fill(g, '#5a3018', s); within(g, s, () => lattice(g, 0, 0, 54, 46, 12, 2.4)); ink(g, 1.8, s); }, { seed: 77 });
}

// ================= Water strips (4, rising) =================
export const WATER_TOP = [880, 830, 780, 720];   // world y of each strip's crest line when fully risen
const WCOL = ['#5e98a6', '#3f8296', '#2f6f8c', '#22647e'];
function waterStrip(k, v) {
  const r = mulberry(80 + k * 7 + v * 31);
  const crest = x => 10 * Math.sin(x / 70 + k * 1.3 + v * .9) + 6 * Math.sin(x / 31 + v * 2.1);
  return piece([-300, -50, 2220, 420], g => {
    const top = []; for (let x = -300; x <= 2220; x += 14) top.push([x, crest(x)]);
    const sp = q => poly(q, top.concat([[2220, 420], [-300, 420]]));
    fill(g, WCOL[k], sp);
    within(g, sp, () => {
      waves(g, -300, 26, 2220, 400, 11 + k, 2.6);
      for (let x = -280 + (v * 37) % 90; x < 2220; x += 90 + r() * 40) cloud(g, x, crest(x) + 14, 9, 3.4, 1.8, v % 2 ? 1 : -1);
    });
    // crest: curling wave hooks along the top edge (cut-out tongues)
    for (let x = -260 + v * 23; x < 2220; x += 120) { const y = crest(x); const hk = q => smooth(q, [[x - 26, y + 2], [x - 6, y - 18], [x + 18, y - 22], [x + 28, y - 10], [x + 14, y - 8], [x + 6, y + 4]]); fill(g, WCOL[k], hk); cloud(g, x + 12, y - 12, 5, 0, 1.3, -1); ink(g, 1.5, hk); }
    ink(g, 2.2, q => poly(q, top, false));
  }, { ss: 1, seed: 80 + k });
}

// ================= Sky =================
function cloudPiece(w, seed) {   // a lumpy storm cloud: overlapping round bumps on a flat base, scroll cuts inside
  const r = mulberry(seed), n = 6, bumps = [];
  for (let i = 0; i < n; i++) { const u = i / (n - 1), x = -w / 2 + 60 + u * (w - 120), rr = 58 + 46 * Math.sin(u * Math.PI) + r() * 20; bumps.push([x, 30 - rr * .75, rr]); }
  return piece([-w / 2 - 40, -160, w / 2 + 40, 110], g => {
    const cp = q => { for (const [x, y, rr] of bumps) { q.moveTo(x + rr, y); q.arc(x, y, rr, 0, 7); } q.moveTo(-w / 2 + 10, 20); q.rect(-w / 2 + 10, 0, w - 20, 60); };
    fill(g, '#3e3430', cp, 'nonzero');
    for (const [x, y, rr] of bumps) cloud(g, x, y + rr * .1, rr * .42, r() * 6, 2.6, r() > .5 ? 1 : -1);
    for (let k = 0; k < 6; k++) cutLine(g, 2.4, q => { const x = -w / 2 + 50 + k * (w - 100) / 6; q.moveTo(x, 38); q.quadraticCurveTo(x + 30, 28, x + 60, 40); });
    g.save(); g.globalCompositeOperation = 'source-atop'; ink(g, 4, q => { for (const [x, y, rr] of bumps) { q.moveTo(x + rr - 3, y); q.arc(x, y, rr - 3, 0, 7); } }, '#2a201c'); g.restore();
    ink(g, 2.2, q => { q.moveTo(-w / 2 + 10, 60); q.lineTo(w / 2 - 10, 60); });
  }, { ss: 1.2, seed });
}
function rainPiece(v) {
  const r = mulberry(300 + v);
  return piece([0, 0, 1920, 1080], g => {
    g.strokeStyle = '#4a4440'; g.lineCap = 'round';
    for (let k = 0; k < 260; k++) { const x = r() * 2100 - 90, y = r() * 1100 - 40, L = 30 + r() * 40; g.lineWidth = 1.6 + r() * 1.4; g.beginPath(); g.moveTo(x, y); g.lineTo(x - L * .32, y + L); g.stroke(); }
  }, { ss: .7, seed: 300 + v, tex: false });
}
function boltPiece(v) {
  const r = mulberry(400 + v);
  return piece([-140, -20, 140, 560], g => {
    const pts = [[0, 0]]; let x = 0, y = 0; while (y < 540) { x += (r() - .5) * 120; y += 50 + r() * 50; pts.push([x, Math.min(540, y)]); }
    const L = [], R = []; pts.forEach(([px, py], i) => { const w = 16 * (1 - i / pts.length) + 3; L.push([px - w, py]); R.push([px + w, py]); });
    const b = q => poly(q, L.concat(R.reverse()));
    fill(g, DYE.yellow, b); ink(g, 2, b);
  }, { seed: 400 + v });
}
function heavenPiece() {   // a carved ring (the light itself is never drawn, only framed) resting on two auspicious clouds
  return piece([-230, -150, 230, 170], g => {
    const ring = q => { q.arc(0, 0, 104, 0, 7); q.moveTo(80, 0); q.arc(0, 0, 80, 0, 7, true); };
    fill(g, DYE.yellow, ring, 'nonzero');
    within(g, ring, () => { beads(g, Array.from({ length: 28 }, (_, i) => [Math.cos(i / 28 * 6.283) * 92, Math.sin(i / 28 * 6.283) * 92]), 4.2); });
    ink(g, 2, q => q.arc(0, 0, 80, 0, 7)); ink(g, 2, q => q.arc(0, 0, 104, 0, 7));
    for (const d of [-1, 1]) {
      const c = q => smooth(q, [[d * 30, 150], [d * 20, 110], [d * 60, 84], [d * 110, 92], [d * 150, 70], [d * 200, 94], [d * 210, 136], [d * 170, 158]]);
      fill(g, DYE.hide, c); within(g, c, () => { cloud(g, d * 100, 122, 20, 0, 2.4, d); cloud(g, d * 170, 120, 16, 2, 2.2, -d); cloud(g, d * 50, 128, 13, 1, 2, d); }); ink(g, 2.2, c);
    }
  }, { seed: 90 });
}
export const RAINBOW = { cx: 960, cy: 1080, r0: 640, bw: 22 };
const RBCOL = ['#b8211a', '#d9541c', '#dc9d1e', '#236e3a', '#2f8a5c', '#22647e', '#5a3a8a'];
function rainbowPiece() {
  const { r0, bw } = RAINBOW, R = r0 + bw * 7;
  return piece([-R - 60, -R - 20, R + 60, 20], g => {
    RBCOL.forEach((c, i) => {
      const ro = R - i * bw, ri = ro - bw;
      const band = q => { q.arc(0, 0, ro, Math.PI, 0); q.arc(0, 0, ri, 0, Math.PI, true); q.closePath(); };
      fill(g, c, band);
      within(g, band, () => { for (let a = Math.PI + .03; a < 2 * Math.PI; a += .045) beads(g, [[Math.cos(a) * (ri + bw / 2), Math.sin(a) * (ri + bw / 2)]], 2.6); });
      ink(g, 1.6, band);
    });
    // cloud feet at both ends
    for (const d of [-1, 1]) { const x = d * (r0 + bw * 3.5); const c = q => smooth(q, [[x - 90, 10], [x - 80, -40], [x - 30, -70], [x + 30, -66], [x + 84, -36], [x + 90, 10]]); fill(g, DYE.hide, c); within(g, c, () => { cloud(g, x - 36, -24, 16, 0, 2, 1); cloud(g, x + 34, -22, 14, 2, 2, -1); }); ink(g, 2, c); }
  }, { ss: 1, seed: 95 });
}

// ================= Plaques =================
function plaque(w, h, lines, seal) {
  return piece([-w / 2 - 30, -h / 2 - 30, w / 2 + 30, h / 2 + 30], g => {
    const outer = q => { const r = 26; q.moveTo(-w / 2 + r, -h / 2); q.lineTo(w / 2 - r, -h / 2); q.quadraticCurveTo(w / 2 + 14, -h / 2 - 14, w / 2, -h / 2 + r); q.lineTo(w / 2, h / 2 - r); q.quadraticCurveTo(w / 2 + 14, h / 2 + 14, w / 2 - r, h / 2); q.lineTo(-w / 2 + r, h / 2); q.quadraticCurveTo(-w / 2 - 14, h / 2 + 14, -w / 2, h / 2 - r); q.lineTo(-w / 2, -h / 2 + r); q.quadraticCurveTo(-w / 2 - 14, -h / 2 - 14, -w / 2 + r, -h / 2); q.closePath(); };
    fill(g, '#2e1a12', outer);
    const band = q => { outer(q); q.rect(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52); };
    fill(g, DYE.teal, band);
    within(g, band, () => { meander(g, -w / 2 + 30, -h / 2 + 20, w / 2 - 30, 5, 1.6); meander(g, -w / 2 + 30, h / 2 - 7, w / 2 - 30, 5, 1.6); for (let y = -h / 2 + 40; y < h / 2 - 30; y += 22) { coin(g, -w / 2 + 13, y, 6); coin(g, w / 2 - 13, y, 6); } });
    for (const [x, y] of [[-w / 2 + 13, -h / 2 + 13], [w / 2 - 13, -h / 2 + 13], [-w / 2 + 13, h / 2 - 13], [w / 2 - 13, h / 2 - 13]]) { fill(g, DYE.yellow, q => q.arc(x, y, 20, 0, 7)); cloud(g, x, y, 12, 0, 2, 1); ink(g, 2, q => q.arc(x, y, 20, 0, 7)); }
    ink(g, 2.5, outer); ink(g, 1.8, q => q.rect(-w / 2 + 26, -h / 2 + 26, w - 52, h - 52));
    g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (const L of lines) { g.font = L.font; g.letterSpacing = (L.ls || 0) + 'px'; g.fillText(L.text, L.x || 0, L.y); }
    g.restore();
    if (seal) { const sx = w / 2 - 128, sy = -h / 2 + 46, S = 76; fill(g, '#b3261b', q => q.rect(sx, sy, S, S)); g.save(); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.font = '800 30px "Shippori Mincho"'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('影', sx + S / 2, sy + 22); g.fillText('絵', sx + S / 2, sy + 54); g.restore(); ink(g, 2, q => q.rect(sx, sy, S, S)); }
  }, { ss: 2, seed: 50 });
}

let S = null;
export function buildSet() {
  if (S) return S;
  S = {
    ground: groundPiece(), tree: treePiece(),
    hillL: hill([[-260, 960], [-140, 820], [40, 740], [160, 790], [280, 720], [420, 830], [560, 960]], '#4f8a5a', 3),
    hillR: hill([[1500, 960], [1640, 840], [1760, 770], [1880, 820], [2000, 760], [2180, 960]], '#4f8a5a', 5),
    ark: { ribs: ribs(), planks: planks(), cabin: cabin(), roof: roof(), door: doorPiece(), ramp: rampPiece(), shutter: shutterPiece() },
    water: [0, 1, 2, 3].map(k => [0, 1, 2].map(v => waterStrip(k, v))),
    clouds: [cloudPiece(760, 21), cloudPiece(620, 22), cloudPiece(700, 23)],
    rain: [0, 1, 2].map(rainPiece), bolt: [0, 1, 2].map(boltPiece), heaven: heavenPiece(), rainbow: rainbowPiece(),
    title: plaque(1100, 400, [
      { text: 'ノアの方舟', font: '800 150px "Shippori Mincho"', y: -40, ls: 14 },
      { text: "NOAH'S ARK", font: '700 58px "Cormorant Garamond"', y: 98, ls: 16 }], true),
    end: plaque(900, 360, [
      { text: 'おしまい', font: '800 140px "Shippori Mincho"', y: -30, ls: 18 },
      { text: 'THE END', font: '700 52px "Cormorant Garamond"', y: 98, ls: 16 }], false)
  };
  return S;
}
export function drawP(g, M, p, o = {}) {   // draw one piece with multiply, optional alpha/blur
  g.save(); g.globalCompositeOperation = 'multiply'; if (o.alpha != null) g.globalAlpha = Math.max(0, Math.min(1, o.alpha)); if (o.blur > .3) g.filter = `blur(${o.blur}px)`;
  set(g, M); drawPiece(g, p); g.restore();
}
// Press-on / lift-off helper: u = 0 (off the cloth, big and blurred) → 1 (on the cloth); returns {s, blur, alpha}
export function press(u, k = 1) { u = Math.max(0, Math.min(1, u)); const e = 1 - Math.pow(1 - u, 3), off = 1 - e; return { s: 1 + off * 1.6, blur: off * 34 * k, alpha: Math.min(1, .3 + .7 * e + (u >= 1 ? 1 : 0)) }; }
export function lift(u, k = 1) { u = Math.max(0, Math.min(1, u)); const e = u * u * u; return { s: 1 + u * .9, blur: u * 30 * k, alpha: 1 - e, dy: -u * 40 }; }

// ================= Frame & audience =================
export function drawFrame(g, Cam, spill = 1) {
  g.save(); g.setTransform(Cam[0], Cam[1], Cam[2], Cam[3], Cam[4], Cam[5]);
  const lac = '#2a0d08', lac2 = '#46140c', gold = '#8a6430';
  g.fillStyle = lac; g.fillRect(-420, -520, 2760, 520);
  g.fillStyle = lac2; g.fillRect(-300, -200, 2520, 170);
  g.strokeStyle = gold; g.lineWidth = 3;
  for (let x = -260; x < 2200; x += 120) { g.beginPath(); for (let i = 0; i <= 30; i++) { const a = i / 30 * Math.PI * 2.1, r = 34 * (1 - i / 30 * .75); const px = x + 60 + Math.cos(a) * r, py = -115 + Math.sin(a) * r * .7; if (i) g.lineTo(px, py); else g.moveTo(px, py); } g.stroke(); }
  g.beginPath(); g.moveTo(-300, -200); g.lineTo(2220, -200); g.moveTo(-300, -30); g.lineTo(2220, -30); g.stroke();
  g.fillStyle = '#6a1a10'; g.fillRect(-300, -30, 2520, 30);
  for (const x of [-230, 1920]) {
    const gr = g.createLinearGradient(x, 0, x + 230, 0); gr.addColorStop(0, '#1a0806'); gr.addColorStop(.5, '#3e110a'); gr.addColorStop(1, '#1a0806');
    g.fillStyle = gr; g.fillRect(x, -520, 230, 2000);
    g.strokeStyle = gold; g.lineWidth = 2.5; g.strokeRect(x + 24, 60, 182, 900);
  }
  g.fillStyle = lac; g.fillRect(-420, 1080, 2760, 600);
  g.fillStyle = '#5a170d'; g.fillRect(-300, 1080, 2520, 46);
  g.strokeStyle = gold; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-300, 1126); g.lineTo(2220, 1126); g.stroke();
  g.globalCompositeOperation = 'lighter';
  const sp = (x0, y0, x1, y1, gx0, gy0, gx1, gy1) => { const gr = g.createLinearGradient(gx0, gy0, gx1, gy1); gr.addColorStop(0, `rgba(255,170,90,${.32 * spill})`); gr.addColorStop(1, 'rgba(255,150,70,0)'); g.fillStyle = gr; g.fillRect(x0, y0, x1 - x0, y1 - y0); };
  sp(-300, -120, 2220, 0, 0, 0, 0, -120); sp(-300, 1080, 2220, 1200, 0, 1080, 0, 1200); sp(-160, -30, 0, 1110, 0, 0, -160, 0); sp(1920, -30, 2080, 1110, 1920, 0, 2080, 0);
  g.restore();
}
export function drawAudience(g, a = 1, t = 0, rise = 0) {
  if (a <= 0) return;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = a; g.fillStyle = '#080404'; g.filter = 'blur(3px)';
  const heads = [[210, 1030, 92, 1], [470, 1050, 104, 0], [760, 1040, 84, 2], [1180, 1050, 100, 0], [1450, 1030, 88, 1], [1720, 1055, 100, 2]];
  heads.forEach(([x, y, r, kind], i) => {
    const bob = Math.sin(t * 1.3 + i * 2) * 3 + (i === 2 ? -rise * 26 : 0);
    g.beginPath(); g.ellipse(x, y + bob, r * .78, r, 0, 0, 7); g.fill();
    g.beginPath(); g.ellipse(x, y + r * 1.25 + bob, r * 1.8, r * .9, 0, 0, 7); g.fill();
    if (kind === 1) { g.beginPath(); g.arc(x + r * .1, y - r * .95 + bob, r * .32, 0, 7); g.fill(); }
    if (kind === 2) { g.beginPath(); g.ellipse(x - r * .5, y - r * .7 + bob, r * .28, r * .22, -.5, 0, 7); g.ellipse(x + r * .5, y - r * .7 + bob, r * .28, r * .22, .5, 0, 7); g.fill(); }
  });
  g.restore();
}
export function drawRods(g, pts, ends, blur = 2.5, alpha = .62) {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'multiply'; g.filter = `blur(${blur}px)`; g.globalAlpha = alpha;
  pts.forEach((p, i) => { const e = ends[i]; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(e[0], e[1]); g.strokeStyle = '#2a1a10'; g.lineWidth = i === 0 ? 4 : 2.8; g.stroke(); g.beginPath(); g.arc(p[0], p[1], i === 0 ? 4 : 3, 0, Math.PI * 2); g.fillStyle = '#2a1a10'; g.fill(); });
  g.restore();
}
