import { CQPartType, QuestionDifficulty, QuestionStatus } from '@/types';

// ============================================
// Flexible JSON Type
// ============================================

export type JsonValue =
    | string
    | number
    | boolean
    | null
    | JsonValue[]
    | { [key: string]: JsonValue };

// ============================================
// CQ Question JSON
// Stored in CQQuestion.question
// ============================================

export interface ICQQuestion {
    type: 'CREATIVE';
    language: 'bn' | 'en';
}

// ============================================
// Stimulus
// ============================================

export interface ICQTable {
    headers: string[];
    rows: JsonValue[][];
}

export interface ICQStimulus {
    id?: string;
    title?: string;
    content: JsonValue;
    contentText?: string | null;
    table?: ICQTable;
}

export interface ICreateCQStimulus {
    title?: string;
    content: JsonValue;
    contentText?: string;
}

// ============================================
// CQ Part
// ============================================

export interface ICQPart {
    id?: string;
    label: string;
    type: CQPartType;
    question: JsonValue;
    questionText?: string | null;
    answer?: JsonValue | null;
    answerText?: string | null;
    sortOrder?: number;
}

export interface ICreateCQPart {
    type: CQPartType;
    question: JsonValue;
    questionText?: string | null;
    answer?: JsonValue | null;
    answerText?: string | null;
    sortOrder?: number;
}

export interface IUpdateCQPart {
    type?: CQPartType;
    question?: JsonValue;
    questionText?: string | null;
    answer?: JsonValue | null;
    answerText?: string | null;
    sortOrder?: number;
}

// ============================================
// Create CQ Question
// ============================================

export interface ICreateCQQuestion {
    chapterId: string;
    question: ICQQuestion;

    stimulus?: ICreateCQStimulus;
    stimulusId?: string | null;

    parts?: ICreateCQPart[];

    difficulty?: QuestionDifficulty;
    status?: QuestionStatus;
    isPremium?: boolean;

    source?: string | null;
    sourceYear?: number | null;

    sortOrder?: number;
    publishedAt?: string | null;
    photoUrl?: string | null;
}

// ============================================
// Update CQ Question
// ============================================

export interface IUpdateCQQuestion {
    chapterId?: string;
    question?: ICQQuestion;

    questionText?: string | null;

    stimulusId?: string | null;

    stimulus?: {
        content: JsonValue;
        contentText?: string | null;
    };

    parts?: ICreateCQPart[];

    difficulty?: QuestionDifficulty;
    status?: QuestionStatus;
    isPremium?: boolean;

    source?: string | null;
    sourceYear?: number | null;

    sortOrder?: number;
    publishedAt?: string | null;
    photoUrl?: string | null;
}

// ============================================
// Query Parameters
// ============================================

export interface ICQQuestionQuery {
    searchTerm?: string;
    chapterId?: string;
    stimulusId?: string;

    difficulty?: QuestionDifficulty;
    status?: QuestionStatus;

    isPremium?: 'true' | 'false';

    page?: number;
    limit?: number;
}

// ============================================
// Bulk Create
// ============================================

export interface IBulkCreateCQQuestion {
    chapterId: string;
    questions: Omit<ICreateCQQuestion, 'chapterId'>[];
}

// ============================================
// CQ Part Response
// ============================================

export interface ICQResponsePart {
    id: string;
    label: string;
    type: CQPartType;

    question: JsonValue;
    questionText: string | null;

    answer: JsonValue | null;
    answerText: string | null;

    sortOrder: number;

    createdAt: string;
    updatedAt: string;
}

// ============================================
// Stimulus Response
// ============================================

export interface ICQStimulusResponse {
    id: string;
    title: string | null;
    content: JsonValue;
    contentText: string | null;

    chapterId: string;

    createdAt: string;
    updatedAt: string;
}

// ============================================
// Nested CQ Question JSON Response
// Matches actual API response
// ============================================

export interface ICQQuestionPartData {
    type: CQPartType;
    label: string;

    question: {
        content: JsonValue;
    };

    answer?: {
        content: JsonValue;
    } | null;
}

export interface ICQStimulusData {
    content: JsonValue;
}

export interface ICQQuestionData {
    type: 'CREATIVE';
    language: 'bn' | 'en';

    stimulus?: ICQStimulusData | null;
    parts?: ICQQuestionPartData[];
}

// ============================================
// Chapter Information
// ============================================

export interface ICQChapterInfo {
    id: string;
    title: string;
}

// ============================================
// CQ Question Item
// ============================================

export interface ICQQuestionItem {
    id: string;

    questionNo: number;
    question: ICQQuestionData;

    questionText: string | null;

    difficulty: QuestionDifficulty;
    status: QuestionStatus;
    isPremium: boolean;

    source: string | null;
    sourceYear: number | null;

    sortOrder: number;
    publishedAt: string | null;
    photoUrl: string | null;

    chapterId: string;
    stimulusId: string | null;
    createdById: string | null;

    createdAt: string;
    updatedAt: string;

    chapter: ICQChapterInfo;

    stimulus: ICQStimulusResponse | null;

    parts: ICQResponsePart[];

    createdBy: JsonValue | null;

    _count: {
        parts: number;
    };
}

// ============================================
// Pagination Meta
// ============================================

export interface ICQQuestionMeta {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

// ============================================
// Get All CQ Questions Response
// ============================================

export interface ICQQuestionResponse {
    success: boolean;
    statusCode: number;
    message: string;

    data: ICQQuestionItem[];
    meta: ICQQuestionMeta;
}

// ============================================
// Single CQ Question Response
// ============================================

export interface ISingleCQQuestionResponse {
    success: boolean;
    statusCode: number;
    message: string;

    data: ICQQuestionItem;
}
