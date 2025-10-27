import { z } from 'zod';

export const changePasswordSchema = z.object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string().min(6, 'Password must be at least 6 characters'),
    confirmNewPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.newPassword === data.confirmNewPassword, {
    message: "Passwords don't match",
    path: ['confirmNewPassword'],
});

export type ChangePasswordFormData = z.infer<typeof changePasswordSchema>;

export const updateProfileSchema = z.object({
    displayName: z.string().min(1, 'Display name is required').max(50, 'Display name is too long'),
    photoFile: z.instanceof(File).optional().nullable(),
});

export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>;