import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';
import type { IChapter } from '@/interface';

export type ShortQuestionChapterCardProps = {
    chapter: IChapter;
    questionCount: number;
    courseSlug: string;
};

const ShortQuestionChapterCard = ({
    chapter,
    questionCount,
}: ShortQuestionChapterCardProps) => {
    return (
        <article className="short-question-chapter-card">
            <div className="short-question-chapter-card__header">
                <div className="short-question-chapter-card__icon">
                    <BookOpen size={22} strokeWidth={1.8} />
                </div>

                <span className="short-question-chapter-card__count">
                    {questionCount} টি প্রশ্ন
                </span>
            </div>

            <h3 className="short-question-chapter-card__title">
                {chapter.title}
            </h3>

            <Link
                href={`/courses/secondary-physics/short-questions/${chapter.id}`}
                className="short-question-chapter-card__link"
            >
                সকল প্রশ্ন দেখুন
                <ArrowRight size={17} />
            </Link>
        </article>
    );
};

export default ShortQuestionChapterCard;
