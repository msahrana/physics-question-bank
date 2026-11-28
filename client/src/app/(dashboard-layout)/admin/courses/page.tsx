import { Suspense } from 'react';
import GetAllCourses from '@/components/modules/courses/GetAllCourses';

function CoursesLoading() {
    return (
        <div className="space-y-4 p-6">
            <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
            <div className="h-32 animate-pulse rounded bg-gray-200" />
        </div>
    );
}

const CoursesPage = () => {
    return (
        <Suspense fallback={<CoursesLoading />}>
            <GetAllCourses />
        </Suspense>
    );
};

export default CoursesPage;
