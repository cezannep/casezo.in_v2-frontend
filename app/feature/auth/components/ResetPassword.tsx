'use client';

import Link from 'next/link';
import Button from '@/app/components/ui/Button';
import Input from '@/app/components/ui/Input';
import { useResetPassword } from '@/app/feature/auth/hooks/useResetPassword';

export default function ResetPassword() {
  const { form, onSubmit, hasResetSession } = useResetPassword();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <section className="flex min-h-screen">
      <div className="hidden flex-1 items-center justify-center bg-[#f5f5f5] lg:flex">
        <Link href="/">
          <h1 className="text-[120px] font-black leading-none">
            casezo
            <span className="text-[#A78344]">.in</span>
          </h1>
        </Link>
      </div>

      <div className="flex w-full items-center justify-center bg-black px-8 text-white lg:w-[42%]">
        <div className="w-full max-w-sm">
          <div className="text-center">
            <Link href="/">
              <h1 className="text-5xl font-black leading-none lg:hidden">
                casezo
                <span className="text-[#A78344]">.in</span>
              </h1>
            </Link>
            <h2 className="mt-5 font-serif text-2xl lg:mt-12 lg:text-5xl">
              Reset Password
            </h2>
            <p className="mt-3 text-sm text-gray-400">
              {hasResetSession
                ? 'Choose a strong new password for your account.'
                : 'Complete OTP verification to reset your password.'}
            </p>
          </div>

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
        </div>
      </div>
    </section>
  );
}
