'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/app/lib/axios';
import type { AuthRole, SessionVerifyResponse } from '@/app/types/api.types';

const SESSION_VERIFY_ROUTE = '/auth/session-verify';

const DASHBOARD_BY_ROLE: Record<AuthRole, string> = {
  user: '/user/dashboard',
  advocate: '/advocate/dashboard',
  admin: '/admin/dashboard',
};

export interface GuestRouteProps {
  children: React.ReactNode;
}

export default function GuestRoute({ children }: GuestRouteProps) {
  const router = useRouter();
  const [isGuest, setIsGuest] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const checkSession = async () => {
      try {
        const response =
          await api.get<SessionVerifyResponse>(SESSION_VERIFY_ROUTE);

        if (!isMounted) return;

        const role = response.data.user?.role;
        if (role && DASHBOARD_BY_ROLE[role]) {
          router.replace(DASHBOARD_BY_ROLE[role]);
          return;
        }

        setIsGuest(true);
      } catch {
        if (!isMounted) return;
        setIsGuest(true);
      }
    };

    void checkSession();

    return () => {
      isMounted = false;
    };
  }, [router]);

  if (!isGuest) {
    return (
      <div className="grid min-h-screen place-items-center bg-white text-sm text-neutral-600">
        Checking session...
      </div>
    );
  }

  return <>{children}</>;
}
