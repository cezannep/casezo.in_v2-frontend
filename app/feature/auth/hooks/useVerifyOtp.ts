'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { api } from '@/app/lib/axios';
import type {
  ApiMessageResponse,
  ForgotPasswordRequest,
  VerifyEmailResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
} from '@/app/types/api.types';
import {
  VerifyOtpFormData,
  verifyOtpSchema,
} from '../schemas/auth.verifyOtpSchema';
import { handleAuthError } from '../utils/handleAuthError';

const OTP_RESEND_COOLDOWN_SECONDS = 60;
const OTP_RESEND_AT_KEY = 'casezo_otp_resend_at';
const RESET_EMAIL_KEY = 'casezo_reset_email';
const VERIFY_EMAIL_KEY = 'casezo_verify_email';
const VERIFY_ROLE_KEY = 'casezo_verify_role';

const emptySubscribe = () => () => {};

const getRemainingSeconds = () => {
  if (typeof window === 'undefined') return 0;
  const raw = sessionStorage.getItem(OTP_RESEND_AT_KEY);
  const resendAt = raw ? Number(raw) : 0;
  if (!Number.isFinite(resendAt) || resendAt <= Date.now()) return 0;
  return Math.ceil((resendAt - Date.now()) / 1000);
};

export const useVerifyOtp = () => {
  const router = useRouter();
  const isSignupMode = useSyncExternalStore(
    emptySubscribe,
    () => new URLSearchParams(window.location.search).get('mode') === 'signup',
    () => false,
  );
  const email = useSyncExternalStore(
    emptySubscribe,
    () => {
      const mode = new URLSearchParams(window.location.search).get('mode');
      return sessionStorage.getItem(
        mode === 'signup' ? VERIFY_EMAIL_KEY : RESET_EMAIL_KEY,
      );
    },
    () => null,
  );
  const [isResending, setIsResending] = useState(false);
  const [resendCooldown, setResendCooldown] = useState(0);

  useEffect(() => {
    const syncRemaining = () => {
      setResendCooldown(getRemainingSeconds());
    };

    syncRemaining();

    const interval = window.setInterval(() => {
      const remaining = getRemainingSeconds();
      setResendCooldown(remaining);
      if (remaining === 0) {
        window.clearInterval(interval);
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isResending]);

  const form = useForm<VerifyOtpFormData>({
    resolver: zodResolver(verifyOtpSchema),
    mode: 'all',
  });

  const onSubmit = async (data: VerifyOtpFormData) => {
    const mode = new URLSearchParams(window.location.search).get('mode');
    const signupVerification = mode === 'signup';
    const pendingEmail = sessionStorage.getItem(
      signupVerification ? VERIFY_EMAIL_KEY : RESET_EMAIL_KEY,
    );

    if (!pendingEmail) {
      if (signupVerification) {
        toast.error('Please sign up first to verify your email.');
        router.replace('/user-signup');
      } else {
        toast.error('Please request a password reset OTP first.');
        router.push('/forgot-password');
      }
      return;
    }

    const payload: VerifyOtpRequest = {
      email: pendingEmail,
      otp: `${data.otp1}${data.otp2}${data.otp3}${data.otp4}`,
    };

    try {
      if (signupVerification) {
        const result = await api.post<VerifyEmailResponse>(
          '/auth/verify-email',
          payload,
        );
        if (result.status === 200) {
          const role =
            result.data.role || sessionStorage.getItem(VERIFY_ROLE_KEY);
          sessionStorage.removeItem(OTP_RESEND_AT_KEY);
          sessionStorage.removeItem(VERIFY_EMAIL_KEY);
          sessionStorage.removeItem(VERIFY_ROLE_KEY);
          toast.success(result.data.message || 'Email verified successfully');
          router.replace(
            role === 'advocate' ? '/advocate-login' : '/user-login',
          );
        }
        return;
      }

      const result = await api.post<VerifyOtpResponse>(
        '/auth/verify-otp',
        payload,
      );
      if (result.status === 200) {
        sessionStorage.removeItem(OTP_RESEND_AT_KEY);
        sessionStorage.setItem('casezo_reset_token', result.data.resetToken);
        toast.success(result.data.message || 'OTP verified successfully');
        router.push('/reset-password');
      }
    } catch (error) {
      handleAuthError(error, 'Invalid or expired OTP.');
    }
  };

  const resendOtp = async () => {
    const mode = new URLSearchParams(window.location.search).get('mode');
    const signupVerification = mode === 'signup';
    const pendingEmail = sessionStorage.getItem(
      signupVerification ? VERIFY_EMAIL_KEY : RESET_EMAIL_KEY,
    );

    if (!pendingEmail) {
      if (signupVerification) {
        toast.error('Please sign up first to verify your email.');
        router.replace('/user-signup');
      } else {
        toast.error('Please enter your email first.');
        router.push('/forgot-password');
      }
      return;
    }

    if (isResending || getRemainingSeconds() > 0) return;
    setIsResending(true);

    try {
      const payload: ForgotPasswordRequest = { email: pendingEmail };
      const endpoint = signupVerification
        ? '/auth/resend-verification-otp'
        : '/auth/forgot-password';
      const result = await api.post<ApiMessageResponse>(endpoint, payload);
      const nextResendAt = Date.now() + OTP_RESEND_COOLDOWN_SECONDS * 1000;
      sessionStorage.setItem(OTP_RESEND_AT_KEY, String(nextResendAt));
      setResendCooldown(OTP_RESEND_COOLDOWN_SECONDS);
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
    resendCooldown,
    isSignupMode,
    email,
  };
};
