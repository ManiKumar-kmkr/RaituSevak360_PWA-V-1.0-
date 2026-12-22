import { z } from 'zod';

export const mobileRegex = /^[6-9]\d{9}$/;

export const loginSchema = z.object({
  mobile: z
    .string()
    .trim()
    .refine(
      (val) =>
        mobileRegex.test(val) ||
        (process.env.NODE_ENV === 'development' && val === '5555555555'),
      { message: 'Enter a valid 10-digit Indian mobile number' }
    ),
  password: z
    .string()
    .min(1, { message: 'Password is required' }),
});

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, { message: 'Full name must be at least 2 characters' })
      .max(70, { message: 'Full name cannot exceed 70 characters' }),
    mobile: z
      .string()
      .trim()
      .regex(mobileRegex, { message: 'Enter a valid 10-digit Indian mobile number' }),
    email: z
      .string()
      .trim()
      .min(1, { message: 'Email address is required' })
      .email({ message: 'Enter a valid email address' }),
    password: z
      .string()
      .min(6, { message: 'Password must contain at least 6 characters' }),
    confirmPassword: z
      .string()
      .min(1, { message: 'Please confirm your password' }),
    termsAccepted: z
      .boolean()
      .refine((val) => val === true, {
        message: 'You must accept the Terms & Conditions and Privacy Policy',
      }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const completeProfileSchema = z.object({
  mobile: z
    .string()
    .trim()
    .regex(mobileRegex, { message: 'Enter a valid 10-digit Indian mobile number' }),
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: 'Email address is required' })
    .email({ message: 'Enter a valid email address' }),
});

export const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(6, { message: 'Password must contain at least 6 characters' }),
    confirmPassword: z
      .string()
      .min(1, { message: 'Please confirm your password' }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type CompleteProfileValues = z.infer<typeof completeProfileSchema>;
export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
