'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toast';
import { useAuth } from '@/providers/AuthProvider';

export default function AuthenticatedLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isLoggedIn, isLoading, logout } = useAuth();

    console.log('Auth state:', {
        user,
        isLoggedIn,
        isLoading,
    });

    return (
        <>
            {!isLoading && (
                <Navbar
                    isLoggedIn={isLoggedIn}
                    user={
                        user
                            ? {
                                  id: user.id,
                                  name: user.name,
                                  email: user.email,
                                  image: user.image,
                                  role: user.role,
                              }
                            : null
                    }
                    onLogout={logout}
                />
            )}

            <main className="flex-1">{children}</main>

            <Toaster />
            <Footer />
        </>
    );
}
