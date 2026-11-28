export type CQPartType = 'GA' | 'GHA' | 'UMA' | 'CHA' | 'CHHA';

export type QuestionDifficulty = 'EASY' | 'MEDIUM' | 'HARD';

export type QuestionStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED';

// CQ Part
export type CQPart = {
    id: string;
    label: string;
    type: CQPartType;

    question: unknown;
    questionText?: string | null;

    answer?: unknown;
    answerText?: string | null;

    sortOrder?: number;
};

// CQ Stimulus
export type CQStimulus = {
    id: string;
    title?: string | null;

    content: unknown;
    contentText?: string | null;

    table?: {
        headers: string[];
        rows: unknown[][];
    } | null;
};

// CQ Question JSON
export type CQQuestionData = {
    type: 'CREATIVE';
    language: 'bn' | 'en';
};

// CQ Question
export type CQQuestion = {
    id: string;
    questionNo: number;

    question: CQQuestionData;

    questionText?: string | null;

    difficulty: QuestionDifficulty;
    status: QuestionStatus;
    isPremium: boolean;

    source?: string | null;
    sourceYear?: number | null;
    sortOrder?: number;

    photoUrl?: string | null;

    chapter?: {
        id: string;
        title: string;
    };

    chapterId?: string;

    stimulus?: CQStimulus | null;
    stimulusId?: string | null;

    parts: CQPart[];

    createdAt?: string;
    updatedAt?: string;
};

// Stimulus Component Props
export type CQStimulusProps = {
    stimulus?: CQStimulus | null;
    photoUrl?: string | null;
    questionNo: number;
};

// Question Parts Component Props
export type CQQuestionPartsProps = {
    parts: CQPart[];
};

// Question Card Props
export type CQQuestionCardProps = {
    question: CQQuestion;
    index: number;
};
