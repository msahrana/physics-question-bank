import { Suspense } from 'react';
import CqQuestionChapters from '@/components/modules/cq-questions/CqQuestionChapters';

interface PageProps {
    params: Promise<{
        courseSlug: string;
    }>;
}

async function ChaptersContent({ params }: PageProps) {
    const { courseSlug } = await params;

    return <CqQuestionChapters courseSlug={courseSlug} />;
}

function ChaptersLoading() {
    return (
        <div className="space-y-4">
            <div className="h-8 w-48 animate-pulse rounded bg-muted" />
            {['chapter-1', 'chapter-2', 'chapter-3'].map((key) => (
                <div
                    key={key}
                    className="h-24 animate-pulse rounded-xl bg-muted"
                />
            ))}
        </div>
    );
}

export default function CourseCQQuestionsPage({ params }: PageProps) {
    return (
        <Suspense fallback={<ChaptersLoading />}>
            <ChaptersContent params={params} />
        </Suspense>
    );
}
