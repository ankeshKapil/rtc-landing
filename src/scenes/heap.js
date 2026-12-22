// Heaps of grain, powders and round vessels, shared by the kirana, feed and dham scenes.
import { InstancedMesh, Mesh, LatheGeometry, CircleGeometry, BufferGeometry, Float32BufferAttribute, MeshStandardMaterial, Vector2, Vector3, Matrix4, Quaternion, Color, DoubleSide } from 'three';
import { rnd, fbm, grit, noise } from './surface.js';
import { grainMaterial } from './grains.js';

const P = Math.PI, up = new Vector3(0, 1, 0), none = new Vector3(0, 0, 0), q = new Quaternion(), qa = new Quaternion(), m4 = new Matrix4(), pos = new Vector3(), spin = new Quaternion();

/** Places separate grains on a rounded heap, never closer than their own size. `set(t)` pours it, t = 0 to 1. */
export function heap(kind, o, { x, z, y, radius, dome = o.dome * radius, count = o.n, env, wall = .04 }) {
  const spots = [], R = radius, height = (r) => y + dome * (1 - (r / R) ** 2);
  for (let layer = 0; layer < 2; layer++) {
    const cell = o.gap * 1.2, grid = new Map(), mine = [], want = count * (layer ? 1 : .55), gap = o.gap * (layer ? 1.12 : 1.05), edge = R - o.half * .9 - (layer ? 0 : wall);
    for (let tries = 0; tries < want * 26 && mine.length < want; tries++) {
      const r = Math.sqrt(rnd()) * edge, a = rnd() * P * 2, px = Math.cos(a) * r, pz = Math.sin(a) * r, i = Math.floor(px / cell), j = Math.floor(pz / cell); let clash = false;
      for (let u = i - 1; u <= i + 1 && !clash; u++) for (let w = j - 1; w <= j + 1 && !clash; w++) for (const m of grid.get(u * 4099 + w) || []) if (Math.hypot(m[0] - px, m[1] - pz) < gap) { clash = true; break; }
      if (clash) continue;
      const s = [px, pz, height(r) - (layer ? 0 : o.gap * .95) + (rnd() - .5) * o.gap * .35, r]; mine.push(s); const key = i * 4099 + j; grid.has(key) ? grid.get(key).push(s) : grid.set(key, [s]);
    }
    spots.push(...mine.sort((a, b) => a[2] - b[2]));
  }
  const mesh = new InstancedMesh(o.geo(), grainMaterial(o, env), spots.length), tone = new Color(); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.userData.kind = kind;
  const lie = spots.map(([px, pz, , r]) => { q.setFromAxisAngle(pos.set(pz, 0, -px).normalize(), r ? Math.atan(2 * dome * r / (R * R)) : 0); qa.setFromAxisAngle(up, rnd() * P * 2); return q.clone().multiply(new Quaternion().setFromAxisAngle(new Vector3(rnd() - .5, 0, rnd() - .5).normalize(), (rnd() - .5) * (o.tumble || .75))).multiply(qa); });
  const size = spots.map(() => new Vector3().setScalar(.88 + rnd() * .24)); spots.forEach((_, i) => mesh.setColorAt(i, tone.set(o.tint[Math.floor(rnd() * o.tint.length)]).multiplyScalar(.9 + rnd() * .25)));
  const bed = new Mesh(new CircleGeometry(R - wall - .02, 40), new MeshStandardMaterial({ color: new Color(o.tint[1]).multiplyScalar(.4), roughness: 1 })); bed.rotation.x = -P / 2; bed.position.set(x, y - o.gap * 1.4, z); bed.userData.kind = kind;
  const n = spots.length, set = (t) => { bed.visible = t > .3; for (let i = 0; i < n; i++) { const [px, pz, py] = spots[i], k = Math.min(1, Math.max(0, (t - i / n * .82) / .18)), fall = 1 - k * k; pos.set(x + px * (1 - fall * .75), py + fall * 2.3 * R, z + pz * (1 - fall * .75)); m4.compose(pos, fall ? spin.setFromAxisAngle(up, fall * 5).multiply(lie[i]) : lie[i], k > 0 ? size[i] : none); mesh.setMatrixAt(i, m4); } mesh.instanceMatrix.needsUpdate = true; };
  return { add: [bed, mesh], set };
}

