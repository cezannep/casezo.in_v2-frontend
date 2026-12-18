'use client';

import { Bell, Menu } from 'lucide-react';

export interface DashboardHeaderProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

/**
 * Top header bar with sidebar toggle, greeting, and user status indicators.
 */
export default function DashboardHeader({
  sidebarOpen,
  onToggleSidebar,
}: DashboardHeaderProps) {
  return (
    <header className="flex h-[91px] items-center justify-between border-b border-black px-6">
      <div className="flex items-center gap-6">
        <button
          type="button"
          aria-label="Toggle sidebar"
          aria-expanded={sidebarOpen}
          onClick={onToggleSidebar}
        >
          <Menu size={30} />
        </button>
        <div>
          <h1 className="font-serif text-[30px] font-bold leading-tight text-black max-sm:text-xl">
            Welcome Back, Client
          </h1>
          <p className="mt-1 text-[13px] text-[#777] max-sm:hidden">
            Stay on top of your Cases, deadlines and client matters.
          </p>
        </div>
      </div>
      <div className="flex items-center gap-6 pr-4">
        <span className="relative">
          <Bell size={27} />
          <span className="absolute right-0 top-0 h-2 w-2 rounded-full border border-white bg-red-600" />
        </span>
        <span className="relative grid h-[38px] w-[38px] place-items-center rounded-full bg-black text-[27px] text-white">
          C
          <span className="absolute bottom-0 right-0 h-[9px] w-[9px] rounded-full border border-white bg-green-600" />
        </span>
      </div>
    </header>
  );
}
