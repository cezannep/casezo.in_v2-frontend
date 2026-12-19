'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { LogOut, X, type LucideIcon } from 'lucide-react';

export interface SideNavItem {
  label: string;
  href: string;
  Icon: LucideIcon;
  isActive?: boolean;
}

export interface SideNavbarProps {
  ariaLabel?: string;
  isOpen?: boolean;
  onClose?: () => void;
  logoHref?: string;
  items: readonly SideNavItem[];
  onNavClick?: () => void;
  userName: string;
  userSubtitle: string;
  userInitial?: string;
  avatarBgClassName?: string;
  onLogout: () => void;
  isLoggingOut?: boolean;
  footerActions?: ReactNode;
  variant?: 'sticky' | 'fixed';
}

export default function SideNavbar({
  ariaLabel = 'Navigation',
  isOpen = true,
  onClose,
  logoHref = '/',
  items,
  onNavClick,
  userName,
  userSubtitle,
  userInitial,
  avatarBgClassName = 'bg-[#086cae]',
  onLogout,
  isLoggingOut = false,
  footerActions,
  variant = 'fixed',
}: SideNavbarProps) {
  if (variant === 'fixed' && !isOpen) return null;

  const initial = (userInitial ?? userName.charAt(0)).toUpperCase();

  const asideClassName =
    variant === 'sticky'
      ? `${
          isOpen ? 'w-57.75' : 'invisible w-0 overflow-hidden'
        } sticky top-0 flex h-screen shrink-0 flex-col bg-black text-white transition-[width] duration-200 max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-40`
      : 'fixed inset-y-0 left-0 z-30 flex w-[231px] flex-col bg-black px-4 text-white max-lg:shadow-xl';

  return (
    <aside
      aria-label={ariaLabel}
      aria-hidden={variant === 'sticky' ? !isOpen : undefined}
      className={asideClassName}
    >
      <div
        className={
          variant === 'sticky'
            ? 'relative flex h-full w-57.75 flex-col px-4.25'
            : 'relative flex h-full flex-col'
        }
      >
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
          href={logoHref}
          className="pb-8 pl-3.25 pt-6 text-[30px] font-bold tracking-[-1px]"
        >
          casezo.in
        </Link>

        <nav className="flex flex-col gap-4.25">
          {items.map(({ label, href, Icon, isActive }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive ? 'page' : undefined}
              onClick={onNavClick}
              className={`flex h-11.25 items-center gap-3 whitespace-nowrap rounded-[9px] border px-4 text-[18px] transition-colors ${
                isActive
                  ? 'border-[#c7ad37] bg-[#645400] text-white'
                  : 'border-transparent hover:bg-neutral-900'
              }`}
            >
              <Icon size={26} strokeWidth={1.7} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto space-y-3.5 pb-6 pt-4">
          <div className="flex h-15.75 items-center gap-3 rounded-lg border border-[#777] bg-[#171717] px-4">
            <span
              className={`grid size-9.5 shrink-0 place-items-center rounded-full ${avatarBgClassName} text-[24px]`}
            >
              {initial}
            </span>
            <div className="min-w-0 text-[18px] leading-5">
              <div className="truncate">{userName}</div>
              <div className="truncate text-[12px] text-gray-300">
                {userSubtitle}
              </div>
            </div>
          </div>

          {footerActions}

          <button
            type="button"
            onClick={onLogout}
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
