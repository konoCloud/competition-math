// Review queue: problems you missed, problems whose solution you read before
// solving, and problems you solved more than two weeks ago (spaced practice).
import { getProgress } from './progress';

export type Reason = 'missed' | 'revealed' | 'stale';
export interface ReviewItem { id: string; reason: Reason; at: number }
const DAY = 86400000;

export function reviewQueue(now = Date.now()): ReviewItem[] {
  const out: ReviewItem[] = [];
  for (const [id, e] of Object.entries(getProgress())) {
    if (e.status === 'attempted') out.push({ id, reason: e.revealed ? 'revealed' : 'missed', at: 0 });
    else if (e.solvedAt && now - e.solvedAt > 14 * DAY) out.push({ id, reason: 'stale', at: e.solvedAt });
  }
  const order: Record<Reason, number> = { missed: 0, revealed: 1, stale: 2 };
  return out.sort((a, b) => order[a.reason] - order[b.reason] || a.at - b.at || a.id.localeCompare(b.id));
}
