'use client';

import Link from 'next/link';

import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    FileText,
    ListChecks,
} from 'lucide-react';

import { useSuspenseGetAllCourses, useSuspenseGetAllChapters } from '@/hooks';

interface ShortQuestionChaptersProps {
    courseSlug: string;
}

const ShortQuestionChapters = ({ courseSlug }: ShortQuestionChaptersProps) => {
    const { data: coursesData } = useSuspenseGetAllCourses();

    const courses = coursesData?.data?.data ?? [];

    const course = courses.find((item) => item.slug === courseSlug);

    const { data: chaptersData } = useSuspenseGetAllChapters({
        courseId: course?.id ?? '',
        page: 1,
        limit: 100,
    });

    const chapters = chaptersData?.data ?? [];

    // Course Not Found
    if (!course) {
        return (
            <div className="rounded-xl border border-dashed p-10 text-center">
                <BookOpen className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />

                <h2 className="text-lg font-semibold">Course Not Found</h2>

                <p className="mt-1 text-sm text-muted-foreground">
                    The requested course could not be found.
                </p>

                <Link
                    href="/admin/short-questions"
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
            {/* Header */}
            <div className="space-y-3">
                <Link
                    href="/admin/short-questions"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Courses
                </Link>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            {course.title}
                        </h1>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Select a chapter to view its short questions.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg border bg-card px-3 py-2 text-sm">
                        <ListChecks className="h-4 w-4 text-primary" />

                        <span className="font-medium">
                            {chapters.length} Chapters
                        </span>
                    </div>
                </div>
            </div>

            {/* Empty Chapters */}
            {chapters.length === 0 ? (
                <div className="rounded-xl border border-dashed p-10 text-center">
                    <BookOpen className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />

                    <h2 className="font-semibold">No Chapters Found</h2>

                    <p className="mt-1 text-sm text-muted-foreground">
                        No chapters are available for this course yet.
                    </p>
                </div>
            ) : (
                /* Chapter List */
                <div className="space-y-3">
                    {chapters.map((chapter) => (
                        <div
                            key={chapter.id}
                            className="flex flex-col gap-4 rounded-xl border bg-card p-4 transition-shadow hover:shadow-sm sm:flex-row sm:items-center sm:justify-between"
                        >
                            {/* Chapter Information */}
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

                            {/* View Short Questions */}
                            <Link
                                href={`/admin/short-questions/${courseSlug}/${chapter.id}`}
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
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

export default ShortQuestionChapters;
