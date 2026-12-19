'use client';

import { useState } from 'react';
import { useAdvocates } from '../../advocates/hooks/useAdvocates';
import type { Advocate } from '../../advocates/types/advocate.types';
import AdminSideNavbar from '../../components/AdminSideNavbar';
import { specializations } from '../data/dashboard.data';
import AdminDashboardHeader from './AdminDashboardHeader';
import AdminRecentActivitiesCard from './AdminRecentActivitiesCard';
import AdminStatsGrid from './AdminStatsGrid';
import AdvocateReviewModal from './AdvocateReviewModal';
import TopSpecializationsCard from './TopSpecializationsCard';
import VerificationOverviewCard from './VerificationOverviewCard';
import VerificationRequestsCard from './VerificationRequestsCard';
import VerificationStatsChart from './VerificationStatsChart';

export default function AdminDashboard() {
  const [open, setOpen] = useState(true);
  const {
    rows: advocates,
    isLoading,
    statsCounts,
    updatingId,
    updateVerificationStatus,
  } = useAdvocates();
  const [selected, setSelected] = useState<Advocate | null>(null);

  return (
    <div className="flex min-h-screen bg-white text-sm text-[#171717] [font-family:Arial,sans-serif]">
      <AdminSideNavbar
        isOpen={open}
        onClose={() => setOpen(false)}
      />
      <main className="min-w-0 flex-1">
        <AdminDashboardHeader onToggleSidebar={() => setOpen((prev) => !prev)} />
        <div className="space-y-5 p-5">
          <AdminStatsGrid
            total={statsCounts.total}
            verified={statsCounts.verified}
            pending={statsCounts.pending}
            rejected={statsCounts.rejected}
          />
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,2.28fr)_minmax(0,1fr)]">
            <div className="space-y-4">
              <VerificationRequestsCard
                advocates={advocates}
                isLoading={isLoading}
                onSelectAdvocate={setSelected}
              />
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.27fr_1fr]">
                <VerificationStatsChart />
                <TopSpecializationsCard specializations={specializations} />
              </div>
            </div>
            <div className="flex flex-col space-y-5">
              <VerificationOverviewCard
                total={statsCounts.total}
                verified={statsCounts.verified}
                pending={statsCounts.pending}
                rejected={statsCounts.rejected}
              />
              <AdminRecentActivitiesCard />
            </div>
          </div>
        </div>
      </main>
      <AdvocateReviewModal
        advocate={selected}
        onClose={() => setSelected(null)}
        isUpdating={Boolean(selected && updatingId === selected.id)}
        onApprove={async (advocate) => {
          const ok = await updateVerificationStatus(advocate, 'approve');
          if (ok) setSelected(null);
        }}
        onReject={async (advocate) => {
          const ok = await updateVerificationStatus(advocate, 'reject');
          if (ok) setSelected(null);
        }}
      />
    </div>
  );
}
