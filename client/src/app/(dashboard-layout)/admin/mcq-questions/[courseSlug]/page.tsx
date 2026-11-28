import { Suspense } from 'react';
import McqQuestionChapters from '@/components/modules/mcq-questions/McqQuestionChapters';

interface PageProps {
    params: Promise<{
        courseSlug: string;
    }>;
}

async function ChaptersContent({ params }: PageProps) {
    const { courseSlug } = await params;

    return <McqQuestionChapters courseSlug={courseSlug} />;
}

function ChaptersLoading() {
    const skeletons = ['chapter-1', 'chapter-2', 'chapter-3'];

    return (
        <div className="space-y-4">
            <div className="h-8 w-48 animate-pulse rounded bg-muted" />

            {skeletons.map((key) => (
                <div
                    key={key}
                    className="h-24 animate-pulse rounded-xl bg-muted"
                />
            ))}
        </div>
    );
}

export default function CourseMCQQuestionsPage({ params }: PageProps) {
    return (
        <Suspense fallback={<ChaptersLoading />}>
            <ChaptersContent params={params} />
        </Suspense>
    );
}
