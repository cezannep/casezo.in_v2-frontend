import { z } from 'zod';

export const forgotPasswordSchema = z.object({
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
});

export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
