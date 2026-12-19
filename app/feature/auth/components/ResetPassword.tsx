'use client';

import Link from 'next/link';
import Button from '@/app/components/ui/Button';
import Input from '@/app/components/ui/Input';
import AuthLayout from '@/app/components/common/AuthLayout';
import { useResetPassword } from '@/app/feature/auth/hooks/useResetPassword';

export default function ResetPassword() {
  const { form, onSubmit, hasResetSession } = useResetPassword();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <AuthLayout
      title="Reset Password"
      subtitle={
        hasResetSession
          ? 'Choose a strong new password for your account.'
          : 'Complete OTP verification to reset your password.'
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-8 space-y-4"
        noValidate
      >
        <Input
          type="password"
          placeholder="New Password"
          autoComplete="new-password"
          className="outline-none focus:border-[#A78344]"
          error={errors.newPassword?.message}
          {...register('newPassword')}
        />

        <Input
          type="password"
          placeholder="Confirm Password"
          autoComplete="new-password"
          className="outline-none focus:border-[#A78344]"
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        <Button className="mt-3" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'RESETTING...' : 'RESET PASSWORD'}
        </Button>
      </form>

      <p className="mt-10 text-center text-gray-400">
        <Link href="/user-login" className="font-semibold text-white">
          Back to Login
        </Link>
      </p>
    </AuthLayout>
  );
}
