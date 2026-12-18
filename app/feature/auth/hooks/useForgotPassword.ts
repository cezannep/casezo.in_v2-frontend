'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { api } from '@/app/lib/axios';
import type {
  ApiMessageResponse,
  ForgotPasswordRequest,
} from '@/app/types/api.types';
import {
  ForgotPasswordFormData,
  forgotPasswordSchema,
} from '../schemas/auth.forgotPasswordSchema';
import { handleAuthError } from '../utils/handleAuthError';

export const useForgotPassword = () => {
  const router = useRouter();

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: 'all',
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    const payload: ForgotPasswordRequest = { email: data.email };

    try {
      const result = await api.post<ApiMessageResponse>(
        '/auth/forgot-password',
        payload,
      );
      if (result.status === 200) {
        sessionStorage.setItem(
          'casezo_reset_email',
          data.email.trim().toLowerCase(),
        );
        toast.success(result.data.message);
        router.push('/verify-otp');
      }
    } catch (error) {
      handleAuthError(error, 'Failed to send password reset OTP.');
    }
  };

  return {
    form,
    onSubmit,
  };
};
