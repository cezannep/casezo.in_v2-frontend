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
  Search,
  Settings,
  WandSparkles,
} from 'lucide-react';
import SideNavbar from '@/app/components/common/SideNavbar';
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

export default function AdvocateSideNavbar({
  isOpen,
  onClose,
  activePath = 'dashboard',
}: AdvocateSideNavbarProps) {
  const { isLoggingOut, handleLogout } = useLogout({
    redirectTo: '/advocate-login',
  });

  return (
    <SideNavbar
      ariaLabel="Advocate navigation"
      variant="fixed"
      isOpen={isOpen}
      onClose={onClose}
      logoHref="/advocate/dashboard"
      items={nav.map(([Icon, label, path]) => ({
        Icon,
        label,
        href: `${base}/${path}`,
        isActive: path === activePath,
      }))}
      userName="Adersh PG"
      userSubtitle="K/3654/2026"
      avatarBgClassName="bg-[#086ba9]"
      onLogout={handleLogout}
      isLoggingOut={isLoggingOut}
      footerActions={
        <Link
          href={`${base}/settings`}
          className="flex h-11 items-center gap-3 rounded-lg border border-white px-4 text-[18px] transition-colors hover:bg-neutral-900"
        >
          <Settings size={25} />
          Settings
        </Link>
      }
    />
  );
}
