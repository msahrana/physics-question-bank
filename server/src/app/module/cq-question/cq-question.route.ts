import { Router } from 'express';
import { validateRequest } from '../../middleware/validateRequest';
import { CQQuestionValidation } from './cq-question.validation';
import { CQQuestionControllers } from './cq-question.controller';

const router = Router();

// ========================================
// CQ QUESTION ROUTES
// ========================================

// Bulk Create CQ Questions
router.post(
    '/bulk',
    validateRequest(CQQuestionValidation.bulkCreateCQQuestionSchema),
    CQQuestionControllers.createBulkCQQuestion,
);

// Create Complete CQ Question
router.post(
    '/',
    validateRequest(CQQuestionValidation.createCQQuestionSchema),
    CQQuestionControllers.createCQQuestion,
);

// Get All CQ Questions
router.get('/', CQQuestionControllers.getAllCQQuestions);

// Get Single CQ Question
router.get('/:id', CQQuestionControllers.getSingleCQQuestion);

// Update Complete CQ Question
router.patch(
    '/:id',
    validateRequest(CQQuestionValidation.updateCQQuestionSchema),
    CQQuestionControllers.updateCQQuestion,
);

// Delete Complete CQ Question
router.delete('/:id', CQQuestionControllers.deleteCQQuestion);

// ========================================
// CQ PART ROUTES (ক / খ / গ / ঘ)
// ========================================

// Create New Part
router.post(
    '/:id/parts',
    validateRequest(CQQuestionValidation.createCQPartSchema),
    CQQuestionControllers.createCQPart,
);

// Update Specific Part
router.patch(
    '/:id/parts/:partId',
    validateRequest(CQQuestionValidation.updateCQPartSchema),
    CQQuestionControllers.updateCQPart,
);

// Delete Specific Part
router.delete('/:id/parts/:partId', CQQuestionControllers.deleteCQPart);

export const CQQuestionRoutes = router;
