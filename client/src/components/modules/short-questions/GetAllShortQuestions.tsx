'use client';

import Link from 'next/link';
import Image from 'next/image';

import { BookOpen, ArrowRight, Layers3, GraduationCap } from 'lucide-react';

import { useSuspenseGetAllCourses } from '@/hooks';

const GetAllShortQuestions = () => {
    const { data } = useSuspenseGetAllCourses();

    const courses = data?.data?.data ?? [];

    if (courses.length === 0) {
        return (
            <div className="rounded-xl border border-dashed p-10 text-center">
                <BookOpen className="mx-auto mb-3 h-10 w-10 text-muted-foreground" />

                <h2 className="text-lg font-semibold">No Courses Found</h2>

                <p className="mt-1 text-sm text-muted-foreground">
                    There are no courses available yet.
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <div className="flex items-center gap-2">
                    <GraduationCap className="h-6 w-6 text-primary" />

                    <h1 className="text-2xl font-bold tracking-tight">
                        Short Questions
                    </h1>
                </div>

                <p className="mt-1 text-sm text-muted-foreground">
                    Select a course to manage its chapter-wise short questions.
                </p>
            </div>

            {/* Course Cards */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {courses.map((course) => (
                    <article
                        key={course.id}
                        className="overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-md"
                    >
                        {/* Thumbnail */}
                        <div className="relative flex h-44 items-center justify-center bg-muted">
                            {course.thumbnail ? (
                                <Image
                                    src={course.thumbnail}
                                    alt={course.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                            ) : (
                                <BookOpen className="h-14 w-14 text-muted-foreground" />
                            )}
                        </div>

                        {/* Course Information */}
                        <div className="space-y-4 p-5">
                            <div>
                                <h2 className="text-lg font-semibold">
                                    {course.title}
                                </h2>

                                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                                    {course.description ||
                                        'No description available.'}
                                </p>
                            </div>

                            {/* View Chapters */}
                            <Link
                                href={`/admin/short-questions/${course.slug}`}
                                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                            >
                                <Layers3 className="h-4 w-4" />
                                View Chapters
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
};

export default GetAllShortQuestions;
