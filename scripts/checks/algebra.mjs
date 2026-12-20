import { range, close } from './_lib.mjs';

// Real roots of a polynomial (coefficients from highest degree) by scanning and bisection.
const realRoots = (coeffs, lo = -100, hi = 100, steps = 200000) => {
  const P = (x) => coeffs.reduce((a, c) => a * x + c, 0);
  const roots = [];
  let px = lo, pv = P(lo);
  for (let i = 1; i <= steps; i++) {
    const x = lo + ((hi - lo) * i) / steps, v = P(x);
    if (pv === 0) roots.push(px);
    else if (pv * v < 0) { let a = px, b = x; for (let k = 0; k < 80; k++) { const m = (a + b) / 2; (P(a) * P(m) <= 0) ? (b = m) : (a = m); } roots.push((a + b) / 2); }
    px = x; pv = v;
  }
  return roots;
};

// Minimal complex arithmetic for the complex-number and roots-of-unity problems.
const cx = (re, im = 0) => ({ re, im });
const cadd = (a, b) => cx(a.re + b.re, a.im + b.im);
const cmul = (a, b) => cx(a.re * b.re - a.im * b.im, a.re * b.im + a.im * b.re);
const cpow = (a, n) => { let r = cx(1); for (let k = 0; k < n; k++) r = cmul(r, a); return r; };
const cabs = (a) => Math.hypot(a.re, a.im);
const unit = (k, n) => cx(Math.cos((2 * Math.PI * k) / n), Math.sin((2 * Math.PI * k) / n));
const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };

