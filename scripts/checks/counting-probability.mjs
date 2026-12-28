import { C, fact, perms, product, range, mPlusN } from './_lib.mjs';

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
  'cp-064': () => product(range(1, 10), 3).filter((t) => new Set(t).size === 3).length,
  'cp-065': () => new Set(perms([...'LEVEL']).map((p) => p.join(''))).size,
  'cp-066': () => range(10000, 99999).filter((n) => String(n) === [...String(n)].reverse().join('') && n % 5 === 0).length,
  'cp-067': () => { const paths = (a, b, c, d) => (c < a || d < b ? 0 : C(c - a + d - b, c - a)); return paths(0, 0, 2, 3) * paths(2, 3, 6, 6) - paths(0, 0, 2, 3) * paths(2, 3, 4, 4) * paths(4, 4, 6, 6); },
  'cp-068': () => range(100, 999).filter((n) => new Set(String(n)).size < 3).length,
  'cp-069': () => product(range(1, 6), 3).filter((r) => r.includes(6)).length / 216,
  'cp-070': () => { let c = 0; for (const s of product([0, 1], 10)) { if (s.filter((x) => x).length !== 4) continue; if (s.some((x, i) => x && s[i + 1])) c++; } return c; },
  'cp-071': () => product([...'ABCD'], 5).filter((s) => s.join('').includes('AB')).length,
  'cp-072': () => product(range(0, 8), 3).filter(([a, b, c]) => a + b + c <= 8).length,
  'cp-073': () => product(range(3, 15), 2).filter(([a, b]) => 15 - a - b >= 3).length,
  'cp-074': () => product(range(0, 6), 3).filter(([a, b, c]) => a + b + c <= 6).length,
  'cp-075': () => product(range(1, 28), 2).filter(([a, b]) => { const c = 30 - a - b; return c >= 1 && new Set([a, b, c]).size === 3; }).length,
  'cp-076': () => { const students = range(1, 40); const soccer = new Set(range(1, 22)), basket = new Set(range(16, 33)); if ([...basket].filter((x) => soccer.has(x)).length !== 7) throw new Error('bad setup'); return students.filter((s) => !soccer.has(s) && !basket.has(s)).length; },
  'cp-077': () => range(1, 600).filter((n) => { let a = n, b = 600; while (b) [a, b] = [b, a % b]; return a === 1; }).length,
  'cp-078': () => perms(range(0, 4)).filter((p) => p.every((x, i) => x !== i)).length,
  'cp-079': () => range(1, 1000).filter((n) => n % 2 && n % 3 && n % 5 && n % 7).length,
  'cp-080': () => product(range(1, 6), 2).reduce((s, [a, b]) => s + a * b, 0) / 36,
  'cp-081': () => range(1, 20).filter((n) => [2, 3, 5, 7, 11, 13, 17, 19].includes(n) || n % 5 === 0).length / 20,
  'cp-082': () => { const N = 200000; let s = 0; for (let i = 0; i < N; i++) { const x = (i + 0.5) / N; s += (Math.min(1, x + 1 / 3) - Math.max(0, x - 1 / 3)) / N; } return Math.round(s * 1e6) / 1e6; },
  'cp-083': () => { // exact expectation over states = set of targets seen, by solving E[S] = 1 + sum P(next) E[next]
    const E = {}; const full = 7; E[full] = 0;
    for (const s of [6, 5, 3, 4, 2, 1, 0]) { let stay = 0, rest = 0; for (let f = 1; f <= 6; f++) { const t = f <= 3 ? s | (1 << (f - 1)) : s; if (t === s) stay += 1 / 6; else rest += E[t] / 6; } E[s] = (1 + rest) / (1 - stay); }
    return Math.round(E[0] * 1e9) / 1e9; },
  'cp-084': () => { const t = (n) => (n <= 1 ? 1 : t(n - 1) + t(n - 2)); return t(8); },
  'cp-085': () => product([...'ABC'], 6).filter((s) => !s.join('').includes('AA')).length,
  'cp-086': () => { let p = new Array(8).fill(0); p[7] = 1; for (let it = 0; it < 20000; it++) for (let k = 1; k < 7; k++) p[k] = (p[k - 1] + p[k + 1]) / 2; return Math.round(p[3] * 1e9) / 1e9; },
  'cp-087': () => { let p = new Array(8).fill(0); p[7] = 1; for (let it = 0; it < 20000; it++) for (let k = 1; k < 7; k++) p[k] = (2 * p[k + 1] + p[k - 1]) / 3; for (let d = 1; d < 1000; d++) { const m = Math.round(p[3] * d); if (Math.abs(m / d - p[3]) < 1e-12) return mPlusN(m, d); } },
  'cp-088': () => { let c = 0; for (const pick of product([0, 1], 6)) if (pick.filter((x) => x).length === 4) c += 2 ** 4; return c; },
  'cp-089': () => range(0, 4095).filter((m) => { let b = 0, x = m; while (x) { b += x & 1; x >>= 1; } return b % 2 === 0; }).length,
  'cp-090': () => [0, 1, 2, 3, 4, 5].reduce((s, k) => s + C(10 + k, k), 0),
  'cp-091': () => Number(product([0, 1, 2], 10).length % 1000),
  'cp-092': () => range(100, 999).filter((n) => [...String(n)].every((d) => d % 2)).length,
  'cp-093': () => perms([...'ABCDE']).filter((p) => p.indexOf('A') < p.indexOf('B')).length,
  'cp-094': () => range(1000, 9999).filter((n) => { const s = String(n); return s[0] > s[1] && s[1] > s[2] && s[2] > s[3]; }).length,
  'cp-095': () => { let c = 0; for (let a = 0; a < 25; a++) for (let b = a + 1; b < 25; b++) for (let d = b + 1; d < 25; d++) { const r = new Set([a, b, d].map((x) => Math.floor(x / 5))), q = new Set([a, b, d].map((x) => x % 5)); if (r.size === 3 && q.size === 3) c++; } return c; },
  'cp-096': () => { let c = 0; const rest = [...'MIIIIPP']; const seen = new Set(); for (const p of perms([...rest, 'S'])) { const s = p.join(''); if (!seen.has(s)) { seen.add(s); c++; } } return c; },
  'cp-097': () => range(10, 99).filter((n) => !(Math.floor(n / 10) % 2 && n % 2)).length,
  'cp-098': () => product(['H', 'T'], 4).filter((r) => r.includes('H') && r.includes('T')).length / 16,
  'cp-099': () => range(1, 500).filter((n) => /[37]/.test(String(n))).length,
  'cp-100': () => { let n = 0; for (let a = 0; a < 52; a++) for (let b = a + 1; b < 52; b++) for (let c = b + 1; c < 52; c++) for (let d = c + 1; d < 52; d++) for (let e = d + 1; e < 52; e++) if (new Set([a, b, c, d, e].map((x) => x % 4)).size === 4) n++; return n % 1000; },
  'cp-101': () => { let c = 0; for (let a = 1; a <= 15; a++) for (let b = a + 1; b <= 15; b++) for (let d = b + 1; d <= 15; d++) if ((a + b + d) % 2 === 0) c++; return c; },
  'cp-102': () => range(1, 1000).filter((n) => [...String(n)].reduce((s, d) => s + +d, 0) % 2).length,
  'cp-103': () => product(range(1, 10), 2).filter(([x, y]) => x >= 2 && 10 - x - y >= 1).length,
  'cp-104': () => product([0, 1, 2, 3], 4).filter((t) => t.reduce((a, b) => a + b, 0) === 8).length,
  'cp-105': () => product([0, 2, 4, 6, 8, 10, 12], 5).filter((t) => t.reduce((a, b) => a + b, 0) === 12).length,
  'cp-106': () => { let c = 0; for (let b = 0; b <= 15; b++) for (let d = 0; d <= 10; d++) if (30 - 2 * b - 3 * d >= 0) c++; return c; },
  'cp-107': () => range(100, 999).filter((n) => [...String(n)].reduce((s, d) => s + +d, 0) === 10).length,
  'cp-108': () => range(1, 300).filter((n) => n % 4 === 0 || n % 6 === 0).length,
  'cp-109': () => perms([1, 2, 3, 4, 5]).filter((p) => p[0] !== 1 && p[1] !== 2 && p[2] !== 3).length,
  'cp-110': () => perms([1, 2, 3, 4, 5, 6]).filter((p) => !p.some((x, i) => i < 5 && x % 2 === 1 && p[i + 1] === x + 1)).length,
  'cp-111': () => { const n = perms(range(0, 6)).filter((p) => p.filter((x, i) => x === i).length === 3).length; return mPlusN(n, fact(7)); },
  'cp-112': () => { const sq = new Set(range(1, 31).map((x) => x * x)), cu = new Set(range(1, 10).map((x) => x ** 3)); return range(1, 1000).filter((n) => sq.has(n) !== cu.has(n)).length; },
  'cp-113': () => (13 * 12) / (52 * 51),
  'cp-114': () => product(range(1, 6), 3).filter((r) => r[0] + r[1] + r[2] === 10).length / 216,
  'cp-115': () => perms(range(1, 8)).reduce((s, p) => s + p.filter((x, i) => i < 7 && x > p[i + 1]).length, 0) / fact(8),
  'cp-116': () => { let good = 0, all = 0; for (let a = 0; a < 9; a++) for (let b = a + 1; b < 9; b++) for (let d = b + 1; d < 9; d++) { all++; const arcs = [b - a, d - b, 9 - (d - a)]; if (arcs.every((x) => x <= 4)) good++; } return mPlusN(good, all); },
  'cp-117': () => { const s = product(range(1, 6), 2).map(([a, b]) => a + b); const six = s.filter((x) => x === 6).length, sev = s.filter((x) => x === 7).length; return mPlusN(six, six + sev); },
  'cp-118': () => { let g = 0, all = 0; for (let a = 1; a <= 20; a++) for (let b = a + 1; b <= 20; b++) for (let d = b + 1; d <= 20; d++) { all++; if (b - a === d - b) g++; } return mPlusN(g, all); },
  'cp-119': () => product(range(1, 10), 2).filter(([a, b]) => (a * b) % 2 === 0).length / 100,
  'cp-120': () => { const t = (n) => (n < 0 ? 0 : n === 0 ? 1 : t(n - 1) + t(n - 3)); return t(7); },
  'cp-121': () => { const f = (n, last2) => (n === 0 ? 1 : f(n - 1, false) + (n >= 2 && !last2 ? f(n - 2, true) : 0)); return f(10, false); },
  'cp-122': () => { const e = { 3: 216 }; e[2] = 216 + e[3] / 6; e[1] = 216 + (e[2] + e[3]) / 6; e[0] = 216 + (e[1] + e[2] + e[3]) / 6; if (!Number.isInteger(e[0])) throw new Error('not exact'); return mPlusN(e[0], 216); },
  'cp-123': () => range(0, 1023).filter((m) => !/111/.test(m.toString(2))).length,
  'cp-124': () => { let p = [1, 0, 0]; for (let i = 0; i < 8; i++) p = [(p[1] + p[2]) / 2, (p[0] + p[2]) / 2, (p[0] + p[1]) / 2]; return mPlusN(Math.round(p[0] * 256), 256); },
  'cp-125': () => { const W = 6, H = 3; const memo = new Map(); const f = (col, mask) => { if (col === W) return mask === 0 ? 1 : 0; const k = col * 8 + mask; if (memo.has(k)) return memo.get(k); const fill = (r, cur, nxt) => { if (r === H) return f(col + 1, nxt); if ((cur >> r) & 1) return fill(r + 1, cur, nxt); let res = fill(r + 1, cur | (1 << r), nxt | (1 << r)); if (r + 1 < H && !((cur >> (r + 1)) & 1)) res += fill(r + 2, cur | (3 << r), nxt); return res; }; const v = fill(0, mask, 0); memo.set(k, v); return v; }; return f(0, 0); },
  'cp-126': () => C(5, 3) * 8,
  'cp-127': () => range(0, 6).reduce((s, k) => s + C(6, k) * 3 ** k, 0),
  'cp-128': () => range(0, 100).filter((k) => (k & 100) === k).length,
  'cp-129': () => { let c = 0; for (const t of product([0, 1, 2], 5)) if (t.reduce((a, b) => a + b, 0) === 5) c++; return c; },
  'cp-130': () => { let s = 0; for (let m = 0; m < 1024; m++) { let b = 0, x = m; while (x) { b += x & 1; x >>= 1; } s += b * b; } return s % 1000; },
  'cp-131': () => { const f = (x, y) => (y > x ? 0 : x === 0 && y === 0 ? 1 : (x > 0 ? f(x - 1, y) : 0) + (y > 0 ? f(x, y - 1) : 0)); return f(5, 5); },
};
