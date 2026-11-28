import { Suspense } from 'react';
import AdminUsers from '@/components/modules/admin-users/AdminUsers';

interface StudentDetailsPageProps {
    params: Promise<{
        studentId: string;
    }>;
}

async function StudentDetailsContent({ params }: StudentDetailsPageProps) {
    const { studentId } = await params;

    return <AdminUsers mode="STUDENT" userId={studentId} />;
}

function StudentDetailsLoading() {
    return (
        <div className="space-y-6 p-6">
            <div className="h-8 w-40 animate-pulse rounded-lg bg-gray-200" />
            <div className="h-48 animate-pulse rounded-2xl bg-gray-200" />
            <div className="grid gap-6 md:grid-cols-2">
                <div className="h-72 animate-pulse rounded-2xl bg-gray-200" />
                <div className="h-72 animate-pulse rounded-2xl bg-gray-200" />
            </div>
        </div>
    );
}

export default function StudentDetailsPage({
    params,
}: StudentDetailsPageProps) {
    return (
        <Suspense fallback={<StudentDetailsLoading />}>
            <StudentDetailsContent params={params} />
        </Suspense>
    );
}
