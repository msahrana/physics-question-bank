import { z } from 'zod';
import {
    Difficulty,
    QuestionStatus,
    CQPartType,
} from '../../../../generated/prisma/enums';

// ============================================
// CQ PART SCHEMA
// ============================================

const cqPartSchema = z.object({
    label: z.string().trim().min(1, 'Part label is required'),

    type: z.enum(CQPartType),

    question: z.json(),

    questionText: z.string().trim().nullable().optional(),

    answer: z.json().optional(),

    answerText: z.string().trim().nullable().optional(),

    sortOrder: z.number().int().min(0).optional(),
});

// Create one CQ Part
const createCQPartSchema = cqPartSchema;

// Update one CQ Part
const updateCQPartSchema = cqPartSchema
    .partial()
    .refine((data) => Object.keys(data).length > 0, {
        message: 'At least one field is required to update',
    });

// ============================================
// CQ QUESTION CONTENT SCHEMA
// ============================================

const cqQuestionContentSchema = z.object({
    type: z.literal('CREATIVE'),

    language: z.enum(['bn', 'en']).default('bn'),

    stimulus: z.object({
        content: z.string().trim().min(1, 'Stimulus content is required'),
    }),

    parts: z.array(cqPartSchema).min(1, 'At least one part is required'),
});

// ============================================
// CREATE CQ QUESTION
// ============================================

const createCQQuestionSchema = z.object({
    questionNo: z.number().int().positive(),

    question: cqQuestionContentSchema,

    questionText: z.string().trim().nullable().optional(),

    chapterId: z.uuid(),

    stimulusId: z.uuid().nullable().optional(),

    difficulty: z.enum(Difficulty).default(Difficulty.MEDIUM),

    status: z.enum(QuestionStatus).default(QuestionStatus.DRAFT),

    isPremium: z.boolean().default(false),

    source: z.string().trim().nullable().optional(),

    sourceYear: z.number().int().nullable().optional(),

    sortOrder: z.number().int().min(0).optional(),

    publishedAt: z.coerce.date().nullable().optional(),

    photoUrl: z.url().nullable().optional(),
});

// ============================================
// UPDATE COMPLETE CQ QUESTION
// ============================================

const updateCQQuestionSchema = z
    .object({
        questionNo: z.number().int().positive().optional(),

        question: cqQuestionContentSchema.partial().optional(),

        questionText: z.string().trim().nullable().optional(),

        difficulty: z.enum(Difficulty).optional(),

        status: z.enum(QuestionStatus).optional(),

        isPremium: z.boolean().optional(),

        source: z.string().trim().nullable().optional(),

        sourceYear: z.number().int().nullable().optional(),

        sortOrder: z.number().int().min(0).optional(),

        publishedAt: z.coerce.date().nullable().optional(),

        photoUrl: z.url().nullable().optional(),

        chapterId: z.uuid().optional(),

        stimulusId: z.uuid().nullable().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
        message: 'At least one field is required to update',
    });

// ============================================
// GET ALL CQ QUESTIONS QUERY
// ============================================

const getAllCQQuestionsSchema = z.object({
    query: z.object({
        searchTerm: z.string().optional(),

        chapterId: z.uuid().optional(),

        stimulusId: z.uuid().optional(),

        difficulty: z.enum(Difficulty).optional(),

        status: z.enum(QuestionStatus).optional(),

        isPremium: z.enum(['true', 'false']).optional(),

        page: z.coerce.number().int().min(1).default(1),

        limit: z.coerce.number().int().min(1).max(100).default(10),
    }),
});

// ============================================
// BULK CREATE CQ QUESTIONS
// ============================================

const bulkCreateCQQuestionSchema = z.object({
    chapterId: z.uuid(),

    questions: z
        .array(
            z.object({
                questionNo: z.number().int().positive().optional(),

                question: z.json(),

                questionText: z.string().nullable().optional(),

                difficulty: z.enum(Difficulty).optional(),

                status: z.enum(QuestionStatus).optional(),

                isPremium: z.boolean().optional(),

                source: z.string().nullable().optional(),

                sourceYear: z.number().int().nullable().optional(),

                sortOrder: z.number().int().min(0).optional(),

                publishedAt: z.coerce.date().nullable().optional(),

                photoUrl: z.url().nullable().optional(),

                stimulusId: z.uuid().nullable().optional(),

                parts: z.array(cqPartSchema).optional(),
            }),
        )
        .min(1, 'At least one question is required'),
});

// ============================================
// EXPORT VALIDATION
// ============================================

export const CQQuestionValidation = {
    // CQ Question
    createCQQuestionSchema,
    updateCQQuestionSchema,
    getAllCQQuestionsSchema,
    bulkCreateCQQuestionSchema,

    // CQ Part
    cqPartSchema,
    createCQPartSchema,
    updateCQPartSchema,
};
