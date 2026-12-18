'use client';

import {
  Archive,
  ArrowRight,
  CheckCircle2,
  Clock,
  Folder,
  Hourglass,
} from 'lucide-react';
import type { CaseFilter } from '../types/case.types';

const stats = [
  {
    filter: 'All Cases',
    title: 'Total Cases',
    link: 'View all cases',
    Icon: Folder,
    color: '#1264dc',
    bg: '#e5effc',
  },
  {
    filter: 'Completed',
    title: 'Completed',
    link: 'View completed',
    Icon: CheckCircle2,
    color: '#16834d',
    bg: '#e4f3eb',
  },
  {
    filter: 'In Progress',
    title: 'In Progress',
    link: 'View in progress',
    Icon: Clock,
    color: '#d77c19',
    bg: '#fdf0e2',
  },
  {
    filter: 'Pending',
    title: 'Pending',
    link: 'View pending',
    Icon: Hourglass,
    color: '#4328dc',
    bg: '#efebfc',
  },
  {
    filter: 'Closed',
    title: 'Closed',
    link: 'View closed',
    Icon: Archive,
    color: '#344054',
    bg: '#f0f2f5',
  },
] as const;

export interface CaseStatsGridProps {
  getCount: (filter: CaseFilter) => number;
  onSelectFilter: (filter: CaseFilter) => void;
}

/**
 * Summary stat cards allowing quick filtering of user cases by status.
 */
export default function CaseStatsGrid({
  getCount,
  onSelectFilter,
}: CaseStatsGridProps) {
  return (
    <section className="grid grid-cols-2 gap-4 xl:grid-cols-5">
      {stats.map(({ filter, title, link, Icon, color, bg }) => (
        <button
          key={filter}
          type="button"
          onClick={() => onSelectFilter(filter)}
          className="flex min-h-[118px] items-start gap-4 rounded-lg border border-[#f5f5f5] bg-white p-[17px] text-left shadow-[0_1px_5px_#00000005]"
        >
          <span
            style={{ color, backgroundColor: bg }}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-lg"
          >
            <Icon size={28} strokeWidth={1.6} />
          </span>
          <span>
            <span className="block text-[25px] font-bold leading-7 text-black">
              {getCount(filter)}
            </span>
            <span className="mt-2 block text-[11px] font-semibold text-black">
              {title}
            </span>
            <span
              style={{ color }}
              className="mt-4 flex items-center gap-2 text-[11px] font-semibold"
            >
              {link}
              <ArrowRight size={13} />
            </span>
          </span>
        </button>
      ))}
    </section>
  );
}
