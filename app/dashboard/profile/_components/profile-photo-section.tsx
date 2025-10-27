'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import { useRef, type ChangeEvent } from 'react';

interface ProfilePhotoSectionProps {
    photoPreview: string | null;
    displayName: string;
    initials: string;
    onPhotoChange: (file: File) => void;
}

export function ProfilePhotoSection({ 
    photoPreview, 
    displayName, 
    initials, 
    onPhotoChange 
}: ProfilePhotoSectionProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.files?.[0]) {
            onPhotoChange(e.target.files[0]);
        }
    };

    return (
        <div className="flex flex-col sm:flex-row items-center gap-6">
            <Avatar className="h-24 w-24">
                <AvatarImage src={photoPreview || undefined} alt={displayName || 'User avatar'} />
                <AvatarFallback className="text-3xl">{initials}</AvatarFallback>
            </Avatar>
            <Button variant="outline" type='button' onClick={() => fileInputRef.current?.click()}>
                <Upload className="mr-2 h-4 w-4" />
                Upload Photo
            </Button>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handlePhotoChange}
                accept="image/*"
                className="hidden"
            />
        </div>
    );
}