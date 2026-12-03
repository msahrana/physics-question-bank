'use client';

import '../short-questions.css';

import {
    useSuspenseGetAllChapters,
    useSuspenseGetAllShortQuestions,
} from '@/hooks';

import ShortQuestionChapterCard from './short-question-chapter-card';

const ShortQuestionChapters = () => {
    const { data: chapterResponse } = useSuspenseGetAllChapters();

    const { data: questionResponse } = useSuspenseGetAllShortQuestions();

    const chapters = chapterResponse?.data ?? [];
    const questions = questionResponse?.data ?? [];

    return (
        <section className="short-question-chapters">
            <div className="short-question-chapters__header">
                <div>
                    <h2>অধ্যায়ভিত্তিক সংক্ষিপ্ত প্রশ্ন</h2>
                    <p>আপনার পছন্দের অধ্যায় নির্বাচন করুন।</p>
                </div>

                <span>মোট {chapters.length} টি অধ্যায়</span>
            </div>

            {chapters.length === 0 ? (
                <div className="short-question-chapters__empty">
                    কোনো অধ্যায় পাওয়া যায়নি।
                </div>
            ) : (
                <div className="short-question-chapters__grid">
                    {chapters.map((chapter) => {
                        const questionCount = questions.filter(
                            (question) => question.chapterId === chapter.id,
                        ).length;

                        return (
                            <ShortQuestionChapterCard
                                key={chapter.id}
                                chapter={chapter}
                                questionCount={questionCount}
                            />
                        );
                    })}
                </div>
            )}
        </section>
    );
};

export default ShortQuestionChapters;
