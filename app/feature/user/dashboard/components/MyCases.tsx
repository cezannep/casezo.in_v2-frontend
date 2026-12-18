'use client';

import { useState } from 'react';
import { useCases } from '../hooks/useCases';
import { useLogout } from '../hooks/useLogout';
import type { LegalCase } from '../types/case.types';
import CaseDetailModal from './CaseDetailModal';
import CaseStatsGrid from './CaseStatsGrid';
import CasesTableSection from './CasesTableSection';
import DashboardHeader from './DashboardHeader';
import UserSideNavbar from './UserSideNavbar';

export default function MyCases() {
  const c = useCases();
  const { isLoggingOut, handleLogout } = useLogout();
  const [sidebar, setSidebar] = useState(true);
  const [detail, setDetail] = useState<LegalCase | null>(null);

  return (
    <div className="min-h-screen bg-white font-[Arial,sans-serif] text-[#111827]">
      <UserSideNavbar
        isOpen={sidebar}
        isLoggingOut={isLoggingOut}
        onLogout={handleLogout}
      />
      <div className={sidebar ? 'md:ml-[231px]' : ''}>
        <DashboardHeader
          sidebarOpen={sidebar}
          onToggleSidebar={() => setSidebar((prev) => !prev)}
        />
        <main className="px-[25px] pb-6 pt-[25px] lg:pr-[49px]">
          <CaseStatsGrid
            getCount={c.count}
            onSelectFilter={c.changeFilter}
          />
          <CasesTableSection
            search={c.search}
            filter={c.filter}
            rows={c.rows}
            page={c.page}
            pages={c.pages}
            size={c.size}
            total={c.total}
            onSearchChange={c.changeSearch}
            onFilterChange={c.changeFilter}
            onPageChange={c.setPage}
            onSizeChange={c.changeSize}
            onSelectCase={setDetail}
          />
        </main>
      </div>
      <CaseDetailModal legalCase={detail} onClose={() => setDetail(null)} />
    </div>
  );
}
