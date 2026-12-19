'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/app/lib/axios';
import type { AuthRole, SessionVerifyResponse } from '@/app/types/api.types';

const SESSION_VERIFY_ROUTE = '/auth/session-verify';

export interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo: string;
  allowedRoles?: AuthRole[];
}

export default function ProtectedRoute({
  children,
  redirectTo,
  allowedRoles,
}: ProtectedRouteProps) {
  const router = useRouter();
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const verifySession = async () => {
      try {
        const response =
          await api.get<SessionVerifyResponse>(SESSION_VERIFY_ROUTE);

        if (!isMounted) return;

        const userRole = response.data.user?.role;
        if (allowedRoles?.length && (!userRole || !allowedRoles.includes(userRole))) {
          router.replace(redirectTo);
          return;
        }

        setIsVerified(true);
      } catch {
        if (!isMounted) return;
        router.replace(redirectTo);
      }
    };

    void verifySession();

    return () => {
      isMounted = false;
    };
  }, [allowedRoles, redirectTo, router]);

  if (!isVerified) {
    return (
      <div className="grid min-h-screen place-items-center bg-white text-sm text-neutral-600">
        Verifying session...
      </div>
    );
  }

  return <>{children}</>;
}
