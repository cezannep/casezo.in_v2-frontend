'use client';

import Link from 'next/link';
import {
  Bell,
  ContactRound,
  FolderOpen,
  Headphones,
  IndianRupee,
  LogOut,
  Users,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useAdminSideNavbar } from '../hooks/useAdminSideNavbar';

export interface AdminNavItem {
  label: string;
  href: string;
  Icon: LucideIcon;
}

export const ADMIN_NAV_ITEMS: readonly AdminNavItem[] = [
  { label: 'Dashboard', href: '/admin/dashboard', Icon: FolderOpen },
  { label: 'Advocates', href: '/admin/advocates', Icon: ContactRound },
  { label: 'Users', href: '/admin/users', Icon: Users },
  { label: 'Add Plans', href: '/admin/plans', Icon: Bell },
  { label: 'Support', href: '/admin/support', Icon: Headphones },
  { label: 'Payments', href: '/admin/payments', Icon: IndianRupee },
];

export interface AdminSideNavbarProps {
  isOpen?: boolean;
  onClose?: () => void;
  activePath?: string;
  items?: readonly AdminNavItem[];
  userName?: string;
  userPhone?: string;
  logoutHref?: string;
}

export default function AdminSideNavbar({

  isOpen = true,
  onClose,
  activePath,
  items = ADMIN_NAV_ITEMS,
  userName = 'Admin',
  userPhone = '7854124586',
  logoutHref = '/admin-login',

}: AdminSideNavbarProps) {
  const { isLoggingOut, isItemActive, handleNavClick, handleLogout } =
    useAdminSideNavbar({ activePath, logoutHref, onClose });

  const displayName = userName;
  const displaySubtitle = userPhone;

  return (
    <aside
      aria-label="Admin navigation"
      aria-hidden={!isOpen}
      className={`${
        isOpen ? 'w-57.75' : 'invisible w-0 overflow-hidden'
      } sticky top-0 flex h-screen shrink-0 flex-col bg-black text-white transition-[width] duration-200 max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-40`}
    >
      <div className="relative flex h-full w-57.75 flex-col px-4.25">
        {onClose && (
          <button
            type="button"
            aria-label="Close sidebar"
            onClick={onClose}
            className="absolute right-3 top-3 rounded p-1 text-neutral-400 hover:bg-neutral-900 hover:text-white md:hidden"
          >
            <X size={18} />
          </button>
        )}

        <Link
          href="/admin/dashboard"
          className="pb-8 pl-3.25 pt-6 text-[30px] font-bold tracking-[-1px]"
        >
          casezo.in
        </Link>

        <nav className="flex flex-col gap-4.25">
          {items.map(({ label, href, Icon }) => {
            const isActive = isItemActive(href);

            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                onClick={handleNavClick}
                className={`flex h-11.25 items-center gap-3 whitespace-nowrap rounded-[9px] border px-4 text-[18px] transition-colors ${
                  isActive
                    ? 'border-[#c7ad37] bg-[#645400] text-white'
                    : 'border-transparent hover:bg-neutral-900'
                }`}
              >
                <Icon size={26} strokeWidth={1.7} />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-3.5 pb-6 pt-4">
          <div className="flex h-15.75 items-center gap-3 rounded-lg border border-[#777] bg-[#171717] px-4">
            <span className="grid size-9.5 shrink-0 place-items-center rounded-full bg-[#086cae] text-[24px]">
              {displayName.charAt(0).toUpperCase()}
            </span>
            <div className="min-w-0 text-[18px] leading-5">
              <div className="truncate">{displayName}</div>
              <div className="truncate text-[12px] text-gray-300">
                {displaySubtitle}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex h-11 w-full cursor-pointer items-center gap-3 rounded-lg border border-white px-4 text-[18px] transition-colors hover:bg-neutral-900 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <LogOut size={25} />
            {isLoggingOut ? 'Logging out...' : 'Logout'}
          </button>
        </div>
      </div>
    </aside>
  );
}
