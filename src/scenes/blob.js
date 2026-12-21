// Smooth rounded bodies (people, a cow) made by blending simple solids together and meshing the result.
import { BufferGeometry, Float32BufferAttribute, Color } from 'three';

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ball = (p, c, r) => { const x = p[0] - c[0], y = p[1] - c[1], z = p[2] - c[2], a = Math.hypot(x / r[0], y / r[1], z / r[2]), b = Math.hypot(x / r[0] ** 2, y / r[1] ** 2, z / r[2] ** 2); return b ? a * (a - 1) / b : -Math.min(...r); };
/** A limb from a to b, with its own thickness at each end. */
export const limb = (p, a, b, r1, r2 = r1) => { const u = [p[0] - a[0], p[1] - a[1], p[2] - a[2]], v = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], t = clamp((u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (v[0] ** 2 + v[1] ** 2 + v[2] ** 2)); return Math.hypot(u[0] - v[0] * t, u[1] - v[1] * t, u[2] - v[2] * t) - r1 - (r2 - r1) * t; };
export const blend = (k, ...d) => d.reduce((a, b) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * h * k / 6; });

/** Meshes the surface where field(p) = 0. colour(p) gives the paint at each point. */
export function solid(field, colour, lo, hi, step) {
  const N = lo.map((l, i) => Math.ceil((hi[i] - l) / step) + 1), at = (i, j, k) => i + N[0] * (j + N[1] * k), F = new Float32Array(N[0] * N[1] * N[2]), id = new Int32Array(F.length).fill(-1), pos = [], tri = [], tone = [], c = new Color();
  for (let k = 0; k < N[2]; k++) for (let j = 0; j < N[1]; j++) for (let i = 0; i < N[0]; i++) F[at(i, j, k)] = field([lo[0] + i * step, lo[1] + j * step, lo[2] + k * step]);
  for (let k = 0; k < N[2] - 1; k++) for (let j = 0; j < N[1] - 1; j++) for (let i = 0; i < N[0] - 1; i++) {
    let n = 0; const s = [0, 0, 0];
    for (let q = 0; q < 3; q++) for (let m = 0; m < 4; m++) { const a = [0, 0, 0], b = [0, 0, 0]; a[(q + 1) % 3] = b[(q + 1) % 3] = m & 1; a[(q + 2) % 3] = b[(q + 2) % 3] = m >> 1; b[q] = 1; const f = F[at(i + a[0], j + a[1], k + a[2])], g = F[at(i + b[0], j + b[1], k + b[2])]; if (f < 0 !== g < 0) { a[q] = f / (f - g); s[0] += a[0]; s[1] += a[1]; s[2] += a[2]; n++; } }
    if (n) { id[at(i, j, k)] = pos.length / 3; const p = [lo[0] + (i + s[0] / n) * step, lo[1] + (j + s[1] / n) * step, lo[2] + (k + s[2] / n) * step]; pos.push(...p); c.set(colour(p)); tone.push(c.r, c.g, c.b); }
  }
  for (let k = 1; k < N[2] - 1; k++) for (let j = 1; j < N[1] - 1; j++) for (let i = 1; i < N[0] - 1; i++) for (let q = 0; q < 3; q++) {
    const a = (q + 1) % 3, b = (q + 2) % 3, d = [i, j, k], e = [i, j, k]; e[q]++; const f = F[at(...d)] < 0; if (f === F[at(...e)] < 0) continue;
    const v = (x, y) => { const r = [i, j, k]; r[a] -= x; r[b] -= y; return id[at(...r)]; }, w = [v(0, 0), v(1, 0), v(1, 1), v(0, 1)]; if (w.some((x) => x < 0)) continue;
    f ? tri.push(w[0], w[1], w[2], w[0], w[2], w[3]) : tri.push(w[0], w[2], w[1], w[0], w[3], w[2]);
  }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pos, 3)); g.setAttribute('color', new Float32BufferAttribute(tone, 3)); g.setIndex(tri); g.computeVertexNormals(); return g;
}
