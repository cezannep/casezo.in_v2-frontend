"use client";
import Link from "next/link";
import { useAdvocateSignup } from "@/app/feature/auth/hooks/useAdvocateSignup";
import Input from "@/app/components/ui/Input";
import Button from "@/app/components/ui/Button";
import AuthLayout from "@/app/components/common/AuthLayout";

export default function AdvocateSignup() {
  const { form, onSubmit } = useAdvocateSignup();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <AuthLayout
      title="Sign Up"
      tagline={
        <>
          Sign Up Today.
          <br />
          Lead Every Case with Confidence.
        </>
      }
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-10 space-y-4"
        noValidate
      >
        <Input
          type="text"
          placeholder="Enrollment Number"
          className="outline-none focus:border-[#A78344]"
          error={errors.enrollmentNumber?.message}
          {...register("enrollmentNumber")}
        />

        <Input
          type="text"
          placeholder="Full Name"
          className="outline-none focus:border-[#A78344]"
          error={errors.fullName?.message}
          {...register("fullName")}
        />

        <Input
          type="email"
          placeholder="Email"
          className="outline-none focus:border-[#A78344]"
          error={errors.email?.message}
          {...register("email")}
        />

        <Input
          type="tel"
          placeholder="Phone Number"
          className="outline-none focus:border-[#A78344]"
          error={errors.phone?.message}
          {...register("phone")}
        />

        <Input
          type="password"
          placeholder="Password"
          className="outline-none focus:border-[#A78344]"
          autoComplete="new-password"
          error={errors.password?.message}
          {...register("password")}
        />

        <Input
          type="password"
          placeholder="Confirm Password"
          autoComplete="new-password"
          className="outline-none focus:border-[#A78344]"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <Button className="mt-3" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
        </Button>
      </form>

      <p className="text-center mt-10 text-gray-400">
        Already an Advocate?{" "}
        <Link href="/advocate-login" className="text-white font-semibold">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}
