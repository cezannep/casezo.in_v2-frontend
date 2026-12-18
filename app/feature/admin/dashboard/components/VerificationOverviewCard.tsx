'use client';

export interface VerificationOverviewCardProps {
  total: number;
  verified: number;
  pending: number;
  rejected: number;
}

/**
 * Donut chart summary of advocate verification statuses.
 */
export default function VerificationOverviewCard({
  total,
  verified,
  pending,
  rejected,
}: VerificationOverviewCardProps) {
  const safeTotal = total || 1;
  const verifiedPct = (verified / safeTotal) * 100;
  const pendingPct = (pending / safeTotal) * 100;
  const rejectedPct = (rejected / safeTotal) * 100;

  const p1 = verifiedPct;
  const p2 = p1 + pendingPct;

  const conicGradient = total
    ? `conic-gradient(#087b50 0% ${p1}%, #f5a54d ${p1}% ${p2}%, #ef6351 ${p2}% 100%)`
    : 'conic-gradient(#e5e7eb 0% 100%)';

  const legendItems = [
    ['Verified', `${verified} (${total ? verifiedPct.toFixed(1) : '0.0'}%)`, '#087b50'],
    ['Pending', `${pending} (${total ? pendingPct.toFixed(1) : '0.0'}%)`, '#f59a23'],
    ['Rejected', `${rejected} (${total ? rejectedPct.toFixed(1) : '0.0'}%)`, '#e22b20'],
  ] as const;

  return (
    <section className="rounded-lg border border-neutral-200/80 bg-white p-4 shadow-[0_0_4px_#00000008]">
      <h2 className="text-[15px] font-semibold">
        Advocate Verification Overview
      </h2>
      <div className="my-9 flex items-center gap-5">
        <div
          className="grid aspect-square w-[134px] shrink-0 place-items-center rounded-full"
          style={{ background: conicGradient }}
        >
          <div className="aspect-square w-[52%] rounded-full bg-white" />
        </div>
        <div className="flex-1 space-y-5 text-[11px]">
          {legendItems.map(([label, n, c]) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className="h-2 w-2 rounded-sm"
                style={{ background: c }}
              />
              <span>{label}</span>
              <span className="ml-auto whitespace-nowrap">{n}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between text-xs text-neutral-600">
        Total Advocates <strong className="text-xl text-black">{total}</strong>
      </div>
    </section>
  );
}
