'use client';

import { X } from 'lucide-react';
import type { LegalCase } from '../types/case.types';

export interface CaseDetailModalProps {
  legalCase: LegalCase | null;
  onClose: () => void;
}

/**
 * Dialog displaying summary details for the selected case.
 */
export default function CaseDetailModal({
  legalCase,
  onClose,
}: CaseDetailModalProps) {
  if (!legalCase) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Case details"
        className="w-full max-w-md rounded-lg bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close details"
          className="float-right"
          onClick={onClose}
        >
          <X />
        </button>
        <h2 className="pr-8 text-xl font-semibold">{legalCase.title}</h2>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <p>Case ID: {legalCase.id}</p>
          <p>Advocate: {legalCase.lawyer}</p>
          <p>Status: {legalCase.status}</p>
          <p>Updated {legalCase.updated}</p>
        </div>
      </div>
    </div>
  );
}
