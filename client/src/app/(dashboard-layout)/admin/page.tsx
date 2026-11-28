import { Suspense } from 'react';
import AdminDashboardOverview from '@/components/modules/dashboard/AdminDashboardOverview';

const skeletonCards = ['students', 'teachers', 'courses', 'questions'];

function DashboardLoading() {
    return (
        <div className="space-y-6 p-6">
            <div className="h-10 w-64 animate-pulse rounded-lg bg-gray-200" />

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {skeletonCards.map((item) => (
                    <div
                        key={item}
                        className="h-40 animate-pulse rounded-2xl bg-gray-200"
                    />
                ))}
            </div>

            <div className="h-80 animate-pulse rounded-2xl bg-gray-200" />
        </div>
    );
}

export default function AdminDashboardPage() {
    return (
        <Suspense fallback={<DashboardLoading />}>
            <AdminDashboardOverview />
        </Suspense>
    );
}
