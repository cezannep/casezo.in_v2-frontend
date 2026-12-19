import { z } from "zod";

const otpDigit = z
  .string()
  .min(1, "Required")
  .regex(/^[0-9]$/, "Enter a number");

export const verifyOtpSchema = z.object({
  otp1: otpDigit,
  otp2: otpDigit,
  otp3: otpDigit,
  otp4: otpDigit,
});

export type VerifyOtpFormData = z.infer<typeof verifyOtpSchema>;