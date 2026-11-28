import type { CQQuestion } from '../types';

import CQStimulus from './cq-stimulus';
import CQQuestionParts from './cq-question-parts';

type CQQuestionCardProps = {
    question: CQQuestion;
    index: number;
};

type LegacyQuestion = {
    stimulus?: unknown;
    parts?: CQQuestion['parts'];
};

const CQQuestionCard = ({ question, index }: CQQuestionCardProps) => {
    // Legacy JSON data
    const legacyQuestion = question.question as LegacyQuestion;

    // Prefer relational data, fallback to legacy JSON
    const stimulus = question.stimulus ?? legacyQuestion?.stimulus ?? null;

    const parts =
        question.parts?.length > 0
            ? question.parts
            : (legacyQuestion?.parts ?? []);

    return (
        <article className="cq-question-card">
            <div className="cq-question-layout">
                {/* Left: Question Number */}
                <div className="cq-question-number">
                    {question.questionNo || index + 1}.
                </div>

                {/* Right: Question Content */}
                <div className="cq-question-content">
                    {/* Stimulus */}
                    {stimulus && (
                        <CQStimulus
                            stimulus={stimulus}
                            photoUrl={question.photoUrl}
                            questionNo={question.questionNo}
                        />
                    )}

                    {/* Question Parts: GA, GHA, UMA, CHA, CHHA */}
                    {parts.length > 0 && <CQQuestionParts parts={parts} />}
                </div>
            </div>
        </article>
    );
};

export default CQQuestionCard;
