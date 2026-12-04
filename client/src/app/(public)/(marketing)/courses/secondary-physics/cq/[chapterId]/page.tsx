import { Suspense } from 'react';
import GlobalLoading from '@/app/loading';
import CQQuestions from '@/components/modules/questions/cq/cq-questions';

interface PageProps {
    params: Promise<{
        chapterId: string;
    }>;
}

async function CQChapterContent({ params }: PageProps) {
    const { chapterId } = await params;

    return <CQQuestions chapterId={chapterId} />;
}

export default function CQChapterPage({ params }: PageProps) {
    return (
        <Suspense fallback={<GlobalLoading />}>
            <CQChapterContent params={params} />
        </Suspense>
    );
}
