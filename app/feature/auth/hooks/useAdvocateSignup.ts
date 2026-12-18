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
        toast.success(result.data.message || 'Sign up successful');
        router.push('/advocate-login');
      }
    } catch (error) {
      handleAuthError(error, 'Something went wrong during signup.');
    }
  };

  return { form, onSubmit };
};
