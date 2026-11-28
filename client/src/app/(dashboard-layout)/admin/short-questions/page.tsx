import { Suspense } from 'react';

import GetAllShortQuestions from '@/components/modules/short-questions/GetAllShortQuestions';

function ShortQuestionsLoading() {
    const skeletonIds = [
        'course-skeleton-1',
        'course-skeleton-2',
        'course-skeleton-3',
        'course-skeleton-4',
        'course-skeleton-5',
        'course-skeleton-6',
    ];

    return (
        <div className="space-y-6 p-6">
            <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {skeletonIds.map((id) => (
                    <div
                        key={id}
                        className="h-64 animate-pulse rounded-xl bg-gray-200"
                    />
                ))}
            </div>
        </div>
    );
}

export default function ShortQuestionsPage() {
    return (
        <Suspense fallback={<ShortQuestionsLoading />}>
            <GetAllShortQuestions />
        </Suspense>
    );
}
