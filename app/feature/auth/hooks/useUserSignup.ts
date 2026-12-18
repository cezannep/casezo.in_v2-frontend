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
        toast.success(result.data.message || 'Sign up successful');
        router.push('/user-login');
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
