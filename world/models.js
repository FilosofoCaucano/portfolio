// Things of the valley, built with the kit. Fronts look towards +z.
import { C, THREE } from './kit.js';

export const houseColours = [[C.blue, C.gold], [C.red, C.teal], [C.teal, C.gold], [C.gold, C.blue], [C.pink, C.blue], [0x3E8E47, C.red]];

export function house(k, { w = 2.4, d = 2, h = 1.5, floors = 1, c = 0, wall = C.bone, lit = true } = {}) {
  const [base, door] = houseColours[c % houseColours.length], H = h * floors;
  k.box(0, 0, 0, w, H, d, wall); k.box(0, 0, 0, w + .06, .42, d + .06, base);
  k.gable(0, H, 0, w + .5, .55 + d * .24, d + .6, C.teja, wall);
  k.box(0, H + .5 + d * .24, 0, w + .54, .1, .18, C.teja2);
  const n = Math.max(2, Math.round(w / .9));
  for (let f = 0; f < floors; f++) for (let i = 0; i < n; i++) {
    const x = (i + .5) / n * w - w / 2, isDoor = f === 0 && i === (c % n);
    if (isDoor) { k.box(x, 0, d / 2 + .03, .46, 1.02, .08, door); continue; }
    k.box(x, f * h + .52, d / 2 + .03, .5, .6, .07, base);
    (lit ? k.glow.bind(k) : f2 => f2(k))(q => q.box(x, f * h + .59, d / 2 + .06, .34, .46, .05, C.blue2));
  }
  for (let f = 0; f < floors; f++) { k.box(w / 2 + .03, f * h + .52, 0, .07, .6, .5, base); k.glow(q => q.box(w / 2 + .06, f * h + .59, 0, .05, .46, .34, C.blue2)); }
  if (floors > 1) { k.box(0, h - .04, d / 2 + .3, w, .08, .56, C.wood); for (let i = 0; i <= n * 2; i++) k.box(i / (n * 2) * (w - .1) - w / 2 + .05, h, d / 2 + .54, .05, .4, .05, door); k.box(0, h + .4, d / 2 + .54, w, .06, .08, base); }
}
export function church(k) {
  const W = C.bone;
  k.box(0, 0, -1.6, 3, 3, 5, W); k.gable(0, 0, 0, 0, 0, 0, W);
  k.rot(0, 3, -1.6, 0, Math.PI / 2, 0, q => q.gable(0, 0, 0, 5.4, 1.5, 3.6, C.teja, W));
  k.box(0, 0, 1.1, 3.3, 3.5, .5, W); k.slab([[-1.65, 3.5], [1.65, 3.5], [0, 4.8]], 1.1, .5, W, C.bone2);
  for (const s of [-1, 1]) {
    k.box(s * 1.9, 0, 1.2, 1.2, 5.2, 1.2, W); k.box(s * 1.9, 3.3, 1.2, 1.36, .16, 1.36, C.gold); k.box(s * 1.9, 5.2, 1.2, 1.4, .18, 1.4, C.gold);
    k.cyl(s * 1.9, 5.38, 1.2, .82, 0, 1.7, 4, C.teja, C.teja, Math.PI / 4); k.box(s * 1.9, 7, 1.2, .07, .6, .07, C.gold2); k.box(s * 1.9, 7.26, 1.2, .3, .07, .07, C.gold2);
    k.glow(q => { q.box(s * 1.9, 4, 1.82, .5, .8, .05, C.blue2); q.box(s * 1.9 + (s > 0 ? .62 : -.62), 4, 1.2, .05, .8, .5, C.blue2); });
  }
  k.box(0, 0, 1.4, 1, 1.7, .12, C.wood); k.slab([[-.5, 1.7], [.5, 1.7], [.3, 2.1], [-.3, 2.1]], 1.4, .12, C.wood);
  k.glow(q => q.cyl(0, 0, 0, 0, 0, 0, 3, C.blue2)); k.rot(0, 2.95, 1.36, Math.PI / 2, 0, 0, q => q.glow(z => z.cyl(0, 0, 0, .42, .42, .06, 8, C.blue2)));
}
// Wax palm, the national tree: a very tall pale trunk.
export function waxPalm(k, h = 9) {
  const n = Math.round(h / 1.1); let x = 0;
  for (let i = 0; i < n; i++) { const y = i * h / n; k.cyl(x, y, 0, .17 - i * .004, .15 - i * .004, h / n, 6, i % 2 ? C.bone2 : C.bone3); x += .02; }
  for (let i = 0; i < 11; i++) {
    const a = i / 11 * Math.PI * 2 + .2, up = i % 3 === 0 ? .75 : .3, L = 1.5 + (i % 2) * .35, q = i % 2 ? C.leaf : C.leaf2;
    const c = Math.cos(a), s = Math.sin(a), px = -s * .22, pz = c * .22, m = [x + c * L * .55, h + up, s * L * .55], e = [x + c * L, h + up - .85 - (i % 3) * .1, s * L];
    k.tri([x, h, 0], [m[0] + px, m[1], m[2] + pz], [m[0] - px, m[1], m[2] - pz], q); k.tri([m[0] + px, m[1], m[2] + pz], e, [m[0] - px, m[1], m[2] - pz], q);
  }
  k.ico(x, h, 0, .22, C.gold2, { rough: .2 });
}
// Saman: the wide umbrella tree of the valley.
export function saman(k, s = 1) {
  k.cyl(0, 0, 0, .3 * s, .2 * s, 1.5 * s, 6, C.wood);
  for (const [a, l] of [[.3, 1.4], [2.2, 1.5], [4.3, 1.3]]) k.bar([0, 1.3 * s, 0], [Math.cos(a) * l * s, 2.3 * s, Math.sin(a) * l * s], .1 * s, C.wood);
  k.ico(0, 2.75 * s, 0, 1.9 * s, C.leaf, { d: 1, sy: .38, rough: .1 }); k.ico(1.3 * s, 2.5 * s, .5 * s, 1.15 * s, C.mid, { d: 1, sy: .4 }); k.ico(-1.3 * s, 2.55 * s, -.2 * s, 1.2 * s, C.leaf2, { d: 1, sy: .4 });
}
export function tree(k, s = 1, c = C.leaf) { k.cyl(0, 0, 0, .13 * s, .1 * s, .8 * s, 5, C.wood); k.ico(0, 1.35 * s, 0, .75 * s, c, { rough: .16 }); k.ico(.2 * s, 1.9 * s, .1 * s, .5 * s, c === C.leaf ? C.mid : C.leaf, { rough: .16 }); }
export function pine(k, s = 1) { k.cyl(0, 0, 0, .1 * s, .1 * s, .5 * s, 5, C.wood); for (let i = 0; i < 3; i++) k.cyl(0, (.4 + i * .55) * s, 0, (.75 - i * .18) * s, 0, .95 * s, 6, i % 2 ? C.far2 : C.far); }
export function bush(k, s = 1, c = C.leaf, berry) { k.ico(0, .32 * s, 0, .45 * s, c, { rough: .18, sy: .9 }); if (berry) for (let i = 0; i < 5; i++) { const a = i * 1.3 + k.r(); k.box(Math.cos(a) * .4 * s, (.25 + (i % 3) * .16) * s, Math.sin(a) * .4 * s, .1 * s, .1 * s, .1 * s, berry); } }
export function cane(k, h = 1.4) { for (let i = 0; i < 6; i++) { const a = i * 1.05 + k.r(), l = h * (.75 + k.r() * .4), o = .2 + k.r() * .28, c = Math.cos(a), s = Math.sin(a), q = i % 2 ? C.cane : C.cane2; k.tri([-s * .09, 0, c * .09], [s * .09, 0, -c * .09], [c * o, l, s * o], q); k.tri([c * o * .5 - s * .06, l * .6, s * o * .5 + c * .06], [c * o * .5 + s * .06, l * .6, s * o * .5 - c * .06], [c * o * 2.1, l * .78, s * o * 2.1], q); } }
export function rock(k, r = .4, c = C.stone) { k.ico(0, r * .4, 0, r, c, { rough: .25, sy: .7 }); }
export function cloud(k, s = 1) { k.box(0, 0, 0, 4 * s, .8 * s, 1.5 * s, C.snow); k.box(-.3 * s, .8 * s, 0, 2.2 * s, .75 * s, 1.2 * s, C.snow); k.box(1.1 * s, .3 * s, .2 * s, 1.4 * s, .85 * s, 1.4 * s, C.snow); k.box(0, -.12 * s, 0, 4 * s, .12 * s, 1.5 * s, C.ice); }

