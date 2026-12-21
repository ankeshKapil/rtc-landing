// Rice and pulses: four steel katoris filled with separately shaped, separately placed grains.
import { Group, Mesh } from 'three';
import { makeStage, rig } from './stage.js';
import { KIND } from './grains.js';
import { heap, lathe, metal, place, floor, span, KATORI } from './heap.js';

export function mount(root) {
  const st = makeStage({ canvas: root.querySelector('canvas'), box: root.querySelector('.stage'), sun: [-5, 9, 4], size: 4, centre: [0, .3, 0], exposure: .8 }), steel = metal(0xc4c6c7, .26, st.studio), bowl = lathe(KATORI);
  const at = { rajma: [-1.13, .92], chana: [1.13, .92], moong: [-1.13, -1.18], rice: [1.13, -1.18] }, all = new Group(), heaps = []; st.scene.add(all); floor(st);
  Object.entries(at).forEach(([kind, [x, z]], i) => { all.add(place(new Mesh(bowl, steel), kind, x, 0, z)); const h = heap(kind, KIND[kind], { x, z, y: .6, radius: .965, dome: KIND[kind].dome, env: st.studio }); all.add(...h.add); heaps.push([h, i * .17, i * .17 + .49]); });
  const near = (k) => [at[k][0] < 0 ? -.25 : .25, .86, .36, at[k][0], .6, at[k][1]];
  return rig({ st, root, seconds: 5, progress: (p) => heaps.forEach(([h, a, b]) => h.set(span(p, a, b))), distance: (a) => a < 1.25 ? 10.6 / Math.pow(a, .82) : 9.4,
    views: { none: [0, .8, 1, 0, .3, -.1], rajma: near('rajma'), chana: near('chana'), moong: near('moong'), rice: near('rice') }, hit: (ray) => ray.intersectObjects(all.children)[0]?.object.userData.kind });
}
