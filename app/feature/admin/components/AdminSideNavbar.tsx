'use client';

import {
  Bell,
  ContactRound,
  FolderOpen,
  Headphones,
  IndianRupee,
  Users,
  type LucideIcon,
} from 'lucide-react';
import SideNavbar from '@/app/components/common/SideNavbar';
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

  return (
    <SideNavbar
      ariaLabel="Admin navigation"
      variant="sticky"
      isOpen={isOpen}
      onClose={onClose}
      logoHref="/admin/dashboard"
      items={items.map((item) => ({
        ...item,
        isActive: isItemActive(item.href),
      }))}
      onNavClick={handleNavClick}
      userName={userName}
      userSubtitle={userPhone}
      onLogout={handleLogout}
      isLoggingOut={isLoggingOut}
    />
  );
}
