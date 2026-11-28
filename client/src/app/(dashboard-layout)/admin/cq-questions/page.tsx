import { Suspense } from 'react';
import GetAllCqQuestions from '@/components/modules/cq-questions/GetAllCqQuestions';

function CoursesLoading() {
    return (
        <div className="space-y-5">
            <div className="h-8 w-48 animate-pulse rounded bg-muted" />
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {['course-1', 'course-2', 'course-3'].map((key) => (
                    <div
                        key={key}
                        className="h-64 animate-pulse rounded-xl bg-muted"
                    />
                ))}
            </div>
        </div>
    );
}

export default function CqQuestionsPage() {
    return (
        <Suspense fallback={<CoursesLoading />}>
            <GetAllCqQuestions />
        </Suspense>
    );
}
