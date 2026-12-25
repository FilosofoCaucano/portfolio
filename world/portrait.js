// Portrait of the author: hat, braids and ruana, with the Valle and the sun behind.
import { Kit, THREE, C } from './kit.js';
const P = { skin: 0xC98F62, skin2: 0xB67B50, skin3: 0xDBA679, hair: 0x2B1D17, hair2: 0x3E2A20, navy: 0x173A96, navy2: 0x12307F };

// Stacks rings [y, half width, half depth, z] into a faceted body. col(i,j) paints each side.
function loft(k, rings, n, col, turn = 0) {
  const pt = (r, j) => { const t = turn + j / n * Math.PI * 2; return [Math.sin(t) * r[1], r[0], Math.cos(t) * r[2] + (r[3] || 0)]; };
  for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < n; j++) { const c = col(i, j); if (c === null) continue; k.quad(pt(rings[i], j), pt(rings[i], j + 1), pt(rings[i + 1], j + 1), pt(rings[i + 1], j), c); }
  const cap = (r, c, up) => { for (let j = 0; j < n; j++) { const a = pt(r, j), b = pt(r, j + 1), o = [0, r[0], r[3] || 0]; up ? k.tri(a, b, o, c) : k.tri(b, a, o, c); } };
  cap(rings.at(-1), col(rings.length - 2, 0), true); return k;
}

const CLOTH = [[-3.4, 3.55, 2.1], [-2.5, 3.35, 2], [-1.62, 3.05, 1.8], [-1.36, 2.94, 1.74], [-1.1, 2.8, 1.67], [-.5, 2.3, 1.42], [-.28, 2.02, 1.28], [.38, .98, .8]];
// Depth of the ruana at (x, y), so other cloth can lie on it.
function onCloth(x, y) {
  const i = Math.max(0, CLOTH.findIndex((r, q) => q < CLOTH.length - 1 && y <= CLOTH[q + 1][0])), a = CLOTH[i], b = CLOTH[i + 1], t = Math.min(1, Math.max(0, (y - a[0]) / (b[0] - a[0]))), w = a[1] + (b[1] - a[1]) * t, d = a[2] + (b[2] - a[2]) * t;
  const s = q => Math.sin(q * Math.PI / 180) * w, c = q => Math.cos(q * Math.PI / 180) * d, u = Math.abs(x), [p, q] = u <= s(15) ? [15, 15] : u <= s(45) ? [15, 45] : [45, 75];
  return p === q ? c(15) : c(p) + (c(q) - c(p)) * (u - s(p)) / (s(q) - s(p));
}
// Cloth between two edges x0(y), x1(y), laid on the ruana.
function drape(k, y0, y1, x0, x1, off, col, rows = 12, cols = 5) {
  const at = (i, j) => { const y = y0 + (y1 - y0) * i / rows, x = x0(y) + (x1(y) - x0(y)) * j / cols; return [x, y, onCloth(x, y) + off]; };
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) k.quad(at(i, j), at(i, j + 1), at(i + 1, j + 1), at(i + 1, j), col(i, j));
}

