'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { api } from '@/app/lib/axios';
import { handleAuthError } from '@/app/feature/auth/utils/handleAuthError';
import type {
  AdminAdvocateStatusResponse,
  AdminAdvocatesListResponse,
  AdminListedAdvocate,
  AdminUserStatusResponse,
} from '@/app/types/api.types';
import { formatAdminDate, pickAvatarColor } from '../../utils/formatters';
import type { Account, Advocate, Verification } from '../types/advocate.types';

const verificationMap: Record<string, Verification> = {
  verified: 'Verified',
  pending: 'Pending',
  rejected: 'Rejected',
  suspended: 'Rejected',
};

function mapListedAdvocate(advocate: AdminListedAdvocate): Advocate {
  return {
    id: advocate.id,
    userId: advocate.userId,
    name: advocate.fullName,
    email: advocate.email,
    phone: advocate.phone || '—',
    bar: advocate.enrollmentNumber,
    specialization: advocate.specialization.length
      ? advocate.specialization.join(', ')
      : 'General',
    experience: advocate.experience,
    verification: verificationMap[advocate.verificationStatus.toLowerCase()] ?? 'Pending',
    status: advocate.accountStatus.toLowerCase() === 'blocked' ? 'Blocked' : 'Active',
    joined: formatAdminDate(advocate.createdAt),
    color: pickAvatarColor(advocate.id),
  };
}

export function useAdvocates() {
  const [data, setData] = useState<Advocate[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All Status');
  const [verification, setVerification] = useState('All Verification Status');
  const [specialization, setSpecialization] = useState('All Specializations');

  const fetchAdvocates = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response =
        await api.get<AdminAdvocatesListResponse>('/admin/advocates');
      setData(response.data.advocates.map(mapListedAdvocate));
    } catch (err) {
      setError('Failed to load advocates.');
      handleAuthError(err, 'Failed to load advocates.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    api
      .get<AdminAdvocatesListResponse>('/admin/advocates')
      .then((response) => {
        if (!active) return;
        setData(response.data.advocates.map(mapListedAdvocate));
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError('Failed to load advocates.');
        handleAuthError(err, 'Failed to load advocates.');
      })
      .finally(() => {
        if (active) {
          setIsLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const rows = data.filter(
    (a) =>
      [a.name, a.email, a.phone, a.bar].some((v) =>
        v.toLowerCase().includes(search.toLowerCase()),
      ) &&
      (status === 'All Status' || a.status === status) &&
      (verification === 'All Verification Status' ||
        a.verification === verification) &&
      (specialization === 'All Specializations' ||
        a.specialization.includes(specialization)),
  );

  const statsCounts = {
    total: data.length,
    verified: data.filter((a) => a.verification === 'Verified').length,
    pending: data.filter((a) => a.verification === 'Pending').length,
    rejected: data.filter((a) => a.verification === 'Rejected').length,
    blocked: data.filter((a) => a.status === 'Blocked').length,
  };

  function reset() {
    setSearch('');
    setStatus('All Status');
    setVerification('All Verification Status');
    setSpecialization('All Specializations');
  }

  async function updateVerificationStatus(
    advocate: Advocate,
    action: 'approve' | 'reject',
  ): Promise<boolean> {
    if (updatingId === advocate.id) return false;
    setUpdatingId(advocate.id);

    try {
      const response = await api.patch<AdminAdvocateStatusResponse>(
        `/admin/advocates/${advocate.id}/${action}`,
      );
      const resolvedVerification: Verification =
        verificationMap[response.data.advocate.verificationStatus] ??
        (action === 'approve' ? 'Verified' : 'Rejected');

      setData((old) =>
        old.map((item) =>
          item.id === advocate.id
            ? { ...item, verification: resolvedVerification }
            : item,
        ),
      );
      toast.success(response.data.message);
      return true;
    } catch (err) {
      handleAuthError(err, `Failed to ${action} advocate.`);
      return false;
    } finally {
      setUpdatingId(null);
    }
  }

  async function toggleAccountStatus(advocate: Advocate) {
    if (updatingId === advocate.id) return;
    const nextStatus: Account =
      advocate.status === 'Blocked' ? 'Active' : 'Blocked';
    const action = nextStatus === 'Blocked' ? 'block' : 'unblock';
    setUpdatingId(advocate.id);

    try {
      const response = await api.patch<AdminUserStatusResponse>(
        `/admin/users/${advocate.userId}/${action}`,
      );
      const resolvedStatus: Account =
        response.data.user.status.toLowerCase() === 'blocked' ? 'Blocked' : 'Active';

      setData((old) =>
        old.map((item) =>
          item.id === advocate.id ? { ...item, status: resolvedStatus } : item,
        ),
      );
      toast.success(response.data.message);
    } catch (err) {
      handleAuthError(err, `Failed to ${action} advocate.`);
    } finally {
      setUpdatingId(null);
    }
  }

  function exportCsv() {
    const fields = [
      'name',
      'email',
      'phone',
      'bar',
      'specialization',
      'experience',
      'verification',
      'status',
      'joined',
    ] as const;
    const csv = [
      fields.join(','),
      ...rows.map((a) =>
        fields.map((f) => '"' + String(a[f]).replaceAll('"', '""') + '"').join(','),
      ),
    ].join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'advocates.csv';
    link.click();
    URL.revokeObjectURL(url);
  }

  return {
    rows,
    isLoading,
    error,
    updatingId,
    statsCounts,
    refetch: fetchAdvocates,
    search,
    setSearch,
    status,
    setStatus,
    verification,
    setVerification,
    specialization,
    setSpecialization,
    reset,
    updateVerificationStatus,
    toggleAccountStatus,
    exportCsv,
  };
}
