'use client';

import Link from 'next/link';
import { Plus, Search } from 'lucide-react';
import DashboardHeader from '@/app/components/common/DashboardHeader';

const base = '/advocate';

export interface AdvocateDashboardHeaderProps {
  onToggleSidebar: () => void;
  query: string;
  onQueryChange: (value: string) => void;
}

export default function AdvocateDashboardHeader({
  onToggleSidebar,
  query,
  onQueryChange,
}: AdvocateDashboardHeaderProps) {
  return (
    <DashboardHeader
      onToggleSidebar={onToggleSidebar}
      greeting="Welcome Back, Adersh"
      subtitle="Stay on top of your Cases, deadlines and client matters."
      avatarInitial="A"
      avatarHref={`${base}/settings`}
      notificationsHref={`${base}/notifications`}
      showNotificationDot
      menuIconSize={28}
      className="flex min-h-22.75 flex-wrap items-center justify-between gap-4 border-b border-black px-6 py-4"
      subtitleClassName="mt-1 text-[13px] text-neutral-500"
      rightContainerClassName="flex items-center gap-6"
      leftActions={
        <>
          <label className="flex h-10.75 w-72.5 items-center gap-2 rounded-lg border border-[#bcbcbc] px-3 text-neutral-500 max-sm:w-[200px]">
            <Search size={24} />
            <input
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="Search cases, documents,tasks"
              className="min-w-0 flex-1 font-serif text-[13px] outline-none"
            />
            <kbd className="border text-[10px] text-neutral-400">Ctrl+K</kbd>
          </label>
          <Link
            href={`${base}/cases/new`}
            className="flex h-10.25 items-center gap-2 rounded-lg bg-[#987b40] px-4 font-serif text-[13px] text-white"
          >
            <Plus size={17} />
            New Case
          </Link>
        </>
      }
    />
  );
}
