import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';

type MCQChapterCardProps = {
    chapterId: string;
    title: string;
    questionCount: number;
    courseSlug: string;
};

const MCQChapterCard = ({
    chapterId,
    title,
    questionCount,
}: MCQChapterCardProps) => {
    return (
        <article className="mcq-chapter-card">
            <div className="mcq-chapter-card__header">
                <div className="mcq-chapter-card__icon">
                    <BookOpen size={22} strokeWidth={1.8} />
                </div>

                <span className="mcq-chapter-card__count">
                    {questionCount} Questions
                </span>
            </div>

            <h3 className="mcq-chapter-card__title">{title}</h3>

            <Link
                href={`/courses/secondary-physics/mcq/${chapterId}`}
                className="mcq-chapter-card__link"
            >
                View All
                <ArrowRight size={17} />
            </Link>
        </article>
    );
};

export default MCQChapterCard;
