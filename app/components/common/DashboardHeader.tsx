'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { Bell, Menu } from 'lucide-react';

export interface DashboardHeaderProps {
  onToggleSidebar: () => void;
  sidebarOpen?: boolean;
  greeting?: string;
  subtitle?: string;
  avatarInitial?: string;
  avatarHref?: string;
  notificationsHref?: string;
  showNotificationDot?: boolean;
  leftActions?: ReactNode;
  className?: string;
  subtitleClassName?: string;
  greetingClassName?: string;
  rightContainerClassName?: string;
  menuIconSize?: number;
}

export default function DashboardHeader({
  onToggleSidebar,
  sidebarOpen,
  greeting = 'Welcome Back, Client',
  subtitle = 'Stay on top of your Cases, deadlines and client matters.',
  avatarInitial = 'C',
  avatarHref,
  notificationsHref,
  showNotificationDot = false,
  leftActions,
  className = 'flex h-[91px] items-center justify-between border-b border-black px-6',
  subtitleClassName = 'mt-1 text-[13px] text-[#777]',
  greetingClassName = 'font-serif text-[30px] font-bold leading-tight text-black',
  rightContainerClassName = 'flex items-center gap-6 pr-4',
  menuIconSize = 30,
}: DashboardHeaderProps) {
  const bellContent = (
    <>
      <Bell size={27} />
      {showNotificationDot && (
        <span className="absolute right-0 top-0 h-2 w-2 rounded-full border border-white bg-red-600" />
      )}
    </>
  );

  const avatarContent = (
    <>
      {avatarInitial}
      <span className="absolute bottom-0 right-0 h-[9px] w-[9px] rounded-full border border-white bg-green-600" />
    </>
  );

  return (
    <header className={className}>
      <div className="flex items-center gap-6">
        <button
          type="button"
          aria-label="Toggle sidebar"
          aria-expanded={sidebarOpen}
          onClick={onToggleSidebar}
          className="cursor-pointer"
        >
          <Menu size={menuIconSize} />
        </button>
        <div>
          <h1 className={greetingClassName}>{greeting}</h1>
          <p className={subtitleClassName}>{subtitle}</p>
        </div>
      </div>
      <div className={rightContainerClassName}>
        {leftActions}
        {notificationsHref ? (
          <Link
            href={notificationsHref}
            aria-label="Notifications"
            className="relative"
          >
            {bellContent}
          </Link>
        ) : (
          <span className="relative">{bellContent}</span>
        )}
        {avatarHref ? (
          <Link
            href={avatarHref}
            className="relative grid h-[38px] w-[38px] place-items-center rounded-full bg-black text-[27px] text-white"
          >
            {avatarContent}
          </Link>
        ) : (
          <span className="relative grid h-[38px] w-[38px] place-items-center rounded-full bg-black text-[27px] text-white">
            {avatarContent}
          </span>
        )}
      </div>
    </header>
  );
}
