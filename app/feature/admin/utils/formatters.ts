'use client';

const AVATAR_COLORS = [
  '#0878c9',
  '#8754e9',
  '#00a65a',
  '#ef761e',
  '#e94e9d',
  '#009ca0',
  '#b77913',
  '#1264dc',
];

/**
 * Picks a deterministic avatar accent color from a record ID.
 */
export function pickAvatarColor(id: string): string {
  let hash = 0;
  for (let i = 0; i < id.length; i += 1) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return AVATAR_COLORS[hash % AVATAR_COLORS.length];
}

/**
 * Formats an ISO timestamp into a readable display date (e.g., "Dec 12, 2026").
 */
export function formatAdminDate(isoDate?: string): string {
  if (!isoDate) return '—';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '—';
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric',
  });
}
