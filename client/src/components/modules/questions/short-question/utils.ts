import type { ShortQuestionContent } from './types';

export const extractText = (
    value: ShortQuestionContent | null | undefined,
): string => {
    if (!value) {
        return '';
    }

    return value.content?.trim() ?? '';
};

export const getQuestionText = (
    question: ShortQuestionContent | null,
    questionText: string | null,
): string => {
    return questionText?.trim() || extractText(question);
};

export const getAnswerText = (
    answer: ShortQuestionContent | null,
    answerText: string | null,
): string => {
    return answerText?.trim() || extractText(answer);
};

export const getExplanationText = (
    explanation: ShortQuestionContent | null,
    explanationText: string | null,
): string => {
    return explanationText?.trim() || extractText(explanation);
};

export const getDifficultyLabel = (difficulty: string): string => {
    const labels: Record<string, string> = {
        EASY: 'সহজ',
        MEDIUM: 'মধ্যম',
        HARD: 'কঠিন',
    };

    return labels[difficulty] ?? difficulty;
};
