'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { api } from '@/app/lib/axios';
import type {
  AdvocateRegisterRequest,
  AdvocateRegisterResponse,
} from '@/app/types/api.types';
import {
  AdvoateSignupFormData,
  advocateSignupSchema,
} from '../schemas/auth.advocateSignUpSchema';
import { handleAuthError } from '../utils/handleAuthError';

const OTP_RESEND_COOLDOWN_SECONDS = 60;

export const useAdvocateSignup = () => {
  const router = useRouter();
  const form = useForm<AdvoateSignupFormData>({
    resolver: zodResolver(advocateSignupSchema),
    mode: 'all',
  });

  const onSubmit = async (data: AdvoateSignupFormData) => {
    const payload: AdvocateRegisterRequest = data;

    try {
      const result = await api.post<AdvocateRegisterResponse>(
        '/advocate/register',
        payload,
      );
      if (result.status === 201) {
        sessionStorage.setItem(
          'casezo_verify_email',
          data?.email?.trim().toLowerCase(),
        );
        sessionStorage.setItem('casezo_verify_role', 'advocate');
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

  return { form, onSubmit };
};


// defensive coding -- optional changing