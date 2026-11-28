import { Suspense } from 'react';
import AdminUsers from '@/components/modules/admin-users/AdminUsers';

function StudentsLoading() {
    return (
        <div className="space-y-6 p-6">
            <div className="h-10 w-56 animate-pulse rounded-lg bg-gray-200" />

            <div className="grid gap-4 sm:grid-cols-3">
                {['total', 'active', 'pending'].map((item) => (
                    <div
                        key={item}
                        className="h-28 animate-pulse rounded-2xl bg-gray-200"
                    />
                ))}
            </div>

            <div className="h-96 animate-pulse rounded-2xl bg-gray-200" />
        </div>
    );
}

export default function StudentsPage() {
    return (
        <Suspense fallback={<StudentsLoading />}>
            <AdminUsers mode="STUDENT" />
        </Suspense>
    );
}
