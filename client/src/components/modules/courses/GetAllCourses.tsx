'use client';

import { BookOpen, Plus, Search, SlidersHorizontal } from 'lucide-react';

import { useState } from 'react';
import { useSuspenseGetAllCourses } from '@/hooks';
import { ICourse } from '@/interface';

const GetAllCourses = () => {
    const { data } = useSuspenseGetAllCourses();

    const [searchTerm, setSearchTerm] = useState('');

    const courses: ICourse[] = data?.data?.data ?? [];

    const filteredCourses = courses.filter((course) =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    return (
        <div className="space-y-6 p-6">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        All Courses
                    </h1>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage and organize all your physics courses.
                    </p>
                </div>

                <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                >
                    <Plus size={18} />
                    Add New Course
                </button>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl border bg-card p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">
                            Total Courses
                        </p>
                        <BookOpen className="text-primary" size={20} />
                    </div>

                    <h2 className="mt-3 text-3xl font-bold">
                        {courses.length}
                    </h2>
                </div>

                <div className="rounded-xl border bg-card p-5">
                    <p className="text-sm text-muted-foreground">
                        Published Courses
                    </p>
                    <h2 className="mt-3 text-3xl font-bold">
                        {courses.filter((course) => course.isPublished).length}
                    </h2>
                </div>

                <div className="rounded-xl border bg-card p-5">
                    <p className="text-sm text-muted-foreground">
                        Draft Courses
                    </p>
                    <h2 className="mt-3 text-3xl font-bold">
                        {courses.filter((course) => !course.isPublished).length}
                    </h2>
                </div>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />

                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="h-10 w-full rounded-md border bg-background pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>

                <button
                    type="button"
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-md border px-4 text-sm hover:bg-muted"
                >
                    <SlidersHorizontal size={16} />
                    Filters
                </button>
            </div>

            {/* Course List */}
            <div className="overflow-hidden rounded-xl border bg-card">
                <div className="border-b p-5">
                    <h2 className="font-semibold">Course List</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Showing {filteredCourses.length} of {courses.length}{' '}
                        courses
                    </p>
                </div>

                {filteredCourses.length === 0 ? (
                    <div className="p-12 text-center">
                        <BookOpen
                            size={36}
                            className="mx-auto text-muted-foreground"
                        />
                        <h3 className="mt-4 font-semibold">No courses found</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Try searching with another course name.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y">
                        {filteredCourses.map((course) => (
                            <div
                                key={course.id}
                                className="flex flex-col justify-between gap-4 p-5 transition-colors hover:bg-muted/40 sm:flex-row sm:items-center"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="rounded-lg bg-primary/10 p-3 text-primary">
                                        <BookOpen size={22} />
                                    </div>

                                    <div>
                                        <h3 className="font-semibold">
                                            {course.title}
                                        </h3>

                                        <p className="mt-1 text-sm text-muted-foreground">
                                            {course.description ||
                                                'No description available'}
                                        </p>

                                        <p className="mt-2 text-xs text-muted-foreground">
                                            Slug: {course.slug}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                    <span className="rounded-full bg-muted px-3 py-1 text-xs font-medium">
                                        {course.accessType}
                                    </span>

                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                                            course.isPublished
                                                ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                        }`}
                                    >
                                        {course.isPublished
                                            ? 'Published'
                                            : 'Draft'}
                                    </span>

                                    <button
                                        type="button"
                                        className="rounded-md border px-3 py-1.5 text-sm hover:bg-muted"
                                    >
                                        View
                                    </button>

                                    <button
                                        type="button"
                                        className="rounded-md border px-3 py-1.5 text-sm hover:bg-muted"
                                    >
                                        Edit
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default GetAllCourses;
