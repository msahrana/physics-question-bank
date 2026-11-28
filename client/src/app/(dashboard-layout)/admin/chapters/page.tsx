import { Suspense } from 'react';
import GetAllChapter from '@/components/modules/chapters/GetAllChapter';

function ChaptersLoading() {
    return (
        <div className="space-y-4 p-6">
            <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
            <div className="h-32 animate-pulse rounded bg-gray-200" />
        </div>
    );
}

const ChaptersPage = () => {
    return (
        <Suspense fallback={<ChaptersLoading />}>
            <GetAllChapter />
        </Suspense>
    );
};

export default ChaptersPage;