'use client';

import { useCallback, useEffect, useState } from 'react';
import { toast } from 'sonner';
import { api } from '@/app/lib/axios';
import { handleAuthError } from '@/app/feature/auth/utils/handleAuthError';
import type {
  AdminListedUser,
  AdminUsersListResponse,
  AdminUserStatusResponse,
} from '@/app/types/api.types';
import { formatAdminDate, pickAvatarColor } from '../../utils/formatters';
import type { User, Status } from '../types/user.types';

const backendStatusMap: Record<string, Status> = {
  active: 'Active',
  blocked: 'Blocked',
  suspended: 'Inactive',
  deleted: 'Inactive',
};

function mapListedUser(user: AdminListedUser): User {
  return {
    id: user.id,
    name: user.fullName,
    role: 'Client',
    phone: user.phone || '—',
    email: user.email,
    status: backendStatusMap[user.status.toLowerCase()] ?? 'Active',
    joined: formatAdminDate(user.createdAt),
    color: pickAvatarColor(user.id),
  };
}

export function useUsers() {
  const [data, setData] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All Users');
  const [role, setRole] = useState('All Roles');
  const [joined, setJoined] = useState('All Time');
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [sort, setSort] = useState<{ key: keyof User; asc: boolean } | null>(
    null,
  );
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await api.get<AdminUsersListResponse>('/admin/users');
      setData(response.data.users.map(mapListedUser));
    } catch (err) {
      setError('Failed to load users.');
      handleAuthError(err, 'Failed to load users.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    api
      .get<AdminUsersListResponse>('/admin/users')
      .then((response) => {
        if (!active) return;
        setData(response.data.users.map(mapListedUser));
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError('Failed to load users.');
        handleAuthError(err, 'Failed to load users.');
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

  const filtered = data.filter(
    (u) =>
      `${u.name} ${u.email} ${u.phone}`
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      (status === 'All Users' || u.status === status) &&
      (role === 'All Roles' || u.role === role) &&
      (joined === 'All Time' || u.joined.endsWith(joined)),
  );

  if (sort) {
    filtered.sort(
      (a, b) =>
        (sort.key === 'joined'
          ? Date.parse(a.joined) - Date.parse(b.joined)
          : a[sort.key].localeCompare(b[sort.key])) * (sort.asc ? 1 : -1),
    );
  }

  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const current = Math.min(page, pages);
  const rows = filtered.slice((current - 1) * size, current * size);

  const update = async (id: string, nextStatus: Status) => {
    if (updatingId === id) return;
    const action = nextStatus === 'Blocked' ? 'block' : 'unblock';
    setUpdatingId(id);

    try {
      const response = await api.patch<AdminUserStatusResponse>(
        `/admin/users/${id}/${action}`,
      );
      const resolvedStatus =
        backendStatusMap[response.data.user.status.toLowerCase()] ?? nextStatus;

      setData((d) =>
        d.map((u) => (u.id === id ? { ...u, status: resolvedStatus } : u)),
      );
      toast.success(response.data.message);
    } catch (err) {
      handleAuthError(err, `Failed to ${action} user.`);
    } finally {
      setUpdatingId(null);
    }
  };

  const reset = () => {
    setSearch('');
    setStatus('All Users');
    setRole('All Roles');
    setJoined('All Time');
    setPage(1);
  };

  return {
    isLoading,
    error,
    refetch: fetchUsers,
    search,
    setSearch,
    status,
    setStatus,
    role,
    setRole,
    joined,
    setJoined,
    page: current,
    setPage,
    size,
    setSize,
    rows,
    total: filtered.length,
    pages,
    updatingId,
    update,
    reset,
    sortBy: (key: keyof User) =>
      setSort((s) => ({ key, asc: s?.key === key ? !s.asc : true })),
  };
}
