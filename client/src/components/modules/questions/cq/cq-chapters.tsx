'use client';

import {
    useSuspenseGetAllChapters,
    useSuspenseGetAllCQQuestions,
} from '@/hooks';

import CQChapterCard from './components/cq-chapter-card';

type CQChaptersProps = {
    courseSlug: string;
};

export function CQChapters({ courseSlug }: CQChaptersProps) {
    const { data: chapterResponse } = useSuspenseGetAllChapters();
    const { data: cqResponse } = useSuspenseGetAllCQQuestions();

    const chapters = chapterResponse?.data ?? [];
    const questions = cqResponse?.data ?? [];

    // Filter chapters by selected course
    const courseChapters = chapters.filter(
        (chapter) => chapter.course?.slug === courseSlug,
    );

    return (
        <section className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Creative Questions</h1>

                <p className="text-muted-foreground">
                    Select a chapter to view all creative questions.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {courseChapters.map((chapter) => {
                    const questionCount = questions.filter(
                        (question) => question.chapterId === chapter.id,
                    ).length;

                    return (
                        <CQChapterCard
                            key={chapter.id}
                            chapterId={chapter.id}
                            title={chapter.title}
                            questionCount={questionCount}
                            courseSlug={courseSlug}
                        />
                    );
                })}
            </div>

            {courseChapters.length === 0 && (
                <p className="text-center text-muted-foreground">
                    No chapters found for this course.
                </p>
            )}
        </section>
    );
}
