'use client';

import { useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { api } from '@/app/lib/axios';
import { handleAuthError } from '@/app/feature/auth/utils/handleAuthError';

export interface UseAdminSideNavbarOptions {
  activePath?: string;
  logoutHref?: string;
  onClose?: () => void;
}

/**
 * Encapsulates active-route matching, responsive navigation click behavior,
 * and logout handling for the admin side navbar.
 */
export function useAdminSideNavbar({
  activePath,
  logoutHref = '/admin-login',
  onClose,
}: UseAdminSideNavbarOptions = {}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const currentPath = activePath ?? pathname ?? '';

  const isItemActive = (href: string) =>
    currentPath === href || currentPath.startsWith(`${href}/`);

  const handleNavClick = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 768) {
      onClose?.();
    }
  };

  const handleLogout = async () => {
    if (isLoggingOut) return;
    setIsLoggingOut(true);

    try {
      const response = await api.post('/admin/logout');
      toast.success(response.data?.message || 'Logged out successfully');
      router.push(logoutHref);
    } catch (error) {
      const status = handleAuthError(error, 'Logout failed. Please try again.');
      if (status === 401) {
        router.push(logoutHref);
      }
    } finally {
      setIsLoggingOut(false);
    }
  };

  return {
    isLoggingOut,
    isItemActive,
    handleNavClick,
    handleLogout,
  };
}
