import type { MCQQuestionCardProps } from '../types';

import MCQStimulus from './mcq-stimulus';
import MCQOptions from './mcq-options';

import { getMCQQuestionText, getMCQExplanationText } from '../utils';

const MCQQuestionCard = ({ question, index }: MCQQuestionCardProps) => {
    const questionText = getMCQQuestionText(
        question.question,
        question.questionText,
    );

    const explanation = getMCQExplanationText(
        question.explanation,
        question.explanationText,
    );

    return (
        <article className="mcq-question-card">
            {/* Question Header */}
            <div className="mcq-question-card__header">
                <span className="mcq-question-card__number">
                    প্রশ্ন {index + 1}
                </span>

                <span className="mcq-question-card__difficulty">
                    {question.difficulty}
                </span>
            </div>

            {/* Stimulus */}
            <MCQStimulus stimulus={question.stimulus} questionNo={index + 1} />

            {/* Question */}
            <div className="mcq-question-card__question">{questionText}</div>

            {/* Options */}
            <MCQOptions
                options={question.options}
                questionId={question.id}
                explanation={explanation}
            />

            {/* Footer */}
            {(question.source || question.sourceYear) && (
                <div className="mcq-question-card__footer">
                    {question.source && <span>{question.source}</span>}

                    {question.sourceYear && <span>{question.sourceYear}</span>}
                </div>
            )}
        </article>
    );
};

export default MCQQuestionCard;
