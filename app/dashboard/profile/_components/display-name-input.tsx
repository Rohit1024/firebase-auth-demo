'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface DisplayNameInputProps {
    value: string;
    onChange: (value: string) => void;
    disabled?: boolean;
    showAnonymousWarning?: boolean;
}

export function DisplayNameInput({ 
    value, 
    onChange, 
    disabled = false,
    showAnonymousWarning = false 
}: DisplayNameInputProps) {
    return (
        <div className="grid w-full items-center gap-1.5">
            <Label htmlFor="displayName">Display Name</Label>
            <Input
                type="text"
                id="displayName"
                placeholder="Your Name"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                disabled={disabled}
            />
            {showAnonymousWarning && (
                <p className="text-sm text-muted-foreground mt-1">
                    Anonymous users cannot change their display name.
                </p>
            )}
        </div>
    );
}