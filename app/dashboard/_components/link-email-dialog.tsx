'use client';

import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { linkEmailSchema, type LinkEmailFormData } from '@/lib/validations/account-linking';
import { useLinkProvider } from '@/hooks/use-auth-mutations';

interface LinkEmailDialogProps {
    refreshUser: () => Promise<void>;
    isLinking: boolean;
}

export function LinkEmailDialog({ refreshUser, isLinking }: LinkEmailDialogProps) {
    const [isOpen, setIsOpen] = useState(false);
    const { mutate: linkProvider, isPending } = useLinkProvider(refreshUser);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm<LinkEmailFormData>({
        resolver: zodResolver(linkEmailSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    const onSubmit = (data: LinkEmailFormData) => {
        linkProvider(
            { 
                providerType: 'email', 
                email: data.email, 
                password: data.password 
            },
            {
                onSuccess: () => {
                    reset();
                    setIsOpen(false);
                },
            }
        );
    };

    return (
        <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
            <AlertDialogTrigger asChild>
                <Button variant="secondary" size="sm" disabled={isLinking || isPending}>
                    {isPending ? 'Linking...' : 'Link'}
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Link with Email and Password</AlertDialogTitle>
                        <AlertDialogDescription>
                            Enter an email and password to link to your account.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="email-link" className="text-right">Email</Label>
                            <div className="col-span-3 space-y-1">
                                <Input 
                                    id="email-link" 
                                    type="email" 
                                    {...register('email')}
                                />
                                {errors.email && (
                                    <p className="text-sm text-destructive">{errors.email.message}</p>
                                )}
                            </div>
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="password-link" className="text-right">Password</Label>
                            <div className="col-span-3 space-y-1">
                                <Input 
                                    id="password-link" 
                                    type="password" 
                                    {...register('password')}
                                />
                                {errors.password && (
                                    <p className="text-sm text-destructive">{errors.password.message}</p>
                                )}
                            </div>
                        </div>
                    </div>
                    <AlertDialogFooter>
                        <AlertDialogCancel type="button">Cancel</AlertDialogCancel>
                        <AlertDialogAction type="submit" disabled={isPending}>
                            {isPending ? 'Linking...' : 'Link Account'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </form>
            </AlertDialogContent>
        </AlertDialog>
    );
}