'use client';

import Link from 'next/link';
import { ArrowRight, ChevronDown, Eye } from 'lucide-react';
import type { Advocate } from '../../advocates/types/advocate.types';

export interface VerificationRequestsCardProps {
  advocates: Advocate[];
  isLoading?: boolean;
  onSelectAdvocate: (advocate: Advocate) => void;
}

/**
 * Table card listing pending advocate verification applications.
 */
export default function VerificationRequestsCard({
  advocates,
  isLoading,
  onSelectAdvocate,
}: VerificationRequestsCardProps) {
  const pendingAdvocates = advocates.filter((a) => a.verification === 'Pending');

  return (
    <section className="rounded-lg border border-neutral-200/80 bg-white shadow-[0_0_4px_#00000008]">
      <div className="flex items-center justify-between p-4">
        <div>
          <h2 className="text-lg font-semibold">
            Advocate Verification Requests{' '}
            <span className="ml-2 rounded bg-orange-50 px-2 py-1 text-xs text-orange-500">
              {pendingAdvocates.length}
            </span>
          </h2>
          <p className="mt-1 text-xs text-neutral-600">
            Review and verify advocate applications
          </p>
        </div>
        <Link
          href="/admin/advocates?status=pending"
          className="flex items-center gap-2 text-xs text-blue-600"
        >
          View all requests <ArrowRight size={16} />
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-xs">
          <thead className="bg-[#f7f7f7] text-[10px] text-neutral-700">
            <tr>
              {['ADVOCATE', 'EXPERIENCE', 'APPLIED ON', 'STATUS', 'ACTIONS'].map(
                (t) => (
                  <th key={t} className="px-4 py-3 font-semibold">
                    {t}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {pendingAdvocates.slice(0, 5).map((advocate) => (
              <tr
                key={advocate.id}
                className="h-[64px] border-t border-neutral-100"
              >
                <td className="px-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-9 w-9 place-items-center rounded-full bg-neutral-200 font-semibold text-neutral-600">
                      {advocate.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <div className="font-semibold">{advocate.name}</div>
                      <div className="mt-1 text-[11px] text-neutral-600">
                        {advocate.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 text-neutral-700">
                  {advocate.experience}+ years
                  <div className="mt-1">{advocate.specialization}</div>
                </td>
                <td className="px-4 text-neutral-700">{advocate.joined}</td>
                <td className="px-4">
                  <span className="rounded bg-orange-50 px-2 py-1 text-orange-500">
                    ● Pending
                  </span>
                </td>
                <td className="px-4">
                  <button
                    type="button"
                    onClick={() => onSelectAdvocate(advocate)}
                    className="flex h-8 items-center gap-2 rounded border border-neutral-200 px-2"
                  >
                    <Eye size={13} />
                    Review
                    <span className="border-l pl-2">
                      <ChevronDown size={14} />
                    </span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {isLoading && (
          <p className="p-6 text-center text-xs text-neutral-500">
            Loading verification requests...
          </p>
        )}
        {!isLoading && !pendingAdvocates.length && (
          <p className="p-6 text-center text-xs text-neutral-500">
            No pending advocate verification requests.
          </p>
        )}
      </div>
    </section>
  );
}
