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
  'ge-013': () => { const A = [0, 6], B = [8, 0]; return Math.abs(A[0] * B[1] - B[0] * A[1]) / dist(A, B); }, // distance from origin to AB
  'ge-014': () => shoelace([0, 1, 2, 3, 4, 5].map((k) => [4 * Math.cos((Math.PI * k) / 3), 4 * Math.sin((Math.PI * k) / 3)])),
  'ge-015': () => { const B = [0, 0], C = [10, 0], A = [3, 12]; const D = [4, 0], E = [(A[0] + D[0]) / 2, (A[1] + D[1]) / 2]; return shoelace([B, E, D]) * (60 / shoelace([A, B, C])); },
  'ge-016': () => { const { A, B, C } = place(10, 17, 21); const K = shoelace([A, B, C]); const h = Math.max(2 * K / 10, 2 * K / 17, 2 * K / 21);
    for (let n = 1; n < 100; n++) { const m = Math.round(h * n); if (Math.abs(m / n - h) < 1e-9 && gcd(m, n) === 1) return m + n; } },
  'ge-017': () => { // circle centered (0, k) radius R through A=(4,0), B=(16,0); P = origin
    const cx = 10, R = 7, cy = Math.sqrt(R * R - 36); const d = Math.hypot(cx, cy); return Math.sqrt(d * d - R * R); },
  'ge-018': () => { // center on hypotenuse from (20,0) to (0,21), equidistant from both axes: x = y
    const t = 20 * 21 / 41; const r = t; const n = 41, m = Math.round(r * n); return gcd(m, n) === 1 && Math.abs(21 * t + 20 * t - 420) < 1e-9 ? m + n : NaN; },
  'ge-019': () => Math.abs(3 * 3 + 4 * 4 - 50) / 5,
  'ge-020': () => { let inside = 0; const N = 2000; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = -5 + (20 * (i + 0.5)) / N, y = -15 + (20 * (j + 0.5)) / N; if (x * x + y * y - 10 * x + 6 * y + 9 < 0) inside++; } return Math.round((inside * 400) / (N * N) / Math.PI) * Math.PI; },
  'ge-021': () => (6 * Math.SQRT2 * Math.sin(Math.PI / 3)) / Math.sin(Math.PI / 4),
  'ge-022': () => Math.sin(2 * Math.acos(3 / 5)),
  'ge-023': () => Math.round((0.5 * 7 * 8 * Math.sin((2 * Math.PI) / 3)) ** 2),
  'ge-024': () => Math.sqrt(150 / 6) ** 3,
  'ge-025': () => { // largest circle in triangle (-6,0),(6,0),(0,8) centered on axis touching base: r with distance to side = r
    const side = (r) => Math.abs(8 * 6 - 6 * r - 0) / 10; // distance from (0,r) to line 8x + 6y = 48 ... uses x=0
    let lo = 0, hi = 8; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; side(m) > m ? (lo = m) : (hi = m); } return Math.round((4 / 3) * lo ** 3 * 1e6) / 1e6; },
  'ge-026': () => Math.hypot(3, 4, 12),
};
