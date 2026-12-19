'use client';

import {
  Bell,
  CalendarDays,
  FileText,
  Folder,
  Headset,
  IndianRupee,
  UserRound,
} from 'lucide-react';
import SideNavbar from '@/app/components/common/SideNavbar';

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

export default function UserSideNavbar({
  isOpen,
  isLoggingOut,
  onLogout,
  activeLabel = 'My Cases',
}: UserSideNavbarProps) {
  return (
    <SideNavbar
      ariaLabel="User navigation"
      variant="fixed"
      isOpen={isOpen}
      logoHref="/"
      items={navigation.map((item) => ({
        ...item,
        isActive: item.label === activeLabel,
      }))}
      userName="Client"
      userSubtitle="7854124586"
      userInitial="A"
      avatarBgClassName="bg-[#0789dc]"
      onLogout={onLogout}
      isLoggingOut={isLoggingOut}
    />
  );
}
