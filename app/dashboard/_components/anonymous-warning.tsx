'use client';

import { CardFooter } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

export function AnonymousWarning() {
    return (
        <CardFooter className="flex flex-col items-start gap-4 border-t pt-6">
            <div className="flex items-center text-amber-600">
                <AlertCircle className="mr-2 h-5 w-5" />
                <h3 className="font-semibold text-lg">Convert Your Account</h3>
            </div>
            <p className="text-sm text-muted-foreground">
                Link your anonymous account to a permanent one to save your progress and sign in on other devices.
            </p>
            <p className="text-sm text-muted-foreground">
                Start by linking one of the providers above.
            </p>
        </CardFooter>
    );
}