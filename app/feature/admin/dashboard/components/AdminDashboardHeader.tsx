'use client';

import { Bell, Menu } from 'lucide-react';

export interface AdminDashboardHeaderProps {
  onToggleSidebar: () => void;
}

/**
 * Top header bar for the admin dashboard with sidebar toggle and status icons.
 */
export default function AdminDashboardHeader({
  onToggleSidebar,
}: AdminDashboardHeaderProps) {
  return (
    <header className="flex h-[91px] items-center gap-6 border-b border-black px-6">
      <button
        type="button"
        aria-label="Toggle sidebar"
        onClick={onToggleSidebar}
      >
        <Menu size={30} />
      </button>
      <div>
        <h1 className="font-serif text-[30px] font-bold leading-tight">
          Welcome Back, Client
        </h1>
        <p className="mt-1 text-[13px] text-neutral-500">
          Stay on top of your Cases, deadlines and client matters.
        </p>
      </div>
      <div className="ml-auto flex items-center gap-6">
        <Bell size={27} />
        <div className="relative grid h-10 w-10 place-items-center rounded-full bg-black text-2xl text-white">
          C
          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border border-white bg-green-600" />
        </div>
      </div>
    </header>
  );
}
