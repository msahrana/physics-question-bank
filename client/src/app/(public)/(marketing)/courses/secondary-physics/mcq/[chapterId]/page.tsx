import { Suspense } from 'react';

import MCQQuestions from '@/components/modules/mcq-questions/MCQQuestions';

interface PageProps {
    params: Promise<{
        chapterId: string;
    }>;
}

function MCQQuestionsSkeleton() {
    return (
        <div className="space-y-6">
            {[1, 2, 3].map((item) => (
                <div
                    key={item}
                    className="h-48 animate-pulse rounded-xl border bg-gray-100"
                />
            ))}
        </div>
    );
}

async function MCQChapterContent({ params }: PageProps) {
    const { chapterId } = await params;

    return (
        <MCQQuestions courseSlug="secondary-physics" chapterId={chapterId} />
    );
}

export default function MCQChapterPage({ params }: PageProps) {
    return (
        <Suspense fallback={<MCQQuestionsSkeleton />}>
            <MCQChapterContent params={params} />
        </Suspense>
    );
}
