'use client';

import Link from 'next/link';
import { BriefcaseBusiness, Upload } from 'lucide-react';

/**
 * Quick action shortcuts for uploading documents and adding tasks.
 */
export default function QuickActionsCard() {
  return (
    <section className="rounded-[9px] bg-black px-4 py-3 text-white">
      <h2 className="mb-2">Quick Actions</h2>
      <div className="grid grid-cols-2 gap-3">
        <Link
          href="/advocate/documents/upload"
          className="flex h-[76px] flex-col items-center justify-center gap-1 rounded-[9px] bg-[#383838] text-[13px]"
        >
          <Upload size={32} strokeWidth={1.6} />
          Upload Document
        </Link>
        <Link
          href="/advocate/tasks/new"
          className="flex h-[76px] flex-col items-center justify-center gap-1 rounded-[9px] bg-[#383838] text-[13px]"
        >
          <BriefcaseBusiness size={32} strokeWidth={1.6} />
          Add task
        </Link>
      </div>
    </section>
  );
}
