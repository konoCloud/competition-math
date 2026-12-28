// Geometry checks rebuild each figure with coordinates and measure it.
import { gcd, close } from './_lib.mjs';

const dist = (p, q) => Math.hypot(...p.map((v, i) => v - q[i]));
const shoelace = (pts) => Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % pts.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// Triangle with sides a = BC, b = CA, c = AB placed as B=(0,0), C=(a,0).
const place = (a, b, c) => { const x = (c * c - b * b + a * a) / (2 * a); return { A: [x, Math.sqrt(c * c - x * x)], B: [0, 0], C: [a, 0] }; };

// Intersection of line PQ with line RS.
const meet = (P, Q, R, S) => {
  const d = (Q[0] - P[0]) * (S[1] - R[1]) - (Q[1] - P[1]) * (S[0] - R[0]);
  const t = ((R[0] - P[0]) * (S[1] - R[1]) - (R[1] - P[1]) * (S[0] - R[0])) / d;
  return [P[0] + t * (Q[0] - P[0]), P[1] + t * (Q[1] - P[1])];
};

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
  'ge-027': () => { const { A, B, C } = place(10, 13, 13); return shoelace([A, B, C]); },
  'ge-028': () => { const h = 6; const P = [0, 0], A = [-4, 0], B = [9, 0], C = [0, h]; void P;
    const dot = (A[0] - C[0]) * (B[0] - C[0]) + (A[1] - C[1]) * (B[1] - C[1]); return Math.abs(dot) < 1e-9 ? shoelace([A, B, C]) : NaN; },
  'ge-029': () => { const { A, B, C } = place(7, 8, 9); const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    return 4 * (dist(A, mid(B, C)) ** 2 + dist(B, mid(C, A)) ** 2 + dist(C, mid(A, B)) ** 2); },
  'ge-030': () => shoelace([[5, 0], [0, 5], [-5, 0], [0, -5]]),
  'ge-031': () => { const h = Math.sqrt(100 - 36); return shoelace([[0, 0], [20, 0], [14, h], [6, h]]); },
  'ge-032': () => { const A = [0, 0], B = [20, 0], C = [5, 12]; const lerp = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const D = lerp(B, C, 1 / 3), E = lerp(C, A, 1 / 3), F = lerp(A, B, 1 / 3); return (shoelace([D, E, F]) * 120) / shoelace([A, B, C]); },
  'ge-033': () => Math.sqrt(169 - 144),
  'ge-034': () => { // arcs AB, BC, CD, DA = 70, 80, 60, 150 degrees give angle A = 70 and angle B = 105; measure angle D
    const deg = Math.PI / 180, at = (t) => [Math.cos(t * deg), Math.sin(t * deg)];
    const A = at(0), B = at(70), C = at(150), D = at(210);
    const ang = (P, Q, R) => Math.acos(((Q[0] - P[0]) * (R[0] - P[0]) + (Q[1] - P[1]) * (R[1] - P[1])) / (dist(P, Q) * dist(P, R))) / deg;
    if (!close(ang(A, B, D), 70) || !close(ang(B, A, C), 105)) return NaN; return ang(D, A, C); },
  'ge-035': () => { const A = [0, 0], B = [20, 0], C = [0, 21]; const a = dist(B, C), b = dist(A, C), c = dist(A, B);
    const I = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)]; const O = [10, 10.5]; return 4 * dist(I, O) ** 2; },
  'ge-036': () => { let c = 0; for (let x = 0; x <= 84; x++) if ((60 * x) % 84 === 0) c++; return c; },
  'ge-037': () => 2 * shoelace([[0, 0], [10, 2], [7, 9], [1, 6]]),
  'ge-038': () => { let lo = 0, hi = Math.PI / 4; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; Math.sin(m) + Math.cos(m) < 7 / 5 ? (lo = m) : (hi = m); } return Math.tan(lo) + 1 / Math.tan(lo); },
  'ge-039': () => { const xs = []; for (let x = 0.5; x < 20; x += 0.5) { const B = [x, 0], C = [8 * Math.cos(Math.PI / 3), 8 * Math.sin(Math.PI / 3)]; if (close(dist(B, C), 7)) xs.push(x); } return xs.reduce((a, b) => a * b, 1); },
  'ge-040': () => { const s = 6; const V = [[0, 0, 0], [s, 0, 0], [s / 2, (s * Math.sqrt(3)) / 2, 0]]; const cx = s / 2, cy = (s * Math.sqrt(3)) / 6; const h = Math.sqrt(s * s - (cx * cx + cy * cy));
    const area = shoelace(V.map((p) => [p[0], p[1]])); return (area * h) / 3; },
  'ge-041': () => { // shortest of all two-face unfoldings, checked against a fine search over the edge crossing point
    const [a, b, c] = [3, 4, 5]; let best = Infinity;
    for (const [p, q, r] of [[a, b, c], [a, c, b], [b, c, a]]) for (let t = 0; t <= r; t += 0.0005) best = Math.min(best, Math.hypot(p, t) + Math.hypot(q, r - t));
    return Math.round(best ** 2 * 1000) / 1000; },
  'ge-042': () => { const A = [1, 7], B = [0, 0], C = [9, 0]; const D = [6, 0], E = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]; const P = meet(A, D, B, E); return dist(A, P) / dist(P, D); },
  'ge-043': () => { // find F on AB so that CF passes through the intersection of AD and BE
    const A = [2, 9], B = [0, 0], C = [12, 0]; const D = [8, 0]; const E = [C[0] + (A[0] - C[0]) * 0.75, C[1] + (A[1] - C[1]) * 0.75];
    const P = meet(A, D, B, E); const F = meet(C, P, A, B); return dist(A, F) / dist(F, B); },
  'ge-044': () => { const A = [3, 12], B = [0, 0], C = [20, 0]; const k = 120 / shoelace([A, B, C]); const D = [20 / 3, 0], E = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
    const P = meet(A, D, B, E); return Math.round(shoelace([A, P, B]) * k * 1e6) / 1e6; },
  'ge-045': () => { const A = [0, 0], B = [150, 0], C = [40, 90]; const D = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2], E = [A[0] + (C[0] - A[0]) * (2 / 3), A[1] + (C[1] - A[1]) * (2 / 3)];
    const F = meet(D, E, A, B); return Math.round(dist(B, F) * 1e6) / 1e6; },
  'ge-046': () => { const A = [2, 8], B = [0, 0], C = [10, 0]; const D = [5, 0], E = [A[0] + (C[0] - A[0]) / 3, A[1] + (C[1] - A[1]) / 3]; const P = meet(A, D, B, E); return dist(A, P) / dist(P, D); },
  'ge-047': () => { const A = [2, 9], B = [0, 0], C = [11, 0]; const F = [A[0] + (B[0] - A[0]) / 4, A[1] + (B[1] - A[1]) / 4], E = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
    const P = meet(B, E, C, F); const r = dist(C, P) / dist(P, F); for (let n = 1; n < 50; n++) { const m = Math.round(r * n); if (Math.abs(m / n - r) < 1e-9 && gcd(m, n) === 1) return m + n; } },
  'ge-048': () => { const A = [0, 0], B = [20, 0], C = [0, 21]; const H = meet(B, C, A, [A[0] + 21, A[1] + 20]); return dist(A, H); },
  'ge-049': () => shoelace([[0, 0], [8, 2], [3, 7]]),
  'ge-050': () => { const P = [-8, 0], t = Math.acos(-0.8); /* find center (0, d) with distance 10 to (-8,0) */ let best = 0; for (let d = 0; d <= 10; d += 1e-5) if (Math.abs(Math.hypot(8, d) - 10) < Math.abs(Math.hypot(8, best) - 10)) best = d; return Math.round(best * 1e4) / 1e4; },
  'ge-051': () => { const M = [(-3 + 7) / 2, (5 - 1) / 2]; return dist([0, 0], M); },
  'ge-052': () => { const s = Math.sqrt(150 / 6); return dist([0, 0, 0], [s, s, s]); },
  'ge-053': () => { const { A, B, C } = place(13, 8, 7); return shoelace([A, B, C]); },
  'ge-054': () => { const n = [-0.2, Math.sqrt(1 - 0.04)]; const O1 = [0, 0], O2 = [10, 0]; const c = -5; if (Math.abs(n[0] * O2[0] + n[1] * O2[1] - c - 3) > 1e-9) throw new Error('not tangent'); const P1 = O1.map((v, i) => v - 5 * n[i]), P2 = O2.map((v, i) => v - 3 * n[i]); return dist(P1, P2); },
  'ge-055': () => { const A = [0, 0], B = [14, 0], C = [5, 12]; const perp = (P, Q, R) => [P[0] - (R[1] - Q[1]), P[1] + (R[0] - Q[0])]; const H = meet(C, perp(C, A, B), A, perp(A, B, C)); return dist(C, H); },
  'ge-056': () => { const A = [1, 7], B = [0, 0], C = [9, 0]; const k = 120 / shoelace([A, B, C]); const D = [3, 0], F = A.map((v, i) => v + (C[i] - v) / 4), E = A.map((v, i) => (v + D[i]) / 2); return shoelace([D, E, F]) * k; },
  'ge-057': () => { let m = 0; for (let t = 0; t <= Math.PI; t += 0.001) { const P = [3, 0, 0], Q = [3 * Math.cos(t), 3 * Math.sin(t), 8]; m = Math.max(m, dist(P, Q)); } return Math.round(m * 1e6) / 1e6; },
  'ge-058': () => { const A = [2, 9], B = [0, 0], C = [10, 0]; const D = [6, 0], E = A.map((v, i) => v + (C[i] - v) / 3); const P = meet(A, D, B, E); return dist(A, P) / dist(P, D); },
  'ge-059': () => { const { A, B, C } = place(14, 15, 13); const [a, b, c] = [14, 15, 13]; const I = [0, 1].map((i) => (a * A[i] + b * B[i] + c * C[i]) / (a + b + c)); const O = meet([7, 0], [7, 1], A.map((v, i) => (v + B[i]) / 2), [(A[0] + B[0]) / 2 - A[1], (A[1] + B[1]) / 2 + A[0]]); if (!close(dist(O, A), dist(O, C))) throw new Error('bad center'); return dist(O, I); },
  'ge-060': () => { let c = 0; for (let x = 1; x < 30; x++) for (let y = 1; y < 40; y++) if (40 * x + 30 * y < 1200) c++; return c; },
  'ge-061': () => { const { A, B, C } = place(20, 18, 12); const D = B.map((v, i) => v + (C[i] - v) * 0.4); if (!close(dist(B, D) / dist(D, C), 12 / 18)) throw new Error('bad split'); return Math.round(dist(A, D) ** 2 * 1e6) / 1e6; },
  'ge-062': () => { const corner = [6, 6, 0]; const h = Math.sqrt(121 - dist([0, 0, 0], corner) ** 2); return Math.round((144 * h) / 3 * 1e6) / 1e6; },
  'ge-063': () => { const R = 32.5, ang = (s) => 2 * Math.asin(s / (2 * R)); const sides = [25, 39, 52, 60]; const total = sides.reduce((s, x) => s + ang(x), 0); if (!close(total, 2 * Math.PI)) throw new Error('does not close up'); let t = 0; const pts = sides.map((s) => { const p = [R * Math.cos(t), R * Math.sin(t)]; t += ang(s); return p; }); return Math.round(dist(pts[0], pts[2]) * 1e6) / 1e6; },
  'ge-064': () => { const s = 6; return shoelace([[0, 0], [s, 0], [s / 2, (s * Math.sqrt(3)) / 2]]); },
  'ge-065': () => { const A = [3, 8], B = [0, 0], C = [11, 0]; const k = 16 / dist(B, C); const D = A.map((v, i) => v + (B[i] - v) * 3 / 8), E = A.map((v, i) => v + (C[i] - v) * 3 / 8); return dist(D, E) * k; },
  'ge-066': () => { const C = [0, 0], A = [0, 5], B = [12, 0]; const D = meet(A, B, C, [1, 1]); return Math.min(dist(A, D), dist(D, B)); },
  'ge-067': () => { const { A, B, C } = place(14, 15, 13); const M = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2]; return Math.round(dist(A, M) ** 2 * 1e6) / 1e6; },
  'ge-068': () => shoelace([[0, 0], [10, 5], [5, 10]]),
  'ge-069': () => { const A = [0, 0], B = [8, 0], C = [8, 6], D = [0, 6]; const vals = [[1, 1], [3, 2.2], [7.5, 5.9]].map((P) => shoelace([P, A, B]) + shoelace([P, C, D])); if (!vals.every((v) => close(v, vals[0]))) throw new Error('depends on P'); return vals[0]; },
  'ge-070': () => { const A = [2, 7], B = [0, 0], C = [10, 0]; const k = 90 / shoelace([A, B, C]); const D = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], E = [20 / 3, 0]; return shoelace([D, B, E]) * k; },
  'ge-071': () => shoelace([[0, 0], [4, 0], [7, 3], [5, 8], [1, 8], [-2, 3]]),
  'ge-072': () => { // tangent point: T on the circle with OT perpendicular to TP
    let best = null; for (let t = 0; t < Math.PI; t += 1e-6) { const T = [5 * Math.cos(t), 5 * Math.sin(t)]; const dotp = T[0] * (13 - T[0]) + T[1] * (0 - T[1]); if (!best || Math.abs(dotp) < best.e) best = { e: Math.abs(dotp), T }; } return Math.round(dist(best.T, [13, 0]) * 1e4) / 1e4; },
  'ge-073': () => 9 * (80 * Math.PI / 180),
  'ge-074': () => { // find r: circle at (r, r) tangent to circle center (5,5) radius 5
    let lo = 0, hi = 5; for (let k = 0; k < 100; k++) { const r = (lo + hi) / 2; dist([r, r], [5, 5]) > 5 + r ? (lo = r) : (hi = r); } return lo; },
  'ge-075': () => { const A = [-2, 0], B = [6, 0], C = [0, 3], D = [0, -4]; const O = meet([2, 0], [2, 1], [0, -0.5], [1, -0.5]); if (!close(dist(O, A), dist(O, C)) || !close(dist(O, D), dist(O, B))) throw new Error('not concyclic'); return Math.round(4 * dist(O, A) ** 2 * 1e6) / 1e6; },
  'ge-076': () => { const P = [1, -1], Q = [5, 2]; if (3 * P[0] - 4 * P[1] !== 7 || 3 * Q[0] - 4 * Q[1] !== 7) throw new Error('bad line'); const m = (Q[1] - P[1]) / (Q[0] - P[0]); return -1 / m; },
  'ge-077': () => { for (let x = -20; x <= 20; x += 0.5) if (close(dist([x, 0], [1, 4]), dist([x, 0], [7, 2]))) return x; },
  'ge-078': () => { const P = [6, 1]; const F = meet([0, 0], [1, 2], P, [P[0] - 2, P[1] + 1]); const R = [2 * F[0] - P[0], 2 * F[1] - P[1]]; return R[0] + R[1]; },
  'ge-079': () => { const O = meet([0, 0], [1, 2], [0, 0], [2, 1]), P = meet([0, 0], [1, 2], [0, 30], [30, 0]), Q = meet([0, 0], [2, 1], [0, 30], [30, 0]); return Math.round(shoelace([O, P, Q]) * 1e6) / 1e6; },
  'ge-080': () => { const t = Math.asin(5 / 13); return Math.tan(t); },
  'ge-081': () => { const C = [0, 0], B = [7, 0], A = [8 * Math.cos(Math.PI / 3), 8 * Math.sin(Math.PI / 3)]; return dist(A, B); },
  'ge-082': () => Math.cos(Math.PI / 12) * Math.cos((5 * Math.PI) / 12),
  'ge-083': () => { const { A, B, C } = place(7, 8, 5); const O = meet([3.5, 0], [3.5, 1], [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], [(A[0] + B[0]) / 2 - A[1], (A[1] + B[1]) / 2 + A[0]]); return Math.round(3 * dist(O, A) ** 2 * 1e6) / 1e6; },
  'ge-084': () => { let c = 0; for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let z = 0; z < 4; z++) { const faces = [x, y, z].filter((v) => v === 0 || v === 3).length; if (faces === 2) c++; } return c; },
  'ge-085': () => { const h = Math.sqrt(25 - 9); return (Math.PI * 9 * h) / 3; },
  'ge-086': () => { const s = 2; const r = s / 2, R = dist([0, 0, 0], [s, s, s]) / 2; return (R / r) ** 3; },
  'ge-087': () => { // integrate the corner region x, y, z >= 0, x + y + z <= 6 on a grid of cell midpoints, exact for the count of whole cells plus slab formula
    const n = 600, h = 6 / n; let v = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = (i + 0.5) * h, y = (j + 0.5) * h; v += Math.max(0, 6 - x - y) * h * h; } return Math.round(v * 100) / 100; },
  'ge-088': () => { const A = [3, 8], B = [0, 0], C = [12, 0]; const D = [3, 0], F = [1.5, 4]; const P = meet(A, D, C, F); return dist(C, P) / dist(P, F); },
  'ge-089': () => { // build a concurrent configuration: pick D, E with the given ratios, find F from the common point
    const A = [2, 9], B = [0, 0], C = [10, 0]; const D = B.map((v, i) => v + (C[i] - v) * 0.6), E = C.map((v, i) => v + (A[i] - v) * 4 / 7); const P = meet(A, D, B, E); const F = meet(C, P, A, B); return dist(A, F) / dist(F, B); },
  'ge-090': () => { const A = [2, 7], B = [0, 0], C = [9, 0]; const D = A.map((v, i) => v + (B[i] - v) * 2 / 3), E = [4.5, 0]; const F = meet(D, E, A, C); return dist(F, C) / dist(C, A); },
  'ge-091': () => { const A = [3, 8], B = [0, 0], C = [11, 0]; const on = (P, Q, t) => P.map((v, i) => v + (Q[i] - v) * t); const D = on(B, C, 2 / 3), E = on(C, A, 2 / 3), F = on(A, B, 2 / 3); const P = meet(A, D, B, E), Q = meet(B, E, C, F), R = meet(C, F, A, D); return Math.round((shoelace([P, Q, R]) / shoelace([A, B, C])) * 700 * 1e6) / 1e6; },
  'ge-092': () => Math.hypot(9, 12),
  'ge-093': () => { const A = [6, 8], B = [0, 0], C = [12, 0]; if (!close(dist(A, B), 10)) return NaN; return shoelace([A, B, C]); },
  'ge-094': () => { const { A, B, C } = place(15, 12, 8); const u = (P) => P.map((v, i) => (v - A[i]) / dist(P, A)); const ub = u(B), uc = u(C); const D = meet(A, [A[0] + ub[0] + uc[0], A[1] + ub[1] + uc[1]], B, C); return dist(B, D); },
  'ge-095': () => { const inr = (P, Q, R) => (2 * shoelace([P, Q, R])) / (dist(P, Q) + dist(Q, R) + dist(R, P)); const C = [0, 0], A = [15, 0], B = [0, 20]; const t = ((C[0] - A[0]) * (B[0] - A[0]) + (C[1] - A[1]) * (B[1] - A[1])) / dist(A, B) ** 2; const H = [A[0] + t * (B[0] - A[0]), A[1] + t * (B[1] - A[1])]; return inr(A, B, C) + inr(A, C, H) + inr(B, C, H); },
  'ge-096': () => { const { A, B, C } = place(20, 15, 7); const K = shoelace([A, B, C]); return 10 * Math.min(2 * K / 20, 2 * K / 15, 2 * K / 7); },
  'ge-097': () => { // sides from medians: a = (2/3) sqrt(2mb^2 + 2mc^2 - ma^2)
    const [ma, mb, mc] = [9, 12, 15]; const a = (2 / 3) * Math.sqrt(2 * mb ** 2 + 2 * mc ** 2 - ma ** 2), b = (2 / 3) * Math.sqrt(2 * ma ** 2 + 2 * mc ** 2 - mb ** 2), c = (2 / 3) * Math.sqrt(2 * ma ** 2 + 2 * mb ** 2 - mc ** 2);
    const { A, B, C } = place(a, b, c); const mA = dist(A, [(B[0] + C[0]) / 2, 0]); if (!close(mA, 9)) return NaN; return shoelace([A, B, C]); },
  'ge-098': () => shoelace([[0, 0], [10, 0], [8, 5], [2, 5]]),
  'ge-099': () => { const A = [3, 12], B = [0, 0], C = [15, 0]; const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]; return 90 * shoelace([G, B, C]) / shoelace([A, B, C]); },
  'ge-100': () => { const { A, B, C } = place(6, 6, 6); const r = 2 * shoelace([A, B, C]) / 18; return Math.PI * r * r; },
  'ge-101': () => { const { A, B, C } = place(17, 10, 9); return shoelace([A, B, C]); },
  'ge-102': () => { let lo = 0, hi = 7; for (let i = 0; i < 200; i++) { const s = (lo + hi) / 2; if (s / 24 + s / 7 < 1) lo = s; else hi = s; } for (let n = 1; n < 200; n++) { const m = Math.round(lo * n); if (Math.abs(m / n - lo) < 1e-9 && gcd(m, n) === 1) return m + n; } return NaN; },
  'ge-103': () => { const th = Math.PI / 6; const d = (t, L) => [L * Math.cos(t), L * Math.sin(t)]; const P = [d(0, 4), d(th, 7), d(Math.PI, 6), d(Math.PI + th, 9)]; return shoelace(P); },
  'ge-104': () => 2 * Math.PI * Math.sqrt(49),
  'ge-105': () => { const r = 1, A = [r, 0], B = [Math.cos(140 * Math.PI / 180), Math.sin(140 * Math.PI / 180)], C = [Math.cos(250 * Math.PI / 180), Math.sin(250 * Math.PI / 180)]; const u = [A[0] - C[0], A[1] - C[1]], v = [B[0] - C[0], B[1] - C[1]]; return Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180 / Math.PI; },
  'ge-106': () => { const a = Math.acos(6 / 10); const O = [0, 0], P = [10, 0], S = [6 * Math.cos(a), 6 * Math.sin(a)], T = [6 * Math.cos(a), -6 * Math.sin(a)]; if (!close((S[0] - P[0]) * S[0] + (S[1] - P[1]) * S[1], 0)) return NaN; return shoelace([O, S, P, T]); },
  'ge-107': () => { const P = [[0, 0], [8, 0], [0, 6]]; const cx = 4; const cy = 3; const r2 = P.map((p) => (p[0] - cx) ** 2 + (p[1] - cy) ** 2); if (!r2.every((v) => close(v, r2[0]))) return NaN; return r2[0]; },
  'ge-108': () => { const x = (10 ** 2 - 17 ** 2 + 21 ** 2) / 42; return 2 * Math.sqrt(100 - x * x); },
  'ge-109': () => { let best = Infinity; for (let k = 0; k < 3600; k++) { const t = k * Math.PI / 3600; const u = [Math.cos(t), Math.sin(t)]; const b = 5 * u[0]; const disc = b * b - (25 - 169); best = Math.min(best, 2 * Math.sqrt(disc)); } return Math.round(best * 1e6) / 1e6; },
  'ge-110': () => dist([1, 2], [7, 10]),
  'ge-111': () => meet([2, 3], [6, 11], [0, -5], [0, 5])[1],
  'ge-112': () => shoelace([[5, 0], [0, 5], [-5, 0], [0, -5]]),
  'ge-113': () => { let c = 0; for (let x = -5; x <= 5; x++) for (let y = -5; y <= 5; y++) if (x * x + y * y === 25) c++; return c; },
  'ge-114': () => { const A = [0, 0], B = [12, 0], C = [0, 16]; const a = dist(B, C), b = dist(A, C), c = dist(A, B); const I = [(a * A[0] + b * B[0] + c * C[0]) / (a + b + c), (a * A[1] + b * B[1] + c * C[1]) / (a + b + c)]; const O = [6, 8]; if (!close(dist(O, A), dist(O, B)) || !close(dist(O, A), dist(O, C))) return NaN; return dist(I, O) ** 2; },
  'ge-115': () => { let best = Infinity; for (let k = -20000; k <= 20000; k++) { const x = k / 1000; best = Math.min(best, (x - 10) ** 2 + (2 * x) ** 2); } return Math.round(best * 1e4) / 1e4; },
  'ge-116': () => Math.sin(Math.PI / 6) + Math.cos(Math.PI / 3),
  'ge-117': () => { const t = Math.atan(3 / 4); return Math.sin(t) + Math.cos(t); },
  'ge-118': () => { const { A, B, C } = place(7, 6, 5); const u = [B[0] - A[0], B[1] - A[1]], v = [C[0] - A[0], C[1] - A[1]]; return (u[0] * v[0] + u[1] * v[1]) / (5 * 6); },
  'ge-119': () => { const A = Math.PI / 6, B = Math.PI / 4; const b = 10 * Math.sin(B) / Math.sin(A); return b * b; },
  'ge-120': () => 2 * Array.from({ length: 89 }, (_, i) => Math.sin(((i + 1) * Math.PI) / 180) ** 2).reduce((s, v) => s + v, 0),
  'ge-121': () => 3 * 4 * 5,
  'ge-122': () => (4 / 3) * Math.PI * 27,
  'ge-123': () => Math.hypot(2, 1, 1),
  'ge-124': () => 5 * Math.hypot(5, 12),
  'ge-125': () => Math.abs(3 * 4 * 12) / 6,
  'ge-126': () => { const n = [1 / 3, 1 / 4, 1 / 12]; const h2 = 1 / n.reduce((s, v) => s + v * v, 0); for (let d = 1; d < 100; d++) { const m = Math.round(h2 * d); if (Math.abs(m / d - h2) < 1e-9 && gcd(m, d) === 1) return m + d; } return NaN; },
  'ge-127': () => { const A = [1, 5], B = [0, 0], C = [4, 0]; const D = [3, 0], E = [(A[0] + D[0]) / 2, (A[1] + D[1]) / 2]; const F = meet(B, E, A, C); return dist(A, F) / dist(F, C); },
  'ge-128': () => { const A = [1, 6], B = [0, 0], C = [10, 0]; const D = [4, 0], E = [A[0] + (C[0] - A[0]) / 3, A[1] + (C[1] - A[1]) / 3]; const P = meet(A, D, B, E); const r = dist(A, P) / dist(P, D); for (let n = 1; n < 50; n++) { const m = Math.round(r * n); if (Math.abs(m / n - r) < 1e-9 && gcd(m, n) === 1) return m + n; } return NaN; },
  'ge-129': () => { const A = [2.5, 7], B = [0, 0], C = [10, 0]; const on = (P, Q, t) => P.map((v, i) => v + (Q[i] - v) * t); const D = on(B, C, 0.25), E = on(C, A, 0.25), F = on(A, B, 0.25); const X = meet(A, D, B, E), Y = meet(B, E, C, F), Z = meet(C, F, A, D); return Math.round(260 * shoelace([X, Y, Z]) / shoelace([A, B, C]) * 1e6) / 1e6; },
  'ge-130': () => { const A = [1, 6], B = [0, 0], C = [9, 0]; const D = [6, 0], E = [C[0] + (A[0] - C[0]) * 3 / 4, C[1] + (A[1] - C[1]) * 3 / 4]; const P = meet(A, D, B, E); const F = meet(C, P, A, B); return dist(A, F) / dist(F, B); },
  'ge-131': () => { const A = [1, 5], B = [0, 0], C = [6, 0]; const D = [2, 0], E = [A[0] + (D[0] - A[0]) * 0.75, A[1] + (D[1] - A[1]) * 0.75]; const F = meet(C, E, A, B); return dist(A, F) / dist(F, B); },
};
