'use client';

import Link from 'next/link';
import {
  ArrowRight,
  CircleCheck,
  CircleX,
  Clock,
  FileText,
  Users,
} from 'lucide-react';

export interface AdminStatsGridProps {
  total: number;
  verified: number;
  pending: number;
  rejected: number;
}

const colors = {
  blue: 'bg-blue-50 text-blue-600',
  green: 'bg-emerald-50 text-emerald-700',
  orange: 'bg-orange-50 text-orange-500',
  purple: 'bg-violet-50 text-violet-700',
};

/**
 * KPI overview cards for advocate counts and total platform cases.
 */
export default function AdminStatsGrid({
  total,
  verified,
  pending,
  rejected,
}: AdminStatsGridProps) {
  const verifiedPct = total ? `${((verified / total) * 100).toFixed(1)}%` : '0%';

  const stats = [
    [
      Users,
      String(total),
      'Total Advocates',
      `• ${pending} Pending Verification`,
      'View all advocates',
      'advocates',
      'blue',
    ],
    [
      CircleCheck,
      String(verified),
      'Verified Advocates',
      `${verifiedPct} of total`,
      'View verified',
      'advocates?status=verified',
      'green',
    ],
    [
      Clock,
      String(pending),
      'Pending Verification',
      'Requires attention',
      'Review now',
      'advocates?status=pending',
      'orange',
    ],
    [
      CircleX,
      String(rejected),
      'Rejected Advocates',
      '',
      'View rejected',
      'advocates?status=rejected',
      'purple',
    ],
    [
      FileText,
      '842',
      'Total Cases',
      '+28 this week',
      'View all cases',
      'cases',
      'blue',
    ],
  ] as const;

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
      {stats.map(([Icon, n, title, sub, link, path, color]) => (
        <article
          key={title}
          className="flex min-h-[147px] flex-col rounded-lg border border-neutral-200/80 bg-white p-4 shadow-[0_0_4px_#00000008]"
        >
          <div className="flex gap-4">
            <div
              className={`grid h-12 w-12 shrink-0 place-items-center rounded-lg ${colors[color]}`}
            >
              <Icon size={28} />
            </div>
            <div>
              <div className="text-[23px] font-semibold leading-tight">
                {n}
              </div>
              <div className="mt-2 whitespace-nowrap text-xs">{title}</div>
              <div className="mt-2 text-[11px] text-neutral-600">{sub}</div>
            </div>
          </div>
          <Link
            href={'/admin/' + path}
            className={`mt-auto flex items-center gap-2 pt-4 text-xs font-medium ${
              color === 'green' ? 'text-emerald-700' : 'text-blue-600'
            }`}
          >
            {link}
            <ArrowRight size={15} />
          </Link>
        </article>
      ))}
    </section>
  );
}
