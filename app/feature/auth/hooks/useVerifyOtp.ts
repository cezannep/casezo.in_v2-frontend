'use client';

import { useState, useSyncExternalStore } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { api } from '@/app/lib/axios';
import type {
  ApiMessageResponse,
  ForgotPasswordRequest,
  VerifyOtpRequest,
  VerifyOtpResponse,
} from '@/app/types/api.types';
import {
  VerifyOtpFormData,
  verifyOtpSchema,
} from '../schemas/auth.verifyOtpSchema';
import { handleAuthError } from '../utils/handleAuthError';

const emptySubscribe = () => () => {};

export const useVerifyOtp = () => {
  const router = useRouter();
  const email = useSyncExternalStore(
    emptySubscribe,
    () => sessionStorage.getItem('casezo_reset_email'),
    () => null,
  );
  const [isResending, setIsResending] = useState(false);

  const form = useForm<VerifyOtpFormData>({
    resolver: zodResolver(verifyOtpSchema),
    mode: 'all',
  });

  const onSubmit = async (data: VerifyOtpFormData) => {
    const pendingEmail = sessionStorage.getItem('casezo_reset_email');
    if (!pendingEmail) {
      toast.error('Please request a password reset OTP first.');
      router.push('/forgot-password');
      return;
    }

    const payload: VerifyOtpRequest = {
      email: pendingEmail,
      otp: `${data.otp1}${data.otp2}${data.otp3}${data.otp4}`,
    };

    try {
      const result = await api.post<VerifyOtpResponse>(
        '/auth/verify-otp',
        payload,
      );
      if (result.status === 200) {
        sessionStorage.setItem('casezo_reset_token', result.data.resetToken);
        toast.success(result.data.message || 'OTP verified successfully');
        router.push('/reset-password');
      }
    } catch (error) {
      handleAuthError(error, 'Invalid or expired OTP.');
    }
  };

  const resendOtp = async () => {
    const pendingEmail = sessionStorage.getItem('casezo_reset_email');
    if (!pendingEmail) {
      toast.error('Please enter your email first.');
      router.push('/forgot-password');
      return;
    }

    if (isResending) return;
    setIsResending(true);

    try {
      const payload: ForgotPasswordRequest = { email: pendingEmail };
      const result = await api.post<ApiMessageResponse>(
        '/auth/forgot-password',
        payload,
      );
      toast.success(result.data.message);
    } catch (error) {
      handleAuthError(error, 'Failed to resend OTP.');
    } finally {
      setIsResending(false);
    }
  };

  return {
    form,
    onSubmit,
    resendOtp,
    isResending,
    email,
  };
};
