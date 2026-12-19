"use client";
import { useVerifyOtp } from "@/app/feature/auth/hooks/useVerifyOtp";
import Input from "@/app/components/ui/Input";
import Button from "@/app/components/ui/Button";
import AuthLayout from "@/app/components/common/AuthLayout";

export default function VerifyOtp() {
  const {
    form,
    onSubmit,
    resendOtp,
    isResending,
    resendCooldown,
    isSignupMode,
    email,
  } = useVerifyOtp();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  const otpFields = ["otp1", "otp2", "otp3", "otp4"] as const;

  return (
    <AuthLayout
      title={isSignupMode ? "Verify Email" : "Enter OTP"}
      subtitle={
        <>
          <span className="block text-gray-400 text-sm mb-1">
            We sent a verification code to
          </span>
          <span className="block text-gray-300 mb-10">
            {email || "xxxx@gmail.com"}
          </span>
        </>
      }
      splitBreakpoint="md"
      panelWidthClass="md:w-1/2"
      contentMaxWidthClass="max-w-md"
      contentClassName="text-center"
      mobileLogoClassName="text-5xl text-white leading-none mb-20"
      titleClassName="text-white text-5xl font-bold mb-4"
      subtitleClassName=""
    >
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="flex justify-between gap-3 mb-4">
          {otpFields.map((field) => (
            <Input
              key={field}
              type="text"
              maxLength={1}
              className="
                  w-16 h-20
                  p-5
                  text-center
                  text-white
                  text-2xl
                  font-semibold
                  bg-[#2A2A2A]
                  border
                  border-white
                  rounded-xl
                  outline-none
                  focus:border-[#967740]
                  focus:ring-2
                  focus:ring-[#967740]
                "
              error={errors[field]?.message}
              {...register(field)}
            />
          ))}
        </div>

        <Button
          className="
            mt-3 w-full
            h-14
            border
            border-white
            rounded-xl
            text-white
            text-xl
            font-semibold
            hover:bg-white
            hover:text-black
            transition"
          type="submit"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Verifying..." : "Submit"}
        </Button>
      </form>

      <p className="text-gray-400 text-sm mt-10">
        {"Didn't get the code?"}{" "}
        <button
          type="button"
          onClick={resendOtp}
          disabled={isResending || resendCooldown > 0}
          className="text-white cursor-pointer hover:underline disabled:cursor-not-allowed disabled:opacity-60 disabled:no-underline"
        >
          {isResending
            ? "Resending..."
            : resendCooldown > 0
              ? `Resend OTP in ${resendCooldown}s`
              : "click here to resend OTP"}
        </button>
      </p>
    </AuthLayout>
  );
}
