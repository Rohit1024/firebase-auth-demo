'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
    updatePassword,
    reauthenticateWithCredential,
    EmailAuthProvider,
    deleteUser,
    updateProfile as firebaseUpdateProfile,
    type User,
    GithubAuthProvider,
    GoogleAuthProvider,
    linkWithCredential,
    linkWithPopup,
    signOut,
    unlink,
    createUserWithEmailAndPassword,
    sendPasswordResetEmail,
    signInAnonymously,
    signInWithEmailAndPassword,
    signInWithPopup,
    sendEmailVerification,
    sendSignInLinkToEmail,
    signInWithEmailLink,
    isSignInWithEmailLink
} from 'firebase/auth';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { storage, auth } from '@/lib/firebase';
import { toast } from 'sonner';
import type { ChangePasswordFormData, UpdateProfileFormData } from '@/lib/validations/profile';
import { SignInFormData, SignUpFormData, ForgotPasswordFormData, EmailLinkFormData } from '@/lib/validations/auth';

export function useChangePassword(user: User | null) {
    return useMutation({
        mutationFn: async (data: ChangePasswordFormData) => {
            if (!user?.email) throw new Error('User email not found');

            const credential = EmailAuthProvider.credential(user.email, data.currentPassword);
            await reauthenticateWithCredential(user, credential);
            await updatePassword(user, data.newPassword);
        },
        onSuccess: () => {
            toast.success("Password Changed", {
                description: 'Your password has been updated successfully.'
            });
        },
        onError: (error: any) => {
            console.error('Password change failed:', error);
            toast.error("Password Change Failed", {
                description: error.message
            });
        },
    });
}

export function useDeleteAccount(user: User | null, onSuccess?: () => void) {
    return useMutation({
        mutationFn: async () => {
            if (!user) throw new Error('No user found');
            if (!user.uid) {
                throw new Error('Invalid user session. Please sign in again.');
            }
            await deleteUser(user);
        },
        onSuccess: () => {
            toast.success("Account Deleted", {
                description: 'Your account has been permanently deleted.'
            });
            onSuccess?.();
        },
        onError: (error: any) => {
            console.error('Account deletion failed:', error);
            toast.error("Account Deletion Failed", {
                description: error.message
            });
        },
    });
}

export function useUpdateProfile(user: User | null, refreshUser: () => Promise<void>) {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: UpdateProfileFormData & { photoFile?: File | null }) => {
            if (!user) throw new Error('No user found');

            // Verify user object has required methods
            if (typeof user.getIdToken !== 'function') {
                console.error('Invalid user object:', user);
                throw new Error('Invalid user session. Please refresh the page.');
            }

            let photoURL = user.photoURL;

            if (data.photoFile) {
                const storageRef = ref(storage!, `profile-photos/${user.uid}/${data.photoFile.name}`);
                await uploadBytes(storageRef, data.photoFile);
                photoURL = await getDownloadURL(storageRef);
            }

            await firebaseUpdateProfile(user, {
                displayName: data.displayName,
                photoURL
            });

            await refreshUser();
        },
        onSuccess: () => {
            toast.success("Profile Updated", {
                description: 'Your profile has been successfully updated.',
            });
            queryClient.invalidateQueries({ queryKey: ['user-profile'] });
        },
        onError: (error: any) => {
            console.error('Profile update failed:', error);
            toast.error("Profile Update Failed", {
                description: error.message,
            });
        },
    });
}

export function useSignOut(onSuccess?: () => void) {
    return useMutation({
        mutationFn: async () => {
            if (!auth) throw new Error('Auth not initialized');
            await signOut(auth);
        },
        onSuccess: () => {
            toast.success("Signed Out", {
                description: 'You have been successfully signed out.',
            });
            onSuccess?.();
        },
        onError: (error: any) => {
            console.error('Sign out failed:', error);
            toast.error("Sign Out Failed", {
                description: error.message,
            });
        },
    });
}

