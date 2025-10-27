'use client';

import { Button } from '@/components/ui/button';
import { Send } from 'lucide-react';
import type { User } from 'firebase/auth';
import { useSendEmailVerification } from '@/hooks/use-auth-mutations';

interface EmailVerificationStatusProps {
    user: User;
    isEmailVerified: boolean;
}

export function EmailVerificationStatus({ user, isEmailVerified }: EmailVerificationStatusProps) {
    const { mutate: sendVerification, isPending } = useSendEmailVerification(user);

    if (isEmailVerified) {
        return <span className="text-green-600">Yes</span>;
    }

    return (
        <div className="flex items-center gap-2">
            <span className="text-red-600">No</span>
            <Button 
                variant="outline"
                size="sm"
                onClick={() => sendVerification()}
                disabled={isPending || user.isAnonymous}
            >
                {isPending ? 'Sending...' : (
                    <>
                        <Send className="mr-2 h-3 w-3" />
                        Send Link
                    </>
                )}
            </Button>
        </div>
    );
}