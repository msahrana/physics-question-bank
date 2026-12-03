'use client';

import type { ShortQuestion } from '../types';
import Image from 'next/image';
import { getQuestionText, getAnswerText } from '../utils';

type ShortQuestionCardProps = {
    question: ShortQuestion;
    index: number;
};

const ShortQuestionCard = ({ question }: ShortQuestionCardProps) => {
    const questionText = getQuestionText(
        question.question,
        question.questionText,
    );

    const answerText = getAnswerText(question.answer, question.answerText);

    return (
        <article className="short-question-card pt-2 pl-1">
            <div className="short-question-card__header flex font-bold">
                <span className="short-question-card__number pr-1">
                    প্রশ্ন:
                </span>

                <div className="short-question-card__content">
                    <div className="short-question-card__meta">
                        {question.isPremium && (
                            <span className="short-question-card__premium">
                                Premium
                            </span>
                        )}
                    </div>

                    {/* Question */}
                    <div className="short-question-card__question">
                        {questionText || 'প্রশ্ন পাওয়া যায়নি।'}
                    </div>
                </div>
            </div>
            <div className="">
                {/* Question Image */}
                {question.photoUrl && (
                    <div className="relative mt-4 w-full max-w-md overflow-hidden rounded-lg">
                        <Image
                            src={question.photoUrl}
                            alt="Question image"
                            width={600}
                            height={400}
                            className="h-20 w-20 object-contain"
                            unoptimized
                        />
                    </div>
                )}

                {/* Answer - Always Visible */}
                {answerText && (
                    <div className="short-question-card__answer flex">
                        <strong>উত্তর:</strong>
                        <p className="pl-1">{answerText}</p>
                    </div>
                )}
            </div>
        </article>
    );
};

export default ShortQuestionCard;
