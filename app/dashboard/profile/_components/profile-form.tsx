'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { User } from 'firebase/auth';
import { ProfilePhotoSection } from './profile-photo-section';
import { DisplayNameInput } from './display-name-input';
import { useProfileFormAdvanced } from '@/hooks/use-profile-form';

interface ProfileFormProps {
    user: User;
    refreshUser: () => Promise<void>;
}

export function ProfileForm({ user, refreshUser }: ProfileFormProps) {
    const {
        form,
        displayName,
        photoPreview,
        handlePhotoChange,
        handleSubmit,
        isPending,
        errors,
    } = useProfileFormAdvanced(user, refreshUser);

    function getInitials(name?: string | null, isAnonymous?: boolean): string {
        if (!name && isAnonymous) return 'A';
        if (!name) return 'U';

        const names = name.split(' ');
        if (names.length > 1) {
            return names[0][0] + names[names.length - 1][0];
        }
        return name[0];
    }

    return (
        <Card>
            <form onSubmit={handleSubmit}>
                <CardHeader>
                    <CardTitle>Your Profile</CardTitle>
                    <CardDescription>
                        Update your personal information and profile picture.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6 my-4">
                    <ProfilePhotoSection
                        photoPreview={photoPreview}
                        displayName={displayName}
                        initials={getInitials(displayName, user?.isAnonymous)}
                        onPhotoChange={handlePhotoChange}
                    />
                    <div className="space-y-2">
                        <DisplayNameInput
                            value={displayName}
                            onChange={(value) => form.setValue('displayName', value)}
                            disabled={user?.isAnonymous}
                            showAnonymousWarning={user?.isAnonymous}
                        />
                        {errors.displayName && (
                            <p className="text-sm text-destructive">{errors.displayName.message}</p>
                        )}
                    </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit" disabled={isPending || user?.isAnonymous}>
                        {isPending ? 'Saving...' : 'Save Changes'}
                    </Button>
                </CardFooter>
            </form>
        </Card>
    );
}