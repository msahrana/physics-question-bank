import { Suspense } from 'react';
import ShortQuestions from '@/components/modules/questions/short-question/short-questions';

interface PageProps {
    params: Promise<{
        chapterId: string;
    }>;
}

function ShortQuestionsSkeleton() {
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

async function ShortChapterContent({ params }: PageProps) {
    const { chapterId } = await params;

    return <ShortQuestions chapterId={chapterId} />;
}

export default function ShortChapterPage({ params }: PageProps) {
    return (
        <Suspense fallback={<ShortQuestionsSkeleton />}>
            <ShortChapterContent params={params} />
        </Suspense>
    );
}
