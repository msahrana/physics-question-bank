import { Suspense } from 'react';

import GetAllMcqQuestions from '@/components/modules/mcq-questions/GetAllMcqQuestions';

function McqQuestionsLoading() {
    const skeletonCards = ['course-1', 'course-2', 'course-3'];

    return (
        <div className="space-y-5 p-6">
            <div className="h-8 w-48 animate-pulse rounded bg-muted" />

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {skeletonCards.map((cardId) => (
                    <div
                        key={cardId}
                        className="space-y-4 rounded-xl border p-4"
                    >
                        <div className="h-44 animate-pulse rounded-lg bg-muted" />

                        <div className="h-5 w-2/3 animate-pulse rounded bg-muted" />

                        <div className="h-10 animate-pulse rounded bg-muted" />
                    </div>
                ))}
            </div>
        </div>
    );
}

const McqQuestionsPage = () => {
    return (
        <Suspense fallback={<McqQuestionsLoading />}>
            <GetAllMcqQuestions />
        </Suspense>
    );
};

export default McqQuestionsPage;
