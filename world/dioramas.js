// One diorama per project. Each one says what the project does without a word.
import { C, THREE } from './kit.js';
import { CELLS } from './colombia.js';
import { tile, tree, pine, bush, cane, rock, cloud, truck, chiva, car, person, house, church, saman, waxPalm, lambda } from './models.js';
const PI = Math.PI;
// Smooth line through a list of points.
export function curve(P, n) { const o = []; for (let s = 0; s <= n; s++) { const t = s / n * (P.length - 1), i = Math.min(P.length - 2, Math.floor(t)), u = t - i, g = j => P[Math.max(0, Math.min(P.length - 1, j))], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; o.push([0, 1, 2].map(w => .5 * (2 * b[w] + (c[w] - a[w]) * u + (2 * a[w] - 5 * b[w] + 4 * c[w] - d[w]) * u * u + (3 * b[w] - a[w] - 3 * c[w] + d[w]) * u * u * u))); } return o; }

function bombo(k, r = 1.1, h = 1.9) {
  k.cyl(0, 0, 0, r, r, h, 12, C.wood2); for (const y of [-.02, h - .2]) k.cyl(0, y, 0, r + .1, r + .1, .22, 12, C.red); k.cyl(0, h + .02, 0, r - .06, r - .06, .06, 12, C.bone);
  for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2, b = (i + .5) / 12 * PI * 2, q = r + .06; k.bar([Math.sin(a) * q, .2, Math.cos(a) * q], [Math.sin(b) * q, h - .2, Math.cos(b) * q], .035, C.bone); k.bar([Math.sin(b) * q, h - .2, Math.cos(b) * q], [Math.sin(a + PI / 6) * q, .2, Math.cos(a + PI / 6) * q], .035, C.bone); }
}
function zampona(k) {
  for (let i = 0; i < 8; i++) { const h = 3.3 - i * .29, x = i * .4 - 1.4; k.cyl(x, 3.4 - h, 0, .19, .19, h, 7, i % 2 ? C.cane : C.gold); k.cyl(x, 3.4, 0, .13, .13, .02, 7, C.wood3); }
  k.box(0, 2.45, .2, 3.3, .22, .1, C.red); k.box(0, 2.45, -.2, 3.3, .22, .1, C.red); k.box(0, 2.72, .2, 3.3, .1, .09, C.teal);
}
function charango(k) {
  const body = []; for (let i = 0; i < 20; i++) { const a = i / 20 * PI * 2, w = Math.sin(a) > 0 ? .82 - .1 * Math.sin(a) : 1.05; const waist = Math.exp(-Math.pow((Math.sin(a) - .12) / .22, 2)) * .2; body.push([Math.cos(a) * (w - waist), 1.35 + Math.sin(a) * 1.35]); }
  k.slab(body, 0, .62, C.gold, C.wood); k.box(0, 2.5, .1, .42, 2.3, .34, C.wood3); k.box(0, 4.8, .06, .66, .9, .26, C.wood);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) k.box(s * .4, 4.92 + i * .19, .06, .2, .09, .12, C.bone);
  k.rot(0, 1.62, .3, PI / 2, 0, 0, q => { q.cyl(0, 0, 0, .4, .4, .03, 10, C.red); q.cyl(0, .02, 0, .3, .3, .03, 10, C.wood3); }); k.box(0, .72, .34, .72, .13, .08, C.wood3);
  for (let i = 0; i < 5; i++) k.box(-.14 + i * .07, .8, .37, .022, 4.2, .02, C.bone);
}
function quena(k) { k.cyl(0, 0, 0, .17, .17, 4, 8, C.gold); k.cyl(0, .5, 0, .185, .185, .16, 8, C.red); k.cyl(0, 3.4, 0, .185, .185, .16, 8, C.teal); for (let i = 0; i < 6; i++) k.box(0, 1.1 + i * .33, .16, .1, .1, .04, C.wood3); }

