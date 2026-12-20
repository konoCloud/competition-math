import { parse } from 'yaml';
import { md, mdInline } from './markdown';
import { renderFigure, type FigureSpec } from './figure';

export type Level = 'AMC 10' | 'AMC 12' | 'AIME';
export const LEVELS: Level[] = ['AMC 10', 'AMC 12', 'AIME'];

export interface Problem {
  id: string;
  topic: string;
  title: string;
  level: Level;
  difficulty: 1 | 2 | 3 | 4 | 5;
  /** Optional lesson slug this problem practices. */
  lesson?: string;
  statement: string;
  /** Five answer choices for AMC problems; omitted for AIME (integer 0 to 999). */
  choices?: string[];
  /** Letter A to E for AMC problems, or an integer for AIME problems. */
  answer: string | number;
  hints: string[];
  solution: string;
  source: string;
  /** Optional diagram, drawn to scale at build time (see src/lib/figure.ts). */
  figure?: FigureSpec;
}

export interface RenderedProblem extends Problem {
  statementHtml: string;
  choicesHtml?: string[];
  hintsHtml: string[];
  solutionHtml: string;
}

const files = import.meta.glob('../data/problems/*.yaml', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function validate(p: Problem, file: string): Problem {
  const where = `${file} (${p.id ?? 'no id'})`;
  if (!p.id || !p.topic || !p.statement || !p.solution) throw new Error(`Missing field in ${where}`);
  if (!['AMC 10', 'AMC 12', 'AIME'].includes(p.level)) throw new Error(`Bad level in ${where}`);
  if (p.level === 'AIME') {
    const n = Number(p.answer);
    if (!Number.isInteger(n) || n < 0 || n > 999) throw new Error(`AIME answer must be 0 to 999 in ${where}`);
    if (p.choices) throw new Error(`AIME problems take no choices in ${where}`);
  } else {
    if (!p.choices || p.choices.length !== 5) throw new Error(`AMC problems need 5 choices in ${where}`);
    if (!/^[A-E]$/.test(String(p.answer))) throw new Error(`AMC answer must be A to E in ${where}`);
  }
  return { ...p, hints: p.hints ?? [], source: p.source ?? 'Original problem' };
}

let cache: Problem[] | null = null;

export function allProblems(): Problem[] {
  if (cache) return cache;
  const out: Problem[] = [];
  const seen = new Set<string>();
  for (const [file, raw] of Object.entries(files)) {
    const list = parse(raw) as Problem[];
    for (const p of list) {
      const v = validate(p, file);
      if (seen.has(v.id)) throw new Error(`Duplicate problem id ${v.id}`);
      seen.add(v.id);
      out.push(v);
    }
  }
  cache = out.sort((a, b) => LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.difficulty - b.difficulty);
  return cache;
}

export const problemsForTopic = (topic: string) => allProblems().filter((p) => p.topic === topic);

export async function renderProblem(p: Problem): Promise<RenderedProblem> {
  return {
    ...p,
    statementHtml: (await md(p.statement)) + (p.figure ? renderFigure(p.figure, p.id) : ''),
    choicesHtml: p.choices ? await Promise.all(p.choices.map(mdInline)) : undefined,
    hintsHtml: await Promise.all(p.hints.map(md)),
    solutionHtml: await md(p.solution),
  };
}
