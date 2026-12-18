'use client';

import Link from 'next/link';
import {
  Bell,
  CalendarDays,
  FileText,
  Folder,
  Headset,
  IndianRupee,
  LogOut,
  UserRound,
} from 'lucide-react';

const navigation = [
  { label: 'My Cases', href: '/user/cases', Icon: Folder },
  { label: 'Meetings', href: '/user/meetings', Icon: CalendarDays },
  { label: 'Messages', href: '/user/messages', Icon: Bell },
  { label: 'Support', href: '/user/support', Icon: Headset },
  { label: 'Request Docs', href: '/user/request-docs', Icon: FileText },
  { label: 'Refunds', href: '/user/refunds', Icon: IndianRupee },
  { label: 'Advocates', href: '/user/advocates', Icon: UserRound },
];

export interface UserSideNavbarProps {
  isOpen: boolean;
  isLoggingOut: boolean;
  onLogout: () => void;
  activeLabel?: string;
}

/**
 * Collapsible side navigation bar for the user dashboard.
 */
export default function UserSideNavbar({
  isOpen,
  isLoggingOut,
  onLogout,
  activeLabel = 'My Cases',
}: UserSideNavbarProps) {
  if (!isOpen) return null;

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-[231px] flex-col bg-black px-[17px] text-white max-md:shadow-xl">
      <Link
        href="/"
        className="mb-[35px] mt-[25px] text-center text-[30px] font-bold tracking-[-1px]"
      >
        casezo.in
      </Link>
      <nav className="flex flex-col gap-[19px]">
        {navigation.map(({ label, href, Icon }) => (
          <Link
            key={label}
            href={href}
            className={`flex h-[45px] items-center gap-2 rounded-[9px] border px-[17px] text-[18px] ${
              label === activeLabel
                ? 'border-[#d8bb36] bg-[#655400]'
                : 'border-transparent'
            }`}
          >
            <Icon size={27} strokeWidth={1.7} />
            {label}
          </Link>
        ))}
      </nav>
      <div className="mb-6 mt-auto space-y-[14px]">
        <div className="flex h-[63px] items-center gap-3 rounded-[8px] border border-[#777] bg-[#181818] px-[17px]">
          <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-[#0789dc] text-[27px]">
            A
          </span>
          <div className="text-[18px] leading-5">
            Client
            <div className="text-[12px] text-gray-300">7854124586</div>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          disabled={isLoggingOut}
          className="flex h-[44px] w-full cursor-pointer items-center gap-2 rounded-[8px] border border-white px-[17px] text-[18px] transition-colors hover:bg-neutral-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <LogOut size={27} /> {isLoggingOut ? 'Logging out...' : 'Logout'}
        </button>
      </div>
    </aside>
  );
}
