'use client';

import type { Advocate } from '../../advocates/types/advocate.types';

export interface AdvocateReviewModalProps {
  advocate: Advocate | null;
  onClose: () => void;
}

/**
 * Modal dialog displaying pending advocate application details for review.
 */
export default function AdvocateReviewModal({
  advocate,
  onClose,
}: AdvocateReviewModalProps) {
  if (!advocate) return null;

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Advocate verification review"
        className="w-full max-w-md rounded-lg bg-white p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-semibold">{advocate.name}</h2>
        <p className="mt-3">{advocate.email}</p>
        <p className="mt-3">{advocate.bar}</p>
        <p className="mt-3">{advocate.experience}+ years</p>
        <p className="mt-3">{advocate.specialization}</p>
        <p className="mt-3">{advocate.joined}</p>
        <p className="mt-3 text-orange-600">{advocate.verification} verification</p>
        <button
          type="button"
          className="mt-5 rounded bg-black px-4 py-2 text-white"
          onClick={onClose}
        >
          Close
        </button>
      </section>
    </div>
  );
}
