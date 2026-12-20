// Geometry checks rebuild each figure with coordinates and measure it.
import { gcd } from './_lib.mjs';

const dist = (p, q) => Math.hypot(...p.map((v, i) => v - q[i]));
const shoelace = (pts) => Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// Triangle with sides a = BC, b = CA, c = AB placed as B=(0,0), C=(a,0).
const place = (a, b, c) => { const x = (c * c - b * b + a * a) / (2 * a); return { A: [x, Math.sqrt(c * c - x * x)], B: [0, 0], C: [a, 0] }; };

export default {
  'ge-001': () => { const b = Math.sqrt(25 ** 2 - 7 ** 2); return shoelace([[0, 0], [7, 0], [0, b]]); },
  'ge-002': () => { const { A, B, C } = place(14, 15, 13); const K = shoelace([A, B, C]); return K / ((13 + 14 + 15) / 2); },
  'ge-003': () => {
    // Circle through A, B, C with chords AB and CD meeting at P = origin.
    const A = [-4, 0], B = [9, 0], t = 1.1, C = [3 * Math.cos(t), 3 * Math.sin(t)];
    // Center lies on x = 2.5 (perpendicular bisector of AB); solve for y using C.
    const cy = ((C[0] - 2.5) ** 2 + C[1] ** 2 - 6.5 ** 2) / (2 * C[1]);
    const O = [2.5, cy], R = dist(O, A);
    const u = [-Math.cos(t), -Math.sin(t)]; // direction from P away from C
    const bq = 2 * (u[0] * (0 - O[0]) + u[1] * (0 - O[1])), cq = O[0] ** 2 + O[1] ** 2 - R * R;
    const s = (-bq + Math.sqrt(bq * bq - 4 * cq)) / 2; // distance PD
    return 3 + s;
  },
  'ge-004': () => { const A = [0, 0], B = [10, 0], C = [3, 7]; const D = [4, 0], E = C.map((v) => v * 0.4); const k = 8 / shoelace([A, D, E]); return shoelace([D, B, C, E]) * k; },
  'ge-005': () => shoelace([[1, 2], [7, 5], [4, 11]]),
  'ge-006': () => { const { A, B, C } = place(5, 7, 8); return shoelace([A, B, C]); },
  'ge-007': () => { // centers (0,4) and (d,9) touching tangent line y = 0
    let lo = 0, hi = 50; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; dist([0, 4], [m, 9]) < 13 ? (lo = m) : (hi = m); } return lo; },
  'ge-008': () => { const { A, B, C } = place(14, 15, 13); const D = [14 * 13 / 28, 0]; void C; void B; return 4 * dist(A, D) ** 2; },
  'ge-009': () => { for (let a = 1; a < 10; a++) for (let b = 1; b < 10; b++) for (let c = 1; c < 10; c++) if (a * a + b * b === 41 && a * a + c * c === 52 && b * b + c * c === 61) return a * b * c; },
  'ge-010': () => { const { A, B, C } = place(14, 15, 13); const ox = 7; const oy = (A[0] ** 2 + A[1] ** 2 - 2 * ox * A[0]) / (2 * A[1]); const R = Math.hypot(ox, oy); void B; void C;
    for (let n = 1; n < 100; n++) { const m = Math.round(R * n); if (Math.abs(m / n - R) < 1e-9 && gcd(m, n) === 1) return m + n; } },
  'ge-011': () => { let c = 0; for (let x = 1; x < 20; x++) for (let y = 1; y < 15; y++) if (15 * x + 20 * y < 300) c++; return c; },
  'ge-012': () => { const h = Math.sqrt(25 - (3 * Math.SQRT2) ** 2); return (36 * h) / 3; },
};
