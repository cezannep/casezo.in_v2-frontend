'use client';

import Link from 'next/link';
import Button from '@/app/components/ui/Button';
import Input from '@/app/components/ui/Input';
import AuthLayout from '@/app/components/common/AuthLayout';
import { useForgotPassword } from '@/app/feature/auth/hooks/useForgotPassword';

export default function ForgotPassword() {
  const { form, onSubmit } = useForgotPassword();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <AuthLayout
      title="Forgot Password"
      subtitle="Enter your registered email to receive a 4-digit OTP."
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 space-y-4"
        noValidate
      >
        <Input
          type="email"
          placeholder="Email"
          className="outline-none focus:border-[#A78344]"
          error={errors.email?.message}
          {...register('email')}
        />

        <Button className="mt-3" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'SENDING OTP...' : 'SEND OTP'}
        </Button>
      </form>

      <p className="mt-10 text-center text-gray-400">
        Remember your password?{' '}
        <Link href="/user-login" className="font-semibold text-white">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}
