export type ShortQuestionContent = {
    type?: string;
    content?: string;
    language?: string;
};

export type ShortQuestionChapter = {
    id: string;
    chapterNo: number;
    title: string;
};

export type ShortQuestionCreator = {
    id: string;
    name?: string;
};

export type ShortQuestion = {
    id: string;

    question: ShortQuestionContent;
    questionText: string | null;

    answer: ShortQuestionContent | null;
    answerText: string | null;

    explanation: ShortQuestionContent | null;
    explanationText: string | null;

    difficulty: 'EASY' | 'MEDIUM' | 'HARD';
    status: 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

    isPremium: boolean;

    source: string | null;
    sourceYear: number | null;

    sortOrder: number;
    publishedAt: string | null;

    photoUrl: string | null;

    chapterId: string;
    chapter: ShortQuestionChapter;

    createdById: string | null;
    createdBy: ShortQuestionCreator | null;

    createdAt: string;
    updatedAt: string;
};

export type ShortQuestionMeta = {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
};

export type ShortQuestionResponse = {
    success: boolean;
    statusCode: number;
    message: string;
    data: ShortQuestion[];
    meta: ShortQuestionMeta;
};

export interface IChapter {
    id: string;
    title: string;
    slug: string;
    chapterNo: number;
    courseId: string;
    course?: {
        id: string;
        title: string;
        slug: string;
    };
}