export default {
  'al-001': () => { const [x, y] = realRoots([1, -7, 10]); return x ** 3 + y ** 3; },
  'al-002': () => { const [r, s] = realRoots([1, -5, 3]); return r * r + s * s; },
  'al-003': () => { const d = (39 - 11) / 7, a1 = 11 - 2 * d; return range(1, 20).reduce((t, n) => t + a1 + (n - 1) * d, 0); },
  'al-004': () => range(1, 48).reduce((t, k) => t + 1 / (Math.sqrt(k) + Math.sqrt(k + 1)), 0),
  'al-005': () => { const f = (x) => Math.log2(x) + Math.log(x) / Math.log(4) + Math.log(x) / Math.log(8) - 11; let a = 1, b = 1e6; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; f(m) > 0 ? (b = m) : (a = m); } return a; },
  'al-006': () => { let best = Infinity; for (let x = 0.001; x < 20; x += 0.0001) best = Math.min(best, x * x + 16 / x); return Math.round(best * 1e4) / 1e4; },
  // x^4 - 6x^3 + 7x^2 + 6x - 8 is (x^2-3x)^2 - 2(x^2-3x) - 8 expanded.
  'al-007': () => realRoots([1, -6, 7, 6, -8]).reduce((a, b) => a + b, 0),
  'al-008': () => realRoots([1, -8, 14, -5]).reduce((p, r) => p * (r * r + 1), 1),
  'al-009': () => { const f = (x) => 2 / x - x; if (!close(f(7) + 2 * f(1 / 7), 21)) return NaN; return 10 * f(0.1); },
  'al-010': () => { let p = 1; for (let n = 2; ; n++) { p *= 1 - 1 / (n * n); if (p < 0.51) return n; } },
  'al-011': () => { // remainder ax+b through (1,5) and (3,17)
    const a = (17 - 5) / 2, b = 5 - a; return 100 * a + b; },
  'al-012': () => (6n ** 30n).toString().length,
  'al-013': () => 2027 ** 2 - 2023 ** 2,
  'al-014': () => { const [x] = realRoots([1, -5, 1]); return x ** 3 + 1 / x ** 3; },
  'al-015': () => range(-100, 100).filter((b) => { const d = b * b - 96; if (d < 0) return false; const q = Math.round(Math.sqrt(d)); return q * q === d && (b + q) % 2 === 0; }).length,
  'al-016': () => realRoots([1, -4, 1]).reduce((t, r) => t + r ** 4, 0),
  'al-017': () => realRoots([1, -6, 5, -1]).reduce((t, r) => t + 1 / r ** 2, 0),
  'al-018': () => { const r = 1 - 3 / 12; let s = 0; for (let k = 0; k < 2000; k++) s += (3 * r ** k) ** 2; return s; },
  'al-019': () => { const S = (n) => 3 * n * n + 5 * n; return S(100) - S(99); },
  'al-020': () => range(2, 63).reduce((p, k) => p * (Math.log(k + 1) / Math.log(k)), 1),
  'al-021': () => { let best = 0; for (let a = 0.001; a < 20; a += 0.001) best = Math.max(best, a * (20 - a)); return Math.round(best); },
  'al-022': () => { let best = 0; for (let y = 0.0005; y < 6; y += 0.0005) best = Math.max(best, (12 - 2 * y) * y); return Math.round(best * 1000) / 1000; },
  'al-023': () => { let best = Infinity; for (let x = -10; x < 20; x += 0.001) best = Math.min(best, (x - 1) ** 2 + (x - 3) ** 2 + (x - 8) ** 2); return Math.round(best * 1000) / 1000; },
  'al-024': () => { let best = Infinity; for (let b = 0.05; b < 5; b += 0.01) for (let c = 0.05; c < 5; c += 0.01) best = Math.min(best, (1 + b + c) * (1 + 4 / b + 9 / c)); return Math.round(best * 100) / 100; },
  'al-025': () => { // expand (x^2 - 3x + 1)^5 and add even-power coefficients
    let p = [1]; const q = [1, -3, 1]; // constant term first
    for (let k = 0; k < 5; k++) { const r = Array(p.length + 2).fill(0); p.forEach((a, i) => q.forEach((b, j) => (r[i + j] += a * b))); p = r; }
    return p.filter((_, i) => i % 2 === 0).reduce((a, b) => a + b, 0);
  },
  'al-026': () => { let c = 0; for (let a = 1; a < 40; a++) for (let b = 1; b < a; b++) if (a * a - b * b === 33) c++; return c; },
  'al-027': () => { const [x, y] = realRoots([1, -5, 4]); if (!close(x * x + y * y, 17)) return NaN; return x ** 4 + y ** 4; },
  'al-028': () => { const [u, v] = realRoots([1, -7, 11]); const r = u - 1, s = v - 1; return -(r + s) + r * s; },
  'al-029': () => { // sum of squares of all complex roots = trace of companion matrix squared
    const c = [-10, 3, -7, 2]; const M = [[-c[0], -c[1], -c[2], -c[3]], [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]];
    let t = 0; for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) t += M[i][k] * M[k][i]; return t; },
  'al-030': () => range(1, 100).reduce((s, k) => s + (k % 2 ? k : -k), 0),
  'al-031': () => { const r = Math.cbrt(96 / 12), a = 12 / r ** 2; return range(0, 7).reduce((s, k) => s + a * r ** k, 0); },
  'al-032': () => { // exact fractions with BigInt
    let num = 0n, den = 1n; for (let k = 1n; k <= 8n; k++) { const d = k * (k + 1n) * (k + 2n); num = num * d + den; den = den * d; }
    const g = (a, b) => (b ? g(b, a % b) : a); const G = g(num, den); return Number(num / G + den / G); },
  'al-033': () => Math.log2(3) * (Math.log(4) / Math.log(3)) * (Math.log(8) / Math.log(4)),
  'al-034': () => range(7, 100).find((x) => close(Math.log(x * (x - 6)) / Math.log(3), 3)),
  'al-035': () => (5n ** 100n).toString().length,
  'al-036': () => { let best = Infinity; for (let b = 0.01; b < 20; b += 0.0001) best = Math.min(best, 16 / b + 4 * b); return Math.round(best * 1000) / 1000; },
  'al-037': () => { let best = 0; for (let y = 0.05; y < 12; y += 0.02) for (let z = 0.05; z < 6; z += 0.01) { const x = 24 - 2 * y - 4 * z; if (x > 0) best = Math.max(best, x * y * z); } return Math.round(best); },
  'al-038': () => { const P = (x) => (x - 1) * (x - 2) * (x - 3) + x; if (![1, 2, 3].every((k) => P(k) === k)) return NaN; return P(4); },
  'al-039': () => { // solve the 2x2 linear system for f(10), f(-9) directly
    const x = 10; const a = x * x, b = (1 - x) ** 2; // f(x) + 2f(1-x) = a ; f(1-x) + 2f(x) = b
    const fx = (2 * b - a) / 3; return 3 * fx; },
  'al-040': () => { // polynomial long division by x^2 - 1 on coefficient arrays (highest power first)
    const p = Array(2027).fill(0); p[0] = 1; p[2026 - 13] = 1; p[2026] = 1;
    for (let i = 0; i < p.length - 2; i++) { const c = p[i]; if (c) { p[i] = 0; p[i + 2] += c; } }
    return p[p.length - 2] + p[p.length - 1]; },
  'al-041': () => cabs(cmul(cx(3, 4), cx(5, -12))),
  'al-042': () => cpow(cx(1, 1), 20).re,
  'al-043': () => { for (let a = -20; a <= 20; a++) for (let b = -20; b <= 20; b++) if (3 * a === 9 && -b === -4) return Math.hypot(a, b); },
  'al-044': () => { // count k/N points on the unit circle (fine grid of angles that includes all candidates) with z^12 real
    const N = 24 * 50; let c = 0; for (let k = 0; k < N; k++) { const z = cpow(unit(k, N), 12); if (Math.abs(z.im) < 1e-9) c++; } return c; },
  'al-045': () => { const pts = range(0, 5).map((k) => { const z = cmul(cx(2), unit(k, 6)); if (!(Math.abs(cpow(z, 6).re - 64) < 1e-6)) throw new Error('not a root'); return [z.re, z.im]; });
    const A = Math.abs(pts.reduce((s, p, i) => { const q = pts[(i + 1) % 6]; return s + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2; return Math.round(A * A * 1e6) / 1e6; },
  'al-046': () => Math.round(cpow(cx(1, Math.sqrt(3)), 9).re),
  'al-047': () => { const w = unit(1, 3); return Math.round(cmul(cadd(cx(1), w), cadd(cx(1), cmul(w, w))).re * 1e9) / 1e9; },
  'al-048': () => [0, 3, 6, 9, 12].reduce((s, k) => s + binom(12, k), 0) % 1000,
  'al-049': () => Math.round(range(1, 6).reduce((p, k) => cmul(p, cadd(cx(2), cmul(cx(-1), unit(k, 7)))), cx(1)).re),
  'al-050': () => range(1, 100).filter((n) => { const w = unit(1, 3); const v = cadd(cadd(cpow(w, 2 * n), cpow(w, n)), cx(1)); return cabs(v) < 1e-9; }).length,
  'al-051': () => Math.round(range(0, 7).reduce((s, k) => s + cabs(cadd(cx(1), cmul(cx(-1), unit(k, 8)))) ** 2, 0) * 1e9) / 1e9,
  'al-052': () => range(0, 511).filter((m) => range(0, 8).reduce((s, i) => s + ((m >> i) & 1 ? i + 1 : 0), 0) % 3 === 0).length,
  'al-053': () => { const [x, y] = realRoots([1, -7, 10]); return Math.round(x ** 3 + y ** 3); },
  'al-054': () => { for (let k = -100; k <= 100; k++) { const r = realRoots([1, -9, k]); if (r.length === 2 && r.some((a) => r.some((b) => b !== 0 && close(a, 2 * b)))) return k; } },
  'al-055': () => { for (let a = -100; a <= 100; a++) for (let d = -20; d <= 20; d++) if (a + 2 * d === 11 && a + 9 * d === 39) return a + 19 * d; },
  'al-056': () => 4 ** (Math.log2(3) + 1),
  'al-057': () => { let m = Infinity; for (let x = 0.001; x < 100; x += 0.001) m = Math.min(m, ((x + 4) * (x + 9)) / x); return Math.round(m * 1e6) / 1e6; },
  'al-058': () => { // P(x) = x^3 + a x^2 + b x + c; solve the 3x3 system by brute force over small integers
    for (let a = -20; a <= 20; a++) for (let b = -40; b <= 40; b++) for (let c = -40; c <= 40; c++) { const P = (x) => x ** 3 + a * x * x + b * x + c; if (P(1) === 1 && P(2) === 2 && P(3) === 3) return P(4); } },
  'al-059': () => Math.round(realRoots([1, -5, 3]).reduce((s, r) => s + r ** 4, 0) * 1e6) / 1e6,
  'al-060': () => range(1, 20).reduce((s, k) => s + 1 / (k * (k + 1) * (k + 2)), 0),
  'al-061': () => { for (let x = 1; x <= 1024; x++) if (close(Math.log2(x) + Math.log(x) / Math.log(4) + Math.log(x) / Math.log(8), 11)) return x; },
  'al-062': () => { const z = cx(0.5, Math.sqrt(3) / 2); if (cabs(cadd(cadd(cmul(z, z), cx(-z.re, -z.im)), cx(1))) > 1e-12) throw new Error('not a root'); const p = cpow(z, 2026); return Math.round((p.re + p.re) * 1e9) / 1e9; },
  'al-063': () => { let m = 0; for (let x = 0; x <= 3; x += 1e-5) m = Math.max(m, x * x * (3 - x)); return Math.round(m * 1e6) / 1e6; },
  'al-064': () => { let poly = [cx(1)]; for (const r of [cx(1, 1), cx(1, -1), cx(2, -1), cx(2, 1)]) { const next = [...poly.map((c) => c), cx(0)]; for (let i = 0; i < poly.length; i++) next[i + 1] = cadd(next[i + 1], cmul(cx(-r.re, -r.im), poly[i])); poly = next; } return Math.round(poly.slice(1).reduce((s, c) => s + c.re, 0)); },
  'al-065': () => { const a = [37, 100]; while (a.length < 2026) a.push(a.at(-1) - a.at(-2)); return a.reduce((s, x) => s + x, 0); },
  'al-066': () => { // Durand-Kerner for the three complex roots
    const f = (z) => cadd(cadd(cadd(cpow(z, 3), cmul(cx(-12), cpow(z, 2))), cmul(cx(20), z)), cx(-7));
    let r = [cx(0.4, 0.9), cpow(cx(0.4, 0.9), 2), cpow(cx(0.4, 0.9), 3)];
    const cdiv = (a, b) => { const d = b.re * b.re + b.im * b.im; return cx((a.re * b.re + a.im * b.im) / d, (a.im * b.re - a.re * b.im) / d); };
    for (let it = 0; it < 500; it++) r = r.map((z, i) => { let den = cx(1); r.forEach((w, j) => { if (j !== i) den = cmul(den, cadd(z, cx(-w.re, -w.im))); }); const q = cdiv(f(z), den); return cx(z.re - q.re, z.im - q.im); });
    const s = (a, b) => cadd(a, b); return Math.round(cmul(cmul(s(r[0], r[1]), s(r[1], r[2])), s(r[2], r[0])).re * 1e6) / 1e6; },
  'al-067': () => Math.round(range(0, 6).reduce((p, k) => cmul(p, cadd(unit(k, 7), cx(2))), cx(1)).re),
  'al-068': () => { let c = 0; for (let a = 2; a <= 100; a++) for (let b = 2; b <= 100; b++) { let x = b; while (x % a === 0) x /= a; if (x === 1) c++; } return c; },
};
