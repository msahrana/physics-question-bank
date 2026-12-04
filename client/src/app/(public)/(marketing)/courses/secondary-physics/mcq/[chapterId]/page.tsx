import { Suspense } from 'react';
import GlobalLoading from '@/app/loading';
import MCQQuestions from '@/components/modules/mcq-questions/MCQQuestions';

interface PageProps {
    params: Promise<{
        chapterId: string;
    }>;
}

async function MCQChapterContent({ params }: PageProps) {
    const { chapterId } = await params;

    return (
        <MCQQuestions courseSlug="secondary-physics" chapterId={chapterId} />
    );
}

export default function MCQChapterPage({ params }: PageProps) {
    return (
        <Suspense fallback={<GlobalLoading />}>
            <MCQChapterContent params={params} />
        </Suspense>
    );
}
