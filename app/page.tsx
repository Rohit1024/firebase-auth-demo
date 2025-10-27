'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/auth-provider';
import { LogIn, UserPlus, LayoutDashboard, Rocket } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { ThemeToggle } from '@/components/theme-toggle';

function Navbar() {
  return (
    <header className="sticky top-0 px-6 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="flex items-center">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Rocket className="h-6 w-6 text-primary" />
            <span className="font-bold">AuthFlow</span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}


export default function Home() {
  const { user, loading } = useAuth();

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <main className="flex flex-col items-center justify-center w-full flex-1 px-4 sm:px-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold font-headline text-primary">
          Welcome to AuthFlow
        </h1>

        <p className="mt-4 text-lg md:text-xl text-foreground/80 max-w-2xl">
          A modern authentication solution showcasing email, password, and social sign-ins with robust security analysis, built with Next.js and Firebase.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          {loading ? (
            <Skeleton className="h-12 w-48" />
          ) : user ? (
            <Button asChild size="lg">
              <Link href="/dashboard"><LayoutDashboard className="mr-2 h-5 w-5" /> Go to Dashboard</Link>
            </Button>
          ) : (
            <>
              <Button asChild size="lg">
                <Link href="/sign-in"><LogIn className="mr-2 h-5 w-5" /> Sign In</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/sign-up"><UserPlus className="mr-2 h-5 w-5" /> Sign Up</Link>
              </Button>
            </>
          )}
        </div>
      </main>
      <footer className="w-full py-6 flex items-center justify-center border-t">
        <p className="text-muted-foreground">
          Powered by Firebase & Next.js
        </p>
      </footer>
    </div>
  );
}
