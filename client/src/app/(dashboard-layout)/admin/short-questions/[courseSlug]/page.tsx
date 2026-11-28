import { Suspense } from 'react';

import ShortQuestionChapters from '@/components/modules/short-questions/ShortQuestionChapters';

interface PageProps {
    params: Promise<{
        courseSlug: string;
    }>;
}

async function ChaptersContent({ params }: PageProps) {
    const { courseSlug } = await params;

    return <ShortQuestionChapters courseSlug={courseSlug} />;
}

function ChaptersLoading() {
    const skeletonIds = [
        'chapter-skeleton-1',
        'chapter-skeleton-2',
        'chapter-skeleton-3',
        'chapter-skeleton-4',
        'chapter-skeleton-5',
    ];

    return (
        <div className="space-y-4 p-6">
            <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />

            {skeletonIds.map((id) => (
                <div
                    key={id}
                    className="h-24 animate-pulse rounded-xl bg-gray-200"
                />
            ))}
        </div>
    );
}

export default function ShortQuestionChaptersPage({ params }: PageProps) {
    return (
        <Suspense fallback={<ChaptersLoading />}>
            <ChaptersContent params={params} />
        </Suspense>
    );
}
