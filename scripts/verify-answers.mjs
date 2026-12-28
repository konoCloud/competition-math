// Checks every problem's stored answer against an independent computation
// (usually brute force). Checkers live in scripts/checks/<topic>.mjs.
// Run with: npm run verify
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'yaml';

const checks = {};
for (const f of readdirSync(new URL('./checks/', import.meta.url)).filter((f) => f.endsWith('.mjs') && !f.startsWith('_'))) {
  Object.assign(checks, (await import(`./checks/${f}`)).default);
}

// Turn a choice like "$\frac{7}{15}$", "$4\sqrt{3}$" or "$12$" into a number.
export function toNumber(s) {
  let t = String(s).replace(/\$/g, '').replace(/\\[dt]frac/g, '\\frac').replace(/\s+/g, '');
  t = t
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '(($1)/($2))')
    .replace(/\\sqrt\{([^{}]+)\}/g, 'Math.sqrt($1)')
    .replace(/\\sqrt(\d)/g, 'Math.sqrt($1)')
    .replace(/\\pi/g, 'Math.PI')
    .replace(/\\cdot/g, '*')
    .replace(/\^\{([^{}]+)\}/g, '**($1)')
    .replace(/\^(\d)/g, '**$1')
    .replace(/,/g, '')
    .replace(/(\d|\))(?=\(|Math)/g, '$1*');
  if (!/^[\d+\-*/().\sMathsqrtPI]*$/.test(t)) return NaN;
  try { return Function(`return (${t})`)(); } catch { return NaN; }
}

const close = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b));
let failed = 0, missing = 0, total = 0;
for (const f of readdirSync('src/data/problems').filter((f) => f.endsWith('.yaml'))) {
  for (const p of parse(readFileSync(`src/data/problems/${f}`, 'utf8'))) {
    total++;
    const check = checks[p.id];
    if (!check) { console.log(`MISSING  ${p.id}: no checker`); missing++; continue; }
    let truth;
    try { truth = Number(check()); } catch (e) { console.log(`FAIL     ${p.id}: checker crashed: ${e.message}`); failed++; continue; }
    let stored;
    if (p.choices) {
      const values = p.choices.map(toNumber);
      if (values.some(Number.isNaN)) { console.log(`FAIL     ${p.id}: could not read choices ${p.choices.join(' | ')}`); failed++; continue; }
      if (new Set(values.map((v) => v.toFixed(9))).size !== 5) { console.log(`FAIL     ${p.id}: two choices have the same value`); failed++; continue; }
      const matches = values.filter((v) => close(v, truth)).length;
      if (matches !== 1) { console.log(`FAIL     ${p.id}: ${matches} choices equal the computed answer ${truth}`); failed++; continue; }
      stored = values['ABCDE'.indexOf(p.answer)];
    } else stored = Number(p.answer);
    const ok = close(stored, truth);
    console.log(`${ok ? 'ok      ' : 'FAIL    '} ${p.id}: stored ${+stored.toFixed(6)}, computed ${+truth.toFixed(6)}`);
    if (!ok) failed++;
  }
}
// Lesson drills: short type-in answers, each a number written in LaTeX.
let drills = 0;
for (const [lesson, items] of Object.entries(parse(readFileSync('src/data/drills.yaml', 'utf8')))) {
  items.forEach((d, i) => {
    drills++;
    const key = `${lesson}#${i + 1}`;
    const check = checks[key];
    if (!check) { console.log(`MISSING  drill ${key}: no checker`); missing++; return; }
    const stored = toNumber(d.a);
    if (Number.isNaN(stored)) { console.log(`FAIL     drill ${key}: could not read answer ${d.a}`); failed++; return; }
    let truth;
    try { truth = Number(check()); } catch (e) { console.log(`FAIL     drill ${key}: checker crashed: ${e.message}`); failed++; return; }
    const ok = close(stored, truth);
    console.log(`${ok ? 'ok      ' : 'FAIL    '} drill ${key}: stored ${+stored.toFixed(6)}, computed ${+truth.toFixed(6)}`);
    if (!ok) failed++;
  });
}
console.log(`\n${total} problems and ${drills} drills, ${failed} failed, ${missing} without a checker`);
process.exit(failed || missing ? 1 : 0);
