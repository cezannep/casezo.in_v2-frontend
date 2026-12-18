'use client';

import { useState } from 'react';
import { activities, agenda, cases } from '../data/dashboard.data';
import AdvocateDashboardHeader from './AdvocateDashboardHeader';
import AdvocateSideNavbar from './AdvocateSideNavbar';
import AdvocateStatsGrid from './AdvocateStatsGrid';
import QuickActionsCard from './QuickActionsCard';
import RecentActivitiesCard from './RecentActivitiesCard';
import RecentCasesCard from './RecentCasesCard';
import TodaysAgendaCard from './TodaysAgendaCard';

export default function AdvocateDashboard() {
  const [open, setOpen] = useState(true);
  const [query, setQuery] = useState('');

  const filtered = cases.filter((c) =>
    c.join(' ').toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="min-h-screen bg-white text-[14px] text-black [font-family:Arial,sans-serif]">
      <AdvocateSideNavbar isOpen={open} onClose={() => setOpen(false)} />
      <main className={open ? 'lg:ml-[231px]' : ''}>
        <AdvocateDashboardHeader
          onToggleSidebar={() => setOpen((prev) => !prev)}
          query={query}
          onQueryChange={setQuery}
        />
        <div className="space-y-[19px] px-[23px] py-[21px]">
          <AdvocateStatsGrid />
          <div className="grid gap-[21px] xl:grid-cols-[1.84fr_1fr]">
            <RecentCasesCard cases={filtered} />
            <RecentActivitiesCard activities={activities} />
            <TodaysAgendaCard agenda={agenda} />
            <QuickActionsCard />
          </div>
        </div>
      </main>
    </div>
  );
}
