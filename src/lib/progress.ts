// Progress is stored in the student's browser, and synced by src/lib/cloud.ts when signed in.
export type Status = 'solved' | 'attempted';
export interface Entry { status: Status; attempts: number; solvedAt?: number; revealed?: boolean; revealedAt?: number }
const KEY = 'cm-progress';

export function getProgress(): Record<string, Entry> {
  try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch { return {}; }
}
export function setEntry(id: string, e: Entry) {
  const all = getProgress();
  all[id] = e;
  localStorage.setItem(KEY, JSON.stringify(all));
  window.dispatchEvent(new CustomEvent('cm-progress', { detail: id }));
}
export function clearProgress() { localStorage.removeItem(KEY); }