export const dioramas = {
  'soil-telemetry-node': { bg: C.near, scene(k) {
    tile(k, { top: 0x9C6A44, side: C.soil });
    for (let r = 0; r < 6; r++) { const z = -4 + r * 1.6; k.box(0, 0, z, 9.3, .2, .8, C.soil2, 0x7E4F30); for (let i = 0; i < 8; i++) { const x = -4.1 + i * 1.18; if (Math.abs(x - .6) < 1.5 && Math.abs(z - .8) < 1.3) continue; k.at(x, .2, z, i, .8 + k.r() * .35, q => { for (let l = 0; l < 6; l++) { const a = l * 1.05; q.tri([-Math.sin(a) * .16, .05, Math.cos(a) * .16], [Math.sin(a) * .16, .05, -Math.cos(a) * .16], [Math.cos(a) * .72, .62 + (l % 2) * .22, Math.sin(a) * .72], l % 2 ? C.near : C.mid2); } q.ico(0, .25, 0, .2, C.near2); }); } }
    k.box(.6, 0, .8, .26, 2.6, .26, C.wood); k.box(.6, 2.3, .8, 1.9, 1.35, .7, C.bone, 0xFFFDF7); k.box(.6, 2.44, 1.17, 1.6, 1.06, .06, 0x1F7A4C);
    k.box(.35, 2.72, 1.23, .72, .5, .08, C.ink); for (let i = 0; i < 6; i++) { k.box(-.06 + i * .12 + .1, 2.62, 1.22, .05, .1, .05, C.gold); k.box(-.06 + i * .12 + .1, 3.22, 1.22, .05, .1, .05, C.gold); }
    k.glow(q => { q.box(1.15, 3.12, 1.22, .18, .18, .07, 0x7CFF9A); q.box(1.15, 2.8, 1.22, .18, .18, .07, C.gold); });
    k.bar([1.35, 3.6, .8], [1.35, 5.1, .8], .05, C.ink); k.ico(1.35, 5.2, .8, .16, C.red, { rough: 0 });
    k.bar([.1, 2.4, 1.1], [-.9, 1.1, 1.8], .05, C.ink); k.bar([-.9, 1.1, 1.8], [-.9, .3, 2.1], .05, C.ink); k.box(-.9, .1, 2.1, .3, .75, .12, C.gold); k.box(-.9, .8, 2.1, .36, .22, .18, C.ink);
    for (let i = 0; i < 4; i++) k.at(1.2 - i * .45, 5.75 + i * .62, .4 - i * .4, .5, q => q.box(0, 0, 0, .3, .3, .3, i % 2 ? C.gold : C.bone));
    k.at(-1.2, 8.1, -1.2, 0, .95, cloud); k.at(3.9, .1, 4.1, .4, 1.5, q => person(q, { ruana: C.blue }));
  } },

  'music-machine-learning-backend': { bg: C.gold, scene(k) {
    tile(k, { top: C.bone, side: C.bone3 }); k.cyl(0, 0, -.8, 4, 4, .3, 12, C.teja, C.gold, PI / 12); k.cyl(0, .3, -.8, 3.4, 3.4, .25, 12, C.teja2, C.bone, PI / 12);
    k.rot(-.2, .6, -1.2, -.08, .55, .06, charango); k.at(-2.5, .55, 1.0, .5, .98, zampona); k.at(2.35, .55, -.3, .2, 1, bombo); k.rot(1.2, .5, -2.9, .1, .3, -.18, quena);
    // Twelve columns, one per instrument: the model lights one.
    const hs = [.5, .8, .4, .7, .3, 2.7, .6, .45, .9, .35, .6, .4], cs = [C.blue, C.teal, C.red, C.pink]; hs.forEach((h, i) => { const x = -4.3 + i * .78; (i === 5 ? k.glow.bind(k) : f => f(k))(q => q.box(x, 0, 4.2, .56, h, .56, i === 5 ? C.gold : cs[i % 4])); if (i === 5) { k.box(x, h, 4.2, .56, .02, .56, 0xF6CF63); } });
  } },

  'carga-brava': { bg: C.sky, scene(k) {
    const P = [[5.2, .2, 3.4], [1.5, .5, 3.6], [-2, .8, 3.5], [-3.7, 1.15, 2.4], [-2.6, 1.6, 1.0], [.4, 2.1, .5], [2.9, 2.55, .1], [3.8, 2.95, -1.3], [2.3, 3.4, -2.6], [-1, 3.85, -3], [-5.2, 4.5, -3.2]], Q = curve(P, 40);
    const near = (x, z) => { let b = [1e9, 0]; for (let i = 0; i < Q.length - 1; i++) { const [ax, ay, az] = Q[i], [bx, by, bz] = Q[i + 1], dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))), d = Math.hypot(x - ax - dx * t, z - az - dz * t); if (d < b[0]) b = [d, ay + (by - ay) * t]; } return b; };
    const hill = (x, z) => .15 + Math.pow(Math.max(0, (5 - z) / 10), 1.15) * 5.1 + Math.max(0, -x) * .16 + Math.sin(x * 1.7 + z) * .22;
    const h = (x, z) => { const [d, y] = near(x, z), t = Math.max(0, Math.min(1, (d - .8) / 1.3)); return y * (1 - t) + hill(x, z) * t; };
    const N = 30; k.field(-5, 5, N, -5, 5, N, h, (x, y, z, n) => n.y < .6 ? C.soil : (Math.floor((y + x * .1) * 1.7) % 2 ? C.mid2 : C.near), 0);
    const line = curve(P, 90), wide = .62; for (let i = 0; i < line.length - 1; i++) { const s = q => { const a = line[Math.max(0, q - 1)], b = line[Math.min(line.length - 1, q + 1)], dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz); return [-dz / l * wide, dx / l * wide]; }, [ax, az] = s(i), [bx, bz] = s(i + 1), A = line[i], B = line[i + 1], u = .07, lim = v => Math.max(-5, Math.min(5, v)), old = k.shake; k.shake = 0; k.quad([lim(A[0] + ax), A[1] + u, lim(A[2] + az)], [lim(A[0] - ax), A[1] + u, lim(A[2] - az)], [lim(B[0] - bx), B[1] + u, lim(B[2] - bz)], [lim(B[0] + bx), B[1] + u, lim(B[2] + bz)], C.road); k.shake = old; }
    const st = [[.25, C.mid], [1.2, C.soil], [2.6, C.soil2], [9, C.soil3]];
    for (let i = 0; i < N; i++) { const a = -5 + i * 10 / N, b = a + 10 / N; const wall = (p, q, hp, hq) => { let u = 0; for (const [dd, c] of st) { const t1 = Math.max(-2.1, hp - u), t2 = Math.max(-2.1, hq - u), b1 = Math.max(-2.1, hp - dd), b2 = Math.max(-2.1, hq - dd); const s = k.shake; k.shake = 0; k.quad([p[0], b1, p[1]], [q[0], b2, q[1]], [q[0], t2, q[1]], [p[0], t1, p[1]], c); k.shake = s; u = dd; } }; wall([a, 5], [b, 5], h(a, 5), h(b, 5)); wall([5, b], [5, a], h(5, b), h(5, a)); wall([b, -5], [a, -5], h(b, -5), h(a, -5)); wall([-5, a], [-5, b], h(-5, a), h(-5, b)); }
    for (let i = 1; i < line.length - 3; i += 4) k.bar([line[i][0], line[i][1] + .08, line[i][2]], [line[i + 2][0], line[i + 2][1] + .08, line[i + 2][2]], .05, C.gold);
    k.rot(.1, 2.18, .38, 0, .11, .185, q => q.at(0, 0, 0, 0, .56, z => truck(z)));
    for (let i = 0; i < 70; i++) { const x = (k.r() - .5) * 9, z = (k.r() - .5) * 9; if (near(x, z)[0] > 1.15) k.at(x, h(x, z) - .05, z, 0, .55 + k.r() * .4, q => bush(q, 1, k.r() > .5 ? C.leaf : C.leaf2, C.red)); }
    k.at(-3.6, h(-3.6, -1.2), -1.2, 0, .5, q => waxPalm(q, 9)); k.at(-2.6, h(-2.6, -1.5), -1.5, 1, .42, q => waxPalm(q, 9)); k.at(3.9, h(3.9, -4), -4, 0, .8, tree); k.at(-.6, h(-.6, -4.3), -4.3, .3, .62, q => house(q, { c: 1 }));
    k.at(4.2, h(4.2, 1.6), 1.6, .78, 1, q => { q.box(0, 0, 0, .12, 1.3, .12, C.bone3); q.rot(0, 1.6, .06, 0, 0, PI / 4, z => z.box(0, -.45, 0, .9, .9, .08, C.gold)); q.slab([[-.32, 1.4], [.32, 1.4], [.32, 1.85]], .13, .05, C.ink); });
  } },

  'TallerTech': { bg: C.teja, scene(k) {
    tile(k, { top: 0xC7C3B8, side: C.stone2 }); k.box(-.2, 0, -.4, 8.4, .14, 7.8, C.stone, 0xDAD6CB);
    k.box(-.2, .14, -4.1, 8.4, 4.6, .3, C.bone); k.box(-4.3, .14, -.4, .3, 4.6, 7.8, C.bone2); k.box(-.2, .14, -3.93, 8.4, 1, .06, C.blue); k.box(-4.13, .14, -.4, .06, 1, 7.8, C.blue);
    k.box(-.2, 4.7, -3.4, 8.8, .22, 1.9, C.teja); k.box(-3.7, 4.7, -.4, 1.8, .22, 8, C.teja); for (let i = 0; i < 9; i++) k.box(-4.2 + i, 4.9, -3.4, .14, .1, 1.9, C.teja2);
    // Lift with a car.
    for (const x of [-1.5, 2.3]) { k.box(x, .14, -.6, .42, 3.6, .5, C.gold); k.box(x, 1.7, -.2, .5, .2, 1.2, C.ink); } k.box(.4, 3.55, -.6, 4.2, .22, .4, C.gold2);
    k.at(.4, 1.75, .1, 0, 1.25, q => car(q, C.red));
    // Tool wall, tyres, cabinet and desk with the system on.
    k.box(-1.6, 2.2, -3.9, 2.6, 1.5, .1, C.wood2); for (let i = 0; i < 6; i++) k.box(-2.6 + i * .4, 2.45 + (i % 2) * .2, -3.8, .12, .8 - (i % 3) * .18, .08, i % 2 ? C.stone2 : C.red);
    k.box(2.2, 2.2, -3.9, 1.7, 1.6, .1, C.bone, C.bone); k.box(2.2, 3.5, -3.82, 1.7, .3, .06, C.red); for (let i = 0; i < 12; i++) k.box(1.58 + (i % 4) * .41, 2.4 + Math.floor(i / 4) * .36, -3.82, .26, .22, .05, i === 6 ? C.gold : i % 5 ? C.bone3 : C.teal);
    for (let i = 0; i < 4; i++) k.cyl(-3.2, .14 + i * .4, 2.6, .68, .68, .36, 10, C.tyre, C.road2); k.cyl(-3.2, 1.74, 2.6, .34, .34, .02, 8, C.stone);
    k.box(-3.45, .14, -.6, 1.1, 1.5, 1.6, C.red); for (let i = 0; i < 3; i++) k.box(-2.88, .35 + i * .42, -.6, .06, .1, 1.1, C.bone);
    k.box(2.9, .14, 3, 2.2, 1.15, .9, C.wood, C.wood2); k.box(2.9, 1.29, 2.95, .2, .22, .2, C.ink); k.box(2.9, 1.48, 2.95, 1.3, .84, .1, C.ink); k.glow(q => { q.box(2.9, 1.55, 3.02, 1.16, .7, .02, C.sky); q.box(2.62, 2.02, 3.04, .45, .1, .02, C.gold); q.box(2.8, 1.86, 3.04, .8, .07, .02, C.bone); q.box(2.7, 1.72, 3.04, .6, .07, .02, C.bone); });
    k.at(-1.3, .14, 3.3, .3, 1.35, q => person(q, { ruana: C.blue, hat: C.gold }));
  } },

  'cenit': { bg: C.sky2, zenith: true, scene(k) {
    tile(k, { top: C.near, side: C.mid }); k.cyl(0, 0, 0, 4.5, 4.5, .22, 24, C.bone3, C.bone); k.cyl(0, .22, 0, 3.5, 3.5, .05, 24, C.teja, C.teja); k.cyl(0, .27, 0, 3.3, 3.3, .05, 24, C.bone2, C.bone);
    for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; k.at(Math.sin(a) * 2.8, .32, Math.cos(a) * 2.8, a, q => q.box(0, 0, 0, i % 3 ? .16 : .34, .1, i % 3 ? .5 : .85, i % 3 ? C.gold : C.blue)); }
    k.box(0, .3, 0, 1.5, .4, 1.5, C.bone3); k.box(0, .7, 0, 1.1, .3, 1.1, C.bone2); k.cyl(0, 1, 0, .56, .34, 3.6, 4, C.bone, C.bone, PI / 4); k.cyl(0, 4.6, 0, .34, 0, .55, 4, C.gold, C.gold, PI / 4);
    k.glow(q => { q.ico(0, 9.1, 0, 1.15, C.gold, { d: 1, rough: 0 }); for (let i = 0; i < 12; i++) { const a = i / 12 * PI * 2; q.rot(Math.sin(a) * 1.85, 9.1, 0, 0, 0, 0, z => z.at(0, Math.cos(a) * 1.85, 0, 0, y => y.rot(0, 0, 0, 0, 0, -a, w => w.box(0, -.25, 0, .16, .5, .16, 0xF6CF63)))); } for (let i = 0; i < 6; i++) q.box(0, 5.55 + i * .37, 0, .09, .18, .09, 0xF6CF63); });
    k.at(2.2, .3, 1.9, .5, 1.25, q => person(q, { ruana: C.red })); k.at(-1.6, .3, 2.3, .2, 1.2, q => person(q, { ruana: C.teal, hat: C.gold }));
    for (const [x, z] of [[-4.2, -4.2], [4.2, -4.2], [-4.2, 4.2], [4.3, 4.3]]) k.at(x, 0, z, 0, .8, tree);
  } },

  'colombia-se-puebla': { bg: 0x6B1F1F, scene(k) {
    // One colour per century, the same ones as in the atlas. The last one is for places with no date.
    const ages = [0x24498F, 0x6D3F86, 0xA8303A, C.teja, C.gold, 0xF2D377, 0xA39B8B], dark = new THREE.Color(), S = .46, R = .33 * S, hex = [0, 1, 2, 3, 4, 5].map(i => [Math.sin(i * PI / 3) * R, Math.cos(i * PI / 3) * R]);
    tile(k, { top: C.near, side: C.mid }); k.rot(0, 0, 0, 0, PI / 4, 0, g => {
      g.cyl(0, 0, 1.2, 4.6, 4.6, .1, 14, C.bone3, C.bone2);
      // The map leans back as much as the camera looks down, so the country is seen without distortion.
      for (const x of [-1.5, 1.5]) g.bar([x, 6.2, -4.6], [x * .8, 0, -5.9], .1, C.wood3);
      g.rot(0, .45, -1.1, -PI / 6, 0, 0, b => {
        b.box(0, 0, -.2, 7.3, 8.7, .3, C.wood, C.wood2); b.box(0, -.12, .1, 7.7, .26, .75, C.wood2); b.box(0, .3, 0, 6.7, 8.15, .12, C.bone, C.bone);
        for (const x of [-3.12, 3.12]) b.box(x, .5, .05, .06, 7.75, .05, 0x6B1F1F); for (const y of [.5, 8.19]) b.box(0, y, .05, 6.3, .06, .05, 0x6B1F1F);
        for (const [row, first, cells] of CELLS) for (let i = 0; i < cells.length; i += 2) {
          if (cells[i] === '.') continue; const x = (first + i / 2 + (row & 1) * .5) * Math.sqrt(3) * R + .1, y = 4.42 + row * 1.5 * R, up = .1 + cells[i + 1] * .075, c = new THREE.Color(ages[cells[i]]).multiplyScalar(.95 + k.r() * .1);
          b.slab(hex.map(([a, d]) => [x + a, y + d]), .06 + up / 2, up, c, dark.copy(c).multiplyScalar(.72).clone());
        }
      });
      // How many towns were founded in each century.
      [213, 143, 235, 294, 223].forEach((n, i) => g.box(-2 + i, .1, 3.5, .8, n / 294 * 2.1, .8, ages[i]));
      g.at(-5.15, 0, .15, .3, .44, church); g.at(5.05, 0, .1, -.3, .66, q => house(q, { c: 1, w: 2.4 })); g.at(6.3, 0, -.1, 0, .42, q => waxPalm(q, 9)); g.at(-4.2, 0, -2.2, 0, .7, tree); g.at(4.3, 0, -2.1, 0, .7, tree);
      g.at(3.6, .1, 1.7, -.5, 1.3, q => person(q, { ruana: C.teal })); g.at(-3.4, .1, 2, .5, 1.2, q => person(q, { ruana: C.red, hat: C.gold }));
    });
  } },

  'camiones-del-sur': { bg: C.teal, scene(k) {
    tile(k, { top: C.near, side: C.mid }); k.box(0, .01, 1.7, 9.96, .1, 2.6, C.road); for (let i = 0; i < 7; i++) k.box(-4.3 + i * 1.45, .11, 1.7, .8, .03, .13, C.gold); for (const z of [.5, 2.9]) k.box(0, .11, z, 9.96, .03, .09, C.bone);
    const city = (x0, z0, list) => list.forEach(([x, z, w, h, c]) => { k.box(x0 + x, 0, z0 + z, w, h, w, c); k.box(x0 + x, h, z0 + z, w + .12, .12, w + .12, C.bone2); const n = Math.floor(h / .62); k.glow(q => { for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { q.box(x0 + x - w * .22 + j * w * .44, .3 + i * .6, z0 + z + w / 2, w * .24, .28, .05, (i + j) % 3 ? C.glass : C.glow); q.box(x0 + x + w / 2, .3 + i * .6, z0 + z - w * .22 + j * w * .44, .05, .28, w * .24, (i * j) % 2 ? C.glass : C.glow); } }); });
    city(-2.9, -2.6, [[-1, -1, 1.3, 4.4, C.blue], [.5, -1.2, 1.2, 3, C.bone], [-.9, .6, 1.2, 2.2, C.teja], [.6, .5, 1.1, 1.5, C.gold]]); city(3.1, -2.8, [[0, -.8, 1.4, 3.4, C.bone], [-1.5, -.9, 1, 1.9, C.pink], [1.1, .7, 1, 1.4, C.teal]]);
    k.at(-.4, .1, 2.25, 0, .74, q => truck(q, { cab: C.bone, bed: C.wood2, load: 'boxes' })); k.at(3.2, .1, 1.1, PI, .72, q => car(q, C.gold));
    k.at(-3.7, 0, 4.2, 0, .75, tree); k.at(3.9, 0, 4.1, 0, .85, tree); k.at(.2, 0, -1.2, 0, .85, tree); k.at(.8, 0, -3.8, 0, 1, pine);
    k.at(2.3, 0, 3.9, 0, 1, q => { q.box(0, 0, 0, .7, 1.4, .5, C.red); q.box(0, .75, .26, .45, .4, .05, C.bone); q.box(0, 1.4, 0, .8, .14, .6, C.bone); });
    k.at(-2.9, 6.4, -2.6, PI / 4, 1, q => { q.cyl(0, -.9, 0, 0.02, .62, 1.1, 8, C.red, C.red); q.ico(0, .62, 0, .8, C.red, { d: 1, rough: 0 }); q.ico(0, .7, .5, .42, C.bone, { rough: 0 }); });
  } },

  'rackituq': { bg: C.sky3, scene(k) {
    tile(k, { top: C.snow, side: C.ice, layers: [[.7, C.ice2], [.8, 0x7FA6E0], [.5, 0x5B86CC]], stones: [C.ice, 0x5B86CC] });
    k.at(-.5, 0, -1.7, .5, 1.3, q => lambda(q, 1, C.teal, 0x1F7A74));
    // A root and the suffixes that click onto it.
    [[C.gold, 1.7], [C.red, 1.15], [C.blue, 1.15], [C.pink, 1.15], [C.teal, 1.15], [C.bone, 1.15]].reduce((x, [c, w], i) => { k.box(x + w / 2, 0, 3, w - .08, i ? 1.05 : 1.35, 1.25, c); if (i < 5) k.box(x + w + .06, .35, 3, .34, .36, .5, c); for (let j = 0; j < (i ? 1 : 3); j++) k.box(x + w / 2 + (j - (i ? 0 : 1)) * .45, i ? 1.05 : 1.35, 3, .26, .16, .5, c); return x + w; }, -4.1);
    k.at(3.4, 0, -2.2, 0, 1.25, pine); k.at(4, 0, .3, 0, .8, pine); k.at(-4, 0, -3.8, 0, 1.1, pine); k.at(-4, 0, .4, 0, .8, q => { for (let i = 0; i < 4; i++) q.cyl(0, i * .36, 0, 1.35 - i * i * .1, 1.35 - (i + 1) * (i + 1) * .1, .38, 10, i % 2 ? C.ice : C.snow); q.box(.4, 0, 1.2, .9, .8, .9, C.ice); q.box(.4, 0, 1.66, .55, .55, .05, C.ink); });
    for (const [x, z, r] of [[2, -4, .6], [1.9, .9, .4], [-1.9, -4.2, .5]]) k.at(x, 0, z, 0, q => rock(q, r, C.ice));
  } },

  'fruta-tienda': { bg: C.pink, scene(k) {
    tile(k, { top: C.bone2, side: C.bone3 }); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) k.box(-4 + i * 2, .0, -4 + j * 2, 2, .02, 2, C.bone);
    for (const x of [-3.4, 3.4]) for (const z of [-2.4, 1.6]) k.box(x, 0, z, .22, z < 0 ? 4.9 : 4, .22, C.wood);
    for (let i = 0; i < 8; i++) { const x = -3.5 + i, c = i % 2 ? C.bone : C.red; k.quad([x - .5, 3.75, 2.3], [x + .5, 3.75, 2.3], [x + .5, 4.95, -2.8], [x - .5, 4.95, -2.8], c); k.quad([x - .5, 3.3, 2.32], [x + .5, 3.3, 2.32], [x + .5, 3.75, 2.32], [x - .5, 3.75, 2.32], c); k.tri([x - .5, 3.3, 2.32], [x, 3.05, 2.32], [x + .5, 3.3, 2.32], c); }
    k.quad([4.02, 3.75, 2.3], [4.02, 3.3, 2.32], [4.02, 4.5, -2.8], [4.02, 4.95, -2.8], C.red2);
    k.box(0, 0, -2.5, 7, 1.5, .2, C.wood2);
    const crate = (x, z, y, fn) => { k.box(x, 0, z, 1.9, y, 1.5, C.wood, C.wood3); k.box(x, y, z + .75, 2, .45, .12, C.wood2); k.box(x, y, z - .75, 2, .45, .12, C.wood2); k.box(x + .97, y, z, .12, .45, 1.5, C.wood2); k.box(x - .97, y, z, .12, .45, 1.5, C.wood2); for (let i = 0; i < 12; i++) k.at(x - .66 + (i % 4) * .44, y + .3 + (i > 7 ? .2 : 0), z - .42 + Math.floor(i / 4) * .42, i, fn); };
    crate(-2.3, 1.2, .9, q => q.ico(0, 0, 0, .27, C.gold, { rough: .05 })); crate(0, 1.2, .9, q => q.ico(0, 0, 0, .27, C.red, { rough: .05 })); crate(2.3, 1.2, .9, q => q.ico(0, 0, 0, .27, C.near, { rough: .05, sy: 1.25 }));
    crate(-2.3, -.5, 1.6, q => q.ico(0, 0, 0, .26, C.teja, { rough: .05 })); crate(0, -.5, 1.6, q => { q.ico(0, .05, 0, .24, C.gold2, { sy: 1.4, rough: .05 }); q.cyl(0, .32, 0, .16, 0, .34, 5, C.leaf); }); crate(2.3, -.5, 1.6, q => q.ico(0, 0, 0, .26, 0x7B3F8C, { rough: .05 }));
    k.at(-3.2, 0, 3.7, .4, 1, q => { q.rot(0, .62, 0, PI / 2, .3, 0, z => { z.cyl(0, -.12, 0, .85, .85, .3, 12, C.leaf2, C.red); }); }); k.at(3.5, 0, 3.6, -.3, 1, q => { q.box(0, 0, 0, 1.1, .16, .8, C.ink); q.box(0, .16, 0, .5, .6, .4, C.bone); q.box(0, .76, 0, 1.2, .1, .8, C.stone); q.ico(0, 1.05, 0, .26, C.gold, { rough: .05 }); });
    k.at(.3, 0, -1.7, 0, 1.75, q => person(q, { ruana: C.teal, hat: C.gold })); k.at(.4, 0, 3.8, PI * .9, 1.3, q => person(q, { ruana: C.blue }));
  } },

  'weather-image-classifier': { bg: 0x7FB2F0, scene(k) {
    tile(k, { top: C.near, side: C.mid }); k.box(-2.5, 0, -2.5, 4.98, .12, 4.98, C.ice, C.snow); k.box(2.5, 0, 2.5, 4.98, .12, 4.98, 0xD9A94F, C.gold); k.box(2.5, 0, -2.5, 4.98, .12, 4.98, C.water2, C.water); k.box(-2.5, 0, 2.5, 4.98, .12, 4.98, C.mid, C.near);
    k.at(-3.6, .12, -3.4, 0, 1.4, pine); k.at(-1.5, .12, -3.9, 0, 1.05, pine); k.at(-2.5, .12, -1.2, .6, 1.25, q => { q.ico(0, .55, 0, .68, C.snow, { d: 1, rough: .03 }); q.ico(0, 1.45, 0, .48, C.snow, { d: 1, rough: .03 }); q.cyl(0, 1.45, .4, .09, 0, .45, 5, C.teja); q.cyl(0, 1.85, 0, .42, .42, .06, 8, C.ink); q.cyl(0, 1.9, 0, .27, .27, .4, 8, C.ink); });
    k.at(2.5, 5, -2.6, 0, .92, q => { q.box(0, 0, 0, 4, .8, 1.6, C.stone2); q.box(-.3, .8, 0, 2.3, .75, 1.3, C.stone); q.box(1, .3, .1, 1.5, .8, 1.5, C.stone); }); for (let i = 0; i < 14; i++) k.box(1 + (i % 5) * .75, 1.1 + (i * 7 % 6) * .6, -3.6 + (i % 3) * .9, .09, .45, .09, C.sky);
    k.at(2.4, .12, -1.35, .78, 1, q => q.slab([[.25, 4.6], [-.75, 2.3], [-.05, 2.3], [-.4, 0], [.95, 2.85], [.2, 2.85], [.95, 4.6]], 0, .3, 0xFFD84F, C.gold2));
    [C.red, C.teja, C.gold, C.mid2, C.blue].forEach((c, i) => { const R = 3.7 - i * .36, r = R - .36, p = []; for (let j = 0; j <= 14; j++) { const a = j / 14 * PI; p.push([Math.cos(a) * R, Math.sin(a) * R]); } for (let j = 14; j >= 0; j--) { const a = j / 14 * PI; p.push([Math.cos(a) * r, Math.sin(a) * r]); } k.at(-2.3, .1, 3.3, 0, .62, q => q.slab(p, 0, .8, c)); });
    k.at(3.4, .12, 1.6, 0, 1, q => { q.box(0, 0, 0, .5, 2.2, .5, C.leaf); q.box(.55, .9, 0, .7, .3, .34, C.leaf); q.box(.8, .9, 0, .3, .9, .34, C.leaf); q.box(-.5, 1.2, 0, .6, .3, .34, C.leaf); q.box(-.7, 1.2, 0, .3, .7, .34, C.leaf); }); k.at(1.6, .12, 3.8, 0, 1, q => rock(q, .6, C.soil)); k.at(-4.1, .12, 1.1, 0, .8, tree);
    k.at(3.5, .12, 3.9, .75, 1, q => { q.box(0, 0, 0, 1.4, 1, .7, C.ink); q.box(0, 1, 0, .5, .2, .4, C.ink); q.rot(0, .5, .35, PI / 2, 0, 0, z => { z.cyl(0, 0, 0, .4, .4, .35, 10, C.stone); z.glow(y => y.cyl(0, .35, 0, .28, .28, .02, 10, C.sky)); }); });
  } },

  'customer-loyalty-desktop': { bg: C.blue2, scene(k) {
    tile(k, { top: 0xC7C3B8, side: C.stone2 }); k.box(0, 0, 3.3, 9.96, .04, 2.9, C.road, C.road); for (let i = 0; i < 5; i++) k.box(-4 + i * 2, .04, 3.3, .1, .03, 2.6, C.bone);
    k.at(-1, 0, -1.7, .35, 1, q => { q.box(0, .2, 0, 6.6, 4.2, .4, C.bone, 0xFFFDF7); q.box(0, 3.4, .22, 6.6, 1, .06, C.blue); q.box(-1.9, 3.72, .28, 2.2, .3, .05, C.gold); for (let i = 0; i < 5; i++) { q.box(-2.5 + i * 1.25, 1.75, .22, 1, 1, .08, C.bone3); q.box(-2.5 + i * 1.25, 1.88, .3, .74, .74, .34, C.gold); } q.box(-1.2, .75, .22, 3.6, .2, .06, C.bone3); q.box(-1.8, 1.1, .22, 2.4, .2, .06, C.bone3); const s = []; for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2, r = i % 2 ? .42 : .95; s.push([Math.sin(a) * r, Math.cos(a) * r]); } q.at(2.8, 4.7, .2, 0, 1.15, z => z.slab(s, 0, .4, C.gold, C.gold2)); });
    k.at(-2.95, .04, 3.3, PI / 2, 1, q => car(q, C.red)); k.at(1, .04, 3.3, PI / 2, 1, q => car(q, C.teal)); for (let i = 0; i < 5; i++) k.cyl(3.6, .0 + i * .22, .4, .62, .62, .19, 10, i % 2 ? C.gold : C.gold2, C.gold); for (let i = 0; i < 3; i++) k.cyl(4.2, i * .22, -1, .62, .62, .19, 10, i % 2 ? C.gold : C.gold2, C.gold);
    k.at(3.3, .04, 3.4, -.3, 1.4, q => person(q, { ruana: C.gold })); k.at(-4.2, 0, -4, 0, .9, tree); k.at(4, 0, -4, 0, .9, tree);
  } },

  'music-machine-learning-frontend': { bg: C.teja2, scene(k) {
    tile(k, { top: C.wood2, side: C.wood, layers: [[.55, C.wood3], [.75, 0x43290F], [.4, 0x35200B]] }); for (let i = 0; i < 5; i++) k.box(0, .0, -4 + i * 2, 9.98, .02, .08, C.wood);
    k.at(-.4, 0, -1.4, .3, 1, q => { q.box(0, 0, 0, 2.6, .25, 1.6, C.stone2); q.box(0, .25, -.1, .6, 1.2, .3, C.stone); q.box(0, 1.2, 0, 7, 4.6, .4, C.ink); q.glow(z => { z.box(0, 1.45, .21, 6.6, 4.1, .02, C.sky); const h = [.4, .7, 1.1, .6, 1.5, 1.9, 1.2, .8, 1.6, 1, .5, .9, 1.3, .6, .35]; h.forEach((v, i) => z.box(-2.8 + i * .4, 4.35 - v / 2, .24, .22, v, .02, i % 4 === 1 ? C.gold : C.bone)); for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) z.box(-2.85 + i * .38, 1.7 + j * .34, .24, .34, .3, .02, [C.blue2, C.pink, C.teja, C.gold][Math.floor(Math.abs(Math.sin(i * 1.7 + j * 2.3)) * 3.99)]); }); });
    k.at(3.1, 0, 2.3, -.35, .85, zampona); k.at(-3.3, 0, 3, .3, 1, q => { q.box(0, 0, 0, 2.6, .18, 1.3, C.bone, C.bone2); for (let i = 0; i < 24; i++) q.box(-1.05 + (i % 8) * .3, .18, -.4 + Math.floor(i / 8) * .38, .22, .1, .26, i === 9 ? C.gold : C.bone); }); k.at(.4, 0, 3.2, .4, .55, q => bombo(q));
  } },

  // Creciente: the river is over the road, and the hospital stayed on the other side.
  'creciente': { bg: 0x0F5E7D, scene(k) {
    tile(k, { top: C.near, side: C.mid }); const X = 1.5, a = x => -2.15 + Math.sin(x * .75) * .5 + Math.sin(x * 2.1) * .16, b = x => 1.35 + Math.sin(x * .6 + 1.2) * .55 + Math.sin(x * 1.9) * .18;
    k.box(X, .01, 0, 1.5, .08, 9.96, C.road); for (let i = 0; i < 8; i++) k.box(X, .09, -4.4 + i * 1.26, .11, .02, .62, C.gold);
    const N = 26, y = .3, w = (x, t) => a(x) + (b(x) - a(x)) * t, wave = (x, z) => y + Math.sin(x * 2.3 + z * 1.7) * .035;
    for (let i = 0; i < N; i++) { const x = -5 + i * 10 / N, q = x + 10 / N; for (let j = 0; j < 6; j++) { const t = j / 6, u = (j + 1) / 6, c = j === 2 || j === 3 ? C.water2 : C.water, P = (h, m) => [h, wave(h, w(h, m)), w(h, m)]; k.quad(P(x, u), P(q, u), P(q, t), P(x, t), c); }
      k.quad([x, 0, b(x) + .12], [q, 0, b(q) + .12], [q, wave(q, b(q)), b(q)], [x, wave(x, b(x)), b(x)], C.ice2); k.quad([q, 0, a(q) - .12], [x, 0, a(x) - .12], [x, wave(x, a(x)), a(x)], [q, wave(q, a(q)), a(q)], C.ice2); }
    k.quad([5, 0, b(5)], [5, 0, a(5)], [5, wave(5, a(5)), a(5)], [5, wave(5, b(5)), b(5)], C.water2);
    k.at(-2.7, -.62, -.35, .12, .95, q => house(q, { c: 0 })); k.at(-4.2, -.5, .5, 0, .85, tree); k.at(4.05, -.55, -.7, 0, .8, tree); k.at(-.45, .02, -1.2, .5, .5, q => { q.box(0, .5, 0, 1.5, .16, .16, C.wood); q.box(.3, .48, .24, 1.1, .14, .14, C.wood2); });
    k.box(X - .1, 0, -3.72, 3.5, 1.75, 1.85, C.bone); k.box(X - .1, 1.75, -3.72, 3.7, .16, 2.05, C.bone3, C.bone2); k.box(X - .1, 0, -2.77, .72, 1, .06, C.blue2); k.box(X - .1, 1.08, -2.62, 1.3, .1, .42, C.red);
    k.glow(q => { for (const i of [-1.25, 1.05]) q.box(X + i, .62, -2.78, .55, .55, .05, C.glow); for (const z of [-4.2, -3.3]) q.box(X + 1.66, .62, z, .05, .55, .5, C.glow); });
    k.at(X - .1, 1.9, -3.72, PI / 4, 1, q => { q.box(0, 0, 0, .16, .5, .16, C.bone3); q.box(0, .45, 0, 1.9, 1.9, .3, C.bone); q.box(0, .75, .17, .46, 1.3, .08, C.red); q.box(0, 1.17, .17, 1.3, .46, .08, C.red); });
    k.at(X, 0, 2.35, 0, 1, q => { for (const s of [-.75, .75]) { q.box(s, 0, 0, .1, .8, .1, C.ink); } for (let i = 0; i < 7; i++) q.box(-.9 + i * .3, .55, 0, .3, .3, .1, i % 2 ? C.bone : C.red); });
    k.at(X, .09, 3.95, PI / 2, .82, q => car(q, C.gold)); k.at(-.45, 0, 3.35, .9, 1.15, q => person(q, { ruana: C.blue, hat: C.bone }));
    k.glow(q => { for (let i = 1; i < 10; i++) { const t = i / 10; q.box(X, 1.35 + Math.sin(t * PI) * 2.7 + t * 1.2, 3.4 - t * 6.4, .24, .24, .24, i % 2 ? 0xFF8A5C : C.gold); } });
    k.at(-2.6, 0, 3.4, .5, .92, q => house(q, { c: 3 })); k.at(-4.2, 0, 4.1, 0, .55, q => waxPalm(q, 8)); k.at(4.1, 0, 3.9, 0, .95, tree); k.at(-3.6, 0, -4, 0, .95, tree); k.at(-1.9, 0, -3.8, 0, .7, tree);
    for (const [x, z] of [[-.8, 4.3], [3.2, 2.7], [4.4, -3.4], [-4.5, -2.9], [-1, -3.1]]) k.at(x, 0, z, 0, .8, q => bush(q, 1, C.leaf, x > 0 ? C.red : 0));
  } },

  'portfolio': { bg: C.sky, scene(k) {
    tile(k, { top: C.near, side: C.mid });
    // A hat that is also a hill.
    k.cyl(-.8, .0, -1.2, 4, 3.7, .5, 14, C.gold2, C.gold); k.cyl(-.8, .5, -1.2, 2.25, 2.05, .75, 10, C.red, C.red); k.cyl(-.8, 1.25, -1.2, 2.05, 1.35, 2.2, 10, C.gold, 0xF0C75A); k.cyl(-.8, .72, -1.2, 2.24, 2.17, .28, 10, C.blue, C.blue);
    for (const [x, z, s, h] of [[2.9, -3.3, .55, 9], [3.9, -1.8, .45, 9], [-4.2, 2.9, .5, 9]]) k.at(x, 0, z, x, s, q => waxPalm(q, h)); k.at(1.9, 0, 2.7, .15, .95, q => house(q, { c: 0, w: 2.6 })); k.at(-1.6, 0, 3.5, 0, .85, q => house(q, { c: 1, w: 2.2 }));
    k.box(3.9, .01, 1.4, 1.2, .06, 7, C.water2, C.water); k.at(-3.4, 0, 1.5, 0, .7, tree); k.at(.2, 0, 4.3, 0, .8, q => bush(q, 1, C.leaf, C.red));
  } },
};