const wheel = (k, x, y, z, r = .36, w = .26) => k.rot(x, y, z, Math.PI / 2, 0, 0, q => { q.cyl(0, -w / 2, 0, r, r, w, 9, C.tyre); q.cyl(0, w / 2, 0, r * .5, r * .5, .03, 7, C.bone3); q.cyl(0, -w / 2 - .03, 0, r * .5, r * .5, .03, 7, C.bone3); });
// Stake-bed truck, driving towards +x.
export function truck(k, { cab = C.red, bed = C.wood, load = 'coffee', roof = C.bone } = {}) {
  k.box(0, .5, 0, 5, .2, 1.1, C.road2);
  k.box(1.75, .55, 0, 1.3, 1, 1.5, cab); k.box(1.45, 1.55, 0, .95, .72, 1.4, cab); k.box(1.45, 2.27, 0, 1.05, .1, 1.5, roof);
  k.box(2.44, .72, 0, .08, .5, 1.1, C.bone3); k.box(2.5, .5, 0, .16, .18, 1.6, C.bone);
  k.glow(q => { q.box(2.46, .95, .55, .06, .22, .22, C.bone); q.box(2.46, .95, -.55, .06, .22, .22, C.bone); q.box(1.94, 1.68, 0, .04, .46, 1.16, C.glass); q.box(1.5, 1.68, .71, .6, .44, .04, C.glass); q.box(1.5, 1.68, -.71, .6, .44, .04, C.glass); });
  k.box(-.95, .7, 0, 3.2, .16, 1.7, C.wood3);
  for (const s of [-1, 1]) { for (let i = 0; i < 3; i++) k.box(-.95, .95 + i * .34, s * .82, 3.2, .2, .07, i % 2 ? C.wood2 : bed); for (let i = 0; i < 5; i++) k.box(-2.5 + i * .775, .8, s * .87, .1, 1.2, .07, i % 2 ? C.gold : C.leaf); }
  for (let i = 0; i < 3; i++) k.box(-2.53, .95 + i * .34, 0, .07, .2, 1.66, i % 2 ? C.wood2 : bed);
  if (load === 'coffee') for (let i = 0; i < 12; i++) k.at(-2.1 + (i % 4) * .72, .86 + (i > 7 ? .56 : 0), i > 7 ? 0 : (i > 3 ? .38 : -.38), .2 * (i % 3), q => q.box(0, 0, 0, .66, .54, .68, i % 3 ? C.bone3 : C.bone2));
  if (load === 'cane') for (let i = 0; i < 26; i++) { const z = (i % 7 - 3) * .22, y = .95 + Math.floor(i / 7) * .28; k.bar([-2.5, y, z], [.6, y + (k.r() - .5) * .1, z], .09, i % 3 ? C.cane : C.cane2, 5); }
  if (load === 'boxes') { for (const [x, z, c] of [[-2, .4, C.gold], [-1.2, -.35, C.teal], [-.3, .3, C.pink], [-1.6, -.4, C.blue]]) k.box(x, .86, z, .7, .75, .7, c); }
  for (const x of [1.75, -1.2, -2]) for (const z of [.72, -.72]) wheel(k, x, .38, z);
}
// Chiva: the open wooden bus. Stripes and diamonds on its side.
export function chiva(k) {
  k.box(-.4, .5, 0, 5.2, .55, 1.8, C.red); k.box(2.5, .5, 0, 1, .8, 1.5, C.red); k.box(2.6, 1.3, 0, .8, .08, 1.4, C.gold); k.box(3.05, .6, 0, .08, .55, 1.1, C.bone3); k.box(3.12, .45, 0, .16, .18, 1.8, C.bone);
  k.box(-.4, 1.05, 0, 5.2, .14, 1.86, C.gold); k.box(-.4, 1.19, 0, 5.2, .14, 1.86, C.blue);
  for (let i = 0; i < 7; i++) for (const z of [-.88, .88]) k.box(-2.9 + i * .82, 1.3, z, .12, 1, .12, i % 2 ? C.gold : C.teal);
  for (let i = 0; i < 6; i++) k.box(-2.5 + i * .82, 1.3, 0, .3, .45, 1.5, C.wood2);
  k.box(-.4, 2.3, 0, 5.4, .16, 2, C.blue); k.box(-.4, 2.46, 0, 5.2, .1, 1.8, C.gold);
  for (let i = 0; i < 6; i++) k.at(-2.5 + i * .82, .56, .92, q => q.slab([[-.3, .2], [0, 0], [.3, .2], [0, .42]], 0, .05, i % 2 ? C.gold : C.bone));
  for (const [x, c, h] of [[-2.2, C.wood2, .5], [-1.3, C.near, .4], [-.5, C.gold, .55], [.4, C.wood, .4], [1.2, C.teal, .5]]) k.box(x, 2.56, (x * 7 % 3) * .12, .7, h, .8, c);
  k.glow(q => { q.box(3.08, 1, .55, .05, .2, .2, C.bone); q.box(3.08, 1, -.55, .05, .2, .2, C.bone); q.box(2.18, 1.4, 0, .04, .8, 1.5, C.glass); });
  for (const x of [2.4, -2]) for (const z of [.85, -.85]) wheel(k, x, .42, z, .42);
}
export function car(k, c = C.teal) {
  k.box(0, .3, 0, 2.6, .5, 1.25, c); k.slab([[-1, .8], [.75, .8], [.4, 1.32], [-.7, 1.32]], 0, 1.1, c); k.glow(q => { q.slab([[-.85, .84], [-.18, .84], [-.18, 1.24], [-.62, 1.24]], 0, 1.14, C.glass); q.slab([[-.08, .84], [.58, .84], [.34, 1.24], [-.08, 1.24]], 0, 1.14, C.glass); q.box(1.3, .5, .42, .04, .16, .22, C.bone); q.box(1.3, .5, -.42, .04, .16, .22, C.bone); });
  k.box(1.32, .32, 0, .08, .14, 1.2, C.bone3); k.box(-1.32, .32, 0, .08, .14, 1.2, C.bone3); for (const x of [.8, -.8]) for (const z of [.56, -.56]) wheel(k, x, .3, z, .28, .22);
}
// Person with hat and ruana, without a face.
export function person(k, { ruana = C.red, hat = C.bone, s = 1 } = {}) { k.at(0, 0, 0, 0, s, q => { q.box(-.1, 0, 0, .13, .4, .16, C.ink); q.box(.1, 0, 0, .13, .4, .16, C.ink); q.cyl(0, .35, 0, .36, .16, .62, 4, ruana, ruana, Math.PI / 4); q.box(0, .97, 0, .26, .28, .26, 0xC98F62); q.cyl(0, 1.2, 0, .36, .36, .05, 8, hat); q.cyl(0, 1.25, 0, .2, .15, .18, 6, hat); q.cyl(0, 1.24, 0, .21, .21, .05, 6, C.ink); }); }

