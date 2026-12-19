'use client';

import Modal from '@/app/components/common/Modal';
import type { Advocate } from '../../advocates/types/advocate.types';

export interface AdvocateReviewModalProps {
  advocate: Advocate | null;
  onClose: () => void;
}

export default function AdvocateReviewModal({
  advocate,
  onClose,
}: AdvocateReviewModalProps) {
  return (
    <Modal
      isOpen={Boolean(advocate)}
      onClose={onClose}
      ariaLabel="Advocate verification review"
      title={advocate?.name}
      showCloseButton={false}
    >
      {advocate && (
        <>
          <p className="mt-3">{advocate.email}</p>
          <p className="mt-3">{advocate.bar}</p>
          <p className="mt-3">{advocate.experience}+ years</p>
          <p className="mt-3">{advocate.specialization}</p>
          <p className="mt-3">{advocate.joined}</p>
          <p className="mt-3 text-orange-600">
            {advocate.verification} verification
          </p>
          <button
            type="button"
            className="mt-5 rounded bg-black px-4 py-2 text-white"
            onClick={onClose}
          >
            Close
          </button>
        </>
      )}
    </Modal>
  );
}
