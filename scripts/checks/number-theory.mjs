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
};
