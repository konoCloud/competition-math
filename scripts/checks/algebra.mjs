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
};
