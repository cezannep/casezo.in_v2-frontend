import { z } from "zod";

export const advocateSignupSchema = z
  .object({
    enrollmentNumber: z
      .string()
      .trim()
      .min(3, "Enrollment number is required")
      .max(50, "Enrollment number should be within 50 characters")
      .regex(/^[A-Za-z0-9/-]+$/, "Only letters, numbers, / and - are allowed"),
    fullName: z
      .string()
      .trim()
      .min(3, "Full name must be at least 3 characters")
      .max(50, "Full name cannot exceed 50 characters")
      .regex(/^[a-zA-Z\s]+$/, "Full name can only contain letters and spaces"),

    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .max(254, "Email cannot exceed 254 characters")
      .toLowerCase()
      .pipe(z.email("Please enter a valid email address"))
      .refine(
        (email) => email.split("@")[0].length >= 3,
        {
          message: "Email must contain at least 3 characters before @",
        }
      ),

    phone: z
      .string()
      .trim()
      .regex(
        /^[6-9]\d{9}$/,
        "Please enter a valid 10-digit Indian mobile number",
      )
      .refine(
        (phone) => !/^(\d)\1{9}$/.test(phone),
        "Phone number cannot contain all identical digits",
      ),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(32, "Password cannot exceed 32 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[!@#$%^&*(),.?":{}|<>]/,
        "Password must contain at least one special character",
      ),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Password do not match",
    path: ["confirmPassword"],
  });

export type AdvoateSignupFormData = z.infer<typeof advocateSignupSchema>;
