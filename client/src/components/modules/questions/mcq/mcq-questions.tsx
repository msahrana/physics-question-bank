
'use client';

import './mcq-questions.css';

import { useState } from 'react';

import { useSuspenseGetAllMCQQuestions } from '@/hooks';

import MCQQuestionCard from './components/mcq-question-card';

import type { MCQQuestion, MCQQuestionQuery } from './types';

type MCQQuestionsProps = {
    chapterId?: string;
    stimulusId?: string;
};

const MCQQuestions = ({
    chapterId,
    stimulusId,
}: MCQQuestionsProps) => {
    const [page, setPage] = useState(1);

    const limit = 10;

    const query: MCQQuestionQuery = {
        chapterId,
        stimulusId,
        page,
        limit,
        status: 'PUBLISHED',
    };

    const { data: response } = useSuspenseGetAllMCQQuestions(query);

    // Extract questions and pagination metadata
    const questions: MCQQuestion[] = response.data.data ?? [];
    const meta = response.data.meta;

    // Handle pagination
    const handlePageChange = (nextPage: number) => {
        setPage(nextPage);

        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    return (
        <section className="mcq-questions">
            {/* Header */}
            <div className="mcq-questions__header">
                <div>
                    <h2 className="mcq-questions__title">
                        MCQ প্রশ্নসমূহ
                    </h2>

                    <p className="mcq-questions__count">
                        মোট {meta.total} টি প্রশ্ন
                    </p>
                </div>
            </div>

            {/* Question List */}
            {questions.length > 0 ? (
                <div className="mcq-questions__list">
                    {questions.map((question, index) => (
                        <MCQQuestionCard
                            key={question.id}
                            question={question}
                            index={(page - 1) * limit + index}
                        />
                    ))}
                </div>
            ) : (
                <div className="mcq-questions__empty">
                    <h3>কোনো প্রশ্ন পাওয়া যায়নি</h3>

                    <p>
                        এই অধ্যায়ে এখনো কোনো MCQ প্রশ্ন যুক্ত করা হয়নি।
                    </p>
                </div>
            )}

            {/* Pagination */}
            {meta.totalPages > 1 && (
                <div className="mcq-questions__pagination">
                    <button
                        type="button"
                        disabled={page <= 1}
                        onClick={() => handlePageChange(page - 1)}
                    >
                        পূর্ববর্তী
                    </button>

                    <span>
                        {page} / {meta.totalPages}
                    </span>

                    <button
                        type="button"
                        disabled={page >= meta.totalPages}
                        onClick={() => handlePageChange(page + 1)}
                    >
                        পরবর্তী
                    </button>
                </div>
            )}
        </section>
    );
};

export default MCQQuestions;
