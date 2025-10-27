'use client';

import { Button } from '@/components/ui/button';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Link2Off } from 'lucide-react';
import { LinkEmailDialog } from './link-email-dialog';

interface ProviderItemProps {
    providerId: string;
    providerType: 'google' | 'github' | 'email';
    name: string;
    icon: React.ReactNode;
    isLinked: boolean;
    isLinking: boolean;
    isUnlinking: boolean;
    onLink: () => void;
    onUnlink: () => void;
    refreshUser: () => Promise<void>;
}

export function ProviderItem({ 
    providerId,
    name, 
    icon, 
    isLinked, 
    isLinking, 
    isUnlinking, 
    onLink, 
    onUnlink,
    refreshUser,
}: ProviderItemProps) {
    return (
        <div className="flex items-center justify-between rounded-lg border p-3">
            <div className="flex items-center gap-3">
                {icon}
                <span>{name}</span>
            </div>
            {isLinked ? (
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-destructive hover:text-destructive hover:bg-destructive/10" 
                            disabled={isUnlinking}
                        >
                            {isUnlinking ? 'Unlinking...' : <><Link2Off className="mr-2 h-4 w-4" /> Unlink</>}
                        </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                                This will remove {name} as a sign-in method for your account. You will no longer be able to sign in using this provider.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction 
                                onClick={onUnlink} 
                                className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
                            >
                                Yes, Unlink
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            ) : (
                <>
                    {providerId === 'password' ? (
                        <LinkEmailDialog refreshUser={refreshUser} isLinking={isLinking} />
                    ) : (
                        <Button 
                            variant="secondary" 
                            size="sm" 
                            onClick={onLink} 
                            disabled={isLinking}
                        >
                            {isLinking ? 'Linking...' : 'Link'}
                        </Button>
                    )}
                </>
            )}
        </div>
    );
}