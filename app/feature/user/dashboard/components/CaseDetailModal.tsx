'use client';

import Modal from '@/app/components/common/Modal';
import type { LegalCase } from '../types/case.types';

export interface CaseDetailModalProps {
  legalCase: LegalCase | null;
  onClose: () => void;
}

export default function CaseDetailModal({
  legalCase,
  onClose,
}: CaseDetailModalProps) {
  return (
    <Modal
      isOpen={Boolean(legalCase)}
      onClose={onClose}
      ariaLabel="Case details"
      closeButtonLabel="Close details"
      title={legalCase?.title}
      titleClassName="pr-8 text-xl font-semibold"
    >
      {legalCase && (
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <p>Case ID: {legalCase.id}</p>
          <p>Advocate: {legalCase.lawyer}</p>
          <p>Status: {legalCase.status}</p>
          <p>Updated {legalCase.updated}</p>
        </div>
      )}
    </Modal>
  );
}
