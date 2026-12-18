import { z } from "zod";

export const advocateLoginSchema = z.object({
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
});

export type AdvocateLoginFormData = z.infer<typeof advocateLoginSchema>;
