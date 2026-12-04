'use client';

import './mcq-questions.css';

import { useQueries } from '@tanstack/react-query';

import { useSuspenseGetAllChapters } from '@/hooks';
import { getAllMCQQuestions } from '@/api';

import MCQChapterCard from './components/mcq-chapter-card';

import type { IChapter, IMCQQuestionResponse } from '@/interface';

type MCQChaptersProps = {
    courseSlug: string;
};

const MCQChapters = ({ courseSlug }: MCQChaptersProps) => {
    // Get all chapters
    const { data: chapterResponse } = useSuspenseGetAllChapters();

    const allChapters: IChapter[] = chapterResponse?.data ?? [];

    // Filter chapters by selected course
    const chapterList = allChapters.filter(
        (chapter) => chapter.course?.slug === courseSlug,
    );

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
                                courseSlug={courseSlug}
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
