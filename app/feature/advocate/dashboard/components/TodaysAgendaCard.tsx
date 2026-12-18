'use client';

import Link from 'next/link';
import { ArrowRight, BriefcaseBusiness, CalendarDays } from 'lucide-react';

export interface TodaysAgendaCardProps {
  agenda: readonly (readonly string[])[];
}

/**
 * Card summarizing today's scheduled hearings, meetings, and reviews.
 */
export default function TodaysAgendaCard({ agenda }: TodaysAgendaCardProps) {
  return (
    <section className="overflow-hidden rounded-[9px] border border-[#bcbcbc] bg-white">
      <div className="flex items-center justify-between border-b border-[#bcbcbc] px-[18px] py-3">
        <h2 className="flex items-center gap-3 text-[18px] font-medium">
          <CalendarDays className="text-[#987b40]" size={28} />
          Today’s Agenda
        </h2>
        <Link
          href="/advocate/calendar"
          className="flex items-center gap-1 font-bold text-[#987b40]"
        >
          View full calender <ArrowRight size={19} />
        </Link>
      </div>
      <div className="grid sm:grid-cols-3">
        {agenda.map(([time, title, desc]) => (
          <div
            key={time}
            className="flex items-center gap-3 border-[#bcbcbc] px-5 py-3 last:border-r-0 sm:border-r"
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#fcf2df] text-[#987b40]">
              <BriefcaseBusiness size={20} />
            </span>
            <div>
              <p className="text-[11px] text-neutral-500">{time}</p>
              <p className="text-[13px] font-bold">{title}</p>
              <p className="text-[12px]">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
