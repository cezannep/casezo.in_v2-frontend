'use client';

export interface TopSpecializationsCardProps {
  specializations: readonly (readonly [string, number])[];
}

/**
 * Horizontal bar breakdown of top advocate legal specializations.
 */
export default function TopSpecializationsCard({
  specializations,
}: TopSpecializationsCardProps) {
  return (
    <section className="rounded-lg border border-neutral-200/80 bg-white p-4 shadow-[0_0_4px_#00000008]">
      <h2 className="mb-5 font-semibold">Top Specializations</h2>
      <div className="space-y-4">
        {specializations.map(([label, n]) => (
          <div
            key={label}
            className="grid grid-cols-[1fr_1.2fr_28px] items-center gap-3 text-[11px]"
          >
            <span>{label}</span>
            <div className="h-1 rounded-full bg-neutral-100">
              <div
                className="h-full rounded-full bg-[#80a8ef]"
                style={{ width: `${(n / 48) * 100}%` }}
              />
            </div>
            <span className="text-right">{n}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
