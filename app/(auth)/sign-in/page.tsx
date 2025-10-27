'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { OAuthButtons } from '@/app/(auth)/_components/oauth-buttons';
import { PasswordForm } from '@/app/(auth)/_components/password-form';
import { EmailLinkForm } from '@/app/(auth)/_components/email-link-form';
import { useEmailLinkHandler } from '@/hooks/use-auth-mutations';

export default function SignInPage() {
    const router = useRouter();
    const { isCompletingEmailLink } = useEmailLinkHandler();

    if (isCompletingEmailLink) {
        return (
            <Card className="w-full max-w-sm">
                <CardContent className="pt-6">
                    <div className="text-center space-y-4">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
                        <p className="text-sm text-muted-foreground">Completing sign-in...</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="w-full max-w-sm">
            <CardHeader className="text-center">
                <CardTitle className="text-2xl font-bold">Sign In</CardTitle>
                <CardDescription>Choose a sign-in method to access your account</CardDescription>
            </CardHeader>
            <CardContent>
                <Tabs defaultValue="password">
                    <TabsList className="grid w-full grid-cols-2">
                        <TabsTrigger value="password">Password</TabsTrigger>
                        <TabsTrigger value="email-link">Email Link</TabsTrigger>
                    </TabsList>
                    <TabsContent value="password">
                        <PasswordForm onSuccess={() => router.push('/dashboard')} />
                    </TabsContent>
                    <TabsContent value="email-link">
                        <EmailLinkForm />
                    </TabsContent>
                </Tabs>
                
                <Separator className="my-4" />
                <OAuthButtons 
                    onSuccess={() => router.push('/dashboard')} 
                    showAnonymous={true}
                    mode="signin"
                />
                <div className="mt-4 text-center text-sm">
                    Don&apos;t have an account?{' '}
                    <Link href="/sign-up" passHref>
                        <Button variant="link" className="p-0 h-auto">Sign up</Button>
                    </Link>
                </div>
            </CardContent>
        </Card>
    );
}