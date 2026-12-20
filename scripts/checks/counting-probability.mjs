import { perms, product, range, mPlusN } from './_lib.mjs';

export default {
  'cp-001': () => range(1, 999).filter((n) => [...String(n)].reduce((s, d) => s + +d, 0) === 9).length,
  'cp-002': () => {
    const m = [...'RRRRBBBBBB']; let same = 0, all = 0;
    for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) { all++; if (m[i] === m[j]) same++; }
    return same / all;
  },
  'cp-003': () => new Set(perms([...'BANANA']).map((p) => p.join('')).filter((s) => !s.includes('AA'))).size,
  'cp-004': () => range(0, (1 << 14) - 1).filter((m) => (m & (m >> 1)) === 0).length,
  'cp-005': () => { let c = 0; for (let a = 1; a < 60; a++) for (let b = a + 1; b < 60; b++) if (60 - a - b > b) c++; return c; },
  'cp-006': () => new Set(perms([...'COMMITTEE']).map((p) => p.join(''))).size,
  'cp-007': () => range(100, 999).filter((n) => String(n).includes('5')).length,
  'cp-008': () => range(1, 2026).filter((n) => n % 2 && n % 3 && n % 7).length,
  'cp-009': () => product([1, 2, 3, 4, 5, 6], 3).filter((r) => Math.max(...r) === 4).length / 216,
  'cp-010': () => {
    let total = 0;
    for (const r of product(['H', 'T'], 10)) for (let i = 0; i < 9; i++) if (r[i] === 'H' && r[i + 1] === 'T') total++;
    return total / 1024;
  },
  'cp-011': () => perms(range(0, 6)).filter((p) => p.filter((x, i) => x === i).length === 2).length,
  'cp-012': () => {
    const ways = (n, last3) => n === 0 ? 1 : [1, 2, 3].filter((s) => s <= n && !(s === 3 && last3)).reduce((t, s) => t + ways(n - s, s === 3), 0);
    return ways(12, false);
  },
  'cp-013': () => mPlusN(product(['H', 'T'], 8).filter((r) => !r.join('').includes('HH')).length, 256),
};
