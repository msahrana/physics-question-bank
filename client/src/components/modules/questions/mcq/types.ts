import type { IMCQQuestionQuery } from '@/interface';

export type MCQOption = {
    id: string;
    text: unknown;
    textPlain?: string | null;
    isCorrect: boolean;
    sortOrder: number;
    questionId?: string;
};

export type MCQQuestion = {
    id: string;

    question: unknown;
    questionText?: string | null;

    explanation?: unknown;
    explanationText?: string | null;

    difficulty: string;
    status: string;
    isPremium: boolean;

    source?: string | null;
    sourceYear?: number | null;
    sortOrder: number;

    publishedAt?: string | null;

    chapterId: string;
    stimulusId?: string | null;

    options: MCQOption[];

    chapter?: {
        id: string;
    };

    stimulus?: unknown;

    createdBy?: {
        id: string;
        name: string;
        email: string;
    } | null;

    createdAt: string;
    updatedAt: string;
};

export type MCQQuestionMeta = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};

export type MCQQuestionResponse = {
    data: MCQQuestion[];
    meta: MCQQuestionMeta;
};

export type MCQQuestionCardProps = {
    question: MCQQuestion;
    index: number;
};

export type MCQOptionsProps = {
    options: MCQOption[];
    questionId: string;
    explanation?: string;
};

export type MCQStimulusProps = {
    stimulus?: unknown;
    photoUrl?: string | null;
    questionNo: number;
};

export type MCQChapterCardProps = {
    chapterId: string;
    title: string;
    questionCount: number;
};

// Reuse existing API query interface
export type MCQQuestionQuery = IMCQQuestionQuery;
