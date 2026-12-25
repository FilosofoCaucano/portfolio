import { Kit, THREE } from './kit.js';
import { dioramas } from './dioramas.js';
export const HALF = 8.3, MID = 2.6;
// Isometric camera shared by every diorama.
export function frame(half = HALF, y = MID) { const c = new THREE.OrthographicCamera(-half, half, half, -half, .1, 200); c.position.set(40, 33 + y, 40); c.lookAt(0, y, 0); return c; }
export function dioramaScene(slug) {
  const d = dioramas[slug], k = new Kit(11); d.scene(k); const scene = new THREE.Scene(); scene.add(k.mesh());
  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8cdbb, d.zenith ? 2.3 : 1.7)); const fill = new THREE.DirectionalLight(0xffe9cf, d.zenith ? .7 : .55); fill.position.set(20, 6, 4); scene.add(fill);
  const sun = new THREE.DirectionalLight(0xfff6e6, d.zenith ? 1.5 : 2.1); sun.position.set(...(d.zenith ? [.01, 30, .01] : [-9, 22, 13])); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 60 }); sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .02; scene.add(sun);
  return { scene, bg: d.bg };
}
