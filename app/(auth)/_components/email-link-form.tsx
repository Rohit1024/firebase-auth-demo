'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { emailLinkSchema, type EmailLinkFormData } from '@/lib/validations/auth';
import { useSendEmailLink } from '@/hooks/use-auth-mutations';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Mail } from 'lucide-react';

export function EmailLinkForm() {
    const [emailSent, setEmailSent] = useState(false);
    const { mutate: sendEmailLink, isPending } = useSendEmailLink();

    const form = useForm<EmailLinkFormData>({
        resolver: zodResolver(emailLinkSchema),
        defaultValues: {
            email: '',
        },
    });

    function onSubmit(data: EmailLinkFormData) {
        sendEmailLink(data);
        setEmailSent(true);
    }

    if (emailSent) {
        return (
            <div className="text-center space-y-4 pt-4">
                <Mail className="mx-auto h-12 w-12 text-primary" />
                <h3 className="text-lg font-semibold">Check Your Email</h3>
                <p className="text-sm text-muted-foreground">
                    A sign-in link has been sent to your email address. Click the link to complete your sign-in.
                </p>
                <Button variant="outline" onClick={() => setEmailSent(false)}>
                    Back
                </Button>
            </div>
        );
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-4">
                <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                                <Input placeholder="name@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <Button type="submit" className="w-full" disabled={isPending}>
                    {isPending ? 'Sending Link...' : 'Send Sign-In Link'}
                </Button>
            </form>
        </Form>
    );
}