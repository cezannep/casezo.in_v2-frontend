'use client';

import Link from 'next/link';
import {
  ArrowRight,
  CircleCheck,
  CircleDollarSign,
  CircleX,
  FileText,
  FolderOpen,
} from 'lucide-react';

const colors = {
  blue: 'bg-blue-50 text-blue-600',
  green: 'bg-emerald-50 text-emerald-700',
  purple: 'bg-violet-50 text-violet-700',
  red: 'bg-red-50 text-red-600',
};

const activities = [
  [FileText, 'Advocate Rohit Sharma submitted documents', '2 mins ago', 'blue'],
  [CircleCheck, 'Advocate Neha Kapoor verified', '30 mins ago', 'green'],
  [CircleX, 'Advocate Vikram Rao rejected', '1 hour ago', 'red'],
  [FolderOpen, 'New case registered: CAS-9930', '2 hours ago', 'purple'],
  [
    CircleDollarSign,
    'Payment received from Client Priya Mehta',
    '3 hours ago',
    'green',
  ],
] as const;

/**
 * Activity feed card showing recent admin verification, case, and payment events.
 */
export default function AdminRecentActivitiesCard() {
  return (
    <section className="flex-1 rounded-lg border border-neutral-200/80 bg-white p-4 shadow-[0_0_4px_#00000008]">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[15px] font-semibold">Recent Activities</h2>
        <Link
          href="/admin/activities"
          className="flex items-center gap-2 text-xs text-blue-600"
        >
          View all <ArrowRight size={15} />
        </Link>
      </div>
      <div className="space-y-6">
        {activities.map(([Icon, label, time, color]) => (
          <div key={label} className="flex items-start gap-3">
            <div
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-md ${colors[color]}`}
            >
              <Icon size={18} />
            </div>
            <div className="text-[11px] leading-relaxed text-neutral-700">
              {label}
              <div className="mt-1">{time}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
