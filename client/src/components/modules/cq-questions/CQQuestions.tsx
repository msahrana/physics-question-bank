'use client';

import { useState, type ReactNode } from 'react';
import Link from 'next/link';

import {
    ArrowLeft,
    BookOpen,
    ChevronLeft,
    ChevronRight,
    Crown,
    FileText,
} from 'lucide-react';

import { useSuspenseGetAllCQQuestions } from '@/hooks';
import type { ICQQuestionItem, ICQQuestionQuery, JsonValue } from '@/interface';

interface CQQuestionsProps {
    courseSlug: string;
    chapterId: string;
}

function renderContent(value: JsonValue): ReactNode {
    if (value === null || value === undefined) {
        return null;
    }

    if (typeof value === 'string' || typeof value === 'number') {
        return String(value);
    }

    if (typeof value === 'boolean') {
        return value ? 'Yes' : 'No';
    }

    if (Array.isArray(value)) {
        return (
            <div className="space-y-2">
                {value.map((item, index) => {
                    const itemKey =
                        typeof item === 'object' && item !== null
                            ? JSON.stringify(item)
                            : `${typeof item}-${String(item)}-${index}`;

                    return <div key={itemKey}>{renderContent(item)}</div>;
                })}
            </div>
        );
    }

    return (
        <div className="space-y-2">
            {Object.entries(value).map(([key, item]) => (
                <div key={key}>
                    <span className="font-medium text-slate-700">{key}: </span>
                    {renderContent(item)}
                </div>
            ))}
        </div>
    );
}

function CQQuestionCard({ question }: { question: ICQQuestionItem }) {
    const stimulus = question.question.stimulus;
    const parts = question.question.parts ?? [];

    return (
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {/* Question Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4">
                <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 font-bold text-white">
                        {question.questionNo}
                    </span>

                    <div>
                        <h3 className="font-bold text-slate-900">
                            Question {question.questionNo}
                        </h3>

                        <p className="text-xs text-slate-500">
                            {question.chapter.title}
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {question.difficulty}
                    </span>

                    {question.isPremium && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                            <Crown className="h-3.5 w-3.5" />
                            Premium
                        </span>
                    )}
                </div>
            </div>

            <div className="space-y-6 p-5">
                {/* Stimulus */}
                <section>
                    <div className="mb-3 flex items-center gap-2">
                        <BookOpen className="h-5 w-5 text-blue-600" />

                        <h4 className="font-bold text-slate-900">উদ্দীপক</h4>
                    </div>

                    <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4 leading-8 text-slate-700">
                        {stimulus?.content ? (
                            renderContent(stimulus.content)
                        ) : question.questionText ? (
                            question.questionText
                        ) : (
                            <span className="text-slate-400">
                                No stimulus available.
                            </span>
                        )}
                    </div>
                </section>

                {/* Parts */}
                <section>
                    <div className="mb-4 flex items-center gap-2">
                        <FileText className="h-5 w-5 text-blue-600" />

                        <h4 className="font-bold text-slate-900">
                            প্রশ্ন ও উত্তর
                        </h4>
                    </div>

                    {parts.length > 0 ? (
                        <div className="space-y-4">
                            {parts.map((part, index) => (
                                <div
                                    key={`${question.id}-${part.label}-${index}`}
                                    className="rounded-xl border border-slate-200 p-4"
                                >
                                    <div className="mb-3 flex items-center gap-2">
                                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 font-bold text-indigo-700">
                                            {part.label}
                                        </span>

                                        <span className="text-xs font-semibold text-slate-500">
                                            {part.type}
                                        </span>
                                    </div>

                                    <div className="leading-8 text-slate-800">
                                        {renderContent(part.question.content)}
                                    </div>

                                    {part.answer?.content !== undefined &&
                                        part.answer?.content !== null && (
                                            <div className="mt-4 rounded-lg border border-emerald-100 bg-emerald-50 p-4">
                                                <p className="mb-2 text-sm font-bold text-emerald-700">
                                                    উত্তর
                                                </p>

                                                <div className="leading-8 text-slate-700">
                                                    {renderContent(
                                                        part.answer.content,
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
                            No question parts available.
                        </p>
                    )}
                </section>

                {/* Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <span>
                        Language:{' '}
                        {question.question.language === 'bn'
                            ? 'বাংলা'
                            : 'English'}
                    </span>

                    {question.source && (
                        <span>
                            Source: {question.source}
                            {question.sourceYear
                                ? ` (${question.sourceYear})`
                                : ''}
                        </span>
                    )}
                </div>
            </div>
        </article>
    );
}

export default function CQQuestions({
    courseSlug,
    chapterId,
}: CQQuestionsProps) {
    const [page, setPage] = useState(1);
    const limit = 10;

    const query: ICQQuestionQuery = {
        chapterId,
        page,
        limit,
    };

    const { data } = useSuspenseGetAllCQQuestions(query);

    const questions = data?.data ?? [];
    const meta = data?.meta;

    const totalPages = meta?.totalPages ?? 1;

    return (
        <main className="min-h-screen bg-slate-50">
            {/* Header */}
            <section className="bg-linear-to-r from-blue-700 to-indigo-700 px-4 py-10 text-white">
                <div className="mx-auto max-w-5xl">
                    <Link
                        href={`/admin/cq-questions/${courseSlug}`}
                        className="mb-5 inline-flex items-center gap-2 text-sm text-blue-100 transition hover:text-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Chapters
                    </Link>

                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-200">
                        Creative Questions
                    </p>

                    <h1 className="text-3xl font-bold sm:text-4xl">
                        CQ Questions
                    </h1>

                    <p className="mt-3 text-sm text-blue-100">
                        Practice creative questions and review their answers.
                    </p>
                </div>
            </section>

            {/* Questions */}
            <section className="mx-auto max-w-5xl px-4 py-10">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            All Creative Questions
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {meta?.total ?? questions.length} questions found
                        </p>
                    </div>

                    <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                        Page {page} of {totalPages}
                    </span>
                </div>

                {questions.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
                        <FileText className="mx-auto mb-4 h-10 w-10 text-slate-400" />

                        <h3 className="font-bold text-slate-800">
                            No CQ Questions Found
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            No creative questions are available for this
                            chapter.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {questions.map((question) => (
                            <CQQuestionCard
                                key={question.id}
                                question={question}
                            />
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="mt-8 flex items-center justify-center gap-3">
                        <button
                            type="button"
                            disabled={page <= 1}
                            onClick={() =>
                                setPage((current) => Math.max(1, current - 1))
                            }
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <ChevronLeft className="h-4 w-4" />
                            Previous
                        </button>

                        <span className="text-sm font-medium text-slate-600">
                            {page} / {totalPages}
                        </span>

                        <button
                            type="button"
                            disabled={page >= totalPages}
                            onClick={() =>
                                setPage((current) =>
                                    Math.min(totalPages, current + 1),
                                )
                            }
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                )}
            </section>
        </main>
    );
}
