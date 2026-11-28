import { Suspense } from 'react';
import CQQuestions from '@/components/modules/cq-questions/CQQuestions';

interface PageProps {
    params: Promise<{
        courseSlug: string;
        chapterId: string;
    }>;
}

async function QuestionsContent({ params }: PageProps) {
    const { courseSlug, chapterId } = await params;

    return <CQQuestions courseSlug={courseSlug} chapterId={chapterId} />;
}

function QuestionsLoading() {
    return (
        <div className="space-y-4">
            <div className="h-8 w-56 animate-pulse rounded bg-muted" />
            {['question-1', 'question-2', 'question-3'].map((key) => (
                <div
                    key={key}
                    className="h-40 animate-pulse rounded-xl bg-muted"
                />
            ))}
        </div>
    );
}

export default function ChapterCQQuestionsPage({ params }: PageProps) {
    return (
        <Suspense fallback={<QuestionsLoading />}>
            <QuestionsContent params={params} />
        </Suspense>
    );
}
