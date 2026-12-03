import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';

import type { MCQChapterCardProps } from '../types';

const MCQChapterCard = ({
    chapterId,
    title,

}: MCQChapterCardProps) => {
    return (
        <article className="mcq-chapter-card">
            {/* Card Header */}
            <div className="mcq-chapter-card__header">
                <div className="mcq-chapter-card__icon">
                    <BookOpen size={22} strokeWidth={1.8} />
                </div>

                
            </div>

            {/* Chapter Title */}
            <h3 className="mcq-chapter-card__title">{title}</h3>

            {/* View All */}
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
