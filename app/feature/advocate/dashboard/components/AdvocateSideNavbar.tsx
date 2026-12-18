'use client';

import Link from 'next/link';
import {
  CalendarDays,
  ContactRound,
  FileText,
  FolderOpen,
  Headset,
  Home,
  IndianRupee,
  LogOut,
  Search,
  Settings,
  WandSparkles,
  X,
} from 'lucide-react';
import { useLogout } from '@/app/feature/user/dashboard/hooks/useLogout';

const base = '/advocate';

const nav = [
  [Home, 'Dashboard', 'dashboard'],
  [FolderOpen, 'Cases', 'cases'],
  [FileText, 'Documents', 'documents'],
  [CalendarDays, 'Calendar', 'calendar'],
  [ContactRound, 'Appointments', 'appointments'],
  [WandSparkles, 'Summarize', 'summarize'],
  [Search, 'Notebook Mode', 'notebook'],
  [Headset, 'Support', 'support'],
  [FileText, 'Request Docs', 'request-docs'],
  [IndianRupee, 'Payments', 'payments'],
] as const;

export interface AdvocateSideNavbarProps {
  isOpen: boolean;
  onClose: () => void;
  activePath?: string;
}

/**
 * Collapsible side navigation bar for the advocate dashboard.
 */
export default function AdvocateSideNavbar({
  isOpen,
  onClose,
  activePath = 'dashboard',
}: AdvocateSideNavbarProps) {
  const { isLoggingOut, handleLogout } = useLogout({
    redirectTo: '/advocate-login',
  });

  if (!isOpen) return null;

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-[231px] flex-col bg-black px-4 py-6 text-white max-lg:shadow-xl">
      <div className="mb-9 pl-[30px] text-[29px] font-bold tracking-tight">
        casezo.in
      </div>
      <button
        type="button"
        aria-label="Close sidebar"
        onClick={onClose}
        className="absolute right-2 top-2 lg:hidden"
      >
        <X size={18} />
      </button>
      <nav className="space-y-[17px]">
        {nav.map(([Icon, label, path]) => (
          <Link
            key={path}
            href={`${base}/${path}`}
            className={`flex h-[45px] items-center gap-2 rounded-[8px] px-[18px] text-[18px] ${
              path === activePath
                ? 'border border-[#e6c525] bg-[#645400] text-[#fff3be]'
                : 'hover:bg-neutral-900'
            }`}
          >
            <Icon size={26} strokeWidth={1.7} />
            {label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto space-y-2 pt-6">
        <div className="mb-[22px] flex items-center gap-3 rounded-[8px] border border-neutral-500 bg-[#171717] px-4 py-3">
          <span className="grid size-[38px] shrink-0 place-items-center rounded-full bg-[#086ba9] text-[28px]">
            A
          </span>
          <div className="min-w-0 text-[16px]">
            <div className="truncate">Adersh PG</div>
            <div className="text-[11px]">K/3654/2026</div>
          </div>
        </div>
        <Link
          href={`${base}/settings`}
          className="flex h-[45px] items-center gap-2 rounded-[8px] border border-white px-5 text-[18px]"
        >
          <Settings size={26} />
          Settings
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="flex h-[45px] w-full cursor-pointer items-center gap-2 rounded-[8px] border border-white px-5 text-[18px] transition-colors hover:bg-neutral-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LogOut size={26} />
          {isLoggingOut ? 'Logging out...' : 'Logout'}
        </button>
      </div>
    </aside>
  );
}
