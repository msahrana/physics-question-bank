import GetAllUsers from '@/components/modules/users/GetAllUsers';
import { Suspense } from 'react';

function UsersLoading() {
    return (
        <div className="space-y-6 p-6">
            <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {['one', 'two', 'three', 'four'].map((item) => (
                    <div
                        key={item}
                        className="h-28 animate-pulse rounded-xl bg-gray-200"
                    />
                ))}
            </div>

            <div className="h-12 animate-pulse rounded-lg bg-gray-200" />

            <div className="h-96 animate-pulse rounded-xl bg-gray-200" />
        </div>
    );
}

export default function UsersPage() {
    return (
        <Suspense fallback={<UsersLoading />}>
            <GetAllUsers />
        </Suspense>
    );
}
