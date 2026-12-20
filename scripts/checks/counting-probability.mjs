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
  'cp-014': () => perms(range(1, 7)).map((p) => [0, ...p]).filter((p) => { const i = p.indexOf(1); return i === 1 || i === 7; }).length, // person 0 fixed in seat 0 to remove rotations
  'cp-015': () => range(1000, 9999).filter((n) => new Set(String(n)).size === 4 && n % 2 === 0).length,
  'cp-016': () => range(0, 1023).filter((m) => m & 0b0101010101).length,
  'cp-017': () => range(1000, 9999).filter((n) => new Set(String(n)).size < 4).length,
  'cp-018': () => range(100, 999).filter((n) => { const [a, b, c] = [...String(n)].map(Number); return b > a && b > c; }).length,
  'cp-019': () => { let c = 0; for (let a = 1; a < 20; a += 2) for (let b = 1; b < 20; b += 2) for (let d = 1; d < 20; d += 2) { const e = 20 - a - b - d; if (e > 0 && e % 2 === 1) c++; } return c; },
  'cp-020': () => product(range(1, 10), 4).filter((s) => s.every((x, i) => i === 0 || s[i - 1] <= x)).length,
  'cp-021': () => product(['A', 'B', 'C'], 5).filter((s) => new Set(s).size === 3).length,
  'cp-022': () => { const S = new Set(); for (const k of [2, 3, 5]) for (let b = 1; b ** k <= 1000; b++) S.add(b ** k); return S.size; },
  'cp-023': () => perms(range(0, 7)).filter((p) => [0, 1, 2, 3].every((k) => Math.abs(p.indexOf(2 * k) - p.indexOf(2 * k + 1)) !== 1)).length % 1000,
  'cp-024': () => product(range(1, 6), 2).filter(([a, b]) => [2, 3, 5, 7, 11].includes(a + b)).length / 36,
  'cp-025': () => product(range(1, 6), 2).reduce((s, [a, b]) => s + Math.max(a, b), 0) / 36,
  'cp-026': () => {
    const P = range(0, 11).map((k) => [Math.cos((Math.PI * k) / 6), Math.sin((Math.PI * k) / 6)]);
    let right = 0, all = 0;
    for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) {
      all++; const t = [P[i], P[j], P[k]];
      if ([0, 1, 2].some((a) => { const [A, B, C] = [t[a], t[(a + 1) % 3], t[(a + 2) % 3]]; return Math.abs((B[0] - A[0]) * (C[0] - A[0]) + (B[1] - A[1]) * (C[1] - A[1])) < 1e-9; })) right++;
    }
    return mPlusN(right, all);
  },
  'cp-027': () => { // brute-force tilings of a 2 x 10 grid by filling the first empty cell
    const W = 10; const grid = Array.from({ length: 2 }, () => Array(W).fill(false));
    const go = () => {
      let r = -1, c = -1;
      outer: for (let j = 0; j < W; j++) for (let i = 0; i < 2; i++) if (!grid[i][j]) { r = i; c = j; break outer; }
      if (r < 0) return 1;
      let n = 0;
      const tryPlace = (cells) => { if (cells.every(([i, j]) => i < 2 && j < W && !grid[i][j])) { cells.forEach(([i, j]) => (grid[i][j] = true)); n += go(); cells.forEach(([i, j]) => (grid[i][j] = false)); } };
      tryPlace([[r, c], [r + 1, c]]); tryPlace([[r, c], [r, c + 1]]); tryPlace([[r, c], [r + 1, c], [r, c + 1], [r + 1, c + 1]]);
      return n;
    };
    return go();
  },
};