export function useLinkProvider(refreshUser: () => Promise<void>) {
    return useMutation({
        mutationFn: async ({
            providerType,
            email,
            password
        }: {
            providerType: 'google' | 'github' | 'email';
            email?: string;
            password?: string;
        }) => {
            if (!auth?.currentUser) throw new Error('No user logged in');

            if (providerType === 'google') {
                const provider = new GoogleAuthProvider();
                await linkWithPopup(auth.currentUser, provider);
            } else if (providerType === 'github') {
                const provider = new GithubAuthProvider();
                await linkWithPopup(auth.currentUser, provider);
            } else if (providerType === 'email') {
                if (!email || !password) {
                    throw new Error('Email and password are required');
                }
                const credential = EmailAuthProvider.credential(email, password);
                await linkWithCredential(auth.currentUser, credential);
            }

            return providerType;
        },
        onSuccess: async (providerType) => {
            toast.success("Provider Linked", {
                description: `Your account has been linked with ${providerType}.`
            });
            await refreshUser();
        },
        onError: (error: any) => {
            console.error('Provider linking failed:', error);
            toast.error("Linking Failed", {
                description: error.message
            });
        },
    });
}

export function useUnlinkProvider(refreshUser: () => Promise<void>) {
    return useMutation({
        mutationFn: async (providerId: string) => {
            if (!auth?.currentUser) throw new Error('No user logged in');

            if (auth.currentUser.providerData.length <= 1) {
                throw new Error('You must have at least one sign-in method linked to your account.');
            }

            await unlink(auth.currentUser, providerId);
            return providerId;
        },
        onSuccess: async () => {
            toast.success("Provider Unlinked", {
                description: `The sign-in method has been unlinked.`,
            });
            await refreshUser();
        },
        onError: (error: any) => {
            console.error('Provider unlinking failed:', error);
            toast.error("Unlinking Failed", {
                description: error.message,
            });
        },
    });
}

export function useEmailSignIn(onSuccess?: () => void) {
    return useMutation({
        mutationFn: async (data: SignInFormData) => {
            if (!auth) throw new Error('Auth not initialized');
            await signInWithEmailAndPassword(auth, data.email, data.password);
        },
        onSuccess: () => {
            toast.success("Signed In", {
                description: 'Welcome back!',
            });
            onSuccess?.();
        },
        onError: (error: any) => {
            console.error('Email sign in failed:', error);
            toast.error("Sign In Failed", {
                description: error.message,
            });
        },
    });
}

export function useEmailSignUp(onSuccess?: () => void) {
    return useMutation({
        mutationFn: async (data: SignUpFormData) => {
            if (!auth) throw new Error('Auth not initialized');
            await createUserWithEmailAndPassword(auth, data.email, data.password);
        },
        onSuccess: () => {
            toast.success("Account Created", {
                description: 'Welcome! Your account has been created successfully.'
            });
            onSuccess?.();
        },
        onError: (error: any) => {
            console.error('Email sign up failed:', error);
            toast.error("Sign Up Failed", {
                description: error.message
            });
        },
    });
}

export function useGoogleSignIn(onSuccess?: () => void) {
    return useMutation({
        mutationFn: async () => {
            if (!auth) throw new Error('Auth not initialized');
            const provider = new GoogleAuthProvider();
            await signInWithPopup(auth, provider);
        },
        onSuccess: () => {
            toast.success("Signed In with Google", {
                description: 'Welcome back!',
            });
            onSuccess?.();
        },
        onError: (error: any) => {
            console.error('Google sign in failed:', error);
            toast.error("Google Sign In Failed", {
                description: error.message,
            });
        },
    });
}

export function useGithubSignIn(onSuccess?: () => void) {
    return useMutation({
        mutationFn: async () => {
            if (!auth) throw new Error('Auth not initialized');
            const provider = new GithubAuthProvider();
            await signInWithPopup(auth, provider);
        },
        onSuccess: () => {
            toast.success("Signed In with GitHub", {
                description: 'Welcome back!',
            });
            onSuccess?.();
        },
        onError: (error: any) => {
            console.error('GitHub sign in failed:', error);
            toast.error("GitHub Sign In Failed", {
                description: error.message,
            });
        },
    });
}

