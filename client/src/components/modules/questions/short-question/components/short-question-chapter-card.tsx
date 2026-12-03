import Link from 'next/link';

import type { ShortQuestionChapter } from '../types';

type ShortQuestionChapterCardProps = {
    chapter: ShortQuestionChapter;
    questionCount: number;
};

const ShortQuestionChapterCard = ({
    chapter,
    questionCount,
}: ShortQuestionChapterCardProps) => {
    return (
        <Link
            href={`/courses/secondary-physics/short-questions/${chapter.id}`}
            className="short-question-chapter-card"
        >
            <div className="short-question-chapter-card__top">
                <div
                    className="short-question-chapter-card__icon"
                    aria-hidden="true"
                >
                    📖
                </div>

                <span className="short-question-chapter-card__count">
                    {questionCount} টি প্রশ্ন
                </span>
            </div>

            <div className="short-question-chapter-card__content">
                <span>অধ্যায় {chapter.chapterNo}</span>
                <h3>{chapter.title}</h3>
            </div>

            <div className="short-question-chapter-card__button">
                সব প্রশ্ন দেখুন <span>→</span>
            </div>
        </Link>
    );
};

export default ShortQuestionChapterCard;
