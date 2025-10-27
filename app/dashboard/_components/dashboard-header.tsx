'use client';

import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogOut, Settings } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { useSignOut } from '@/hooks/use-auth-mutations';

export function DashboardHeader() {
    const router = useRouter();
    const { mutate: signOut, isPending } = useSignOut(() => {
        router.push('/sign-in');
    });

    return (
        <header className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur-sm">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
                <h1 className="text-xl font-bold text-primary">Dashboard</h1>
                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <Button variant="outline" asChild>
                        <Link href="/dashboard/profile">
                            <Settings className="mr-2 h-4 w-4" />
                            Profile
                        </Link>
                    </Button>
                    <Button variant="ghost" onClick={() => signOut()} disabled={isPending}>
                        <LogOut className="mr-2 h-4 w-4" />
                        {isPending ? 'Signing Out...' : 'Sign Out'}
                    </Button>
                </div>
            </div>
        </header>
    );
}