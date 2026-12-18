'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const statusStyles: Record<string, string> = {
  Discovery: 'bg-[#e5d9f2] text-[#7435b8]',
  Review: 'bg-[#dce9fc] text-[#5594ee]',
  Hearing: 'bg-[#fcebd3] text-[#e99425]',
  Pending: 'bg-[#d5e8df] text-[#237b56]',
};

export interface RecentCasesCardProps {
  cases: readonly (readonly string[])[];
}

/**
 * Table card displaying filtered recent cases for the advocate.
 */
export default function RecentCasesCard({ cases }: RecentCasesCardProps) {
  return (
    <section className="min-w-0 rounded-[9px] border border-[#bcbcbc] bg-white px-[32px] pb-3 pt-[20px]">
      <div className="mb-[18px] flex items-center justify-between px-3">
        <h2 className="text-[22px] font-bold text-[#987b40]">Recent Cases</h2>
        <Link
          href="/advocate/cases"
          className="flex items-center gap-1 font-bold text-[#987b40]"
        >
          View all Cases <ArrowRight size={19} />
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-[14px]">
          <thead className="bg-[#efefef]">
            <tr>
              {[
                'CASE No',
                'TITLE',
                'STATUS',
                'LAST ACTIVITY',
                'NEXT HEARING',
              ].map((h) => (
                <th key={h} className="px-3 py-[10px] font-medium">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {cases.map((c, i) => (
              <tr key={i} className="h-[43.5px] even:bg-[#f6f6f6]">
                <td className="px-3">{c[0]}</td>
                <td className="px-3">{c[1]}</td>
                <td className="px-2">
                  <span
                    className={`inline-flex items-center rounded-[8px] px-1.5 py-0.5 ${statusStyles[c[2]] ?? ''}`}
                  >
                    <span className="mr-0.5 size-[7px] rounded-full bg-current" />
                    {c[2]}
                  </span>
                </td>
                <td className="px-3">{c[3]}</td>
                <td className="px-3">{c[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!cases.length && (
          <p className="p-5 text-neutral-500">No matching cases.</p>
        )}
      </div>
    </section>
  );
}
