import { range, close, gcd, isPrime, mPlusN } from './_lib.mjs';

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
  'al-053': () => { const a = realRoots([2, -6, -20]); return Math.round(a.map((x) => x * (x - 3)).reduce((s, v) => (close(s, v) ? v : NaN))); },
  'al-054': () => { for (let k = -100; k <= 100; k++) { const r = realRoots([1, -9, k]); if (r.length === 2 && r.some((a) => r.some((b) => b !== 0 && close(a, 2 * b)))) return k; } },
  'al-055': () => { for (let a = -50; a <= 50; a++) for (let d = -20; d <= 20; d++) { const S = (n) => range(0, n - 1).reduce((s, k) => s + a + k * d, 0); if (S(10) === 155 && S(20) === 610) return a; } },
  'al-056': () => 4 ** (Math.log2(3) + 1),
  'al-057': () => { let m = Infinity; for (let x = 0.001; x < 100; x += 0.001) m = Math.min(m, ((x + 4) * (x + 9)) / x); return Math.round(m * 1e6) / 1e6; },
  'al-058': () => { let r = new Array(11).fill(0); r[10] = 1; // coefficients by degree; reduce with x^2 = 3x - 2
    for (let k = 10; k >= 2; k--) { const c = r[k]; r[k] = 0; r[k - 1] += 3 * c; r[k - 2] -= 2 * c; } return r[1] * 3 + r[0]; },
  'al-059': () => { const [r, s] = realRoots([1, 3, -5]); return r / s + s / r; },
  'al-060': () => range(1, 20).reduce((s, k) => s + 1 / (k * (k + 1) * (k + 2)), 0),
  'al-061': () => { let sum = 0; const f = (x) => 4 ** x - 6 * 2 ** x + 8; for (let x = -10; x < 10; x += 0.001) { const a = f(x), b = f(x + 0.001); if (a === 0) sum += x; else if (a * b < 0) { let lo = x, hi = x + 0.001; for (let k = 0; k < 60; k++) { const m = (lo + hi) / 2; f(lo) * f(m) <= 0 ? (hi = m) : (lo = m); } sum += lo; } } return Math.round(sum * 1e6) / 1e6; },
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
  'al-067': () => { const w = unit(1, 3); const w2 = cmul(w, w); const a = cadd(cadd(cx(1), cx(-w.re, -w.im)), w2), b = cadd(cadd(cx(1), w), cx(-w2.re, -w2.im)); return Math.round(cadd(cpow(a, 6), cpow(b, 6)).re); },
  'al-068': () => { let c = 0; for (let a = 2; a <= 100; a++) for (let b = 2; b <= 100; b++) { let x = b; while (x % a === 0) x /= a; if (x === 1) c++; } return c; },
  'al-069': () => { for (let x = -50; x <= 50; x += 0.5) { const y = 9 - x; if (x * x - y * y === 45) return x; } },
  'al-070': () => [2, 6, 10].reduce((p, n) => p * (n ** 4 + 4), 1) / [4, 8, 12].reduce((p, n) => p * (n ** 4 + 4), 1),
  'al-071': () => Math.round(realRoots([1, -6, 11, -6], -10, 10, 20001).reduce((s, r) => s + r ** 3, 0)),
  'al-072': () => { const a = realRoots([1, -3, -1]).find((r) => r > 0); return Math.round(a ** 4 + a ** -4); },
  'al-073': () => { const ks = []; for (let k = -50; k <= 50; k++) if (realRoots([1, k, 9]).length === 1) ks.push(k); return ks.reduce((p, k) => p * k, 1); },
  'al-074': () => realRoots([2, -7, 3]).reduce((s, r) => s + 1 / r, 0),
  'al-075': () => { for (let c = -50; c <= 50; c++) { const r = realRoots([1, -10, c]); if (r.length === 2 && close(Math.abs(r[0] - r[1]), 4)) return c; } },
  'al-076': () => { const ms = new Set(); for (let r = 1; r <= 720; r++) if (720 % r === 0) ms.add(r + 720 / r); return ms.size; },
  'al-077': () => range(1, 50).reduce((s, k) => s + 2 * k - 1, 0),
  'al-078': () => { for (let r = 0.5; r <= 10; r += 0.5) if (2 + 2 * r + 2 * r * r === 26) return 2 * r ** 3; },
  'al-079': () => Math.round(range(1, 200).reduce((s, k) => s + k / 2 ** k, 0) * 1e9) / 1e9,
  'al-080': () => { let a = 1; for (let n = 1; n < 30; n++) a += 2 * n; return a; },
  'al-081': () => { for (let x = -10; x <= 10; x++) if (9 ** x === 27 ** (x - 1)) return x; },
  'al-082': () => [16, 27, 64, 81, 256].find((x) => close(Math.log2(Math.log(Math.log(x) / Math.log(4)) / Math.log(3)) + 1, 1)),
  'al-083': () => Math.round(Math.log2(9) * (Math.log(8) / Math.log(3)) * 1e9) / 1e9,
  'al-084': () => range(1, 1000).reduce((s, n) => s + Math.floor(Math.log2(n) + 1e-12), 0) % 1000,
  'al-085': () => { let m = Infinity; for (let x = -20; x <= 20; x += 0.001) m = Math.min(m, x * x - 8 * x + 21); return Math.round(m * 1e5) / 1e5; },
  'al-086': () => { let m = Infinity; for (let a = 1e-4; a < 1; a += 1e-5) m = Math.min(m, 1 / a + 4 / (1 - a)); return Math.round(m * 1e5) / 1e5; },
  'al-087': () => { let m = -Infinity; for (let x = -4; x <= 8; x += 0.01) for (let y = -4; y <= 8; y += 0.01) { const z = 6 - x - y; m = Math.max(m, x * y + y * z + z * x); } return Math.round(m * 1e3) / 1e3; },
  'al-088': () => { let m = -Infinity; for (let t = 0; t < 2 * Math.PI; t += 1e-5) { const x = 7 + 8 * Math.cos(t), y = 3 + 8 * Math.sin(t); if (Math.abs(x * x + y * y - 14 * x - 6 * y - 6) > 1e-6) throw new Error('off circle'); m = Math.max(m, 3 * x + 4 * y); } return Math.round(m * 1e4) / 1e4; },
  'al-089': () => { const f = (x) => 2 * x + 3, g = (x) => x * x - 1; return f(g(3)); },
  'al-090': () => { for (let a = -20; a <= 20; a++) for (let b = -20; b <= 20; b++) for (let c = -20; c <= 20; c++) { const P = (x) => x ** 3 + a * x * x + b * x + c; if (P(1) === 0 && P(2) === 0 && P(0) === 6) return P(3); } },
  'al-091': () => { const f = (t) => { const x = t - 1; return x * x + 3 * x + 5; }; return f(5); },
  'al-092': () => { // Lagrange interpolation through (k, 1/k), evaluated at 0
    const xs = [1, 2, 3, 4]; const v = xs.reduce((s, xi, i) => s + (1 / xi) * xs.reduce((p, xj, j) => (j === i ? p : (p * (0 - xj)) / (xi - xj)), 1), 0);
    for (let d = 1; d < 1000; d++) { const m = Math.round(v * d); if (Math.abs(m / d - v) < 1e-12) return m + d; } },
  'al-093': () => { const a = cx(1, 2), b = cx(1, -2); const d = b.re ** 2 + b.im ** 2; return cmul(a, cx(b.re / d, -b.im / d)).re; },
  'al-094': () => Math.round(range(1, 2026).reduce((s, k) => cadd(s, cpow(cx(0, 1), k % 4)), cx(0)).re),
  'al-095': () => { const found = []; const f = (x, y) => Math.hypot(x * x - y * y - x, 2 * x * y + y);
    for (let x = -2; x <= 2; x += 0.002) for (let y = -2; y <= 2; y += 0.002) if (f(x, y) < 0.01 && !found.some(([a, b]) => Math.hypot(a - x, b - y) < 0.1)) found.push([x, y]);
    return found.length; },
  'al-096': () => Math.round(Math.abs(cadd(cpow(cx(3, 4), 5), cpow(cx(3, -4), 5)).re)),
  'al-097': () => { const w = unit(1, 3); return Math.round(cadd(cadd(cpow(w, 2026), cpow(w, 2027)), cx(1)).re * 1e9) / 1e9; },
  'al-098': () => Math.round(range(1, 9).reduce((p, k) => p * cabs(cadd(cx(1), cmul(cx(-1), unit(k, 10)))), 1) * 1e9) / 1e9,
  'al-099': () => range(0, 23).filter((k) => Math.abs(cpow(unit(k, 24), 6).im) < 1e-9).length,
  'al-100': () => Math.round(range(0, 6).reduce((s, k) => cadd(s, cpow(cadd(cx(1), unit(k, 7)), 7)), cx(0)).re),
  'al-101': () => 99 * 101 + 1,
  'al-102': () => { const d = Math.sqrt(16 - 4), a = (4 + d) / 2, b = (4 - d) / 2; return a ** 4 + b ** 4; },
  'al-103': () => range(1, 300).filter((n) => isPrime(n ** 4 + 4)).length,
  'al-104': () => { const roots = (c) => { const n = c.length - 1; let z = Array.from({ length: n }, (_, k) => [Math.cos(k + 0.4) * 0.9, Math.sin(k + 0.4) * 0.9]); const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; const div = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }; const ev = (x) => c.reduce((acc, k) => { const m = mul(acc, x); return [m[0] + k, m[1]]; }, [0, 0]); for (let it = 0; it < 500; it++) z = z.map((zi, i) => { let d = [1, 0]; z.forEach((zj, j) => { if (j !== i) d = mul(d, [zi[0] - zj[0], zi[1] - zj[1]]); }); const q = div(ev(zi), d); return [zi[0] - q[0], zi[1] - q[1]]; }); return { z, mul }; }; const { z, mul } = roots([1, -3, 2, 2 / 3]); const pw = (x, k) => { let r = [1, 0]; for (let i = 0; i < k; i++) r = mul(r, x); return r; }; const s = (k) => z.reduce((a, x) => a + pw(x, k)[0], 0); if (!close(s(1), 3) || !close(s(2), 5) || !close(s(3), 7)) throw new Error('bad'); return Math.round(s(4) * 1e6) / 1e6; },
  'al-105': () => { const xy = (1000 - 400) / 30; const d = Math.sqrt(100 - 4 * xy), x = (10 + d) / 2, y = (10 - d) / 2; if (!close(x ** 3 + y ** 3, 400)) throw new Error('bad'); return x * x + y * y; },
  'al-106': () => { const d = Math.sqrt(144 - 60); return (12 + d) / 6 + (12 - d) / 6; },
  'al-107': () => { const r = 2 + Math.sqrt(3), s = 2 - Math.sqrt(3); return -(r + s) + r * s; },
  'al-108': () => { const d = Math.sqrt(5), r = (3 + d) / 2, s = (3 - d) / 2; return r ** 5 + s ** 5; },
  'al-109': () => range(-100, 100).find((k) => { const f = (x) => x ** 3 - 7 * x * x + k * x - 8; const roots = range(1, 8).filter((x) => f(x) === 0); return roots.length === 3 && roots[1] * roots[1] === roots[0] * roots[2]; }),
  'al-110': () => range(1, 1000).filter((m) => { const d = m * m - 16 * m; if (d < 0) return false; const q = Math.round(Math.sqrt(d)); return q * q === d && (m + q) % 2 === 0; }).reduce((a, b) => a + b, 0),
  'al-111': () => range(1, 100).find((n) => 7 + 4 * (n - 1) === 107),
  'al-112': () => range(1, 49).reduce((s, k) => s + 1 / (k * (k + 1)), 0),
  'al-113': () => range(1, 20).reduce((s, k) => s + k * k, 0),
  'al-114': () => { let num = 2, den = 1; for (let i = 1; i < 100; i++) { [num, den] = [num, num + den]; const g = gcd(num, den); num /= g; den /= g; } return num + den; },
  'al-115': () => { let s = 0; for (let n = 1; n < 200; n++) s += (n * n) / 2 ** n; return Math.round(s * 1e9) / 1e9; },
  'al-116': () => Math.log(81) / Math.log(3) + Math.log2(1 / 8),
  'al-117': () => (Math.log(5) / Math.log(3)) * (Math.log(27) / Math.log(5)),
  'al-118': () => { let lo = 1.000001, hi = 10; const f = (x) => Math.log2(x + 1) + Math.log2(x - 1) - 3; for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (f(mid) < 0) lo = mid; else hi = mid; } return lo; },
  'al-119': () => range(1, 999).filter((n) => Math.floor(Math.log2(n) + 1e-12) % 2 === 0).length,
  'al-120': () => { for (let x = 2; x < 81; x++) { if (81 % x) continue; const y = 81 / x; if (y <= 1) continue; const t = Math.log(y) / Math.log(x); if (close(t + 1 / t, 10 / 3)) return x + y; } },
  'al-121': () => { let m = Infinity; for (let x = -10; x <= 10; x += 0.001) m = Math.min(m, x * x - 6 * x + 14); return Math.round(m * 1e4) / 1e4; },
  'al-122': () => { let m = 0; for (let x = 0.0005; x < 12; x += 0.0005) m = Math.max(m, (x * (24 - 2 * x)) / 3); return Math.round(m * 1e4) / 1e4; },
  'al-123': () => { let m = Infinity; for (let b = 0; b <= 4; b += 0.01) for (let c = 0; c <= 5; c += 0.01) { const a = 14 - 2 * b - 3 * c; m = Math.min(m, a * a + b * b + c * c); } return Math.round(m * 100) / 100; },
  'al-124': () => { let m = 0; for (let x = 0; x <= 4; x += 0.00001) m = Math.max(m, x ** 3 * (4 - x)); return Math.round(m * 1000) / 1000; },
  'al-125': () => { let m = 0; for (let t = 0; t < 2 * Math.PI; t += 1e-5) { const x = 4 * Math.cos(t), y = 2 * Math.sin(t); m = Math.max(m, (x + 2 * Math.sqrt(3) * y) ** 2); } return Math.round(m * 1000) / 1000; },
  'al-126': () => { const f = (x) => 3 * x - 2; return f(f(2)); },
  'al-127': () => (-1) ** 5 - 3 * -1 + 7,
  'al-128': () => { for (let b = -20; b <= 20; b++) for (let c = -20; c <= 20; c++) if (1 + b + c === 3 && 4 + 2 * b + c === 8) return 9 + 3 * b + c; },
  'al-129': () => { const P = (x) => (x - 1) * (x - 2) * (x - 3) * (x - 4) + 2 * x; if (![1, 2, 3, 4].every((k) => P(k) === 2 * k)) throw new Error('bad'); return P(6); },
  'al-130': () => { const roots = (c) => { const n = c.length - 1; let z = Array.from({ length: n }, (_, k) => [Math.cos(k + 0.4) * 0.9, Math.sin(k + 0.4) * 0.9]); const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]]; const div = (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }; const ev = (x) => c.reduce((acc, k) => { const m = mul(acc, x); return [m[0] + k, m[1]]; }, [0, 0]); for (let it = 0; it < 500; it++) z = z.map((zi, i) => { let d = [1, 0]; z.forEach((zj, j) => { if (j !== i) d = mul(d, [zi[0] - zj[0], zi[1] - zj[1]]); }); const q = div(ev(zi), d); return [zi[0] - q[0], zi[1] - q[1]]; }); return { z, mul }; }; const { z, mul } = roots([1, 0, 0, -1, -1]); let s = 0; for (const x of z) { let r = [1, 0]; for (let i = 0; i < 7; i++) r = mul(r, x); s += r[0]; } return Math.round(s * 1e6) / 1e6; },
  'al-131': () => 2 * 2 + 3 * 3,
  'al-132': () => { const a = 3, b = 4; return a * a - b * b; },
  'al-133': () => { let re = 1, im = 0; for (let k = 0; k < 2026; k++) [re, im] = [-im, re]; return re; },
  'al-134': () => { const a2 = 3 / 2, b2 = 25 / (4 * a2); const v = a2 + b2; for (let d = 1; d < 100; d++) { const m = Math.round(v * d); if (close(m / d, v)) return mPlusN(m, d); } },
  'al-135': () => { // roots of z^6 + z^4 + z^2 + 1: check each 8th root of unity
    let ang = 0; for (let k = 0; k < 8; k++) { const t = (k * Math.PI) / 4; const re = (n) => Math.cos(n * t), im = (n) => Math.sin(n * t); const vr = re(6) + re(4) + re(2) + 1, vi = im(6) + im(4) + im(2); if (Math.hypot(vr, vi) < 1e-9 && Math.sin(t) > 1e-9) ang += k * 45; } return ang % 360; },
  'al-136': () => { const w = (n) => [Math.cos((2 * Math.PI * n) / 3), Math.sin((2 * Math.PI * n) / 3)]; return w(100)[0] + w(200)[0]; },
  'al-137': () => { let re = 1, im = 0; for (let k = 1; k <= 4; k++) { const a = 3 - Math.cos((2 * Math.PI * k) / 5), b = -Math.sin((2 * Math.PI * k) / 5); [re, im] = [re * a - im * b, re * b + im * a]; } return re; },
  'al-138': () => range(0, 1023).filter((m) => { let s = 0; for (let j = 0; j < 10; j++) if ((m >> j) & 1) s += j + 1; return s % 5 === 0; }).length,
  'al-139': () => { let s = 0n; const Cb = (n, k) => { let r = 1n; for (let i = 1n; i <= k; i++) r = (r * (n - k + i)) / i; return r; }; for (let k = 0n; k <= 20n; k += 4n) s += Cb(20n, k); return Number(s % 1000n); },
  'al-140': () => { // reduce exponents mod 3 using x^3 = 1, then x^2 = -x - 1
    const c = [0, 0, 0]; c[2027 % 3] += 1; c[1013 % 3] += 4; c[0] += 10; const a = c[1] - c[2], b = c[0] - c[2]; return a * a + b * b; },
};
