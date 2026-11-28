import httpStatus from 'http-status';
import type { Request, Response } from 'express';
import { CQQuestionServices } from './cq-question.service';
import { catchAsync } from '../../utils/catchAsync';
import { sendResponse } from '../../utils/sendResponse';

import type {
    ICreateCQQuestion,
    IUpdateCQQuestion,
    ICreateCQPart,
    IUpdateCQPart,
    IBulkCreateCQQuestion,
    ICQQuestionFilterRequest,
} from './cq-question.interface';

// ========================================
// Create CQ Question
// ========================================

const createCQQuestion = catchAsync(async (req: Request, res: Response) => {
    const payload = req.body as ICreateCQQuestion;

    const result = await CQQuestionServices.createCQQuestionIntoDB({
        ...payload,
        createdById: req.user?.id,
    });

    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'CQ Question created successfully',
        data: result,
    });
});

// ========================================
// Bulk Create CQ Questions
// ========================================

const createBulkCQQuestion = catchAsync(async (req: Request, res: Response) => {
    const payload = req.body as Omit<IBulkCreateCQQuestion, 'createdById'>;

    const result = await CQQuestionServices.createBulkCQQuestionIntoDB({
        ...payload,
        createdById: req.user?.id,
    });

    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'Bulk CQ Questions created successfully',
        data: result,
    });
});

// ========================================
// Get All CQ Questions
// ========================================

const getAllCQQuestions = catchAsync(async (req: Request, res: Response) => {
    const filters: ICQQuestionFilterRequest = {
        searchTerm: req.query.searchTerm as string | undefined,
        chapterId: req.query.chapterId as string | undefined,
        stimulusId: req.query.stimulusId as string | undefined,

        difficulty: req.query
            .difficulty as ICQQuestionFilterRequest['difficulty'],

        status: req.query.status as ICQQuestionFilterRequest['status'],

        isPremium:
            req.query.isPremium === undefined
                ? undefined
                : req.query.isPremium === 'true',

        page: Number(req.query.page) || 1,
        limit: Number(req.query.limit) || 10,
    };

    const result = await CQQuestionServices.getAllCQQuestionsFromDB(filters);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'CQ Questions retrieved successfully',
        data: result.data,
        meta: result.meta,
    });
});

// ========================================
// Get Single CQ Question
// ========================================

const getSingleCQQuestion = catchAsync(async (req: Request, res: Response) => {
    const result = await CQQuestionServices.getSingleCQQuestionFromDB(
        req.params.id as string,
    );

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'CQ Question retrieved successfully',
        data: result,
    });
});

// ========================================
// Update CQ Question
// ========================================

const updateCQQuestion = catchAsync(async (req: Request, res: Response) => {
    const payload = req.body as IUpdateCQQuestion;

    const result = await CQQuestionServices.updateCQQuestionIntoDB(
        req.params.id as string,
        payload,
    );

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'CQ Question updated successfully',
        data: result,
    });
});

// ========================================
// Delete CQ Question
// ========================================

const deleteCQQuestion = catchAsync(async (req: Request, res: Response) => {
    await CQQuestionServices.deleteCQQuestionFromDB(req.params.id as string);

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'CQ Question deleted successfully',
        data: null,
    });
});

// ========================================
// Create CQ Part
// ========================================

const createCQPart = catchAsync(async (req: Request, res: Response) => {
    const payload = req.body as ICreateCQPart;

    const result = await CQQuestionServices.createCQPartIntoDB(
        req.params.id as string,
        payload,
    );

    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: 'CQ Question part created successfully',
        data: result,
    });
});

// ========================================
// Update CQ Part
// ========================================

const updateCQPart = catchAsync(async (req: Request, res: Response) => {
    const payload = req.body as IUpdateCQPart;

    const result = await CQQuestionServices.updateCQPartIntoDB(
        req.params.id as string,
        req.params.partId as string,
        payload,
    );

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'CQ Question part updated successfully',
        data: result,
    });
});

// ========================================
// Delete CQ Part
// ========================================

const deleteCQPart = catchAsync(async (req: Request, res: Response) => {
    const result = await CQQuestionServices.deleteCQPartFromDB(
        req.params.id as string,
        req.params.partId as string,
    );

    sendResponse(res, {
        statusCode: httpStatus.OK,
        success: true,
        message: 'CQ Question part deleted successfully',
        data: result,
    });
});

// ========================================
// Export Controllers
// ========================================

export const CQQuestionControllers = {
    // CQ Question CRUD
    createCQQuestion,
    createBulkCQQuestion,
    getAllCQQuestions,
    getSingleCQQuestion,
    updateCQQuestion,
    deleteCQQuestion,

    // CQ Part CRUD
    createCQPart,
    updateCQPart,
    deleteCQPart,
};
