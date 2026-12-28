// Optional accounts: sign in to keep progress in sync across devices.
// Uses Supabase (supabase/setup.sql creates the table). The URL and the
// publishable key are public by design; row level security keeps each
// student's data private to them.
import type { SupabaseClient, Session } from '@supabase/supabase-js';
import { localData, mergeData, saveLocal, type Progress, type MockResults, type Drills, type ContestScores } from './transfer';

export const SUPABASE_URL = 'https://uixudkhpdvpvyldjrgbq.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_SzXkVEu_J3qrOdbIU7FwWQ_vq8x4iR8';
export const cloudEnabled = () => !!SUPABASE_KEY;

const REF = new URL(SUPABASE_URL).hostname.split('.')[0];
/** True if this browser has ever signed in, so pages without accounts UI can skip loading the library. */
export const maybeSignedIn = () => cloudEnabled() && !!localStorage.getItem(`sb-${REF}-auth-token`);

let client: Promise<SupabaseClient> | null = null;
export function getClient(): Promise<SupabaseClient> {
  client ??= import('@supabase/supabase-js').then(({ createClient }) =>
    createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true } }));
  return client;
}

export async function getSession(): Promise<Session | null> {
  const sb = await getClient();
  return (await sb.auth.getSession()).data.session;
}

// Drills and past-contest scores ride along inside mock_results under one
// reserved key, so the database table needs no new column.
type Extra = { drills?: Drills; contests?: ContestScores };
type Row = { progress: Progress; mock_results: MockResults & { _extra?: Extra }; updated_at?: string };

/** Pull the saved copy, merge it with this browser's copy, and save the result in both places. */
export async function syncNow(): Promise<{ ok: boolean; error?: string; count?: number }> {
  const sb = await getClient();
  const session = (await sb.auth.getSession()).data.session;
  if (!session) return { ok: false, error: 'Not signed in' };
  const uid = session.user.id;
  const { data, error } = await sb.from('user_data').select('progress, mock_results').eq('user_id', uid).maybeSingle<Row>();
  if (error) return { ok: false, error: error.message };
  const { _extra, ...mocks } = data?.mock_results ?? {};
  const merged = mergeData(localData(), { progress: data?.progress, mocks: mocks as MockResults, drills: _extra?.drills, contests: _extra?.contests });
  saveLocal(merged);
  const { error: e2 } = await sb.from('user_data').upsert({
    user_id: uid,
    progress: merged.progress,
    mock_results: { ...merged.mocks, _extra: { drills: merged.drills, contests: merged.contests } },
    updated_at: new Date().toISOString(),
  });
  if (e2) return { ok: false, error: e2.message };
  localStorage.setItem('cm-last-sync', String(Date.now()));
  window.dispatchEvent(new CustomEvent('cm-synced'));
  return { ok: true, count: Object.keys(merged.progress).length };
}

/** Called on every page: sync on load and shortly after any new answer. */
export function startAutoSync() {
  if (!maybeSignedIn()) return;
  let timer: number | undefined;
  const soon = (ms: number) => { clearTimeout(timer); timer = window.setTimeout(() => { syncNow().catch(() => {}); }, ms); };
  soon(500);
  window.addEventListener('cm-progress', () => soon(3000));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') syncNow().catch(() => {}); });
}
