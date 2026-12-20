// Checks every problem's stored answer against an independent brute-force
// computation. Run with: npm run verify
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'yaml';

const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
const perms = (arr) => arr.length <= 1 ? [arr] : arr.flatMap((x, i) => perms([...arr.slice(0, i), ...arr.slice(i + 1)]).map((p) => [x, ...p]));

// Each checker returns the true value. For AMC problems, `value` must match
// the choice text named by the answer letter.
const checks = {
  'cp-001': () => { let c = 0; for (let n = 1; n < 1000; n++) if ([...String(n)].reduce((s, d) => s + +d, 0) === 9) c++; return c; },
  'cp-002': () => {
    const m = [...'RRRRBBBBBB']; let same = 0, all = 0;
    for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) { all++; if (m[i] === m[j]) same++; }
    return `${same}/${all}`;
  },
  'cp-003': () => new Set(perms([...'BANANA']).map((p) => p.join('')).filter((s) => !s.includes('AA'))).size,
  'cp-004': () => { let c = 0; for (let m = 0; m < 1 << 14; m++) if ((m & (m >> 1)) === 0) c++; return c; },
  'cp-005': () => { let c = 0; for (let a = 1; a < 60; a++) for (let b = a + 1; b < 60; b++) if (60 - a - b > b) c++; return c; },
};

const toNumber = (s) => {
  const t = String(s).replace(/\$/g, '').replace(/\\[dt]?frac\{(\d+)\}\{(\d+)\}/, '$1/$2').trim();
  if (/^-?\d+\/\d+$/.test(t)) { const [a, b] = t.split('/').map(Number); return a / b; }
  return Number(t);
};

let failed = 0, missing = 0, total = 0;
for (const f of readdirSync('src/data/problems').filter((f) => f.endsWith('.yaml'))) {
  for (const p of parse(readFileSync(`src/data/problems/${f}`, 'utf8'))) {
    total++;
    const check = checks[p.id];
    if (!check) { console.log(`MISSING  ${p.id}: no checker`); missing++; continue; }
    const truth = toNumber(check());
    const stored = p.choices ? toNumber(p.choices['ABCDE'.indexOf(p.answer)]) : Number(p.answer);
    const ok = Math.abs(truth - stored) < 1e-9;
    if (p.choices) {
      const matches = p.choices.filter((c) => Math.abs(toNumber(c) - truth) < 1e-9).length;
      if (matches !== 1) { console.log(`FAIL     ${p.id}: ${matches} choices equal the true answer`); failed++; continue; }
    }
    console.log(`${ok ? 'ok      ' : 'FAIL    '} ${p.id}: stored ${stored}, computed ${truth}`);
    if (!ok) failed++;
  }
}
console.log(`\n${total} problems, ${failed} failed, ${missing} without a checker`);
process.exit(failed || missing ? 1 : 0);
