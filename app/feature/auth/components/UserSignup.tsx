"use client";
import Link from "next/link";
import { useUserSignup } from "@/app/feature/auth/hooks/useUserSignup";
import Input from "@/app/components/ui/Input";
import Button from "@/app/components/ui/Button";
import AuthLayout from "@/app/components/common/AuthLayout";
import GoogleAuthButton from "@/app/components/common/GoogleAuthButton";

export default function UserSignup() {
  const { form, onSubmit } = useUserSignup();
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
        className="mt-5 lg:mt-10 space-y-4"
        noValidate
      >

        {/* // array of input  */}
        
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
          error={errors.password?.message}
          {...register("password")}
        />

        <Input
          type="password"
          placeholder="Confirm Password"
          className="outline-none focus:border-[#A78344]"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <Button className="mt-3" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
        </Button>
      </form>

      <GoogleAuthButton />

      <p className="text-center mt-10 text-gray-400">
        Already a User? {"  "}
        <Link href="/user-login" className="text-white font-semibold">
          Login
        </Link>
      </p>
    </AuthLayout>
  );
}