/** A soft mound of ground spice or flour. */
export function powder(kind, colour, { x, z, y, radius, dome }) {
  const rings = 26, seg = 72, p = [], uv = [], ix = [], o = rnd() * 9;
  for (let i = 0; i <= rings; i++) for (let j = 0; j <= seg; j++) { const r = i / rings, a = j / seg * P * 2, c = Math.cos(a) * r, s = Math.sin(a) * r, lump = (fbm(c * .5 + .5 + o, s * .5 + .5 + o, 5, 3, 4) - .5) * dome * .75 * (1 - r ** 4); p.push(c * radius, dome * (1 - r ** 1.8) + lump, s * radius); uv.push(c * .5 + .5, s * .5 + .5); if (i < rings && j < seg) { const k = i * (seg + 1) + j; ix.push(k, k + 1, k + seg + 1, k + 1, k + seg + 2, k + seg + 1); } }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
  const bump = grit(); const mesh = new Mesh(g, new MeshStandardMaterial({ color: colour, roughness: 1, bumpMap: bump, bumpScale: 2.2 })); mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true; mesh.userData.kind = kind;
  const set = (t) => { mesh.visible = t > .02; const k = 1 - (1 - t) ** 2; mesh.scale.set(.25 + .75 * k, Math.max(.02, k), .25 + .75 * k); mesh.position.y = y - (1 - k) * radius * .32; };
  return { add: [mesh], set };
}

/** A leaf with a raised midrib, lying along Z. */
export function leaf(len, wide) { const p = [], ix = [], uv = [], n = 26, m = 8; for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const t = i / n, s = j / m * 2 - 1, w = wide * Math.sin(P * Math.pow(t, .82)) ** .8, rib = Math.abs(Math.sin((t * 13 + Math.abs(s) * 2.2) * P)) ** 8 * .006 * (1 - Math.abs(s)); p.push(s * w, .02 + Math.abs(s) * w * .28 + Math.sin(t * P) * .07 + rib + (s === 0 ? -.012 : 0) + Math.sin(t * 9 + s * 2) * .012, (t - .5) * len); uv.push(s, t); if (i < n && j < m) { const k = i * (m + 1) + j; ix.push(k, k + m + 1, k + 1, k + 1, k + m + 1, k + m + 2); } } const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; }

export const lathe = (line, seg = 72) => new LatheGeometry(line.map(([a, b]) => new Vector2(a, b)), seg);
export const metal = (color, roughness, envMap, k = .8) => new MeshStandardMaterial({ color, metalness: 1, roughness, envMap, envMapIntensity: k, side: DoubleSide });
export const KATORI = [[0, .03], [.52, .03], [.62, .05], [.78, .2], [.9, .42], [.97, .66], [1.0, .74], [1.035, .752], [1.05, .735], [1.035, .715], [1.015, .72], [.99, .64], [.92, .4], [.8, .17], [.64, .012], [.52, 0], [0, 0]];
export const place = (mesh, kind, x, y, z) => { mesh.position.set(x, y, z); mesh.castShadow = mesh.receiveShadow = true; mesh.userData.kind = kind; return mesh; };
/** Studio floor that only shows the shadow falling on it. */
export function floor(st, size = 16, y = 0) { const f = new Mesh(new CircleGeometry(size, 48), st.shade); f.rotation.x = -P / 2; f.position.y = y; f.receiveShadow = true; st.scene.add(f); return f; }
export const span = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
export const smooth = (t) => t * t * (3 - 2 * t);

/** An open jute sack: full below, creased towards the mouth, the edge rolled outward so its inside shows. */
export function sack(r, high) {
  const rows = 64, turn = 50, seg = 120, spot = (i, j) => { const t = i / rows, body = Math.min(1, t / (turn / rows)), roll = Math.max(0, (i - turn) / (rows - turn)), a0 = roll * P * 1.7, a = j / seg * P * 2, u = j / seg;
    const belly = .8 + .26 * Math.sin(Math.min(1, body * 1.16) * P * .62) - .1 * body ** 5, foot = Math.min(1, .72 + body * 3.2), sq = 1 + .07 * Math.cos(a * 4 + .5), crease = (fbm(u, .3 + t * .12, 10, 3, 3) - .5) * .2 * body ** 1.5 + (noise(u, t * .6, 6, 8) - .5) * .12;
    const q = r * belly * foot * sq * (1 + crease * (1 - roll * .4)) + (roll ? .13 - Math.cos(a0) * .13 : 0); return [Math.cos(a) * q, Math.max(.01, body * high + Math.sin(a0) * .13 + (noise(u, .5, 7, 5) - .5) * .12 * body), Math.sin(a) * q * .86]; };
  return [[0, turn, false], [turn, rows, true]].map(([from, to, inside]) => { const p = [], uv = [], ix = []; for (let i = from; i <= to; i++) for (let j = 0; j <= seg; j++) { p.push(...spot(i, j)); uv.push(j / seg * 5, i / rows * 2.6); if (i < to && j < seg) { const k = (i - from) * (seg + 1) + j, d = k + seg + 1; ix.push(...(inside ? [k, k + 1, d, k + 1, d + 1, d] : [k, d, k + 1, k + 1, d, d + 1])); } }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals();
    const n = g.attributes.normal; for (let i = 0; i <= to - from; i++) { const a = i * (seg + 1), b = a + seg, x = n.getX(a) + n.getX(b), y = n.getY(a) + n.getY(b), z = n.getZ(a) + n.getZ(b), l = Math.hypot(x, y, z); n.setXYZ(a, x / l, y / l, z / l); n.setXYZ(b, x / l, y / l, z / l); } return g; });
}

