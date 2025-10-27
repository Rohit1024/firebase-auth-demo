'use client';

import { useAuth } from '@/contexts/auth-provider';
import { Card } from '@/components/ui/card';
import { useMemo } from 'react';
import { DashboardHeader } from '@/app/dashboard/_components/dashboard-header';
import { AnonymousWarning } from '@/app/dashboard/_components/anonymous-warning';
import { LinkedAccountsSection } from '@/app/dashboard/_components/linked-accounts-section';
import { UserInfoCard } from '@/app/dashboard/_components/user-info-card';

export default function DashboardPage() {
    const { user, refreshUser } = useAuth();

    const linkedProviders = useMemo(() => {
        if (!user) return [];
        return user.providerData.map(p => p.providerId);
    }, [user]);

    const isEmailVerified = useMemo(() => {
        if (!user) return false;
        if (user.emailVerified) return true;
        return user.providerData.some(p => p.providerId === 'google.com' || p.providerId === 'github.com');
    }, [user]);

    return (
        <div className="min-h-screen bg-background/50">
            <DashboardHeader />
            <main className="container mx-auto sm:p-8">
                <UserInfoCard user={user} isEmailVerified={isEmailVerified} />
                <Card className="mt-4">
                        <LinkedAccountsSection
                            linkedProviders={linkedProviders}
                            refreshUser={refreshUser}
                        />
                    {user?.isAnonymous && <AnonymousWarning />}
                </Card>
            </main>
        </div>
    );
}