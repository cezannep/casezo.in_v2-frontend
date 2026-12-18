'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AxiosError } from 'axios';
import { api } from '@/app/lib/axios';
import type { ApiMessageResponse } from '@/app/types/api.types';

// TODO: Replace this dummy route once the backend session verification endpoint is implemented.
const SESSION_VERIFY_ROUTE = '/auth/session-verify';

export interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo: string;
}

/**
 * Verifies the HttpOnly cookie session before rendering protected pages.
 */
export default function ProtectedRoute({
  children,
  redirectTo,
}: ProtectedRouteProps) {
  const router = useRouter();
  const [isVerified, setIsVerified] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const verifySession = async () => {
      try {
        await api.get<ApiMessageResponse>(SESSION_VERIFY_ROUTE);
        if (isMounted) {
          setIsVerified(true);
        }
      } catch (error) {
        if (!isMounted) return;

        // Allow 404 while SESSION_VERIFY_ROUTE is a dummy placeholder; redirect on 401/403 or other failures.
        if (error instanceof AxiosError && error.response?.status === 404) {
          setIsVerified(true);
          return;
        }

        router.replace(redirectTo);
      }
    };

    void verifySession();

    return () => {
      isMounted = false;
    };
  }, [redirectTo, router]);

  if (!isVerified) {
    return (
      <div className="grid min-h-screen place-items-center bg-white text-sm text-neutral-600">
        Verifying session...
      </div>
    );
  }

  return <>{children}</>;
}
