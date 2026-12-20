// Small helpers shared by the answer checkers.
export const C = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
export const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
export const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
export const perms = (arr) => arr.length <= 1 ? [arr] : arr.flatMap((x, i) => perms([...arr.slice(0, i), ...arr.slice(i + 1)]).map((p) => [x, ...p]));
export const product = (choices, n) => n === 0 ? [[]] : product(choices, n - 1).flatMap((p) => choices.map((c) => [...p, c]));
export const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
/** m + n for a probability m/n given as numerator and denominator. */
export const mPlusN = (num, den) => { const g = gcd(num, den); return num / g + den / g; };
export const isPrime = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
export const divisors = (n) => range(1, n).filter((d) => n % d === 0);
export const close = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b));
