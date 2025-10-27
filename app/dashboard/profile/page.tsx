'use client';

import { useAuth } from '@/contexts/auth-provider';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { ProfileLoadingSkeleton } from '@/app/dashboard/profile/_components/profile-loading-skeleton';
import { ProfileForm } from '@/app/dashboard/profile/_components/profile-form';
import { SecuritySettings } from '@/app/dashboard/profile/_components/security-settings';

export default function ProfilePage() {
    const { user, loading: authLoading, refreshUser } = useAuth();
    const router = useRouter();

    const hasPasswordProvider = useMemo(
        () => user?.providerData.some(p => p.providerId === 'password') ?? false,
        [user]
    );

    if (authLoading) {
        return <ProfileLoadingSkeleton />;
    }

    if (!user) {
        return null;
    }

    return (
        <div className="container mx-auto p-4 sm:p-8 max-w-2xl space-y-8">
            <Button variant="ghost" onClick={() => router.back()} className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
            </Button>

            <ProfileForm user={user} refreshUser={refreshUser} />
            <SecuritySettings user={user} hasPasswordProvider={hasPasswordProvider} />
        </div>
    );
}