function bust(k) {
  // Ruana: bands of colour that go around the shoulders.
  const band = [P.navy, P.navy, C.gold, C.red, P.navy, C.blue, P.navy];
  loft(k, CLOTH, 12, (i, j) => band[i], Math.PI / 12);
  // The V of the neck: red shirt, bone collar.
  k.shake = .02;
  const inn = y => .98 * (y + 1.42) / 1.76, out = y => 1.3 * (y + 1.86) / 2.2;
  k.shake = 0; drape(k, -1.5, .34, y => -1.1 * inn(y) - .05, y => 1.1 * inn(y) + .05, .05, () => C.red);
  drape(k, -1.42, .34, y => -out(y), y => -inn(y), .09, () => C.gold); drape(k, -1.42, .34, inn, out, .09, () => C.gold2);
  drape(k, -1.86, -1.42, y => -out(y), () => 0, .09, () => C.gold, 4, 2); drape(k, -1.86, -1.42, () => 0, out, .09, () => C.gold2, 4, 2); k.shake = .02;
  k.tri([-.8, .52, .82], [-.92, -.12, 1.3], [-.06, -.3, 1.36], C.bone); k.tri([.92, -.12, 1.3], [.8, .52, .82], [.06, -.3, 1.36], C.bone2);
  // Neck and head.
  loft(k, [[-.35, .62, .6, .1], [.75, .6, .58, .1]], 8, () => P.skin2, Math.PI / 8);
  k.shake = .03;
  loft(k, [[.42, .34, .3, .52], [.62, .66, .66, .3], [1.12, .98, .98, .12], [1.75, 1.08, 1.06, .04], [2.5, 1.04, 1.02, 0]], 10, (i, j) => (i === 0 ? P.skin2 : j === 0 || j === 9 ? P.skin3 : P.skin), Math.PI / 10 * 0);
  // Nose, brows, eyes and mouth, as flat pieces.
  k.shake = 0;
  k.tri([0, 1.98, 1.08], [-.24, 1.2, 1.16], [0, 1.28, 1.52], P.skin3); k.tri([0, 1.98, 1.08], [0, 1.28, 1.52], [.24, 1.2, 1.16], P.skin2); k.tri([-.24, 1.2, 1.16], [.24, 1.2, 1.16], [0, 1.28, 1.52], 0x9A6440);
  for (const s of [-1, 1]) {
    k.at(s * .46, 1.86, .98, s * .3, q => q.slab([[-s * .25, .04], [s * .02, .1], [s * .31, .0], [s * .29, .08], [s * .02, .21], [-s * .26, .15]], .1, .08, P.hair));
    k.at(s * .46, 1.6, 1, s * .3, q => { q.slab([[-.19, 0], [0, -.1], [.19, 0], [0, .1]], .06, .04, C.bone); q.slab([[-.09, 0], [0, -.1], [.09, 0], [0, .1]], .09, .04, C.ink); });
  }
  k.at(0, .86, .96, q => { q.slab([[-.3, .07], [-.1, .06], [0, .03], [.1, .06], [.3, .07], [0, -.03]], .06, .06, 0x8A4431); q.slab([[-.3, .07], [0, -.03], [.3, .07], [0, -.12]], .06, .05, 0xA55A43); });
  // Hair and braids.
  k.shake = .06;
  loft(k, [[1.0, 1.02, .82, -.34], [1.7, 1.24, 1.04, -.2], [2.36, 1.18, 1.08, -.08]], 10, (i, j) => (j === 0 || j === 9 ? null : j % 2 ? P.hair : P.hair2));
  for (const s of [-1, 1]) {
    k.tri([s * .98, 1.0, .72], [s * 1.16, 2.36, .46], [s * .7, 2.36, .98], P.hair2); 
    let x = 1.1, y = 1.22, z = .5;
    for (let i = 0; i < 9; i++) {
      const e = i % 2 ? 1 : -1, w = 1 - i * .035;
      k.rot(s * x, y, z, 0, 0, e * .5, q => q.ico(e * -.1, 0, 0, .33 * w, i % 2 ? P.hair2 : P.hair, { rough: 0, sy: .8 }));
      y -= .325; x += [.08, .08, .07, .05, .02, 0, -.02, -.02, 0][i]; z += [.16, .18, .2, .2, .16, .1, .06, .04, 0][i];
    }
    k.at(s * x, y + .12, z, 0, q => { q.cyl(0, -.1, 0, .19, .19, .2, 6, C.red); q.cyl(0, -.46, 0, .25, .12, .38, 6, P.hair); });
  }
  // Hat: a brim that droops at the sides, a striped band and a dented crown.
  k.shake = .045; const n = 16, brim = (r, up) => j => { const t = j / n * Math.PI * 2, x = Math.sin(t), z = Math.cos(t); return [x * r[0], r[1] - up * x * x * .5 + up * z * z * .12, z * r[2]]; };
  const A = brim([1.3, 2.42, 1.26], .1), B = brim([2.2, 2.3, 1.95], .6), D = brim([2.86, 2.2, 2.5], 1), E = j => { const p = D(j); return [p[0], p[1] - .14, p[2]]; };
  for (let j = 0; j < n; j++) {
    k.quad(B(j), B(j + 1), A(j + 1), A(j), C.gold); k.quad(D(j), D(j + 1), B(j + 1), B(j), j % 2 ? 0xEBC04E : C.gold);
    k.quad(E(j), E(j + 1), D(j + 1), D(j), C.gold2); const F = [0, 2.2, 0]; k.tri(E(j + 1), E(j), F, 0x8C6716);
  }
  const m = 10, tn = Math.PI / 10;
  loft(k, [[2.34, 1.36, 1.32], [2.58, 1.34, 1.3], [2.8, 1.32, 1.28], [3.02, 1.29, 1.25], [3.95, 1.06, 1.0], [4.2, .8, .74]], m, (i, j) => [C.red, C.bone, C.blue, j % 2 ? 0xEBC04E : C.gold, j % 2 ? 0xF0C75A : 0xE8BC48][i], tn);
  return k;
}

