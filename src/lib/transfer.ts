// Move progress between browsers without an account: export a file or a
// copyable code, then import it on the other device. Imports merge, so
// nothing already saved on the receiving device is lost.
import type { Entry } from './progress';

const KEYS = ['cm-progress', 'cm-mock-results'] as const;
type Snapshot = { v: 1; at: number; data: Partial<Record<(typeof KEYS)[number], unknown>> };
type MockResult = { best: number; attempts: number; max: number; last?: number; at?: number };

const read = (k: string) => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };

export function snapshot(): Snapshot {
  const data: Snapshot['data'] = {};
  for (const k of KEYS) { const v = read(k); if (v) data[k] = v; }
  return { v: 1, at: Date.now(), data };
}

const b64url = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

async function pipe(bytes: Uint8Array, stream: GenericTransformStream) {
  const out = new Blob([bytes]).stream().pipeThrough(stream as unknown as TransformStream<Uint8Array, Uint8Array>);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

export async function toCode(s: Snapshot): Promise<string> {
  const raw = new TextEncoder().encode(JSON.stringify(s));
  if ('CompressionStream' in window) return 'CM1z.' + b64url(await pipe(raw, new CompressionStream('gzip')));
  return 'CM1.' + b64url(raw);
}

export async function fromText(text: string): Promise<Snapshot> {
  const t = text.trim().replace(/\s+/g, '');
  let json: string;
  if (t.startsWith('CM1z.')) json = new TextDecoder().decode(await pipe(unb64url(t.slice(5)), new DecompressionStream('gzip')));
  else if (t.startsWith('CM1.')) json = new TextDecoder().decode(unb64url(t.slice(4)));
  else json = text;
  const s = JSON.parse(json) as Snapshot;
  if (!s || s.v !== 1 || typeof s.data !== 'object') throw new Error('Not a progress file');
  return s;
}

function mergeEntry(a: Entry | undefined, b: Entry): Entry {
  if (!a) return b;
  const max = (x?: number, y?: number) => (x === undefined ? y : y === undefined ? x : Math.max(x, y));
  return {
    status: a.status === 'solved' || b.status === 'solved' ? 'solved' : 'attempted',
    attempts: Math.max(a.attempts ?? 0, b.attempts ?? 0),
    solvedAt: max(a.solvedAt, b.solvedAt),
    revealed: a.revealed || b.revealed || undefined,
    revealedAt: max(a.revealedAt, b.revealedAt),
  };
}

export type Progress = Record<string, Entry>;
export type MockResults = Record<string, MockResult>;

/** Combine two copies of a student's data without losing anything either one has. */
export function mergeData(a: { progress?: Progress; mocks?: MockResults }, b: { progress?: Progress; mocks?: MockResults }) {
  const progress: Progress = { ...(a.progress ?? {}) };
  for (const [id, e] of Object.entries(b.progress ?? {})) progress[id] = mergeEntry(progress[id], e);
  const mocks: MockResults = { ...(a.mocks ?? {}) };
  for (const [id, r] of Object.entries(b.mocks ?? {})) {
    const m = mocks[id];
    if (!m) { mocks[id] = r; continue; }
    const newer = (r.at ?? 0) > (m.at ?? 0) ? r : m;
    mocks[id] = { ...newer, best: Math.max(m.best, r.best), attempts: Math.max(m.attempts, r.attempts) };
  }
  return { progress, mocks };
}

export const localData = () => ({ progress: (read('cm-progress') ?? {}) as Progress, mocks: (read('cm-mock-results') ?? {}) as MockResults });

export function saveLocal(d: { progress: Progress; mocks: MockResults }) {
  localStorage.setItem('cm-progress', JSON.stringify(d.progress));
  localStorage.setItem('cm-mock-results', JSON.stringify(d.mocks));
}

/** Merge an imported snapshot into this browser. Returns how many problems changed. */
export function merge(s: Snapshot): number {
  const local = localData();
  const out = mergeData(local, { progress: s.data['cm-progress'] as Progress, mocks: s.data['cm-mock-results'] as MockResults });
  let changed = 0;
  for (const id of Object.keys(out.progress)) if (JSON.stringify(out.progress[id]) !== JSON.stringify(local.progress[id])) changed++;
  saveLocal(out);
  return changed;
}
