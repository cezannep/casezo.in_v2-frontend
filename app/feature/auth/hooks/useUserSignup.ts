'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { api } from '@/app/lib/axios';
import type {
  UserRegisterRequest,
  UserRegisterResponse,
} from '@/app/types/api.types';
import {
  UserSignupFormData,
  userSignupSchema,
} from '../schemas/auth.userSignUpSchema';
import { handleAuthError } from '../utils/handleAuthError';

const OTP_RESEND_COOLDOWN_SECONDS = 60;

export const useUserSignup = () => {
  const router = useRouter();
  const form = useForm<UserSignupFormData>({
    resolver: zodResolver(userSignupSchema),
    mode: 'all',
  });

  const onSubmit = async (data: UserSignupFormData) => {
    const payload: UserRegisterRequest = data;

    try {
      const result = await api.post<UserRegisterResponse>(
        '/user/register',
        payload,
      );

      if (result.status === 201) {
        sessionStorage.setItem(
          'casezo_verify_email',
          data.email.trim().toLowerCase(),
        );
        sessionStorage.setItem('casezo_verify_role', 'user');
        sessionStorage.setItem(
          'casezo_otp_resend_at',
          String(Date.now() + OTP_RESEND_COOLDOWN_SECONDS * 1000),
        );
        toast.success(
          result.data.message || 'Please verify your email with the OTP sent.',
        );
        router.replace('/verify-otp?mode=signup');
      }
    } catch (error) {
      handleAuthError(error, 'Something went wrong during signup.');
    }
  };

  return {
    form,
    onSubmit,
  };
};
