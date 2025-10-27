import { z } from 'zod';

export const signInSchema = z.object({
    email: z.email({ message: 'Please enter a valid email.' }),
    password: z.string().min(1, { message: 'Password is required.' }),
});

export const signUpSchema = z.object({
    email: z.email({ message: 'Please enter a valid email.' }),
    password: z.string().min(8, { message: 'Password must be at least 8 characters long.' }),
    confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
    message: 'Passwords do not match.',
    path: ['confirmPassword'],
});

export const forgotPasswordSchema = z.object({
    email: z.email({ message: 'Please enter a valid email.' }),
});

export const emailLinkSchema = z.object({
    email: z.email({ message: 'Please enter a valid email.' }),
});

export type SignInFormData = z.infer<typeof signInSchema>;
export type SignUpFormData = z.infer<typeof signUpSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type EmailLinkFormData = z.infer<typeof emailLinkSchema>;