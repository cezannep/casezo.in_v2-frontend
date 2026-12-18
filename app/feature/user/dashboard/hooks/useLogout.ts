'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AxiosError } from 'axios';
import { toast } from 'sonner';
import { api } from '@/app/lib/axios';

export interface UseLogoutOptions {
  redirectTo?: string;
  endpoint?: string;
}

/**
 * Handles logout by calling the backend logout endpoint,
 * showing feedback toasts, and redirecting to the login page.
 */
export function useLogout({
  redirectTo = '/user-login',
  endpoint = '/user/logout',
}: UseLogoutOptions = {}) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      const response = await api.post(endpoint);
      toast.success(response.data?.message || 'Logged out successfully');
      router.push(redirectTo);
    } catch (error) {
      if (error instanceof AxiosError) {
        const backendMessage = error.response?.data?.message;
        const errorMessage = Array.isArray(backendMessage)
          ? backendMessage[0]
          : backendMessage || 'Logout failed. Please try again.';

        toast.error(errorMessage);
        if (error.response?.status === 401) {
          router.push(redirectTo);
        }
      } else {
        toast.error('Unable to connect to the server. Please try again.');
      }
    } finally {
      setIsLoggingOut(false);
    }
  };

  return {
    isLoggingOut,
    handleLogout,
  };
}
