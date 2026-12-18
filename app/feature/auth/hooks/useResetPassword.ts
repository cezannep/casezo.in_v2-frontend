'use client';

import { useSyncExternalStore } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { api } from '@/app/lib/axios';
import type {
  ApiMessageResponse,
  ResetPasswordRequest,
} from '@/app/types/api.types';
import {
  ResetPasswordFormData,
  resetPasswordSchema,
} from '../schemas/auth.resetPasswordSchema';
import { handleAuthError } from '../utils/handleAuthError';

const emptySubscribe = () => () => {};

export const useResetPassword = () => {
  const router = useRouter();
  const hasResetSession = useSyncExternalStore(
    emptySubscribe,
    () =>
      Boolean(
        sessionStorage.getItem('casezo_reset_email') &&
          sessionStorage.getItem('casezo_reset_token'),
      ),
    () => false,
  );

  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    mode: 'all',
  });

  const onSubmit = async (data: ResetPasswordFormData) => {
    const email = sessionStorage.getItem('casezo_reset_email');
    const resetToken = sessionStorage.getItem('casezo_reset_token');

    if (!email || !resetToken) {
      toast.error('Please verify your OTP before resetting your password.');
      router.push('/forgot-password');
      return;
    }

    const payload: ResetPasswordRequest = {
      email,
      resetToken,
      newPassword: data.newPassword,
      confirmPassword: data.confirmPassword,
    };

    try {
      const result = await api.post<ApiMessageResponse>(
        '/auth/reset-password',
        payload,
      );
      if (result.status === 200) {
        sessionStorage.removeItem('casezo_reset_email');
        sessionStorage.removeItem('casezo_reset_token');
        toast.success(result.data.message);
        router.push('/user-login');
      }
    } catch (error) {
      handleAuthError(error, 'Failed to reset password.');
    }
  };

  return {
    form,
    onSubmit,
    hasResetSession,
  };
};
