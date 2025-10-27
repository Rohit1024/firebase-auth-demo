'use client';

import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { ShieldAlert } from 'lucide-react';
import type { User } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useDeleteAccount } from '@/hooks/use-auth-mutations';

interface DeleteAccountDialogProps {
    user: User;
}

export function DeleteAccountDialog({ user }: DeleteAccountDialogProps) {
    const router = useRouter();
    const { mutate: deleteAccount, isPending } = useDeleteAccount(user, () => {
        router.push('/sign-in');
    });

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm">
                    <ShieldAlert className="mr-2 h-4 w-4" />
                    Delete
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete your account 
                        and remove all your data from our servers.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction 
                        onClick={() => deleteAccount()} 
                        disabled={isPending} 
                        className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                    >
                        {isPending ? 'Deleting...' : 'Yes, Delete My Account'}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}