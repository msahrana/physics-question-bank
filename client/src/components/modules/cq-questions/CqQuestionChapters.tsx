'use client';

import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, FileText } from 'lucide-react';

import { useSuspenseGetAllCourses, useSuspenseGetAllChapters } from '@/hooks';

interface CqQuestionChaptersProps {
    courseSlug: string;
}

const CqQuestionChapters = ({ courseSlug }: CqQuestionChaptersProps) => {
    const { data: coursesData } = useSuspenseGetAllCourses();

    const courses = coursesData?.data?.data ?? [];
    const course = courses.find((item) => item.slug === courseSlug);

    const { data: chaptersData } = useSuspenseGetAllChapters({
        courseId: course?.id ?? '',
        page: 1,
        limit: 100,
    });

    const chapters = chaptersData?.data ?? [];

    if (!course) {
        return (
            <div className="rounded-xl border border-dashed p-10 text-center">
                <h2 className="text-lg font-semibold">Course Not Found</h2>
                <Link
                    href="/admin/cq-questions"
                    className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:underline"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Courses
                </Link>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="space-y-3">
                <Link
                    href="/admin/cq-questions"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Courses
                </Link>

                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {course.title}
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Select a chapter to view its CQ questions.
                    </p>
                </div>
            </div>

            {chapters.length === 0 ? (
                <div className="rounded-xl border border-dashed p-10 text-center">
                    <BookOpen className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />
                    <h2 className="font-semibold">No Chapters Found</h2>
                </div>
            ) : (
                <div className="space-y-3">
                    {chapters.map((chapter) => (
                        <div
                            key={chapter.id}
                            className="flex flex-col gap-4 rounded-xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
                        >
                            <div className="flex items-start gap-3">
                                <div className="rounded-lg bg-primary/10 p-3 text-primary">
                                    <FileText className="h-5 w-5" />
                                </div>

                                <div>
                                    <h2 className="font-semibold">
                                        {chapter.chapterNo
                                            ? `Chapter ${chapter.chapterNo}: `
                                            : ''}
                                        {chapter.title}
                                    </h2>
                                    {chapter.description && (
                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {chapter.description}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <Link
                                href={`/admin/cq-questions/${courseSlug}/${chapter.id}`}
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                            >
                                View Questions
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default CqQuestionChapters;
