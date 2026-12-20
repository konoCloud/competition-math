import { C, perms, product, range, mPlusN } from './_lib.mjs';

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
  'cp-028': () => { const people = range(0, 8); let c = 0; for (let a = 0; a < 9; a++) for (let b = a + 1; b < 9; b++) for (let d = b + 1; d < 9; d++) if ([a, b, d].some((x) => x >= 5)) c++; void people; return c; },
  'cp-029': () => { let c = 0; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) { const g = j - i; if (g !== 1 && g !== 11) c++; } return c; },
  'cp-030': () => { let c = 0; for (let x1 = 0; x1 <= 6; x1++) for (let x2 = x1 + 1; x2 <= 6; x2++) for (let y1 = 0; y1 <= 6; y1++) for (let y2 = y1 + 1; y2 <= 6; y2++) c++; return c; },
  'cp-031': () => product(range(0, 11), 4).filter((r) => new Set(r).size < 4).length / 12 ** 4,
  'cp-032': () => range(1, 1000).filter((n) => [...String(n)].every((d, i, a) => i === 0 || a[i - 1] < d)).length,
  'cp-033': () => { let c = 0; for (let a = 1; a <= 10; a++) for (let b = 1; b <= 10; b++) if (10 - a - b >= 1) c++; return c; },
  'cp-034': () => { let c = 0; for (let a = 0; a <= 7; a++) for (let b = 0; b <= 7; b++) { const d = 15 - a - b; if (d >= 0 && d <= 7) c++; } return c; },
  'cp-035': () => range(1, 100).filter((n) => (n % 3 === 0) !== (n % 5 === 0)).length,
  'cp-036': () => product([1, 2, 3], 6).filter((f) => new Set(f).size === 3).length,
  'cp-037': () => { const N = 1e6; let area = 0; for (let i = 0; i < N; i++) { const x = (2 * (i + 0.5)) / N; area += Math.min(2, Math.max(0, 1 - x)) * (2 / N); } return Math.round((area / 4) * 1e6) / 1e6; },
  'cp-038': () => product(range(1, 6), 3).reduce((s, r) => s + new Set(r).size, 0) / 216,
  'cp-039': () => { let good = 0, all = 0; for (let a = 1; a <= 20; a++) for (let b = a + 1; b <= 20; b++) { all++; if ((a + b) % 3 === 0) good++; } return mPlusN(good, all); },
  'cp-040': () => { const ways = (n) => n === 10 ? 1 : n > 10 ? 0 : ways(n + 1) + ways(n + 2) + ways(n + 3); return ways(1); },
  'cp-041': () => { // exact: distribution of the first time HTH appears, by tracking how much of HTH is matched
    let p = [1, 0, 0], E = 0; const step = { 0: [1, 0], 1: [1, 2], 2: [3, 0] }; // [state after H, state after T]; 3 = done
    for (let n = 1; n < 3000; n++) { const q = [0, 0, 0]; let done = 0; for (let s = 0; s < 3; s++) for (const t of step[s]) { if (t === 3) done += p[s] / 2; else q[t] += p[s] / 2; } E += n * done; p = q; } return Math.round(E * 1e6) / 1e6; },
  'cp-042': () => { // expand (x + 2y)^5 by brute force over the 2^5 choices
    let c = 0; for (const pick of product([0, 1], 5)) if (pick.filter((t) => t === 1).length === 3) c += 2 ** 3; return c; },
  'cp-043': () => { let c = 0; for (const pick of product([1, -2], 9)) if (pick.reduce((a, b) => a + b, 0) === 0) c++; return c; },
  'cp-044': () => range(2, 12).reduce((s, k) => s + (k * (k - 1)) / 2, 0),
  'cp-045': () => { let odd = 0; let row = [1]; for (let n = 0; n <= 31; n++) { odd += row.filter((x) => x % 2 === 1).length; row = [1, ...row.slice(1).map((x, i) => (x + row[i]) % 2), 1]; if (n === 0) row = [1, 1]; } return odd; },
  'cp-046': () => { let row = [1]; for (let n = 1; n <= 8; n++) row = [1, ...row.slice(1).map((x, i) => x + row[i]), 1]; return row.reduce((s, x) => s + x * x, 0); },
  'cp-047': () => product(['x', 'y', 'z'], 6).filter((t) => ['x', 'y', 'z'].every((v) => t.filter((u) => u === v).length === 2)).length,
  'cp-048': () => product([...'ABCDE'], 4).filter((s) => s.includes('A') || s.includes('E')).length,
  'cp-049': () => product([0, 1], 11).filter((s) => s.filter((x) => x).length === 4 && s.slice(0, 6).filter((x) => x).length >= 2).length,
  'cp-050': () => product(range(2, 12), 3).filter(([a, b, c]) => 12 - a - b - c >= 2).length,
  'cp-051': () => range(1, 100).filter((n) => 100 % n === 0 || n % 25 === 0).length / 100,
  'cp-052': () => { const seqs = new Set(perms([...'RRRGG']).map((p) => p.join(''))); let t = 0; for (const s of seqs) t += s.indexOf('G') + 1; return t / seqs.size; },
  'cp-053': () => range(1, 1000).filter((n) => n % 4 && n % 6 && n % 9).length,
  'cp-054': () => product(['A', 'B'], 10).filter((s) => !/AAA|BBB/.test(s.join(''))).length,
  'cp-055': () => range(10000, 99999).filter((n) => /(\d)\1/.test(String(n))).length,
  'cp-056': () => range(0, 10).reduce((s, k) => s + k * C(10, k), 0),
  'cp-057': () => { let g = 0, a = 0; for (let x = 1; x <= 10; x++) for (let y = x + 1; y <= 10; y++) for (let z = y + 1; z <= 10; z++) { a++; if (x + y > z) g++; } return g / a; },
  'cp-058': () => product(range(1, 8), 3).filter(([a, b, c]) => { const d = 20 - a - b - c; return d >= 1 && d <= 8; }).length,
  'cp-059': () => { const w = (n) => (n === 5 || n === 9 || n > 12 ? 0 : n === 12 ? 1 : w(n + 1) + w(n + 2)); return w(0); },
  'cp-060': () => { let good = 0, all = 0; for (const pick of product([0, 1], 10)) { if (pick.filter((x) => x).length !== 6) continue; all++; let pairs = 0; for (let i = 0; i < 5; i++) if (pick[2 * i] && pick[2 * i + 1]) pairs++; if (pairs === 1) good++; } return mPlusN(good, all); },
  'cp-061': () => perms(range(1, 6)).filter((p) => p.every((x, i) => i === 0 || x !== p[i - 1] + 1)).length,
  'cp-062': () => { // exact dynamic programming over streak states with rational weights scaled by 2^n
    let p = { h1: 0.5, t1: 0.5 }, win = 0;
    for (let n = 0; n < 400; n++) { const q = {}; const add = (k, v) => (q[k] = (q[k] || 0) + v);
      for (const [s, v] of Object.entries(p)) { const k = +s.slice(1);
        if (s[0] === 'h') { if (k + 1 === 3) win += v / 2; else add('h' + (k + 1), v / 2); add('t1', v / 2); }
        else { add('h1', v / 2); if (k + 1 < 4) add('t' + (k + 1), v / 2); } }
      p = q; }
    for (let d = 1; d < 200; d++) { const m = Math.round(win * d); if (Math.abs(m / d - win) < 1e-12) return mPlusN(m, d); } },
  'cp-063': () => { let s = 0n; let c = 1n; for (let k = 0n; k <= 20n; k++) { s += c * c; c = (c * (20n - k)) / (k + 1n); } return Number(s % 1000n); },
};
