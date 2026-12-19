'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { api } from '@/app/lib/axios';
import type {
  AdminLoginRequest,
  AdminLoginResponse,
} from '@/app/types/api.types';
import {
  AdminLoginFormData,
  adminLoginSchema,
} from '../schemas/auth.adminLoginSchema';
import { handleAuthError } from '../utils/handleAuthError';

export const useAdminLogin = () => {
  const router = useRouter();

  const form = useForm<AdminLoginFormData>({
    resolver: zodResolver(adminLoginSchema),
    mode: 'all',
  });

  const onSubmit = async (data: AdminLoginFormData) => {
    const payload: AdminLoginRequest = data;

    try {
      const result = await api.post<AdminLoginResponse>(
        '/admin/login',
        payload,
      );
      if (result.status === 200) {
        toast.success(result.data.message);
        router.replace('/admin/dashboard');
      }
    } catch (error) {
      handleAuthError(error, 'Something went wrong during login.');
    }
  };

  return { form, onSubmit };
};
