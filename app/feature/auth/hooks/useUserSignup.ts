'use client'
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserSignupFormData, userSignupSchema } from "../schemas/auth.userSignUpSchema";
import axios from "axios";
import { api } from "@/app/lib/axios";



export const useUserSignup = () => {
  const navigate = useRouter();
  const form = useForm<UserSignupFormData>({
    resolver: zodResolver(userSignupSchema),
    mode: "all",
  });

  const onSubmit = async (data: UserSignupFormData) => {
    try {
      const result = await api.post(
        `/user/register`,
        data
      );
      console.log(result);

      if (result.status === 201) {
        console.log("User registered successfully");
        navigate.push('/user-login');
      } else {
        console.log("Unexpected response:", result.data);
      }
    } catch (error) {
      console.log(error)
    }
  };

  return {
    form,
    onSubmit,
  };
};
