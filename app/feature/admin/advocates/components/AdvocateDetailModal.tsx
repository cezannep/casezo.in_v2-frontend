'use client';

import {
  Ban,
  Briefcase,
  Calendar,
  CheckCircle2,
  Mail,
  Phone,
  Scale,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import Modal from '@/app/components/common/Modal';
import { DetailField } from '../../components/DetailField';
import type { Advocate } from '../types/advocate.types';

const verificationStyles: Record<Advocate['verification'], string> = {
  Verified: 'bg-[#e9f6ef] text-[#16834d] border-[#ccead8]',
  Pending: 'bg-[#fff3e4] text-[#c2710c] border-[#f8dcb7]',
  Rejected: 'bg-[#fceced] text-[#dc2626] border-[#f5cbcd]',
};

const accountStyles: Record<Advocate['status'], string> = {
  Active: 'bg-[#e9f6ef] text-[#16834d] border-[#ccead8]',
  Blocked: 'bg-[#fceced] text-[#dc2626] border-[#f5cbcd]',
};

function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export interface AdvocateDetailModalProps {
  advocate: Advocate | null;
  onClose: () => void;
  isUpdating?: boolean;
  onApprove?: (advocate: Advocate) => Promise<void> | void;
  onReject?: (advocate: Advocate) => Promise<void> | void;
  onToggleStatus?: (advocate: Advocate) => Promise<void> | void;
}

export default function AdvocateDetailModal({
  advocate,
  onClose,
  isUpdating = false,
  onApprove,
  onReject,
  onToggleStatus,
}: AdvocateDetailModalProps) {
  return (
    <Modal
      isOpen={Boolean(advocate)}
      onClose={onClose}
      ariaLabel="Advocate details"
      showCloseButton={false}
      className="w-full max-w-lg overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-2xl"
    >
      {advocate && (
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-neutral-100 bg-gradient-to-r from-[#faf8f4] to-white px-6 py-5">
            <div className="flex min-w-0 items-center gap-4">
              <div
                className="grid size-13 shrink-0 place-items-center rounded-full text-base font-semibold text-white shadow-sm"
                style={{ backgroundColor: advocate.color }}
              >
                {getInitials(advocate.name)}
              </div>
              <div className="min-w-0">
                <h2 className="truncate text-lg font-semibold text-neutral-900">
                  {advocate.name}
                </h2>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${verificationStyles[advocate.verification]}`}
                  >
                    ● {advocate.verification}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${accountStyles[advocate.status]}`}
                  >
                    {advocate.status}
                  </span>
                </div>
              </div>
            </div>
            <button
              type="button"
              aria-label="Close"
              onClick={onClose}
              className="cursor-pointer rounded-lg p-1.5 text-neutral-400 transition hover:bg-neutral-100 hover:text-neutral-700"
            >
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 px-6 py-5 sm:grid-cols-2">
            <DetailField icon={Mail} label="Email" value={advocate.email} fullWidth />
            <DetailField icon={Phone} label="Phone" value={advocate.phone} />
            <DetailField
              icon={Scale}
              label="Bar Council No."
              value={advocate.bar}
              mono
            />
            <DetailField
              icon={Briefcase}
              label="Specialization"
              value={advocate.specialization}
            />
            <DetailField
              icon={ShieldCheck}
              label="Experience"
              value={`${advocate.experience}+ years`}
            />
            <DetailField
              icon={Calendar}
              label="Joined On"
              value={advocate.joined}
              fullWidth
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-100 bg-neutral-50/70 px-6 py-4">
            <div className="flex flex-wrap items-center gap-2">
              {advocate.verification === 'Pending' && onApprove && (
                <button
                  type="button"
                  disabled={isUpdating}
                  onClick={() => void onApprove(advocate)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#16834d] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#136f41] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <CheckCircle2 size={14} />
                  Approve
                </button>
              )}
              {advocate.verification === 'Pending' && onReject && (
                <button
                  type="button"
                  disabled={isUpdating}
                  onClick={() => void onReject(advocate)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3.5 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <XCircle size={14} />
                  Reject
                </button>
              )}
              {onToggleStatus && (
                <button
                  type="button"
                  disabled={isUpdating}
                  onClick={() => void onToggleStatus(advocate)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3.5 py-2 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-50 ${
                    advocate.status === 'Blocked'
                      ? 'border-[#ccead8] bg-[#e9f6ef] text-[#16834d] hover:bg-[#dbf0e4]'
                      : 'border-red-200 bg-white text-red-600 hover:bg-red-50'
                  }`}
                >
                  <Ban size={14} />
                  {advocate.status === 'Blocked' ? 'Unblock' : 'Block'}
                </button>
              )}
            </div>
            <button
              type="button"
              disabled={isUpdating}
              onClick={onClose}
              className="cursor-pointer rounded-lg border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
