"use client";
import { useEffect } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { useUserLogin } from "@/app/feature/auth/hooks/useUserLogin";
import Input from "@/app/components/ui/Input";
import Button from "@/app/components/ui/Button";
import AuthLayout from "@/app/components/common/AuthLayout";
import GoogleAuthButton from "@/app/components/common/GoogleAuthButton";

const GOOGLE_ERROR_MESSAGES: Record<string, string> = {
  account_blocked: "Your account is blocked. Please contact support.",
  email_unverified: "Your Google email is not verified.",
  invalid_role: "This email is registered with a different account type.",
  google_auth_failed: "Google sign-in failed. Please try again.",
};

export default function UserLogin() {
  const { form, onSubmit } = useUserLogin();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const error = params.get("error");
    if (!error) return;

    toast.error(
      GOOGLE_ERROR_MESSAGES[error] || "Google sign-in failed. Please try again.",
    );

    params.delete("error");
    const query = params.toString();
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}`;
    window.history.replaceState(null, "", nextUrl);
  }, []);

  return (
    <AuthLayout
      title="Login"
      tagline={
        <>
          Login Today.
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
        <Input
          type="email"
          placeholder="Email"
          className="outline-none focus:border-[#A78344]"
          error={errors.email?.message}
          {...register("email")}
        />

        <Input
          type="password"
          placeholder="Password"
          className="outline-none focus:border-[#A78344]"
          error={errors.password?.message}
          {...register("password")}
        />

        <Button className="mt-3" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "LOGGING IN..." : "LOGIN"}
        </Button>
      </form>

      <Link href="/forgot-password">
        <p className="text-center mt-5 font-bold text-gray-400 hover:text-gray-50 cursor-pointer">
          forgot password
        </p>
      </Link>

      <GoogleAuthButton />

      <p className="text-center mt-10 text-gray-400">
        Not Registered yet? {"  "}
        <Link href="/user-signup" className="text-white font-semibold">
          Sign Up
        </Link>
      </p>
    </AuthLayout>
  );
}
