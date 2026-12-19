"use client";
import { useAdminLogin } from "@/app/feature/auth/hooks/useAdminLogin";
import Input from "@/app/components/ui/Input";
import Button from "@/app/components/ui/Button";
import AuthLayout from "@/app/components/common/AuthLayout";

export default function AdminLogin() {
  const { form, onSubmit } = useAdminLogin();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <AuthLayout title="Admin Login" reversed>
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
    </AuthLayout>
  );
}
