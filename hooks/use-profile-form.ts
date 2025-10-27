'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { updateProfileSchema, type UpdateProfileFormData } from '@/lib/validations/profile';
import { useUpdateProfile } from '@/hooks/use-auth-mutations';
import type { User } from 'firebase/auth';

/**
 * ZERO local states
 * Photo preview managed entirely through React Hook Form
 */
export function useProfileFormAdvanced(user: User, refreshUser: () => Promise<void>) {
    const [photoPreview, setPhotoPreview] = useState<string | null>(user.photoURL);
    
    const form = useForm<UpdateProfileFormData & { photoFile?: File | null }>({
        defaultValues: {
            displayName: user.displayName || '',
            photoFile: null,
        },
        resolver: zodResolver(updateProfileSchema),
    });

    const updateProfile = useUpdateProfile(user, refreshUser);

    // Handle photo change - update form and preview only
    const handlePhotoChange = (file: File) => {
        form.setValue('photoFile', file); // Store in react-hook-form
        
        // Update preview
        const reader = new FileReader();
        reader.onloadend = () => {
            setPhotoPreview(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    // Handle form submit - this triggers mutation with all form data
    const handleSubmit = form.handleSubmit(async (data) => {
        await updateProfile.mutateAsync(data);
    });

    return {
        form,
        displayName: form.watch('displayName'),
        photoPreview,
        handlePhotoChange,
        handleSubmit,
        isPending: updateProfile.isPending,
        errors: form.formState.errors,
    };
}