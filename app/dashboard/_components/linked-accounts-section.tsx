'use client';

import { Mail } from 'lucide-react';
import { GoogleIcon } from '@/components/icons/google-icon';
import { GithubIcon } from '@/components/icons/github-icon';
import { ProviderItem } from './provider-item';
import { useLinkProvider, useUnlinkProvider } from '@/hooks/use-auth-mutations';
import { CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface LinkedAccountsSectionProps {
    linkedProviders: string[];
    refreshUser: () => Promise<void>;
}

export function LinkedAccountsSection({ linkedProviders, refreshUser }: LinkedAccountsSectionProps) {
    const { mutate: linkProvider, isPending: isLinking, variables: linkingVariables } = useLinkProvider(refreshUser);
    const { mutate: unlinkProvider, isPending: isUnlinking, variables: unlinkingProviderId } = useUnlinkProvider(refreshUser);

    const providers = [
        { id: 'password', name: 'Email/Password', icon: <Mail className="h-6 w-6" />, type: 'email' as const },
        { id: 'google.com', name: 'Google', icon: <GoogleIcon className="h-6 w-6" />, type: 'google' as const },
        { id: 'github.com', name: 'GitHub', icon: <GithubIcon className="h-6 w-6" />, type: 'github' as const },
    ];

    const handleLinkProvider = (providerType: 'google' | 'github') => {
        linkProvider({ providerType });
    };

    const handleUnlinkProvider = (providerId: string) => {
        unlinkProvider(providerId);
    };

    return (
        <>
            <CardHeader>
                <CardTitle> Linked Accounts</CardTitle>
                <CardDescription>
                    Manage the sign-in methods connected to your account.
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-2">
                {providers.map((provider) => (
                    <ProviderItem
                        key={provider.id}
                        providerId={provider.id}
                        providerType={provider.type}
                        name={provider.name}
                        icon={provider.icon}
                        isLinked={linkedProviders.includes(provider.id)}
                        isLinking={isLinking && linkingVariables?.providerType === provider.type}
                        isUnlinking={isUnlinking && unlinkingProviderId === provider.id}
                        onLink={() => handleLinkProvider(provider.type as 'google' | 'github')}
                        onUnlink={() => handleUnlinkProvider(provider.id)}
                        refreshUser={refreshUser}
                    />
                ))}
            </CardContent>
        </>
    );
}