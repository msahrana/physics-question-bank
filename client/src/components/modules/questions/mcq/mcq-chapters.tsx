'use client';

import './mcq-questions.css';

import { useQueries } from '@tanstack/react-query';

import { useSuspenseGetAllChapters } from '@/hooks';
import { getAllMCQQuestions } from '@/api';

import MCQChapterCard from './components/mcq-chapter-card';

import type { IChapter, IMCQQuestionResponse } from '@/interface';

const MCQChapters = () => {
    // Get all chapters
    const { data: chapterResponse } = useSuspenseGetAllChapters();

    // Extract chapter array from API response
    const chapterList: IChapter[] = chapterResponse.data ?? [];

    // Get published MCQ count for each chapter
    const questionCountQueries = useQueries({
        queries: chapterList.map((chapter) => ({
            queryKey: [
                'mcq-questions',
                'chapter-count',
                chapter.id,
                'PUBLISHED',
            ],
            queryFn: async (): Promise<IMCQQuestionResponse> => {
                const response = await getAllMCQQuestions({
                    chapterId: chapter.id,
                    status: 'PUBLISHED',
                    page: 1,
                    limit: 1,
                });

                return response as IMCQQuestionResponse;
            },
            select: (response: IMCQQuestionResponse) =>
                response.data.meta.total,
        })),
    });

    return (
        <section className="mcq-chapters">
            <div className="mcq-chapters__header">
                <div>
                    <h2 className="text-2xl font-bold">MCQ প্রশ্ন অনুশীলন</h2>

                    <p className="mcq-chapters__description">
                        আপনার পছন্দের অধ্যায় নির্বাচন করে MCQ অনুশীলন শুরু
                        করুন।
                    </p>
                </div>
            </div>

            {chapterList.length > 0 ? (
                <div className="mcq-chapters__grid">
                    {chapterList.map((chapter, index) => {
                        const countQuery = questionCountQueries[index];

                        return (
                            <MCQChapterCard
                                key={chapter.id}
                                chapterId={chapter.id}
                                title={chapter.title}
                                questionCount={countQuery?.data ?? 0}
                            />
                        );
                    })}
                </div>
            ) : (
                <div className="mcq-questions__empty">
                    <h3>কোনো অধ্যায় পাওয়া যায়নি</h3>

                    <p>এই কোর্সে এখনো কোনো অধ্যায় যুক্ত করা হয়নি।</p>
                </div>
            )}
        </section>
    );
};

export default MCQChapters;
