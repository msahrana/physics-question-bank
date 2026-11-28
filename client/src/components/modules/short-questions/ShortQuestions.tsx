'use client';

import { useState } from 'react';
import Link from 'next/link';

import {
    ArrowLeft,
    ChevronLeft,
    ChevronRight,
    Crown,
    FileText,
    Lightbulb,
    MessageSquareText,
} from 'lucide-react';

import { useSuspenseGetAllShortQuestions } from '@/hooks';

import type { IShortQuestionItem, IShortQuestionQuery } from '@/interface';

interface ShortQuestionsProps {
    courseSlug: string;
    chapterId: string;
}

function ShortQuestionCard({ question }: { question: IShortQuestionItem }) {
    return (
        <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {/* Question Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50 px-5 py-4">
                <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-sm font-bold text-white">
                        Q
                    </span>

                    <div>
                        <h3 className="font-bold text-slate-900">
                            Short Question
                        </h3>

                        <p className="text-xs text-slate-500">
                            Question ID: {question.id.slice(0, 8)}
                        </p>
                    </div>
                </div>

                {/* Question Badges */}
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold capitalize text-blue-700">
                        {question.difficulty}
                    </span>

                    <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            question.status === 'PUBLISHED'
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-slate-100 text-slate-600'
                        }`}
                    >
                        {question.status}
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
                {/* Question */}
                <section>
                    <div className="mb-3 flex items-center gap-2">
                        <FileText className="h-5 w-5 text-blue-600" />

                        <h4 className="font-bold text-slate-900">প্রশ্ন</h4>
                    </div>

                    <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-4">
                        <p className="whitespace-pre-wrap text-base leading-8 text-slate-800">
                            {question.questionText ||
                                'No question text available.'}
                        </p>
                    </div>
                </section>

                {/* Answer */}
                <section>
                    <div className="mb-3 flex items-center gap-2">
                        <MessageSquareText className="h-5 w-5 text-emerald-600" />

                        <h4 className="font-bold text-slate-900">উত্তর</h4>
                    </div>

                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4">
                        <p className="whitespace-pre-wrap text-base leading-8 text-slate-800">
                            {question.answerText || 'No answer available.'}
                        </p>
                    </div>
                </section>

                {/* Explanation */}
                {question.explanationText && (
                    <section className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                        <div className="mb-2 flex items-center gap-2">
                            <Lightbulb className="h-5 w-5 text-amber-600" />

                            <h4 className="font-bold text-amber-800">
                                ব্যাখ্যা
                            </h4>
                        </div>

                        <p className="whitespace-pre-wrap leading-8 text-slate-700">
                            {question.explanationText}
                        </p>
                    </section>
                )}

                {/* Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <span>
                        Source: {question.source || 'Not specified'}
                        {question.sourceYear ? ` (${question.sourceYear})` : ''}
                    </span>

                    <span>
                        {question.isPremium
                            ? 'Premium Question'
                            : 'Free Question'}
                    </span>
                </div>
            </div>
        </article>
    );
}

export default function ShortQuestions({
    courseSlug,
    chapterId,
}: ShortQuestionsProps) {
    const [page, setPage] = useState(1);

    const limit = 10;

    const query: IShortQuestionQuery = {
        chapterId,
        page,
        limit,
    };

    const { data } = useSuspenseGetAllShortQuestions(query);

    // API Response: data.data.data = questions
    // data.data.meta = pagination
    const questions = data?.data ?? [];

    const meta = data?.meta;

    const totalPages = meta?.totalPages ?? 1;

    const totalQuestions = meta?.total ?? questions.length;

    return (
        <main className="min-h-screen bg-slate-50">
            {/* Header */}
            <section className="bg-linear-to-r from-blue-700 to-indigo-700 px-4 py-10 text-white">
                <div className="mx-auto max-w-5xl">
                    <Link
                        href={`/admin/short-questions/${courseSlug}`}
                        className="mb-5 inline-flex items-center gap-2 text-sm text-blue-100 transition hover:text-white"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Back to Chapters
                    </Link>

                    <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-200">
                        Short Answer Questions
                    </p>

                    <h1 className="text-3xl font-bold sm:text-4xl">
                        Short Questions
                    </h1>

                    <p className="mt-3 text-sm text-blue-100">
                        Review short questions and their answers chapter by
                        chapter.
                    </p>
                </div>
            </section>

            {/* Questions */}
            <section className="mx-auto max-w-5xl px-4 py-10">
                <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            All Short Questions
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            {totalQuestions} questions found
                        </p>
                    </div>

                    <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                        Page {page} of {totalPages}
                    </span>
                </div>

                {/* Empty State */}
                {questions.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
                        <FileText className="mx-auto mb-4 h-10 w-10 text-slate-400" />

                        <h3 className="font-bold text-slate-800">
                            No Short Questions Found
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            No short questions are available for this chapter.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {questions.map((question: IShortQuestionItem) => (
                            <ShortQuestionCard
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
