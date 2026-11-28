import { Suspense } from 'react';
import AdminUsers from '@/components/modules/admin-users/AdminUsers';

interface TeacherDetailsPageProps {
    params: Promise<{
        teacherId: string;
    }>;
}

async function TeacherDetailsContent({ params }: TeacherDetailsPageProps) {
    const { teacherId } = await params;

    return <AdminUsers mode="TEACHER" userId={teacherId} />;
}

function TeacherDetailsLoading() {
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

export default function TeacherDetailsPage({
    params,
}: TeacherDetailsPageProps) {
    return (
        <Suspense fallback={<TeacherDetailsLoading />}>
            <TeacherDetailsContent params={params} />
        </Suspense>
    );
}
