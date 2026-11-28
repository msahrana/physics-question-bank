import { Suspense } from 'react';
import MCQQuestions from '@/components/modules/mcq-questions/MCQQuestions';

interface PageProps {
    params: Promise<{
        courseSlug: string;
        chapterId: string;
    }>;
}

async function QuestionsContent({ params }: PageProps) {
    const { courseSlug, chapterId } = await params;

    return <MCQQuestions courseSlug={courseSlug} chapterId={chapterId} />;
}

function QuestionsLoading() {
    return (
        <div className="space-y-4">
            <div className="h-8 w-56 animate-pulse rounded bg-muted" />

            {['question-1', 'question-2', 'question-3'].map((key) => (
                <div
                    key={key}
                    className="h-64 animate-pulse rounded-xl bg-muted"
                />
            ))}
        </div>
    );
}

export default function ChapterMCQQuestionsPage({ params }: PageProps) {
    return (
        <Suspense fallback={<QuestionsLoading />}>
            <QuestionsContent params={params} />
        </Suspense>
    );
}
