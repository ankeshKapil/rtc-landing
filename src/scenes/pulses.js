// Kirana: open wholesale sacks of rajmah, kabuli chana, whole moong and rice in front, racks of groceries behind, and a
// packing table where dal is weighed out of a big sack into small bags that are carried to the racks.
import { Group, Mesh, InstancedMesh, MeshStandardMaterial, MeshBasicMaterial, BoxGeometry, CylinderGeometry, PlaneGeometry, CanvasTexture, Color, Matrix4, Vector3, Quaternion, Euler, DoubleSide } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';  // still used by racks and packing table
import { makeStage, rig, still } from './stage.js';
import { KIND } from './grains.js';
import { jute, rnd } from './surface.js';
import { heap, place, floor, span, sack } from './heap.js';
import { people } from './people.js';

const P = Math.PI, S = 2.5; // scene units in one metre
const breathe = () => new Promise((ok) => setTimeout(ok));

/** Many copies of one shape, each with its own place, turn, size and colour. */
function many(geo, mat, list) {
  const m = new InstancedMesh(geo, mat, list.length), x = new Matrix4(), q = new Quaternion(), c = new Color();
  list.forEach(([px, py, pz, colour, turn = 0, sx = 1, sy = 1, sz = 1], i) => { m.setMatrixAt(i, x.compose(new Vector3(px, py, pz), q.setFromEuler(new Euler(0, turn, 0)), new Vector3(sx, sy, sz))); m.setColorAt(i, c.set(colour)); });
  m.castShadow = m.receiveShadow = true; return m;
}

