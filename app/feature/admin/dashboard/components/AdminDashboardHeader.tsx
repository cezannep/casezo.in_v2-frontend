'use client';

import DashboardHeader from '@/app/components/common/DashboardHeader';

export interface AdminDashboardHeaderProps {
  onToggleSidebar: () => void;
}

export default function AdminDashboardHeader({
  onToggleSidebar,
}: AdminDashboardHeaderProps) {
  return (
    <DashboardHeader
      onToggleSidebar={onToggleSidebar}
      greeting="Welcome Back, Client"
      subtitle="Stay on top of your Cases, deadlines and client matters."
      avatarInitial="C"
      className="flex h-[91px] items-center justify-between border-b border-black px-6"
      subtitleClassName="mt-1 text-[13px] text-neutral-500"
      rightContainerClassName="ml-auto flex items-center gap-6"
    />
  );
}
