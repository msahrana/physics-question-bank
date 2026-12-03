'use client';

import { useState } from 'react';

import type { MCQOptionsProps } from '../types';

import { getMCQOptionLabel, getMCQOptionText } from '../utils';

const MCQOptions = ({ options, explanation }: MCQOptionsProps) => {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);

    const [showAnswer, setShowAnswer] = useState(false);

    const handleSelectOption = (optionId: string) => {
        if (showAnswer) return;

        setSelectedOption(optionId);
    };

    const isAnswerCorrect = options.some(
        (option) => option.id === selectedOption && option.isCorrect,
    );

    return (
        <div className="mcq-options">
            {/* Options List */}
            <div className="mcq-options__list">
                {options.map((option, index) => {
                    const isSelected = selectedOption === option.id;
                    const isCorrect = option.isCorrect;

                    let optionClass = 'mcq-option';

                    if (isSelected) {
                        optionClass += ' mcq-option--selected';
                    }

                    if (showAnswer && isCorrect) {
                        optionClass += ' mcq-option--correct';
                    }

                    if (showAnswer && isSelected && !isCorrect) {
                        optionClass += ' mcq-option--wrong';
                    }

                    return (
                        <button
                            key={option.id}
                            type="button"
                            className={optionClass}
                            onClick={() => handleSelectOption(option.id)}
                            disabled={showAnswer}
                        >
                            <span className="mcq-option__label">
                                {getMCQOptionLabel(index)}
                            </span>

                            <span className="mcq-option__text">
                                {getMCQOptionText(
                                    option.text,
                                    option.textPlain,
                                )}
                            </span>

                            {showAnswer && isCorrect && (
                                <span className="mcq-option__icon">✓</span>
                            )}

                            {showAnswer && isSelected && !isCorrect && (
                                <span className="mcq-option__icon">✕</span>
                            )}
                        </button>
                    );
                })}
            </div>

            {/* Answer Button / Result */}
            <div className="mcq-options__actions">
                {!showAnswer ? (
                    <button
                        type="button"
                        className="mcq-options__answer-btn"
                        onClick={() => setShowAnswer(true)}
                        disabled={!selectedOption}
                    >
                        উত্তর দেখুন
                    </button>
                ) : (
                    <div className="mcq-options__result">
                        {isAnswerCorrect ? (
                            <span className="mcq-options__correct-text">
                                সঠিক উত্তর!
                            </span>
                        ) : (
                            <span className="mcq-options__wrong-text">
                                সঠিক উত্তরটি দেখে নাও।
                            </span>
                        )}
                    </div>
                )}
            </div>

            {/* Explanation */}
            {showAnswer && explanation && (
                <div className="mcq-options__explanation">
                    <strong>ব্যাখ্যা:</strong>
                    <p>{explanation}</p>
                </div>
            )}
        </div>
    );
};

export default MCQOptions;
