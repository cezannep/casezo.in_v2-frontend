'use client';

import type { ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';

export interface DetailFieldProps {
  icon: LucideIcon;
  label: string;
  value: ReactNode;
  fullWidth?: boolean;
  mono?: boolean;
}

export function DetailField({
  icon: Icon,
  label,
  value,
  fullWidth = false,
  mono = false,
}: DetailFieldProps) {
  return (
    <div
      className={`flex items-start gap-3 rounded-lg border border-neutral-100 bg-neutral-50/70 p-3 ${
        fullWidth ? 'sm:col-span-2' : ''
      }`}
    >
      <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-md border border-neutral-200/80 bg-white text-neutral-500">
        <Icon size={15} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[11px] font-medium uppercase tracking-wide text-neutral-500">
          {label}
        </p>
        <div
          className={`mt-0.5 break-words text-[13px] font-medium text-neutral-900 ${
            mono ? 'font-mono text-[12px]' : ''
          }`}
        >
          {value}
        </div>
      </div>
    </div>
  );
}
