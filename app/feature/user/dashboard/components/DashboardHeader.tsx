'use client';

import CommonDashboardHeader from '@/app/components/common/DashboardHeader';

export interface DashboardHeaderProps {
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export default function DashboardHeader({
  sidebarOpen,
  onToggleSidebar,
}: DashboardHeaderProps) {
  return (
    <CommonDashboardHeader
      sidebarOpen={sidebarOpen}
      onToggleSidebar={onToggleSidebar}
      greeting="Welcome Back, Client"
      subtitle="Stay on top of your Cases, deadlines and client matters."
      avatarInitial="C"
      showNotificationDot
      greetingClassName="font-serif text-[30px] font-bold leading-tight text-black max-sm:text-xl"
      subtitleClassName="mt-1 text-[13px] text-[#777] max-sm:hidden"
    />
  );
}