export async function mount(root) {
  const st = makeStage({ canvas: root.querySelector('canvas'), box: root.querySelector('.stage'), alive: true, sun: [-6, 11, 7], size: 9, centre: [0, 1.4, -.4], exposure: .86 }), all = new Group(), heaps = [], parts = []; st.scene.add(all); floor(st, 30);
  const cloth = new MeshStandardMaterial({ map: jute(), bumpMap: jute(true), bumpScale: 2.4, roughness: 1, side: DoubleSide }), K = .56;

  // ---- open sacks of pulses, dal and rice across the front and right side
  const at = { rajma: [-4.9, .3], chana: [-2.9, .55], moong: [-4.6, 2.55], rice: [-2.55, 2.75] };
  Object.entries(at).forEach(([k, [x, z]], i) => { const g = new Group(), r = 1.12, high = 2.7; g.position.set(x, 0, z); g.scale.setScalar(K); g.rotation.y = i * 1.3;
    sack(r, high).forEach((s) => g.add(place(new Mesh(s, cloth), k, 0, 0, 0))); const h = heap(k, KIND[k], { x: 0, z: 0, y: high - .22, radius: r * .86, dome: .3, env: st.studio }); h.add.forEach((m) => { m.userData.kind = k; g.add(m); }); all.add(g); heaps.push([h, .05 + i * .1, .4 + i * .1]); });
  // ---- more open sacks filling the floor with different grains
  const extra = [
    ['jeera', -1, -1.3, .8, .88],     // between racks and sacks
    ['dhania', .8, -1.0, 1.5, .85],    // right center gap
    ['chana', .7, 1.4, .9, .9],        // right of front group
    ['moong', -1.1, .9, .6, .88],      // center
    ['rajma', -6.5, .3, 1.8, .85],     // far left
    ['rice', 1.5, 3.2, 1.1, .9],       // far right
    ['rai', -3.5, -1.4, .4, .82],      // in front of left rack
    ['kalimirch', -.5, 3.6, .3, .8],   // front center
    ['elaichi', -3.8, -1.6, 2.2, .84], // between left rack and sacks
    ['chokar', -1.8, 2.0, 1.1, .86],   // between moong and chana
  ];
  extra.forEach(([k, x, z, rot, sc], i) => { const g = new Group(), r = 1.0, high = 2.5; g.position.set(x, 0, z); g.scale.setScalar(K * sc); g.rotation.y = rot;
    sack(r, high).forEach((s) => g.add(place(new Mesh(s, cloth), k, 0, 0, 0))); const h = heap(k, KIND[k], { x: 0, z: 0, y: high - .22, radius: r * .82, dome: .28, count: Math.min(KIND[k].n, 200), env: st.studio }); h.add.forEach((m) => g.add(m)); all.add(g); heaps.push([h, .12 + i * .06, .48 + i * .06]); });
  await breathe();

  // ---- more open sacks filling every remaining gap on the floor
  const fill = [
    ['rajma',     -6.2, 1.6,  1.1, .78],
    ['chana',     -5.6, 1.9,  2.0, .74],
    ['rice',       1.8, 3.4,  .5,  .76],
    ['moong',      2.5, 3.6,  1.8, .72],
    ['jeera',     -1.6, 3.8,  .7,  .75],
    ['dhania',    -0.9, 3.6,  2.5, .73],
    ['rai',        4.6, 2.8,  1.3, .77],
    ['kalimirch',  5.1, 2.5,  .2,  .7],
    ['chana',      4.2, 3.4,  2.8, .74],
    ['rice',       5.6, .2,   1.6, .76],
    ['rajma',      5.3, -.5,  .9,  .73],
    ['moong',     -5.2,-1.8,  2.2, .75],
    ['jeera',      1.6,-2.0,  .3,  .72],
    ['elaichi',   -7.0, 2.8,  1.5, .7],
    ['chokar',    -6.6, 3.4,  .8,  .73],
    ['dhania',    -5.8, .0,   2.1, .76],
    ['rai',       -6.8, 1.0,  .4,  .71],
    ['chana',      -.3, 1.6,  1.9, .74],
    ['rajma',       .4, 2.6,  .6,  .72],
    ['rice',       4.0, 1.8,  2.4, .75],
    ['moong',      3.4, .0,   1.1, .73],
    ['jeera',      2.0, 2.2,  .2,  .71],
    ['kalimirch', -2.0, 4.4,  1.7, .7],
    ['elaichi',   -3.0, 4.0,  .5,  .72],
    ['chokar',    -4.2, 3.6,  2.3, .74],
    ['dhania',    -5.5, 3.8,  1.0, .71],
    ['rice',        .6, 4.6,  .8,  .73],
    ['rajma',      1.8, 4.4,  2.6, .75],
    ['chana',      3.0, 4.2,  1.4, .72],
    ['moong',      -.8, 2.2,  .1,  .7],
    ['rai',        3.6, 3.0,  2.0, .73],
    ['jeera',     -3.4, 3.8,  .7,  .71],
  ];
  for (let i = 0; i < fill.length; i++) {
    const [k, x, z, rot, sc] = fill[i], g = new Group(), r = .85, high = 2.2;
    g.position.set(x, 0, z); g.scale.setScalar(K * sc); g.rotation.y = rot;
    sack(r, high).forEach((s) => g.add(place(new Mesh(s, cloth), k, 0, 0, 0)));
    const h = heap(k, KIND[k], { x: 0, z: 0, y: high - .22, radius: r * .78, dome: .25, count: Math.min(KIND[k].n, 120), env: st.studio });
    h.add.forEach((m) => g.add(m)); all.add(g); heaps.push([h, .15 + i * .03, .5 + i * .03]);
    if (i % 8 === 7) await breathe();
  }
  await breathe();

  // ---- two slotted-angle racks of groceries along the back
  const paint = new MeshStandardMaterial({ color: 0x66766d, roughness: .55, metalness: .35, envMap: st.studio, envMapIntensity: .4 }), RX = [-6.3, -1.1], RW = 5, RD = 1.15, RZ = -3.5, BOARDS = [.12, 1.3, 2.45, 3.6, 4.75];
  RX.forEach((x0) => { for (const [dx, dz] of [[0, 0], [RW, 0], [0, RD], [RW, RD]]) all.add(place(new Mesh(new BoxGeometry(.1, 5.1, .1).translate(0, 2.55, 0), paint), 'shelf', x0 + dx, 0, RZ - RD / 2 + dz));
    BOARDS.forEach((y) => all.add(place(new Mesh(new BoxGeometry(RW + .08, .05, RD + .06), paint), 'shelf', x0 + RW / 2, y, RZ))); });
  const goods = (y, x0, fill) => { for (let x = x0 + .3; x < x0 + RW - .3;) x += fill(x, y + .03); };
  const shine = new MeshStandardMaterial({ roughness: .35, metalness: .7, envMap: st.chrome, envMapIntensity: .8 }), soft = new MeshStandardMaterial({ roughness: .75 }), glossy = new MeshStandardMaterial({ roughness: .3, envMap: st.studio, envMapIntensity: .5 });
  const atta = [], tins = [], bottles = [], boxes = [], cartons = [], packs = [];
  RX.forEach((x0, side) => {
    goods(BOARDS[4], x0, (x, y) => { atta.push([x + .25, y + .38, RZ + .05, ['#ece3cf', '#e9d9b4', '#f1ece0'][Math.floor(rnd() * 3)], (rnd() - .5) * .2]); return .62; }); // flour and sugar bags
    goods(BOARDS[3], x0, (x, y) => { if (side ? x < x0 + 2.4 : x > x0 + 2.6) { tins.push([x + .22, y + .42, RZ + .1, '#c9c9c2', (rnd() - .5) * .3]); return .5; } bottles.push([x + .12, y + .42, RZ + .2, ['#d8a21a', '#c9941a', '#e0b030'][Math.floor(rnd() * 3)]]); return .27; }); // oil tins and bottles
    goods(BOARDS[2], x0, (x, y) => { const c = ['#c0392b', '#2e86c1', '#e8b923', '#27ae60', '#8e44ad', '#e67e22', '#ecf0f1'][Math.floor(rnd() * 7)]; boxes.push([x + .17, y + .34, RZ + .15, c, 0, 1, .8 + rnd() * .4]); return .38; }); // soap, biscuits and tea
    goods(BOARDS[1], x0, (x, y) => { cartons.push([x + .45, y + .42, RZ, ['#b08a5a', '#a37c4c', '#bf9a68'][Math.floor(rnd() * 3)], (rnd() - .5) * .1]); return .98; }); // cartons
    goods(BOARDS[0], x0, (x, y) => { packs.push([x + .3, y + .28, RZ + .1, ['#ffffff', '#f3efe4'][Math.floor(rnd() * 2)], (rnd() - .5) * .3]); return .7; }); // small sacks
  });
  all.add(many(new RoundedBoxGeometry(.5, .76, .32, 2, .07), soft.clone(), atta), many(new RoundedBoxGeometry(.42, .82, .42, 2, .03), shine, tins), many(new CylinderGeometry(.09, .1, .82, 14), glossy, bottles), many(new BoxGeometry(.3, .62, .22), glossy.clone(), boxes), many(new BoxGeometry(.9, .82, .9), soft.clone(), cartons), many(new RoundedBoxGeometry(.6, .5, .6, 2, .18), cloth, packs));

  await breathe();

  // ---- the packing table: a scale, bags being filled, and finished one-kilo bags stacked up
  const wood = new MeshStandardMaterial({ color: 0x8b6a47, roughness: .7 }), TX = 2.7, TZ = .7, TH = 1.9;
  all.add(place(new Mesh(new BoxGeometry(3.4, .1, 1.5).translate(0, TH, 0), wood), 'packing', TX, 0, TZ)); for (const [dx, dz] of [[-1.55, -.6], [1.55, -.6], [-1.55, .6], [1.55, .6]]) all.add(place(new Mesh(new BoxGeometry(.1, TH, .1).translate(0, TH / 2, 0), wood), 'packing', TX + dx, 0, TZ + dz));
  const steel = new MeshStandardMaterial({ color: 0xc8cbcc, metalness: 1, roughness: .25, envMap: st.chrome });
  all.add(place(new Mesh(new RoundedBoxGeometry(.8, .16, .6, 2, .04).translate(0, TH + .13, 0), new MeshStandardMaterial({ color: 0x2c3135, roughness: .5 })), 'packing', TX - 1.05, 0, TZ), place(new Mesh(new CylinderGeometry(.34, .3, .04, 32).translate(0, TH + .24, 0), steel), 'packing', TX - 1.05, 0, TZ - .02));
  const bagColour = { rajma: '#7a2a20', chana: '#d2bd92', moong: '#56622c', rice: '#eeeadf' }, kinds = Object.keys(bagColour), bag = new RoundedBoxGeometry(.34, .44, .16, 2, .06), label = new BoxGeometry(.35, .12, .17);
  const filled = []; for (let i = 0; i < 18; i++) { const row = Math.floor(i / 6), col = i % 6; filled.push([TX - .25 + col * .37, TH + .27 + row * .17, TZ + .25 - (row % 2) * .05, bagColour[kinds[col % 4]], 0, 1, .38, 1]); }
  const bags = many(bag, glossy.clone(), filled), bands = many(label, new MeshStandardMaterial({ color: 0xffffff, roughness: .6 }), filled.map((f) => [f[0], f[1] + .02, f[2], '#ffffff', 0, 1, .38, 1])); bags.rotation.x = bands.rotation.x = 0; all.add(bags, bands);
  [bags, bands].forEach((m) => { m.userData.kind = 'packing'; });
  // the filled bags lie flat in rows; they appear one by one as the scene plays
  const flat = new Matrix4(), base = filled.map((_, i) => { const a = new Matrix4(); bags.getMatrixAt(i, a); return a; }), lie = new Matrix4().makeRotationX(-P / 2);
  parts.push((p) => base.forEach((a, i) => { const k = span(p, .45 + i * .02, .5 + i * .02); flat.copy(a).multiply(lie).scale(new Vector3(k || 1e-3, k || 1e-3, k || 1e-3)); bags.setMatrixAt(i, flat); bands.setMatrixAt(i, flat); bags.instanceMatrix.needsUpdate = bands.instanceMatrix.needsUpdate = true; }));
  // the big wholesale sack the bags are filled from
  { const g = new Group(), r = 1.12, high = 3.1; g.position.set(TX + 2.55, 0, TZ - 1.3); g.scale.setScalar(K * 1.15); sack(r, high).forEach((s) => g.add(place(new Mesh(s, cloth), 'packing', 0, 0, 0))); const h = heap('chana', KIND.chana, { x: 0, z: 0, y: high - .22, radius: r * .86, dome: .3, env: st.studio }); h.add.forEach((m) => { m.userData.kind = 'packing'; g.add(m); }); all.add(g); heaps.push([h, .3, .6]); }
  await breathe();

  // ---- people: one fills bags at the scale, one carries cartons of bags to the racks
  const W = st.movers, skin = new MeshStandardMaterial({ vertexColors: true, roughness: .9 }), spot = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 3, 32, 32, 31); r.addColorStop(0, 'rgba(28,34,43,.55)'); r.addColorStop(1, 'rgba(28,34,43,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 }); })();
  const shadow = () => { const o = new Mesh(new PlaneGeometry(1.4, 1.4).rotateX(-P / 2), spot); o.position.set(-.08, .02, -.08); return o; };
  const { person, carry } = people({ world: W, cloth: skin, size: S, shadow, floor: .02, pace: 7 });
  const box = new Mesh(new BoxGeometry(.75, .5, .6).translate(0, .25, 0), new MeshStandardMaterial({ color: 0xb08a5a, roughness: .8 })), scoop = new Mesh(new CylinderGeometry(.1, .08, .2, 16, 1, true), steel);
  const packer = person(0x3d6a8a, 0x2e3238, { arms: true }), runner = person(0xe0d9c8, 0x4a4238, { load: box }); packer.g.position.set(TX - .3, .02, TZ - 1.25); packer.lift(true); scoop.position.set(.25, 1.55 * S, .45); packer.g.add(scoop);
  let built = 0; const crew = [packer, runner];
  st.onLife((clock) => { const t = still ? 2.2 : clock; crew.forEach((o) => { const k = o.k = Math.max(0, Math.min(1, (o.k || 0) + (built > .4 ? .06 : -1))); o.g.visible = k > 0; o.g.scale.setScalar(Math.max(.01, k)); });
    const s = Math.sin(t * 1.4); packer.g.rotation.y = .15 + s * .55; packer.top.rotation.x = .12 + Math.max(0, -s) * .18;
    carry([runner], [[TX + 1.2, TZ + 1.6], [.4, TZ + 1.6], [-.2, RZ + 1.4], [-1.6, RZ + 1.25]], t % 12, .3, 11.4, 1); });

  heaps.forEach(([h]) => h.set(1));
  const views = { none: [.28, .95, 1, -1.2, 1.4, -.6], rajma: [-.35, .8, .42, ...at.rajma.slice(0, 1), 1.4, at.rajma[1]], chana: [-.15, .8, .42, at.chana[0], 1.4, at.chana[1]], moong: [-.35, .78, .4, at.moong[0], 1.4, at.moong[1]], rice: [-.1, .78, .4, at.rice[0], 1.4, at.rice[1]], packing: [.45, .9, .5, TX, 2, TZ - .3], shelf: [-.1, 1.05, .55, -1.2, 2.6, RZ] };
  return rig({ st, root, seconds: 7, progress: (p) => { built = p; parts.forEach((f) => f(p)); }, distance: (a) => a < 1.1 ? 33 / Math.pow(a, .5) : 30,
    hit: (ray) => { const k = ray.intersectObjects(all.children, true)[0]?.object.userData.kind; return k in at ? k : null; }, views });
}
