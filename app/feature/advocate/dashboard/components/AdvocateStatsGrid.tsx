'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  ClipboardCheck,
  Clock,
} from 'lucide-react';

const base = '/advocate';

const stats = [
  {
    icon: BriefcaseBusiness,
    count: 24,
    title: 'Active Cases',
    description: 'Active Legal Proceedings',
    link: 'View all Cases',
    path: 'cases',
    color: '#987b40',
    bg: '#fcf2df',
    line: '#e8c68a',
  },
  {
    icon: ClipboardCheck,
    count: 12,
    title: 'Task Pendings',
    description: 'Pending critical reviews',
    link: 'View tasks',
    path: 'tasks',
    color: '#7435b8',
    bg: '#e5d9f2',
    line: '#7435b8',
  },
  {
    icon: CalendarDays,
    count: 14,
    title: 'Hearings this Week',
    description: 'Upcoming court dates',
    link: 'View all Cases',
    path: 'cases',
    color: '#5594ee',
    bg: '#dce9fc',
    line: '#5594ee',
  },
  {
    icon: Clock,
    count: 10,
    title: 'Appointments',
    description: 'Appointments this month',
    link: 'View all Cases',
    path: 'appointments',
    color: '#237b56',
    bg: '#d5e8df',
    line: '#237b56',
  },
];

/**
 * KPI overview cards for active cases, pending tasks, hearings, and appointments.
 */
export default function AdvocateStatsGrid() {
  return (
    <section className="grid grid-cols-1 gap-[25px] sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((s) => (
        <article
          key={s.title}
          className="relative min-h-[172px] rounded-[9px] border border-[#bcbcbc] bg-white p-[23px]"
        >
          <div className="flex items-center gap-3">
            <div
              style={{ background: s.bg, color: s.color }}
              className="grid size-[58px] shrink-0 place-items-center rounded-[13px]"
            >
              <s.icon size={32} strokeWidth={1.6} />
            </div>
            <div>
              <div className="font-serif text-[40px] font-bold leading-none">
                {s.count}
              </div>
              <div className="mt-1 font-bold">{s.title}</div>
            </div>
          </div>
          <p className="mt-4 text-[14px] text-neutral-500">{s.description}</p>
          <Link
            href={`${base}/${s.path}`}
            style={{ color: s.color }}
            className="mt-5 flex items-center gap-1 font-bold"
          >
            {s.link}
            <ArrowRight size={19} />
          </Link>
          <svg
            viewBox="0 0 56 56"
            className="absolute bottom-4 right-4 w-[54px]"
            fill="none"
            stroke={s.line}
            strokeWidth="2.5"
          >
            <path
              d="M3 3V53H51M4 44L17 30L30 48L43 21L53 35"
              strokeLinejoin="round"
            />
          </svg>
        </article>
      ))}
    </section>
  );
}
