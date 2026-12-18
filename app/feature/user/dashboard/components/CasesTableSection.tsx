'use client';

import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import type { CaseFilter, CaseStatus, LegalCase } from '../types/case.types';

const tabs: CaseFilter[] = [
  'All Cases',
  'In Progress',
  'Pending',
  'Completed',
  'Closed',
];

const badges: Record<CaseStatus, string> = {
  'In Progress': 'bg-[#e5effc] text-[#1264dc]',
  Pending: 'bg-[#fdf0e2] text-[#d77c19]',
  Completed: 'bg-[#e4f3eb] text-[#16834d]',
  Closed: 'bg-[#f3f4f6] text-[#475569]',
};

const pageButton =
  'grid h-10 w-10 place-items-center rounded-md border border-[#ededed] bg-white disabled:opacity-40';

export interface CasesTableSectionProps {
  search: string;
  filter: CaseFilter;
  rows: LegalCase[];
  page: number;
  pages: number;
  size: number;
  total: number;
  onSearchChange: (value: string) => void;
  onFilterChange: (filter: CaseFilter) => void;
  onPageChange: (page: number) => void;
  onSizeChange: (size: number) => void;
  onSelectCase: (legalCase: LegalCase) => void;
}

/**
 * Searchable, filterable, and paginated cases list panel.
 */
export default function CasesTableSection({
  search,
  filter,
  rows,
  page,
  pages,
  size,
  total,
  onSearchChange,
  onFilterChange,
  onPageChange,
  onSizeChange,
  onSelectCase,
}: CasesTableSectionProps) {
  return (
    <section className="mt-4 rounded-lg border border-[#f4f4f4] shadow-[0_1px_5px_#00000004]">
      <div className="px-[13px] pt-[14px]">
        <div className="relative">
          <Search size={19} className="absolute left-3 top-3 text-slate-600" />
          <input
            aria-label="Search cases"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search cases by title, lawyer, case ID..."
            className="h-[42px] w-full rounded-md border border-[#e9e9e9] bg-white pl-10 pr-4 text-[14px] outline-none focus:border-[#d18b38]"
          />
        </div>
        <nav
          className="mt-[17px] flex gap-8 overflow-x-auto border-b border-[#f6f6f6] px-1"
          aria-label="Case status"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => onFilterChange(tab)}
              aria-pressed={filter === tab}
              className={`h-[45px] shrink-0 border-b-2 px-2 text-[12px] font-medium ${
                filter === tab
                  ? 'border-[#d18429] text-[#c87519]'
                  : 'border-transparent text-slate-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-2">
        {rows.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectCase(item)}
            className="grid min-h-[84px] w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-[#f4f4f4] px-[18px] text-left md:grid-cols-[49%_22%_1fr_40px]"
          >
            <span className="flex min-w-0 items-center gap-6.5">
              <span
                style={{ color: item.color, backgroundColor: item.background }}
                className="grid h-[46px] w-[47px] shrink-0 place-items-center rounded-lg text-[18px] font-semibold"
              >
                {item.initials}
              </span>
              <span className="min-w-0">
                <span className="block text-[16px] font-semibold text-[#10172c]">
                  {item.title}
                </span>
                <span className="mt-2 block text-[14px] text-slate-600">
                  {item.lawyer} <span className="mx-2">•</span> {item.id}
                </span>
              </span>
            </span>
            <span
              className={`w-[81px] rounded px-1 py-1 text-center text-[11px] font-medium ${badges[item.status]}`}
            >
              {item.status}
            </span>
            <span className="text-[12px] text-slate-600">
              Updated {item.updated}
            </span>
            <span className="grid h-full place-items-center bg-[#fafafa] text-slate-600">
              <ChevronRight size={18} />
            </span>
          </button>
        ))}
        {!rows.length && (
          <p className="p-12 text-center text-slate-500">No cases found.</p>
        )}
      </div>
      <footer className="flex min-h-[87px] flex-wrap items-center justify-between gap-4 px-[18px] text-[12px] text-slate-600">
        <span>
          Showing {total ? (page - 1) * size + 1 : 0} to{' '}
          {Math.min(page * size, total)} of {total} cases
        </span>
        <div className="flex items-center gap-[10px]">
          <button
            type="button"
            aria-label="Previous page"
            className={pageButton}
            disabled={page === 1}
            onClick={() => onPageChange(page - 1)}
          >
            <ChevronLeft size={17} />
          </button>
          <span className="grid h-10 w-10 place-items-center rounded-md border border-[#d18429] bg-[#fff8ef] text-[#c87519]">
            {page}
          </span>
          <button
            type="button"
            aria-label="Next page"
            className={pageButton}
            disabled={page >= pages}
            onClick={() => onPageChange(page + 1)}
          >
            <ChevronRight size={17} />
          </button>
          <select
            aria-label="Cases per page"
            value={size}
            onChange={(e) => onSizeChange(Number(e.target.value))}
            className="ml-4 h-10 rounded-md border border-[#ededed] bg-white px-3 text-[13px]"
          >
            {[5, 10, 20, 50].map((pageSize) => (
              <option key={pageSize} value={pageSize}>
                {pageSize}
              </option>
            ))}
          </select>
          <span>per page</span>
        </div>
      </footer>
    </section>
  );
}