// Block of ground for the dioramas: 10 x 10 with visible layers of soil.
export function tile(k, { top = C.near, side = C.mid, size = 10, layers = [[.55, C.soil], [.75, C.soil2], [.5, C.soil3]], stones = [C.stone2, C.soil3] } = {}) {
  k.box(0, -.35, 0, size, .35, size, side, top); let y = -.35;
  layers.forEach(([h, c], i) => { y -= h; const s = size - .12 - i * .1; k.box(0, y, 0, s, h, s, c); });
  for (let i = 0; i < 12; i++) { const a = (k.r() - .5) * (size - 1.4), yy = -.7 - k.r() * 1, w = .25 + k.r() * .4; k.box(a, yy, size / 2 - .06, w, w * .55, .1, k.r() > .5 ? stones[0] : stones[1]); const b = (k.r() - .5) * (size - 1.4); k.box(size / 2 - .06, yy, b, .1, w * .55, w, k.r() > .5 ? stones[0] : stones[1]); }
}
export function lambda(k, s, c, side) { k.at(0, 0, 0, 0, s, q => q.slab([[-1.35, 4], [-.55, 4], [1.55, 0], [.7, 0], [-.05, 1.55], [-.85, 0], [-1.7, 0], [-.48, 2.4], [-.98, 3.35], [-1.35, 3.35]], 0, .8, c, side)); }
