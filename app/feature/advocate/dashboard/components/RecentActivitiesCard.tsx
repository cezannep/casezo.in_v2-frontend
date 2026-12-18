'use client';

import { FileText } from 'lucide-react';

export interface RecentActivitiesCardProps {
  activities: readonly (readonly string[])[];
}

/**
 * Timeline card showing recent advocate case and document activities.
 */
export default function RecentActivitiesCard({
  activities,
}: RecentActivitiesCardProps) {
  return (
    <section className="rounded-[9px] border border-[#bcbcbc] bg-white px-3 pb-5 pt-[20px]">
      <h2 className="border-b border-[#bcbcbc] pb-4 text-[22px] font-bold text-[#987b40]">
        Recent Activities
      </h2>
      <div className="space-y-[25px] px-[40px] pt-[30px] max-sm:px-2">
        {activities.map(([title, desc, time, color], i) => (
          <div key={i} className="flex items-center gap-3">
            <span
              style={{ background: color }}
              className="size-[7px] shrink-0 rounded-full"
            />
            <span
              style={{ background: color }}
              className="grid size-[54px] shrink-0 place-items-center rounded-full text-white"
            >
              <FileText size={28} strokeWidth={1.7} />
            </span>
            <div className="min-w-0 font-serif text-[12px]">
              <h3 className="font-bold">{title}</h3>
              <p className="mt-1">{desc}</p>
              <p style={{ color }} className="mt-1">
                {time}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
