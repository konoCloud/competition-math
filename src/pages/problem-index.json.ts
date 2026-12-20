// A small index of every problem, fetched by the adaptive practice code.
import { allProblems } from '../lib/problems';

export function GET() {
  const index = allProblems().map((p) => ({ id: p.id, topic: p.topic, lesson: p.lesson ?? null, level: p.level, difficulty: p.difficulty, title: p.title }));
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
}
