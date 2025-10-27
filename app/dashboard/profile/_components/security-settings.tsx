'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { User } from 'firebase/auth';
import { ChangePasswordDialog } from './change-password-dialog';
import { DeleteAccountDialog } from './delete-account-dialog';

interface SecuritySettingsProps {
    user: User;
    hasPasswordProvider: boolean;
}

export function SecuritySettings({ user, hasPasswordProvider }: SecuritySettingsProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Security</CardTitle>
                <CardDescription>Manage your account security settings.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {hasPasswordProvider && (
                    <div className="flex items-center justify-between rounded-lg border p-4">
                        <div>
                            <h3 className="font-medium">Password</h3>
                            <p className="text-sm text-muted-foreground">Change your password.</p>
                        </div>
                        <ChangePasswordDialog user={user} />
                    </div>
                )}
                <div className="flex items-center justify-between rounded-lg border border-destructive/50 p-4">
                    <div>
                        <h3 className="font-medium text-destructive">Delete Account</h3>
                        <p className="text-sm text-muted-foreground">
                            Permanently delete your account and all associated data.
                        </p>
                    </div>
                    <DeleteAccountDialog user={user} />
                </div>
            </CardContent>
        </Card>
    );
}