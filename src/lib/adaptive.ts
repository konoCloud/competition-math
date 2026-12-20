// Adaptive practice. Every problem gets a difficulty rank from 1 to 15
// (AMC 10 difficulty 1 is 1, AMC 12 difficulty 1 is 6, AIME difficulty 5 is 15).
// For each topic we estimate the student's skill on the same scale from their
// results (a small logistic model, fit by grid search), then pick an unseen
// problem right at that skill, where the chance of solving it is about 50%.
import { getProgress, type Entry } from './progress';

export interface IndexItem { id: string; topic: string; lesson: string | null; level: string; difficulty: number; title: string }
export const TOPICS = ['counting-probability', 'algebra', 'number-theory', 'geometry'];
export const TOPIC_NAMES: Record<string, string> = { 'counting-probability': 'Counting & Probability', algebra: 'Algebra', 'number-theory': 'Number Theory', geometry: 'Geometry' };

export const rank = (p: Pick<IndexItem, 'level' | 'difficulty'>) => ['AMC 10', 'AMC 12', 'AIME'].indexOf(p.level) * 5 + p.difficulty;
const SCALE = 1.6; // how quickly the chance of solving falls off with difficulty
export const chance = (skill: number, r: number) => 1 / (1 + Math.exp((r - skill) / SCALE));
const PRIOR = { mean: 5, sd: 3 }; // a new student starts around a hard AMC 10 problem

/** 1 = solved without the solution, 0 = missed or needed the solution, null = no evidence. */
function outcome(e: Entry | undefined): number | null {
  if (!e) return null;
  if (e.status === 'solved') return 1;
  if (e.revealed || e.attempts > 0) return 0;
  return null;
}

export interface Skill { topic: string; skill: number; seen: number; solved: number }

export function estimateSkills(index: IndexItem[], progress = getProgress()): Skill[] {
  return TOPICS.map((topic) => {
    const results = index.filter((p) => p.topic === topic).map((p) => ({ r: rank(p), y: outcome(progress[p.id]) })).filter((x) => x.y !== null) as { r: number; y: number }[];
    let best = PRIOR.mean, bestLL = -Infinity;
    for (let s = 0; s <= 18; s += 0.05) {
      let ll = -((s - PRIOR.mean) ** 2) / (2 * PRIOR.sd ** 2);
      for (const { r, y } of results) { const q = chance(s, r); ll += y ? Math.log(q) : Math.log(1 - q); }
      if (ll > bestLL) { bestLL = ll; best = s; }
    }
    return { topic, skill: Math.round(best * 10) / 10, seen: results.length, solved: results.filter((x) => x.y === 1).length };
  });
}

/** Describe a skill on the contest scale, e.g. "AMC 12, about 3 of 5". */
export function describe(skill: number): string {
  const s = Math.min(15, Math.max(1, skill));
  const level = s <= 5.5 ? 'AMC 10' : s <= 10.5 ? 'AMC 12' : 'AIME';
  const within = Math.min(5, Math.max(1, Math.round(s - (level === 'AMC 10' ? 0 : level === 'AMC 12' ? 5 : 10))));
  return `${level}, about ${within} of 5`;
}

/** Choose the next problem. topic = 'all' mixes topics, leaning toward the weakest one. */
export function pickNext(index: IndexItem[], topic: string, avoid: string[] = [], progress = getProgress()): { item: IndexItem; reason: string } | null {
  const skills = estimateSkills(index, progress);
  let t = topic;
  if (t === 'all') {
    // Half the time drill the weakest topic, otherwise pick a topic at random so everything stays fresh.
    const weakest = [...skills].sort((a, b) => a.skill - b.skill)[0].topic;
    t = Math.random() < 0.5 ? weakest : TOPICS[Math.floor(Math.random() * TOPICS.length)];
  }
  const skill = skills.find((s) => s.topic === t)!.skill;
  const target = skill; // problems right at your level: about a 50% chance, the sweet spot for learning
  const fresh = index.filter((p) => p.topic === t && !progress[p.id] && !avoid.includes(p.id));
  // If every problem in the topic has been tried, fall back to ones that were missed.
  const pool = fresh.length ? fresh : index.filter((p) => p.topic === t && progress[p.id]?.status !== 'solved' && !avoid.includes(p.id));
  if (!pool.length) return topic === 'all' ? pickNext(index, TOPICS.find((x) => x !== t)!, avoid, progress) : null;
  const sorted = [...pool].sort((a, b) => Math.abs(rank(a) - target) - Math.abs(rank(b) - target));
  const closest = sorted.filter((p) => Math.abs(rank(p) - target) <= Math.abs(rank(sorted[0]) - target) + 0.5);
  const item = closest[Math.floor(Math.random() * closest.length)];
  const p = Math.round(chance(skill, rank(item)) * 100);
  const kind = p >= 65 ? 'a confidence builder' : p >= 35 ? 'right at your level' : 'a stretch';
  return { item, reason: `${TOPIC_NAMES[t]}: your level is ${describe(skill)}. This one is ${item.level}, difficulty ${item.difficulty}, ${kind} (about a ${p}% chance on a first try).` };
}
