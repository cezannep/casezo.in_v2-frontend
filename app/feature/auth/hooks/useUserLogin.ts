'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { api } from '@/app/lib/axios';
import type { UserLoginRequest, UserLoginResponse } from '@/app/types/api.types';
import {
  UserLoginFormData,
  userLoginSchema,
} from '../schemas/auth.userLoginSchema';
import { handleAuthError } from '../utils/handleAuthError';

export const useUserLogin = () => {
  const router = useRouter();

  const form = useForm<UserLoginFormData>({
    resolver: zodResolver(userLoginSchema),
    mode: 'all',
  });

  const onSubmit = async (data: UserLoginFormData) => {
    const payload: UserLoginRequest = data;

    try {
      const result = await api.post<UserLoginResponse>('/user/login', payload);
      if (result.status === 200) {
        toast.success(result.data.message);
        router.replace('/user/dashboard');
      }
    } catch (error) {
      handleAuthError(error, 'Something went wrong during login.');
    }
  };

  return {
    form,
    onSubmit,
  };
};
