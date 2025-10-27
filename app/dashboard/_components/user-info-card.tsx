'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { User } from 'firebase/auth';
import { EmailVerificationStatus } from './email-verification-status';

interface UserInfoCardProps {
    user: User | null;
    isEmailVerified: boolean;
}

export function UserInfoCard({ user, isEmailVerified }: UserInfoCardProps) {

    if (!user) return null;

    const getInitials = (name?: string | null) => {
        if (!name && user?.isAnonymous) return 'A';
        if (!name) return 'U';
        const names = name.split(' ');
        if (names.length > 1) {
            return names[0][0] + names[names.length - 1][0];
        }
        return name[0];
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center space-x-4">
                    <Avatar className="h-16 w-16">
                        <AvatarImage src={user?.photoURL || ''} alt={user?.displayName || 'User avatar'} />
                        <AvatarFallback>{getInitials(user?.displayName)}</AvatarFallback>
                    </Avatar>
                    <div>
                        <CardTitle className="text-2xl">
                            Welcome, {user?.isAnonymous ? "Anonymous User" : user?.displayName || 'User'}!
                        </CardTitle>
                        <CardDescription>
                            {user?.isAnonymous
                                ? "You are signed in anonymously. Link your account to save your data."
                                : (user?.email ? `You are signed in as ${user.email}` : 'You are signed in.')}
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-semibold text-lg mb-2">Your Information</h3>
                    <div className="text-sm text-muted-foreground space-y-1">
                        <p><span className="font-medium text-foreground">User ID:</span> {user?.uid}</p>
                        <div className="flex items-center">
                            <span className="font-medium text-foreground mr-1">Email Verified:</span>
                            <EmailVerificationStatus user={user} isEmailVerified={isEmailVerified} />
                        </div>
                        <p><span className="font-medium text-foreground">Account Created:</span> {user?.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'N/A'}</p>
                        <p><span className="font-medium text-foreground">Last Signed In:</span> {user?.metadata.lastSignInTime ? new Date(user.metadata.lastSignInTime).toLocaleString() : 'N/A'}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}