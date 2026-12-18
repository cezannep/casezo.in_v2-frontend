'use client';

import Link from 'next/link';
import { Bell, Menu, Plus, Search } from 'lucide-react';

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
    <header className="flex min-h-22.75 flex-wrap items-center justify-between gap-4 border-b border-black px-6 py-4">
      <div className="flex items-center gap-6">
        <button
          type="button"
          aria-label="Toggle sidebar"
          onClick={onToggleSidebar}
        >
          <Menu size={28} />
        </button>
        <div>
          <h1 className="font-serif text-[30px] font-bold leading-tight">
            Welcome Back, Adersh
          </h1>
          <p className="mt-1 text-[13px] text-neutral-500">
            Stay on top of your Cases, deadlines and client matters.
          </p>
        </div>
      </div>
      <div className="flex items-center gap-6">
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
        <Link
          href={`${base}/notifications`}
          aria-label="Notifications"
          className="relative"
        >
          <Bell size={27} />
          <span className="absolute right-0 top-0 size-2 rounded-full border border-white bg-red-600" />
        </Link>
        <Link
          href={`${base}/settings`}
          className="relative grid size-9.5 place-items-center rounded-full bg-black text-[28px] text-white"
        >
          A
          <span className="absolute bottom-0 right-0 size-2.5 rounded-full border border-white bg-green-600" />
        </Link>
      </div>
    </header>
  );
}
