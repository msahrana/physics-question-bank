import type { Prisma } from '../../../../generated/prisma/client';

import {
    Difficulty,
    QuestionStatus,
    CQPartType,
} from '../../../../generated/prisma/enums';

// ========================================
// CQ PART INTERFACES
// ========================================

export interface ICreateCQPart {
    type: CQPartType;
    question: Prisma.InputJsonValue;

    questionText?: string | null;
    answer?: Prisma.InputJsonValue | null;
    answerText?: string | null;

    sortOrder?: number;
}

export interface IUpdateCQPart {
    type?: CQPartType;
    label?: string;

    question?: Prisma.InputJsonValue;
    questionText?: string | null;

    answer?: Prisma.InputJsonValue | null;
    answerText?: string | null;

    sortOrder?: number;
}

// ========================================
// CQ STIMULUS INTERFACE
// ========================================

export interface ICreateCQStimulus {
    title?: string;
    content: Prisma.InputJsonValue;
    contentText?: string;
}

// ========================================
// CREATE CQ QUESTION
// ========================================

export interface ICreateCQQuestion {
    question: Prisma.InputJsonValue;
    questionText?: string | null;

    difficulty?: Difficulty;
    status?: QuestionStatus;
    isPremium?: boolean;

    source?: string | null;
    sourceYear?: number | null;
    sortOrder?: number;

    publishedAt?: Date | null;
    photoUrl?: string | null;

    chapterId: string;

    stimulus?: ICreateCQStimulus;
    stimulusId?: string | null;

    parts?: ICreateCQPart[];

    createdById?: string;
}

// ========================================
// UPDATE CQ QUESTION
// ========================================

export interface IUpdateCQQuestion {
    question?: Prisma.InputJsonValue;
    questionText?: string | null;

    difficulty?: Difficulty;
    status?: QuestionStatus;
    isPremium?: boolean;

    source?: string | null;
    sourceYear?: number | null;
    sortOrder?: number;

    publishedAt?: Date | null;
    photoUrl?: string | null;

    chapterId?: string;
    stimulusId?: string | null;
}

// ========================================
// CQ QUESTION FILTER
// ========================================

export interface ICQQuestionFilterRequest {
    searchTerm?: string;

    chapterId?: string;
    stimulusId?: string;

    difficulty?: Difficulty;
    status?: QuestionStatus;

    isPremium?: boolean;

    page?: number;
    limit?: number;
}

// ========================================
// CQ QUESTION META
// ========================================

export interface ICQQuestionMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

// ========================================
// CQ QUESTION RESPONSE
// ========================================

export interface ICQQuestionResponse {
    success: boolean;
    message: string;

    data: {
        data: unknown[];
        meta: ICQQuestionMeta;
    };
}

// ========================================
// BULK CREATE CQ QUESTION
// ========================================

export interface IBulkCQQuestionItem extends Omit<
    ICreateCQQuestion,
    'chapterId' | 'createdById'
> {}

export interface IBulkCreateCQQuestion {
    chapterId: string;
    createdById?: string;

    questions: IBulkCQQuestionItem[];
}