export function useAnonymousSignIn(onSuccess?: () => void) {
    return useMutation({
        mutationFn: async () => {
            if (!auth) throw new Error('Auth not initialized');
            await signInAnonymously(auth);
        },
        onSuccess: () => {
            toast.success("Signed In Anonymously", {
                description: 'You can browse as a guest.',
            });
            onSuccess?.();
        },
        onError: (error: any) => {
            console.error('Anonymous sign in failed:', error);
            toast.error("Anonymous Sign In Failed", {
                description: error.message,
            });
        },
    });
}

export function usePasswordReset(onSuccess?: () => void) {
    return useMutation({
        mutationFn: async (data: ForgotPasswordFormData) => {
            if (!auth) throw new Error('Auth not initialized');
            await sendPasswordResetEmail(auth, data.email);
        },
        onSuccess: () => {
            toast.success("Password Reset Email Sent", {
                description: 'Check your inbox for a link to reset your password.',
            });
            onSuccess?.();
        },
        onError: (error: any) => {
            console.error('Password reset email failed:', error);
            toast.error("Failed to Send Reset Email", {
                description: error.message,
            });
        },
    });
}

export function useSendEmailVerification(user: User | null, onSuccess?: () => void) {
    return useMutation({
        mutationFn: async () => {
            if (!user) throw new Error('No user found');
            await sendEmailVerification(user);
        },
        onSuccess: () => {
            toast.success("Verification Email Sent", {
                description: 'Please check your inbox to verify your email address.',
            });
            onSuccess?.();
        },
        onError: (error: any) => {
            console.error('Email verification send failed:', error);
            toast.error("Failed to Send Verification Email", {
                description: error.message,
            });
        },
    });
}

export function useSendEmailLink(onSuccess?: () => void) {
    return useMutation({
        mutationFn: async (data: EmailLinkFormData) => {
            if (!auth) throw new Error('Auth not initialized');
            if (typeof window === 'undefined') throw new Error('Window not available');

            const actionCodeSettings = {
                url: window.location.origin + '/sign-in',
                handleCodeInApp: true,
            };

            await sendSignInLinkToEmail(auth, data.email, actionCodeSettings);
            window.localStorage.setItem('emailForSignIn', data.email);
            
            return data.email;
        },
        onSuccess: (email) => {
            toast.success("Sign-In Link Sent", {
                description: `Check your inbox at ${email} for the sign-in link.`,
            });
            onSuccess?.();
        },
        onError: (error: any) => {
            console.error("Email link send failed:", error);
            toast.error("Failed to Send Sign-In Link", {
                description: error.message,
            });
        },
    });
}

export function useCompleteEmailLinkSignIn(onSuccess?: () => void) {
    return useMutation({
        mutationFn: async ({ email, url }: { email: string; url: string }) => {
            if (!auth) throw new Error('Auth not initialized');
            await signInWithEmailLink(auth, email, url);
            if (typeof window !== 'undefined') {
                window.localStorage.removeItem('emailForSignIn');
            }
        },
        onSuccess: () => {
            toast.success("Signed In Successfully", {
                description: 'Welcome back!',
            });
            onSuccess?.();
        },
        onError: (error: any) => {
            console.error('Email link sign in failed:', error);
            toast.error("Sign In Failed", {
                description: error.message,
            });
        },
    });
}

export function checkIsEmailLink(): boolean {
    if (typeof window === 'undefined' || !auth) return false;
    return isSignInWithEmailLink(auth, window.location.href);
}

export function useEmailLinkHandler() {
    const router = useRouter();
    const { mutate: completeSignIn, isPending } = useCompleteEmailLinkSignIn(() => {
        router.push('/dashboard');
    });

    useEffect(() => {
        if (checkIsEmailLink()) {
            const email = window.localStorage.getItem('emailForSignIn');
            
            if (email) {
                completeSignIn({ email, url: window.location.href });
            } else {
                // Prompt user for email if not found
                const promptedEmail = window.prompt('Please provide your email for confirmation');
                if (promptedEmail) {
                    completeSignIn({ email: promptedEmail, url: window.location.href });
                }
            }
        }
    }, [completeSignIn]);

    return { isCompletingEmailLink: isPending };
}