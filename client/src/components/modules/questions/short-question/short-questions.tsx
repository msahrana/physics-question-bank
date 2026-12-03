'use client';

import { useMemo } from 'react';

import { useSuspenseGetAllShortQuestions } from '@/hooks';

import ShortQuestionCard from './components/short-question-card';

import type { ShortQuestion } from './types';

type ShortQuestionsProps = {
    chapterId?: string;
};

const ShortQuestions = ({ chapterId }: ShortQuestionsProps) => {
    const { data: response } = useSuspenseGetAllShortQuestions();

    const allQuestions: ShortQuestion[] = response?.data ?? [];

    const questions = useMemo(() => {
        return allQuestions
            .filter((question) => {
                if (chapterId) {
                    return question.chapterId === chapterId;
                }

                return true;
            })
            .sort((a, b) => a.sortOrder - b.sortOrder);
    }, [allQuestions, chapterId]);

    const chapterTitle = questions[0]?.chapter?.title ?? 'সংক্ষিপ্ত প্রশ্ন';

    return (
        <section className="short-questions pt-3">
            <div className="short-questions__header font-bold text-center">
                <div>
                    <h2 className="text-3xl">{chapterTitle}</h2>
                    <p className="text-xl">সংক্ষিপ্ত প্রশ্ন ও উত্তর</p>
                </div>

                <span className="short-questions__count">
                    মোট {questions.length} টি প্রশ্ন
                </span>
            </div>

            {questions.length === 0 ? (
                <div className="short-questions__empty">
                    এই অধ্যায়ে কোনো সংক্ষিপ্ত প্রশ্ন পাওয়া যায়নি।
                </div>
            ) : (
                <div className="short-questions__list">
                    {questions.map((question, index) => (
                        <ShortQuestionCard
                            key={question.id}
                            question={question}
                            index={index}
                        />
                    ))}
                </div>
            )}
        </section>
    );
};

export default ShortQuestions;
