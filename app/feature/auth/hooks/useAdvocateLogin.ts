'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { api } from '@/app/lib/axios';
import type {
  AdvocateLoginRequest,
  AdvocateLoginResponse,
} from '@/app/types/api.types';
import {
  AdvocateLoginFormData,
  advocateLoginSchema,
} from '../schemas/auth.advocateLoginSchema';
import { handleAuthError } from '../utils/handleAuthError';

export const useAdvocateLogin = () => {
  const router = useRouter();

  const form = useForm<AdvocateLoginFormData>({
    resolver: zodResolver(advocateLoginSchema),
    mode: 'all',
  });

  const onSubmit = async (data: AdvocateLoginFormData) => {
    const payload: AdvocateLoginRequest = data;

    try {
      const result = await api.post<AdvocateLoginResponse>(
        '/advocate/login',
        payload,
      );
      if (result.status === 200) {
        toast.success(result.data.message);
        router.replace('/advocate/dashboard');
      }
    } catch (error) {
      handleAuthError(error, 'Something went wrong during login.');
    }
  };

  return { form, onSubmit };
};
