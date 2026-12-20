// Builds the mock contests from our own problem bank. The selection is
// deterministic (seeded), balanced across the four topics, and no problem is
// used in two mocks of the same kind.
import { allProblems, type Problem } from './problems';

export type MockKind = 'AMC 10' | 'AMC 12' | 'AIME';
export interface Mock {
  id: string;
  kind: MockKind;
  number: number;
  title: string;
  minutes: number;
  problems: Problem[];
}

const TOPICS = ['algebra', 'counting-probability', 'geometry', 'number-theory'];
const rank = (p: Problem) => ['AMC 10', 'AMC 12', 'AIME'].indexOf(p.level) * 5 + p.difficulty;

function rng(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr], r = rng(seed);
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/** Take n problems from pool, cycling through topics so each gets a fair share. */
function takeBalanced(pool: Problem[], n: number, used: Set<string>): Problem[] {
  const byTopic = TOPICS.map((t) => pool.filter((p) => p.topic === t && !used.has(p.id)));
  const out: Problem[] = [];
  let i = 0, stalls = 0;
  while (out.length < n && stalls < TOPICS.length) {
    const list = byTopic[i % TOPICS.length];
    const p = list.shift();
    if (p) { out.push(p); used.add(p.id); stalls = 0; } else stalls++;
    i++;
  }
  return out;
}

let cache: Mock[] | null = null;
export function allMocks(): Mock[] {
  if (cache) return cache;
  const all = allProblems();
  const amc10 = shuffle(all.filter((p) => p.level === 'AMC 10'), 10);
  const amc12 = shuffle(all.filter((p) => p.level === 'AMC 12'), 12);
  const aime = shuffle(all.filter((p) => p.level === 'AIME'), 15);
  const usedAmc = new Set<string>(), usedAime = new Set<string>();
  const mocks: Mock[] = [];
  const amcCount = Math.floor((amc10.length + amc12.length) / 25);
  const pairs = Math.floor(amcCount / 2);
  for (let k = 1; k <= pairs; k++) {
    for (const kind of ['AMC 10', 'AMC 12'] as const) {
      // AMC 10 mocks lean on AMC 10-level problems, AMC 12 mocks on AMC 12-level ones.
      const [main, side] = kind === 'AMC 10' ? [amc10, amc12] : [amc12, amc10];
      let picked = [...takeBalanced(main, 17, usedAmc), ...takeBalanced(side, 8, usedAmc)];
      if (picked.length < 25) picked = [...picked, ...takeBalanced([...main, ...side], 25 - picked.length, usedAmc)];
      if (picked.length < 25) continue;
      mocks.push({ id: `${kind === 'AMC 10' ? 'amc10' : 'amc12'}-${k}`, kind, number: k, title: `Mock ${kind} #${k}`, minutes: 75, problems: picked.sort((a, b) => rank(a) - rank(b)) });
    }
  }
  for (let k = 1; ; k++) {
    const picked = takeBalanced(aime, 15, usedAime);
    if (picked.length < 15) break;
    mocks.push({ id: `aime-${k}`, kind: 'AIME', number: k, title: `Mock AIME #${k}`, minutes: 180, problems: picked.sort((a, b) => rank(a) - rank(b)) });
  }
  cache = mocks;
  return mocks;
}
