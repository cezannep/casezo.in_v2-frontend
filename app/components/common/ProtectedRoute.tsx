'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AxiosError } from 'axios';
import { api } from '@/app/lib/axios';
import type { ApiMessageResponse } from '@/app/types/api.types';

const SESSION_VERIFY_ROUTE = '/auth/session-verify';

export interface ProtectedRouteProps {
  children: React.ReactNode;
  redirectTo: string;
}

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
