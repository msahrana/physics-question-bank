import { Suspense } from 'react';

import ShortQuestions from '@/components/modules/short-questions/ShortQuestions';

interface PageProps {
    params: Promise<{
        courseSlug: string;
        chapterId: string;
    }>;
}

async function QuestionsContent({ params }: PageProps) {
    const { courseSlug, chapterId } = await params;

    return <ShortQuestions courseSlug={courseSlug} chapterId={chapterId} />;
}

function QuestionsLoading() {
    const skeletonIds = [
        'question-skeleton-1',
        'question-skeleton-2',
        'question-skeleton-3',
    ];

    return (
        <div className="space-y-6 p-6">
            <div className="h-40 animate-pulse rounded-xl bg-gray-200" />

            {skeletonIds.map((id) => (
                <div
                    key={id}
                    className="h-64 animate-pulse rounded-xl bg-gray-200"
                />
            ))}
        </div>
    );
}

export default function ShortQuestionsPage({ params }: PageProps) {
    return (
        <Suspense fallback={<QuestionsLoading />}>
            <QuestionsContent params={params} />
        </Suspense>
    );
}
