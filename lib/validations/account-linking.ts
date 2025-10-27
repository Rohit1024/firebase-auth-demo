import { z } from 'zod';

export const linkEmailSchema = z.object({
    email: z.email('Invalid email address').min(1, 'Email is required'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LinkEmailFormData = z.infer<typeof linkEmailSchema>;