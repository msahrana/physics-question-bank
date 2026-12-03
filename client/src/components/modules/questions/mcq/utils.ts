import { extractText, extractImage } from '../cq/utils';

// Re-export shared utilities
export { extractText, extractImage };

// ========================================
// Get MCQ Question Text
// ========================================

export const getMCQQuestionText = (
    question: unknown,
    questionText?: string | null,
): string => {
    return extractText(question) || questionText || '';
};

// ========================================
// Get MCQ Option Text
// ========================================

export const getMCQOptionText = (
    text: unknown,
    textPlain?: string | null,
): string => {
    return extractText(text) || textPlain || '';
};

// ========================================
// Get MCQ Explanation
// ========================================

export const getMCQExplanationText = (
    explanation?: unknown,
    explanationText?: string | null,
): string => {
    return extractText(explanation) || explanationText || '';
};

// ========================================
// Bengali Option Label
// ========================================

const bengaliLabels = ['ক', 'খ', 'গ', 'ঘ', 'ঙ', 'চ', 'ছ', 'জ'];

export const getMCQOptionLabel = (index: number): string => {
    return bengaliLabels[index] ?? String(index + 1);
};

// ========================================
// Check Correct Answer
// ========================================

export const hasCorrectOption = (
    options: { isCorrect: boolean }[],
): boolean => {
    return options.some((option) => option.isCorrect);
};
