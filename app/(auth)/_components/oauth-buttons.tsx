'use client';

import { Button } from '@/components/ui/button';
import { GoogleIcon } from '@/components/icons/google-icon';
import { GithubIcon } from '@/components/icons/github-icon';
import { User } from 'lucide-react';
import { useGoogleSignIn, useGithubSignIn, useAnonymousSignIn } from '@/hooks/use-auth-mutations';

interface OAuthButtonsProps {
    onSuccess?: () => void;
    showAnonymous?: boolean;
    mode?: 'signin' | 'signup';
}

export function OAuthButtons({ onSuccess, showAnonymous = false, mode = 'signin' }: OAuthButtonsProps) {
    const { mutate: signInWithGoogle, isPending: isGoogleLoading } = useGoogleSignIn(onSuccess);
    const { mutate: signInWithGithub, isPending: isGithubLoading } = useGithubSignIn(onSuccess);
    const { mutate: signInAnonymously, isPending: isAnonymousLoading } = useAnonymousSignIn(onSuccess);

    const buttonText = mode === 'signin' ? 'Sign in' : 'Sign up';

    return (
        <div className="space-y-2">
            <Button 
                variant="outline" 
                className="w-full" 
                onClick={() => signInWithGoogle()} 
                disabled={isGoogleLoading}
            >
                <GoogleIcon className="mr-2 h-5 w-5" />
                {isGoogleLoading ? 'Signing In...' : `${buttonText} with Google`}
            </Button>
            <Button 
                variant="outline" 
                className="w-full" 
                onClick={() => signInWithGithub()} 
                disabled={isGithubLoading}
            >
                <GithubIcon className="mr-2 h-5 w-5" />
                {isGithubLoading ? 'Signing In...' : `${buttonText} with GitHub`}
            </Button>
            {showAnonymous && (
                <Button 
                    variant="outline" 
                    className="w-full" 
                    onClick={() => signInAnonymously()} 
                    disabled={isAnonymousLoading}
                >
                    <User className="mr-2 h-5 w-5" />
                    {isAnonymousLoading ? 'Signing In...' : 'Sign in Anonymously'}
                </Button>
            )}
        </div>
    );
}
