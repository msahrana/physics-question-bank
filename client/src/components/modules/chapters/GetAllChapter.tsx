'use client';

import { useState } from 'react';
import Link from 'next/link';

import {
    BookOpen,
    Plus,
    Search,
    Layers3,
    Pencil,
    Trash2,
    Eye,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';

import { useSuspenseGetAllChapters } from '@/hooks';
import type { IChapterQuery } from '@/interface';

const GetAllChapter = () => {
    const [page, setPage] = useState(1);
    const [limit, setLimit] = useState(5);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedStatus, setSelectedStatus] = useState('ALL');

    // API Query Parameters
    const query: IChapterQuery = {
        page,
        limit,
        sortOrder: 'asc',
        ...(searchTerm.trim() && {
            searchTerm: searchTerm.trim(),
        }),
        ...(selectedStatus !== 'ALL' && {
            isPublished: selectedStatus === 'PUBLISHED' ? 'true' : 'false',
        }),
    };

    // Fetch Chapters
    const { data } = useSuspenseGetAllChapters(query);

    const chapters = data.data ?? [];
    const meta = data.meta;

    // Statistics
    const publishedChapters = chapters.filter(
        (chapter) => chapter.isPublished,
    ).length;

    const draftChapters = chapters.length - publishedChapters;

    // Search
    const handleSearch = (value: string) => {
        setSearchTerm(value);
        setPage(1);
    };

    // Status Filter
    const handleStatusChange = (value: string) => {
        setSelectedStatus(value);
        setPage(1);
    };

    // Page Size
    const handleLimitChange = (value: string) => {
        setLimit(Number(value));
        setPage(1);
    };

    // Pagination Numbers
    const getPageNumbers = () => {
        const totalPages = meta.totalPages;
        const pages: number[] = [];

        const start = Math.max(1, page - 2);
        const end = Math.min(totalPages, page + 2);

        for (let i = start; i <= end; i++) {
            pages.push(i);
        }

        return pages;
    };

    const startItem = meta.total === 0 ? 0 : (meta.page - 1) * meta.limit + 1;

    const endItem = Math.min(meta.page * meta.limit, meta.total);

    return (
        <div className="space-y-6 p-4 md:p-6">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">
                        Chapter Management
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Create, organize and manage chapters for your physics
                        courses.
                    </p>
                </div>

                <Link
                    href="/admin/chapters/create"
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
                >
                    <Plus size={18} />
                    Add New Chapter
                </Link>
            </div>

            {/* Statistics */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="rounded-xl border bg-card p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">
                            Total Chapters
                        </p>

                        <Layers3 size={20} className="text-primary" />
                    </div>

                    <h2 className="mt-3 text-3xl font-bold">{meta.total}</h2>
                </div>

                <div className="rounded-xl border bg-card p-5">
                    <p className="text-sm text-muted-foreground">
                        Published (Current Page)
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-green-600">
                        {publishedChapters}
                    </h2>
                </div>

                <div className="rounded-xl border bg-card p-5">
                    <p className="text-sm text-muted-foreground">
                        Draft (Current Page)
                    </p>

                    <h2 className="mt-3 text-3xl font-bold text-yellow-600">
                        {draftChapters}
                    </h2>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />

                    <input
                        type="search"
                        value={searchTerm}
                        onChange={(event) => handleSearch(event.target.value)}
                        placeholder="Search chapters..."
                        className="h-10 w-full rounded-md border bg-background pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>

                <select
                    value={selectedStatus}
                    onChange={(event) => handleStatusChange(event.target.value)}
                    className="h-10 rounded-md border bg-background px-3 text-sm"
                    aria-label="Filter by status"
                >
                    <option value="ALL">All Status</option>
                    <option value="PUBLISHED">Published</option>
                    <option value="DRAFT">Draft</option>
                </select>

                <select
                    value={limit}
                    onChange={(event) => handleLimitChange(event.target.value)}
                    className="h-10 rounded-md border bg-background px-3 text-sm"
                    aria-label="Items per page"
                >
                    <option value={5}>5 per page</option>
                    <option value={10}>10 per page</option>
                    <option value={20}>20 per page</option>
                    <option value={50}>50 per page</option>
                </select>
            </div>

            {/* Chapter List */}
            <div className="overflow-hidden rounded-xl border bg-card">
                <div className="border-b p-5">
                    <h2 className="font-semibold">All Chapters</h2>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Showing {chapters.length} of {meta.total} chapters
                    </p>
                </div>

                {chapters.length === 0 ? (
                    <div className="px-5 py-16 text-center">
                        <BookOpen
                            size={38}
                            className="mx-auto text-muted-foreground"
                        />

                        <h3 className="mt-4 font-semibold">
                            No chapters found
                        </h3>

                        <p className="mt-1 text-sm text-muted-foreground">
                            No chapters match your search or selected filters.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead className="bg-muted/50 text-left">
                                <tr>
                                    <th className="px-5 py-3 font-medium">
                                        Chapter
                                    </th>

                                    <th className="px-5 py-3 font-medium">
                                        Course
                                    </th>

                                    <th className="px-5 py-3 font-medium">
                                        Chapter No.
                                    </th>

                                    <th className="px-5 py-3 font-medium">
                                        Order
                                    </th>

                                    <th className="px-5 py-3 font-medium">
                                        Status
                                    </th>

                                    <th className="px-5 py-3 text-right font-medium">
                                        Actions
                                    </th>
                                </tr>
                            </thead>

                            <tbody className="divide-y">
                                {chapters.map((chapter) => (
                                    <tr
                                        key={chapter.id}
                                        className="hover:bg-muted/30"
                                    >
                                        <td className="px-5 py-4">
                                            <p className="font-medium">
                                                {chapter.title}
                                            </p>

                                            <p className="mt-1 text-xs text-muted-foreground">
                                                {chapter.slug}
                                            </p>
                                        </td>

                                        <td className="px-5 py-4">
                                            {chapter.course?.title ?? '—'}
                                        </td>

                                        <td className="px-5 py-4">
                                            {chapter.chapterNo}
                                        </td>

                                        <td className="px-5 py-4">
                                            {chapter.sortOrder}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-medium ${
                                                    chapter.isPublished
                                                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                }`}
                                            >
                                                {chapter.isPublished
                                                    ? 'Published'
                                                    : 'Draft'}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button
                                                    type="button"
                                                    aria-label={`View ${chapter.title}`}
                                                    className="rounded-md border p-2 hover:bg-muted"
                                                >
                                                    <Eye size={16} />
                                                </button>

                                                <button
                                                    type="button"
                                                    aria-label={`Edit ${chapter.title}`}
                                                    className="rounded-md border p-2 hover:bg-muted"
                                                >
                                                    <Pencil size={16} />
                                                </button>

                                                <button
                                                    type="button"
                                                    aria-label={`Delete ${chapter.title}`}
                                                    className="rounded-md border p-2 text-destructive hover:bg-destructive/10"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* Pagination */}
                {meta.totalPages > 0 && (
                    <div className="flex flex-col gap-4 border-t p-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="text-sm text-muted-foreground">
                            Showing {startItem} to {endItem} of {meta.total}{' '}
                            chapters
                        </p>

                        <div className="flex flex-wrap items-center gap-1">
                            {/* Previous */}
                            <button
                                type="button"
                                disabled={page <= 1}
                                onClick={() => setPage((prev) => prev - 1)}
                                aria-label="Previous page"
                                className="rounded-md border p-2 transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronLeft size={18} />
                            </button>

                            {/* Page Numbers */}
                            {getPageNumbers().map((pageNumber) => (
                                <button
                                    key={pageNumber}
                                    type="button"
                                    onClick={() => setPage(pageNumber)}
                                    aria-current={
                                        page === pageNumber ? 'page' : undefined
                                    }
                                    className={`min-w-9 rounded-md border px-3 py-2 text-sm transition ${
                                        page === pageNumber
                                            ? 'border-primary bg-primary text-primary-foreground'
                                            : 'hover:bg-muted'
                                    }`}
                                >
                                    {pageNumber}
                                </button>
                            ))}

                            {/* Next */}
                            <button
                                type="button"
                                disabled={page >= meta.totalPages}
                                onClick={() => setPage((prev) => prev + 1)}
                                aria-label="Next page"
                                className="rounded-md border p-2 transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default GetAllChapter;
