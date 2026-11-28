'use client';

import Link from 'next/link';

import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    BookText,
    CheckCircle,
    FileText,
    Layers,
} from 'lucide-react';

import { useSuspenseGetAllCourses, useSuspenseGetAllChapters } from '@/hooks';

interface CourseChaptersProps {
    courseSlug: string;
}

interface ChapterListProps {
    courseId: string;
    courseSlug: string;
}

function ChapterList({ courseId, courseSlug }: ChapterListProps) {
    const { data } = useSuspenseGetAllChapters({
        courseId,
        page: 1,
        limit: 100,
    });

    const chapters = data?.data ?? [];

    if (chapters.length === 0) {
        return (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <Layers className="mx-auto mb-4 h-12 w-12 text-slate-400" />

                <h3 className="text-lg font-bold text-slate-800">
                    No Chapters Available
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                    Chapters for this course will appear here.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            {chapters.map((chapter) => (
                <article
                    key={chapter.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md sm:p-6"
                >
                    <div className="flex flex-col gap-5">
                        {/* Chapter Information */}
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-700">
                                {String(chapter.chapterNo).padStart(2, '0')}
                            </div>

                            <div className="min-w-0 flex-1">
                                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-blue-600">
                                    Chapter {chapter.chapterNo}
                                </p>

                                <h3 className="text-lg font-bold text-slate-900">
                                    {chapter.title}
                                </h3>

                                {chapter.description && (
                                    <p className="mt-2 text-sm leading-6 text-slate-500">
                                        {chapter.description}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Question Categories */}
                        <div className="border-t border-slate-100 pt-5">
                            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                                Explore Questions
                            </p>

                            <div className="flex flex-wrap gap-2">
                                <Link
                                    href={`/courses/${courseSlug}/mcq/${chapter.id}`}
                                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                                >
                                    <CheckCircle className="h-4 w-4" />
                                    MCQ
                                    <ArrowRight className="h-4 w-4" />
                                </Link>

                                <Link
                                    href={`/courses/${courseSlug}/cq/${chapter.id}`}
                                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
                                >
                                    <BookOpen className="h-4 w-4" />
                                    CQ
                                    <ArrowRight className="h-4 w-4" />
                                </Link>

                                <Link
                                    href={`/courses/${courseSlug}/short-questions/${chapter.id}`}
                                    className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700"
                                >
                                    <FileText className="h-4 w-4" />
                                    Short Questions
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </article>
            ))}
        </div>
    );
}

export default function CourseChapters({ courseSlug }: CourseChaptersProps) {
    const { data } = useSuspenseGetAllCourses();

    const courses = data?.data?.data ?? [];

    const course = courses.find((item) => item.slug === courseSlug);

    if (!course) {
        return (
            <main className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
                <div className="text-center">
                    <BookText className="mx-auto mb-4 h-12 w-12 text-slate-400" />

                    <h1 className="text-2xl font-bold text-slate-900">
                        Course Not Found
                    </h1>

                    <p className="mt-2 text-sm text-slate-500">
                        The course you are looking for does not exist.
                    </p>

                    <Link
                        href="/courses"
                        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Courses
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50">
            {/* Course Header */}
            <section className="bg-linear-to-r from-blue-700 to-indigo-700 px-4 py-14 text-white">
                <div className="mx-auto max-w-7xl">
                    <Link
                        href="/courses"
                        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-blue-100 transition hover:text-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        All Courses
                    </Link>

                    <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
                            <BookOpen className="h-7 w-7" />
                        </div>

                        <div>
                            <p className="text-sm font-medium text-blue-200">
                                Physics Academy
                            </p>

                            <h1 className="text-3xl font-bold sm:text-4xl">
                                {course.title}
                            </h1>
                        </div>
                    </div>

                    <p className="mt-5 max-w-2xl leading-7 text-blue-100">
                        {course.description ||
                            'Explore all chapters and practice MCQ, CQ, and short questions to improve your physics knowledge.'}
                    </p>
                </div>
            </section>

            {/* Chapter Section */}
            <section className="mx-auto max-w-7xl px-4 py-12">
                <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
                            Course Content
                        </p>

                        <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                            All Chapters
                        </h2>

                        <p className="mt-2 text-sm text-slate-500">
                            Choose a chapter and start practicing questions.
                        </p>
                    </div>
                </div>

                <ChapterList courseId={course.id} courseSlug={course.slug} />
            </section>
        </main>
    );
}
