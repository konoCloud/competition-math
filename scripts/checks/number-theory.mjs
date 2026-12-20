import { range, gcd, divisors } from './_lib.mjs';

const factorial = (n) => range(1, n).reduce((a, k) => a * BigInt(k), 1n);

export default {
  'nt-001': () => divisors(720).length,
  'nt-002': () => { const s = factorial(125).toString(); return s.length - s.replace(/0+$/, '').length; },
  'nt-003': () => { let c = 0; for (let a = 1; a <= 360; a++) for (let b = a + 1; b <= 360; b++) if (gcd(a, b) === 12 && (a * b) / 12 === 360) c++; return c; },
  'nt-004': () => Number(2n ** 2026n % 7n),
  'nt-005': () => Number(7n ** 2026n % 100n),
  'nt-006': () => [...(2026).toString(7)].reduce((s, d) => s + +d, 0),
  'nt-007': () => { let c = 0; for (let x = 1; x < 500; x++) for (let y = 1; y < 500; y++) if (x * y - 3 * x - 4 * y === 0) c++; return c; },
  'nt-008': () => Number((2n ** 2026n + 3n ** 2026n) % 1000n),
  'nt-009': () => range(61, 60 + 3600).filter((m) => (60 * m) % (m - 60) === 0).length,
  'nt-010': () => range(1, 999).filter((n) => n.toString(2).split('1').length - 1 === 5).length,
  'nt-011': () => range(1, 7 * 11 * 13).find((n) => n % 7 === 3 && n % 11 === 5 && n % 13 === 7),
  'nt-012': () => range(1, 100).filter((n) => gcd(n * n + 3, n + 2) > 1).length,
  'nt-013': () => divisors(360).reduce((a, b) => a + b, 0),
  'nt-014': () => range(1, 999).filter((n) => divisors(n).length === 3).length,
  'nt-015': () => { const f = factorial(50); let k = 0; while (f % 12n ** BigInt(k + 1) === 0n) k++; return k; },
  'nt-016': () => { let best = Infinity; for (let a = 6; a <= 180; a += 6) for (let b = a; b <= 180; b += 6) if (gcd(a, b) === 6 && (a * b) / 6 === 180) best = Math.min(best, a + b); return best; },
  'nt-017': () => { const N = 2 ** 3 * 3 ** 4 * 5 ** 2, ds = divisors(N); let c = 0; for (const a of ds) for (const b of ds) if ((a * b) / gcd(a, b) === N) c++; return c; },
  'nt-018': () => Number(range(1, 100).reduce((s, k) => s + factorial(k), 0n) % 12n),
  'nt-019': () => Number((3n ** 2026n + 7n ** 2026n) % 10n),
  'nt-020': () => Number(2n ** 100n % 13n),
  'nt-021': () => Number(7n ** 2026n % 1000n),
  'nt-022': () => range(25, 124).filter((n) => { const s = n.toString(5); return s.length === 3 && s === [...s].reverse().join(''); }).length,
  'nt-023': () => range(1, 48).find((n) => { const a = n.toString(7), b = n.toString(11); return a.length === 2 && b === [...a].reverse().join(''); }),
  'nt-024': () => { let c = 0; for (let x = 1; x < 25; x++) for (let y = 1; y < 15; y++) if (4 * x + 7 * y === 100) c++; return c; },
  'nt-025': () => { let c = 0; for (let x = -2026; x <= 2026; x++) for (let y = -2026; y <= 2026; y++) if (x * x - y * y === 2025) c++; return c; },
  'nt-026': () => range(1, 100).filter((n) => (n * n + n + 1) % 7 === 0).length,
};
