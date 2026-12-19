'use client';

import AdvocateDetailModal from '../../advocates/components/AdvocateDetailModal';
import type { Advocate } from '../../advocates/types/advocate.types';

export interface AdvocateReviewModalProps {
  advocate: Advocate | null;
  onClose: () => void;
  onApprove: (advocate: Advocate) => Promise<void> | void;
  onReject: (advocate: Advocate) => Promise<void> | void;
  isUpdating?: boolean;
}

export default function AdvocateReviewModal({
  advocate,
  onClose,
  onApprove,
  onReject,
  isUpdating = false,
}: AdvocateReviewModalProps) {
  return (
    <AdvocateDetailModal
      advocate={advocate}
      onClose={onClose}
      onApprove={onApprove}
      onReject={onReject}
      isUpdating={isUpdating}
    />
  );
}