function backdrop(k) {
  k.shake = 0; const Z = -7;
  k.box(0, -14, Z - 6, 40, 40, .1, C.sky);
  // Sun with flat rays of light.
  for (const [r, c, z] of [[4.55, 0x2A5BE4, -5.6], [3.75, 0xF3D98B, -5.4]]) { const p = []; for (let i = 0; i < 14; i++) p.push([Math.sin(i / 14 * 6.2832) * r, 2.3 + Math.cos(i / 14 * 6.2832) * r]); k.slab(p, Z + z + 5, .05, c); }
  k.shake = .05;
  const ridge = (pts, z, base, c1, c2) => { for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], mx = (a[0] + b[0]) / 2 + .3, my = Math.min(a[1], b[1]) - 1.6; k.tri([a[0], a[1], z], [mx, my, z + .5], [b[0], b[1], z], a[1] > b[1] ? c2 : c1); k.tri([a[0], a[1], z], [a[0], base, z], [mx, my, z + .5], c1); k.tri([mx, my, z + .5], [b[0], base, z], [b[0], b[1], z], c2); k.tri([a[0], base, z], [b[0], base, z], [mx, my, z + .5], c1); } };
  ridge([[-9, 1.2], [-6.6, 2.9], [-5, 1.5], [-3.2, 2.3], [-1, .6], [1.4, 1.2], [3.4, 2.5], [4.9, 1.4], [6.8, 3.3], [9, 1.4]], -6, -9, C.far, C.far2);
  ridge([[-9, -.6], [-6.4, .5], [-4.6, -.5], [-2, -.1], [0, -1], [2.4, -.3], [4.4, -.7], [6.4, .4], [9, -.6]], -4.6, -9, C.mid, C.mid2);
  return k;
}

export function portraitScene() {
  const k = new Kit(11), b = new Kit(5), scene = new THREE.Scene(); bust(k); backdrop(b);
  const g = k.mesh(); g.rotation.y = -.3; scene.add(g); const f = b.mesh(); f.traverse(o => { o.castShadow = false; o.receiveShadow = false; }); scene.add(f);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xE8D9C4, 2.0));
  const d = new THREE.DirectionalLight(0xffffff, 1.9); d.position.set(-7, 6.5, 11); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.bias = -.002; d.shadow.normalBias = .03;
  Object.assign(d.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, far: 40 }); scene.add(d);
  const cam = new THREE.PerspectiveCamera(20, 1, .1, 80); cam.position.set(0, -.1, 23.4); cam.lookAt(0, .72, 0);
  return { scene, cam };
}
